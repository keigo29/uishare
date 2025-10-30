// NextResponse(API RoutesやRoute Handlersのレスポンスを構築するために使用される、HTTPレスポンスを生成するためのオブジェクト) をインポート
import fs from "fs";
import { NextResponse, NextRequest } from "next/server";
// db.ts から接続を読み込む
// POST関数を定義
// 1. req.json() で送信データを取得

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
    const formData = await req.formData();
    const file = formData.get("file") as File;

    if (!file) return NextResponse.json({ error: "No file uploaded" }, { status: 400 });

    const bytes = await file.arrayBuffer();
    const buffer = Buffer.from(bytes);

    const fileName = `${Date.now()}-${file.name}`;
    const path = `public/uploads/${fileName}`;
    fs.writeFileSync(path,buffer)

    return NextResponse.json({ url: `/uploads/${fileName}` });

}
