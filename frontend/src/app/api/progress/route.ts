import { NextRequest, NextResponse } from "next/server";
import { pool } from "@/lib/db";
import { currentUser } from "@/lib/auth";

export const runtime = "nodejs";

async function ensureProgressColumns() {
  await pool.query(`
    ALTER TABLE dataquest.dq_day_progress
    ADD COLUMN IF NOT EXISTS practice_xp_earned INTEGER NOT NULL DEFAULT 0;

    ALTER TABLE dataquest.dq_day_progress
    ADD COLUMN IF NOT EXISTS quiz_xp_earned INTEGER NOT NULL DEFAULT 0;

    ALTER TABLE dataquest.dq_day_progress
    ADD COLUMN IF NOT EXISTS quiz_completed BOOLEAN NOT NULL DEFAULT FALSE;

    ALTER TABLE dataquest.dq_day_progress
    ADD COLUMN IF NOT EXISTS learn_completed BOOLEAN NOT NULL DEFAULT FALSE;

    ALTER TABLE dataquest.dq_day_progress
    ADD COLUMN IF NOT EXISTS learn_topics_visited JSONB NOT NULL DEFAULT '[]'::jsonb;

    ALTER TABLE dataquest.dq_day_progress
    ADD COLUMN IF NOT EXISTS practice_completed BOOLEAN NOT NULL DEFAULT FALSE;

    ALTER TABLE dataquest.dq_day_progress
    ADD COLUMN IF NOT EXISTS reflect_completed BOOLEAN NOT NULL DEFAULT FALSE;

    ALTER TABLE dataquest.dq_day_progress
    ADD COLUMN IF NOT EXISTS completed_at TIMESTAMPTZ;
  `);
}

const progressSelect = `
  SELECT
    day_number AS day,
    status,
    task_response,
    xp_earned,
    practice_xp_earned,
    quiz_xp_earned,
    quiz_completed,
    learn_completed,
    learn_topics_visited,
    practice_completed,
    reflect_completed,
    completed_at,
    updated_at
  FROM dataquest.dq_day_progress
`;

