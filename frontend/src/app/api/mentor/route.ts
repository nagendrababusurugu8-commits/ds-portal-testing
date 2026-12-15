import { NextRequest, NextResponse } from "next/server";
import { pool } from "@/lib/db";
import { currentUser } from "@/lib/auth";

export const runtime = "nodejs";
export async function GET() {
  const user=await currentUser();if(user?.role!=="mentor")return NextResponse.json({error:"Mentor sign-in required."},{status:401});
  try {
    const [result,pending] = await Promise.all([pool.query(
      `SELECT l.email, l.full_name, l.last_active_at, COUNT(d.*)::int AS days_started,
       COUNT(d.*) FILTER (WHERE d.status='completed')::int AS days_completed,
       COALESCE(SUM(d.xp_earned),0)::int AS xp
       FROM dataquest.dq_learners l LEFT JOIN dataquest.dq_day_progress d ON d.learner_id=l.id
       WHERE l.role='student' AND l.account_status='active' GROUP BY l.id ORDER BY l.last_active_at DESC LIMIT 100`,
    ),pool.query(`SELECT id,email,full_name,phone,created_at FROM dataquest.dq_learners WHERE role='student' AND account_status='pending' ORDER BY created_at ASC`)]);
    return NextResponse.json({ learners: result.rows,pending:pending.rows, updatedAt: new Date().toISOString() });
  } catch {
    return NextResponse.json({ error: "Database unavailable", learners: [], updatedAt: new Date().toISOString() }, { status: 503 });
  }
}

export async function POST(request: NextRequest) {
  const user=await currentUser();if(user?.role!=="mentor")return NextResponse.json({error:"Mentor sign-in required."},{status:401});
  const body = await request.json();
  if(body.action==="approve"){
    const id=String(body.id??"");
    if(!id)return NextResponse.json({error:"Student request id is required."},{status:400});
    const approved=await pool.query(`UPDATE dataquest.dq_learners SET account_status='active' WHERE id=$1 AND role='student' AND account_status='pending' RETURNING id,email,full_name`,[id]);
    if(!approved.rowCount)return NextResponse.json({error:"Pending student request not found."},{status:404});
    return NextResponse.json({approved:approved.rows[0]});
  }
  const learnerEmail = String(body.learnerEmail ?? "").trim().toLowerCase();
  const note = String(body.note ?? "").trim().slice(0, 2000);
  if (!learnerEmail || !note) return NextResponse.json({ error: "Learner and note are required." }, { status: 400 });
  try {
    const result = await pool.query(
      `INSERT INTO dataquest.dq_mentor_notes(learner_id, mentor_email, note)
       SELECT id, $2, $3 FROM dataquest.dq_learners WHERE email=$1 RETURNING id, created_at`,
      [learnerEmail, user.email, note]
    );
    if (!result.rowCount) return NextResponse.json({ error: "Learner not found yet." }, { status: 404 });
    return NextResponse.json({ note: result.rows[0] });
  } catch {
    return NextResponse.json({ error: "Could not save mentor note." }, { status: 503 });
  }
}
