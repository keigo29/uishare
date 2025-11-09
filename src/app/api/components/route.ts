// NextResponse(API RoutesやRoute Handlersのレスポンスを構築するために使用される、HTTPレスポンスを生成するためのオブジェクト) をインポート
import { NextResponse, NextRequest } from "next/server";
import { db } from "@/lib/db";
import { redirect } from "next/navigation";

import { getServerSession } from "next-auth";           
import { authOptions } from "@/lib/auth";              

export const runtime = "nodejs";
type ComponentData = {
    id: number;
    name: string;
    category: string;
    description: string;
    code: string;
    style: string;
    image: string;
    created_at: string;
    user_id: string;
};

type ComponentInput = {
    name: string;
    category: string;
    description?: string;
    code: string;
    style: string;
    image: string;
};

export async function POST(req: NextRequest) {
    const session = await getServerSession(authOptions);
    const user = session?.user ?? null;
    if(!user){
        return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    // ③ users.id の確定（session.user.id を優先。無ければ email → id 解決）
    let user_id = (user as any).id as number | undefined;
    if(!user_id && user.email){
        const stmt = db.prepare('SELECT id FROM users WHERE email =?')
        const result = stmt.get(session.user.email)
        user_id = result?.id ?? undefined;
    }
     // ④ それでも取得できなければサインインへ（初回直後の同期ズレ対策）
  if (!user_id) redirect("/api/auth/signin");
    // ComponentInput 型を定義
    const { name, category, description, code, style, image }: ComponentInput =
        await req.json();

    if (!name || !code) {
        return NextResponse.json(
            { error: "必須項目を入力してください" },
            { status: 400 }
        );
    }

    try {
        const stmt = db.prepare(
            "INSERT INTO components(name, category, description, code, style, image, user_id) VALUES (?,?,?,?,?,?,?)"
        );
        const result = stmt.run(name, category, description, code, style, image, user_id);
        return NextResponse.json({ success: true, id: result.lastInsertRowid });
    } catch (error) {
        if (error instanceof Error) {
            console.error(error.message);
        }
        return NextResponse.json(
            { error: "コンポーネント登録中にエラーが発生しました。" },
            { status: 500 }
        );
    }
}

export async function GET() {
    const stmt = db.prepare(
        "SELECT * FROM components ORDER BY created_at DESC"
    );
    const components = stmt.all() as ComponentData[];
    return NextResponse.json(components);
}