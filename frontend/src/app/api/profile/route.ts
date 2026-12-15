import { NextResponse } from "next/server";
export async function POST(){return NextResponse.json({error:"Use the secure sign-in flow."},{status:410})}
