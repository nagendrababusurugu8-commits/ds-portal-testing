import { NextRequest,NextResponse } from "next/server";
import { randomBytes } from "node:crypto";
import { pool } from "@/lib/db";
import { hashToken } from "@/lib/auth";
export const runtime="nodejs";
export async function POST(req:NextRequest){
  const body=await req.json();const email=String(body.email??"").trim().toLowerCase();const phone=String(body.phone??"").trim();
  if(!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email))return NextResponse.json({error:"Enter a valid email address."},{status:400});
  const generic={message:"If an account exists, password reset instructions will be sent to its email."};
  const user=await pool.query("SELECT id FROM dataquest.dq_learners WHERE email=$1 AND phone=$2",[email,phone]);if(!user.rowCount)return NextResponse.json(generic);
  const apiKey=process.env.RESEND_API_KEY;const from=process.env.MAIL_FROM;const origin=process.env.NEXT_PUBLIC_APP_URL;
  if(!apiKey||!from||!origin)return NextResponse.json({error:"Password reset email is not configured yet. Add the mail provider settings to the server environment."},{status:503});
  const token=randomBytes(32).toString("base64url");const digest=hashToken(token);
  await pool.query("INSERT INTO dataquest.dq_password_resets(token_hash,learner_id,expires_at) VALUES($1,$2,now()+interval '30 minutes') ON CONFLICT(token_hash) DO NOTHING",[digest,user.rows[0].id]);
  const link=`${origin.replace(/\/$/,"")}/reset-password?token=${encodeURIComponent(token)}`;
  const mail=await fetch("https://api.resend.com/emails",{method:"POST",headers:{Authorization:`Bearer ${apiKey}`,"Content-Type":"application/json"},body:JSON.stringify({from,to:[email],subject:"Reset your E-Learning Platform password",html:`<p>Use this one-time link to set a new password. It expires in 30 minutes.</p><p><a href="${link}">Set a new password</a></p><p>If you did not request this, ignore this email.</p>`})});
  if(!mail.ok){await pool.query("DELETE FROM dataquest.dq_password_resets WHERE token_hash=$1",[digest]);console.error("Reset email delivery failed",mail.status);return NextResponse.json({error:"Could not send reset email. Check the configured sender domain and mail API key."},{status:503});}
  return NextResponse.json(generic);
}
