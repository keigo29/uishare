import { NextResponse } from "next/server";
import { db } from '@/lib/db'

export const runtime = 'nodejs';


export async function GET() {
    const stmt = db.prepare(
        "SELECT * FROM users ORDER BY created_at DESC"
    );
    const users = stmt.all() ;
    return NextResponse.json(users);
}