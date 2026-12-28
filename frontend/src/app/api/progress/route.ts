import { NextRequest, NextResponse } from "next/server";
import { pool } from "@/lib/db";
import { currentUser } from "@/lib/auth";

export const runtime = "nodejs";

async function ensureProgressColumns() {
  await pool.query(`
    ALTER TABLE dataquest.dq_day_progress
      ADD COLUMN IF NOT EXISTS practice_xp_earned INTEGER NOT NULL DEFAULT 0,
      ADD COLUMN IF NOT EXISTS quiz_xp_earned INTEGER NOT NULL DEFAULT 0,
      ADD COLUMN IF NOT EXISTS quiz_completed BOOLEAN NOT NULL DEFAULT FALSE,
      ADD COLUMN IF NOT EXISTS learn_completed BOOLEAN NOT NULL DEFAULT FALSE,
      ADD COLUMN IF NOT EXISTS learn_topics_visited JSONB NOT NULL DEFAULT '[]'::jsonb,
      ADD COLUMN IF NOT EXISTS learn_topic_count INTEGER NOT NULL DEFAULT 0,
      ADD COLUMN IF NOT EXISTS practice_completed BOOLEAN NOT NULL DEFAULT FALSE,
      ADD COLUMN IF NOT EXISTS reflect_mcqs_completed BOOLEAN NOT NULL DEFAULT FALSE,
      ADD COLUMN IF NOT EXISTS reflect_completed BOOLEAN NOT NULL DEFAULT FALSE,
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
    learn_topic_count,
    practice_completed,
    reflect_mcqs_completed,
    reflect_completed,
    completed_at,
    updated_at
  FROM dataquest.dq_day_progress
`;

export async function GET() {
  const user = await currentUser();
  if (user?.role !== "student") {
    return NextResponse.json({ error: "Student sign-in required." }, { status: 401, headers: { "Cache-Control": "no-store" } });
  }

  try {
    await ensureProgressColumns();
    const result = await pool.query(
      `${progressSelect} WHERE learner_id = $1 ORDER BY day_number`,
      [user.id]
    );
    return NextResponse.json({ progress: result.rows }, { headers: { "Cache-Control": "no-store, max-age=0" } });
  } catch (error) {
    console.error("Progress read failed", error);
    return NextResponse.json({ error: "Could not load progress." }, { status: 503, headers: { "Cache-Control": "no-store" } });
  }
}

export async function POST(request: NextRequest) {
  const user = await currentUser();
  if (user?.role !== "student") {
    return NextResponse.json({ error: "Student sign-in required." }, { status: 401, headers: { "Cache-Control": "no-store" } });
  }

  let body: any;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const day = Number(body.day);
  if (!Number.isInteger(day) || day < 1 || day > 90) {
    return NextResponse.json({ error: "Valid day (1-90) is required." }, { status: 400 });
  }

  const client = await pool.connect();
  try {
    await ensureProgressColumns();
    await client.query("BEGIN");

    await client.query(
      `INSERT INTO dataquest.dq_day_progress (learner_id, day_number)
       VALUES ($1, $2)
       ON CONFLICT (learner_id, day_number) DO NOTHING`,
      [user.id, day]
    );

    const currentResult = await client.query(
      `SELECT * FROM dataquest.dq_day_progress
       WHERE learner_id = $1 AND day_number = $2 FOR UPDATE`,
      [user.id, day]
    );
    const current = currentResult.rows[0];

    if (current.completed_at && new Date(current.completed_at).getTime() > Date.now() - 60 * 60 * 1000) {
      await client.query("ROLLBACK");
      return NextResponse.json(
        { error: "This day is locked for one hour after completion. Please return when the timer ends." },
        { status: 423, headers: { "Cache-Control": "no-store" } }
      );
    }

    const action = String(body.action ?? "");

    if (action === "learn_topic") {
      const topicIndex = Number(body.topicIndex);
      const topicCount = Number(body.topicCount);
      if (!Number.isInteger(topicIndex) || !Number.isInteger(topicCount) || topicCount < 1 || topicCount > 200 || topicIndex < 0 || topicIndex >= topicCount) {
        await client.query("ROLLBACK");
        return NextResponse.json({ error: "Invalid learning topic." }, { status: 400 });
      }
      const existing: number[] = Array.isArray(current.learn_topics_visited)
        ? current.learn_topics_visited.map(Number).filter(Number.isInteger)
        : [];
      const visited = Array.from(new Set([...existing, topicIndex])).sort((a, b) => a - b);
      await client.query(
        `UPDATE dataquest.dq_day_progress
         SET learn_topics_visited = $3::jsonb,
             learn_topic_count = $4,
             updated_at = now()
         WHERE learner_id = $1 AND day_number = $2`,
        [user.id, day, JSON.stringify(visited), topicCount]
      );
    } else if (action === "learn_finish") {
      const topicCount = Number(body.topicCount);
      const visited: number[] = Array.isArray(current.learn_topics_visited)
        ? current.learn_topics_visited.map(Number).filter(Number.isInteger)
        : [];
      const allVisited = Number.isInteger(topicCount) && topicCount >= 0 &&
        Number(current.learn_topic_count) === topicCount &&
        new Set(visited).size === topicCount &&
        Array.from({ length: topicCount }, (_, index) => index).every((index) => visited.includes(index));
      if (!allVisited) {
        await client.query("ROLLBACK");
        return NextResponse.json({ error: "Open every learning topic before continuing to Practice." }, { status: 409 });
      }
      await client.query(
        `UPDATE dataquest.dq_day_progress SET learn_completed = TRUE, updated_at = now()
         WHERE learner_id = $1 AND day_number = $2`,
        [user.id, day]
      );
    } else if (action === "practice") {
      const taskResponse = String(body.taskResponse ?? "").trim();
      if (!current.learn_completed) {
        await client.query("ROLLBACK");
        return NextResponse.json({ error: "Complete Learn before saving Practice." }, { status: 409 });
      }
      if (!taskResponse) {
        await client.query("ROLLBACK");
        return NextResponse.json({ error: "Enter your practice response before saving." }, { status: 400 });
      }
      if (!current.practice_completed) {
        await client.query(
          `UPDATE dataquest.dq_day_progress
           SET task_response = $3,
               practice_xp_earned = 50,
               practice_completed = TRUE,
               xp_earned = COALESCE(quiz_xp_earned, 0) + 50,
               updated_at = now()
           WHERE learner_id = $1 AND day_number = $2`,
          [user.id, day, taskResponse.slice(0, 12000)]
        );
      }
    } else if (action === "quiz") {
      if (!current.learn_completed || !current.practice_completed) {
        await client.query("ROLLBACK");
        return NextResponse.json({ error: "Complete Learn and Practice before submitting the MCQ Test." }, { status: 409 });
      }
      const score = Math.max(0, Math.min(15, Math.floor(Number(body.score) || 0)));
      if (!current.quiz_completed) {
        await client.query(
          `UPDATE dataquest.dq_day_progress
           SET quiz_xp_earned = $3 * 10,
               quiz_completed = TRUE,
               xp_earned = COALESCE(practice_xp_earned, 0) + ($3 * 10),
               updated_at = now()
           WHERE learner_id = $1 AND day_number = $2`,
          [user.id, day, score]
        );
      }
    } else if (action === "reflect_mcqs") {
      if (!current.learn_completed || !current.practice_completed || !current.quiz_completed) {
        await client.query("ROLLBACK");
        return NextResponse.json({ error: "Complete Learn, Practice and MCQ Test before Reflect." }, { status: 409 });
      }
      await client.query(
        `UPDATE dataquest.dq_day_progress SET reflect_mcqs_completed = TRUE, updated_at = now()
         WHERE learner_id = $1 AND day_number = $2`,
        [user.id, day]
      );
    } else if (action === "reflect") {
      const taskResponse = String(body.taskResponse ?? "").trim();
      if (!current.learn_completed || !current.practice_completed || !current.quiz_completed || !current.reflect_mcqs_completed) {
        await client.query("ROLLBACK");
        return NextResponse.json({ error: "Complete all previous sections and Reflect MCQs before finishing the day." }, { status: 409 });
      }
      if (!taskResponse) {
        await client.query("ROLLBACK");
        return NextResponse.json({ error: "Enter your reflection before completing the day." }, { status: 400 });
      }
      await client.query(
        `UPDATE dataquest.dq_day_progress
         SET status = 'completed',
             task_response = $3,
             reflect_completed = TRUE,
             completed_at = now(),
             updated_at = now()
         WHERE learner_id = $1 AND day_number = $2`,
        [user.id, day, taskResponse.slice(0, 12000)]
      );
    } else {
      await client.query("ROLLBACK");
      return NextResponse.json({ error: "Invalid progress action." }, { status: 400 });
    }

    const result = await client.query(
      `${progressSelect} WHERE learner_id = $1 AND day_number = $2`,
      [user.id, day]
    );
    await client.query("COMMIT");
    return NextResponse.json({ progress: result.rows[0] }, { headers: { "Cache-Control": "no-store, max-age=0" } });
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("Progress save failed", error);
    return NextResponse.json({ error: "Could not save progress." }, { status: 503, headers: { "Cache-Control": "no-store" } });
  } finally {
    client.release();
  }
}