export async function GET() {
  const user = await currentUser();

  if (user?.role !== "student") {
    return NextResponse.json(
      { error: "Student sign-in required." },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  try {
    await ensureProgressColumns();

    const result = await pool.query(
      `${progressSelect}
       WHERE learner_id = $1
       ORDER BY day_number`,
      [user.id]
    );

    return NextResponse.json(
      { progress: result.rows },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  } catch (error) {
    console.error("Progress read failed", error);
    return NextResponse.json(
      { error: "Could not load progress." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  }
}

export async function POST(request: NextRequest) {
  const user = await currentUser();

  if (user?.role !== "student") {
    return NextResponse.json(
      { error: "Student sign-in required." },
      { status: 401, headers: { "Cache-Control": "no-store" } }
    );
  }

  let body: any;

  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid request." },
      { status: 400 }
    );
  }

  const day = Number(body.day);

  if (!Number.isInteger(day) || day < 1 || day > 90) {
    return NextResponse.json(
      { error: "Valid day (1-90) is required." },
      { status: 400 }
    );
  }

  const client = await pool.connect();

  try {
    await ensureProgressColumns();
    await client.query("BEGIN");

    await client.query(
      `INSERT INTO dataquest.dq_day_progress
        (learner_id, day_number)
       VALUES ($1, $2)
       ON CONFLICT (learner_id, day_number) DO NOTHING`,
      [user.id, day]
    );

    const cooldown = await client.query(
      `SELECT completed_at > now() - interval '1 hour' AS active
       FROM dataquest.dq_day_progress
       WHERE learner_id = $1 AND day_number = $2
       FOR UPDATE`,
      [user.id, day]
    );

    if (cooldown.rows[0]?.active) {
      await client.query("ROLLBACK");
      return NextResponse.json(
        { error: "This day is locked for one hour after completion. Please return when the timer ends." },
        { status: 423, headers: { "Cache-Control": "no-store" } }
      );
    }

    if (body.action === "learn_topic") {
      if (day > 2) {
        await client.query("ROLLBACK");
        return NextResponse.json({ error: "Topic tracking is only enabled for Days 1 and 2." }, { status: 400 });
      }
      const topicIndex = Number(body.topicIndex);
      const topicCount = Number(body.topicCount);
      if (!Number.isInteger(topicIndex) || topicIndex < 0 || !Number.isInteger(topicCount) || topicCount < 1 || topicIndex >= topicCount) {
        await client.query("ROLLBACK");
        return NextResponse.json({ error: "Valid learning topic details are required." }, { status: 400 });
      }
      const current = await client.query(
        `SELECT learn_topics_visited FROM dataquest.dq_day_progress
         WHERE learner_id = $1 AND day_number = $2 FOR UPDATE`,
        [user.id, day]
      );
      const previous = Array.isArray(current.rows[0]?.learn_topics_visited) ? current.rows[0].learn_topics_visited : [];
      const visited = [...new Set([...previous.map((value: unknown) => Number(value)), topicIndex])]
        .filter((value: number) => Number.isInteger(value) && value >= 0 && value < topicCount);
      await client.query(
        `UPDATE dataquest.dq_day_progress
         SET learn_topics_visited = $3::jsonb, updated_at = now()
         WHERE learner_id = $1 AND day_number = $2`,
        [user.id, day, JSON.stringify(visited)]
      );
    } else if (body.action === "learn_finish") {
      if (day > 2) {
        await client.query("ROLLBACK");
        return NextResponse.json({ error: "Invalid progress action." }, { status: 400 });
      }
      const topicCount = Number(body.topicCount);
      const current = await client.query(
        `SELECT learn_topics_visited FROM dataquest.dq_day_progress
         WHERE learner_id = $1 AND day_number = $2 FOR UPDATE`,
        [user.id, day]
      );
      const visited = Array.isArray(current.rows[0]?.learn_topics_visited) ? current.rows[0].learn_topics_visited : [];
      if (!Number.isInteger(topicCount) || topicCount < 1 || new Set(visited.map((value: unknown) => Number(value))).size < topicCount) {
        await client.query("ROLLBACK");
        return NextResponse.json({ error: "Open every learning topic before completing Learn." }, { status: 400 });
      }
      await client.query(
        `UPDATE dataquest.dq_day_progress
         SET learn_completed = TRUE, updated_at = now()
         WHERE learner_id = $1 AND day_number = $2`,
        [user.id, day]
      );
    } else if (body.action === "section") {
      const section = String(body.section ?? "");
      const allowedColumns: Record<string, string> = {
        learn: "learn_completed",
        practice: "practice_completed"
      };
      const column = allowedColumns[section];

      if (!column || (day <= 2 && section === "learn")) {
        await client.query("ROLLBACK");
        return NextResponse.json(
          { error: "Invalid section." },
          { status: 400 }
        );
      }

      await client.query(
        `UPDATE dataquest.dq_day_progress
         SET ${column} = TRUE, updated_at = now()
         WHERE learner_id = $1 AND day_number = $2`,
        [user.id, day]
      );
    } else if (body.action === "practice") {
      await client.query(
        `UPDATE dataquest.dq_day_progress
         SET practice_xp_earned = 50,
             practice_completed = TRUE,
             xp_earned = LEAST(100, practice_xp_earned + quiz_xp_earned + 50),
             updated_at = now()
         WHERE learner_id = $1
           AND day_number = $2
           AND practice_xp_earned = 0`,
        [user.id, day]
      );
    } else if (body.action === "quiz") {
      const score = Math.max(
        0,
        Math.min(5, Math.floor(Number(body.score) || 0))
      );

      await client.query(
        `UPDATE dataquest.dq_day_progress
         SET quiz_xp_earned = $3 * 10,
             quiz_completed = TRUE,
             xp_earned = LEAST(100, practice_xp_earned + ($3 * 10)),
             updated_at = now()
         WHERE learner_id = $1
           AND day_number = $2
           AND quiz_completed = FALSE`,
        [user.id, day, score]
      );
    } else if (body.action === "complete") {
      await client.query(
        `UPDATE dataquest.dq_day_progress
         SET status = 'completed',
             task_response = $3,
             reflect_completed = TRUE,
             completed_at = now(),
             updated_at = now()
         WHERE learner_id = $1 AND day_number = $2`,
        [
          user.id,
          day,
          String(body.taskResponse ?? "").slice(0, 12000)
        ]
      );
    } else {
      await client.query("ROLLBACK");
      return NextResponse.json(
        { error: "Invalid progress action." },
        { status: 400 }
      );
    }

    const result = await client.query(
      `${progressSelect}
       WHERE learner_id = $1 AND day_number = $2`,
      [user.id, day]
    );

    await client.query("COMMIT");

    return NextResponse.json(
      { progress: result.rows[0] },
      { headers: { "Cache-Control": "no-store, max-age=0" } }
    );
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("Progress save failed", error);

    return NextResponse.json(
      { error: "Could not save progress." },
      { status: 503, headers: { "Cache-Control": "no-store" } }
    );
  } finally {
    client.release();
  }
}
