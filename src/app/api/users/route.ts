import { NextResponse } from "next/server";
import { adminDb } from '@/lib/firebase/server'

export const runtime = 'nodejs';


export async function GET() {
    try {
        const snapshot = await adminDb.collection("users").orderBy("updatedAt", "desc").get();
        const users = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        return NextResponse.json(users);
    } catch (error) {
        console.error("GET users error:", error);
        return NextResponse.json(
            { error: "ユーザー取得中にエラーが発生しました。" },
            { status: 500 }
        );
    }
}