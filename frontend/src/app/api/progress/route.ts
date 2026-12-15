import { NextRequest, NextResponse } from "next/server";
import { pool } from "@/lib/db";
import { currentUser } from "@/lib/auth";

export const runtime = "nodejs";

export async function GET(request: NextRequest) {
  const user=await currentUser();if(user?.role!=="student")return NextResponse.json({error:"Student sign-in required."},{status:401});
  try {
    const result = await pool.query(
      `SELECT d.day_number AS day, d.status, d.task_response, d.xp_earned, d.updated_at
       FROM dataquest.dq_day_progress d WHERE d.learner_id = $1 ORDER BY d.day_number`, [user.id]
    );
    return NextResponse.json({ progress: result.rows });
  } catch (error) {
    console.error("Progress read failed", error);
    return NextResponse.json({ error: "Database unavailable. Run db/schema.sql and check DATABASE_URL." }, { status: 503 });
  }
}

export async function POST(request: NextRequest) {
  const user=await currentUser();if(user?.role!=="student")return NextResponse.json({error:"Student sign-in required."},{status:401});
  const body = await request.json();
  const day = Number(body.day);
  if (!Number.isInteger(day) || day < 1 || day > 90) return NextResponse.json({ error: "Valid day (1-90) is required." }, { status: 400 });
  const client = await pool.connect();
  try {
    await client.query("BEGIN");
    const progress = await client.query(
      `INSERT INTO dataquest.dq_day_progress(learner_id, day_number, status, task_response, xp_earned)
       VALUES ($1,$2,$3,$4,$5) ON CONFLICT(learner_id,day_number) DO UPDATE SET
       status=EXCLUDED.status, task_response=EXCLUDED.task_response,
       xp_earned=GREATEST(dataquest.dq_day_progress.xp_earned,EXCLUDED.xp_earned), updated_at=now()
       RETURNING day_number AS day,status,task_response,xp_earned,updated_at`,
      [user.id, day, body.status === "completed" ? "completed" : "in_progress", String(body.taskResponse ?? "").slice(0, 12000), Math.max(0, Math.min(1000, Number(body.xp ?? 0)))]
    );
    await client.query("COMMIT");
    return NextResponse.json({ progress: progress.rows[0] });
  } catch (error) {
    await client.query("ROLLBACK");
    console.error("Progress save failed", error);
    return NextResponse.json({ error: "Could not save progress." }, { status: 503 });
  } finally { client.release(); }
}
