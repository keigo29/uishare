// NextResponse(API RoutesやRoute Handlersのレスポンスを構築するために使用される、HTTPレスポンスを生成するためのオブジェクト) をインポート
import { NextResponse, NextRequest } from "next/server";
// db.ts から接続を読み込む
import { db } from "@/lib/db";
// POST関数を定義
// 1. req.json() で送信データを取得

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
            "INSERT INTO components(name, category, description, code, style, image) VALUES (?,?,?,?,?,?)"
        );
        const result = stmt.run(name, category, description, code, style, image);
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
