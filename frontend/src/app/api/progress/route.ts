
import { NextRequest, NextResponse } from "next/server";
import { pool } from "@/lib/db";
import { currentUser } from "@/lib/auth";

export const runtime = "nodejs";

async function ensureXpColumns() {
  await pool.query(`
    ALTER TABLE dataquest.dq_day_progress
    ADD COLUMN IF NOT EXISTS practice_xp_earned INTEGER NOT NULL DEFAULT 0;

    ALTER TABLE dataquest.dq_day_progress
    ADD COLUMN IF NOT EXISTS quiz_xp_earned INTEGER NOT NULL DEFAULT 0;

    ALTER TABLE dataquest.dq_day_progress
    ADD COLUMN IF NOT EXISTS quiz_completed BOOLEAN NOT NULL DEFAULT FALSE;
  `);
}

export async function GET() {
  const user = await currentUser();

  if (user?.role !== "student") {
    return NextResponse.json(
      { error: "Student sign-in required." },
      { status: 401 }
    );
  }

  try {
    await ensureXpColumns();

    const result = await pool.query(
      `SELECT
        day_number AS day,
        status,
        task_response,
        xp_earned,
        practice_xp_earned,
        quiz_xp_earned,
        quiz_completed,
        updated_at
       FROM dataquest.dq_day_progress
       WHERE learner_id = $1
       ORDER BY day_number`,
      [user.id]
    );

    return NextResponse.json({ progress: result.rows });
  } catch (error) {
    console.error("Progress read failed", error);
    return NextResponse.json(
      { error: "Could not load progress." },
      { status: 503 }
    );
  }
}

export async function POST(request: NextRequest) {
  const user = await currentUser();

  if (user?.role !== "student") {
    return NextResponse.json(
      { error: "Student sign-in required." },
      { status: 401 }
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
    await ensureXpColumns();
    await client.query("BEGIN");

    await client.query(
      `INSERT INTO dataquest.dq_day_progress
        (learner_id, day_number)
       VALUES ($1, $2)
       ON CONFLICT (learner_id, day_number) DO NOTHING`,
      [user.id, day]
    );

    if (body.action === "practice") {
      await client.query(
        `UPDATE dataquest.dq_day_progress
         SET practice_xp_earned = 50,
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
             updated_at = now()
         WHERE learner_id = $1 AND day_number = $2`,
        [
          user.id,
          day,
          String(body.taskResponse ?? "").slice(0, 12000)
        ]
      );
    } else {
      return NextResponse.json(
        { error: "Invalid progress action." },
        { status: 400 }
      );
    }

    const result = await client.query(
      `SELECT
        day_number AS day,
        status,
        task_response,
        xp_earned,
        practice_xp_earned,
        quiz_xp_earned,
        quiz_completed,
        updated_at
       FROM dataquest.dq_day_progress
       WHERE learner_id = $1 AND day_number = $2`,
      [user.id, day]
    );

    await client.query("COMMIT");

    return NextResponse.json({ progress: result.rows[0] });
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("Progress save failed", error);

    return NextResponse.json(
      { error: "Could not save progress." },
      { status: 503 }
    );
  } finally {
    client.release();
  }
}
