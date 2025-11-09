// src/app/api/auth/[...nextauth]/route.ts
// ───────────────────────────────────────────────────────────────
// 目的: NextAuth(v4) のルートハンドラを App Router 形式で公開。
// ポイント: v4では "NextAuth(authOptions)" を GET/POST に割り当てる。
// ───────────────────────────────────────────────────────────────
import NextAuth from "next-auth";
import { authOptions } from "@/lib/auth";

// Next.js(App Router) 向けのエクスポート方法（v4の定石）
export const GET = NextAuth(authOptions);
export const POST = NextAuth(authOptions);