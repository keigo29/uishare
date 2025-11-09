// src/lib/auth.ts
// ───────────────────────────────────────────────────────────────
// 目的: NextAuth(v4) の設定(Options)を定義してエクスポートする。
//       ルートハンドラ側(app/api/auth/[...nextauth]/route.ts)で利用する。
// ポイント:
//  - セッションはJWT方式に統一（App Routerとの相性◎）
//  - GitHubログイン時に users を email 基準でUPSERT
//  - JWTに users.id を埋め込み → session.user.id として使えるようにする
//  - GitHubでメール非公開のユーザーは今回は拒否（設計を明確化）
// 前提:
//  - DB: better-sqlite3（/lib/db）
//  - users.email は UNIQUE（インデックスor制約が必要）
// ───────────────────────────────────────────────────────────────

import type { NextAuthOptions } from "next-auth";
import GitHubProvider from "next-auth/providers/github";
import { db } from "@/lib/db";

export const authOptions: NextAuthOptions = {
  // JWT戦略に固定（サーバレス/Route Handlerで扱いやすい）
  session: { strategy: "jwt" },
  // GitHubプロバイダの設定（環境変数必須）
  providers: [
    GitHubProvider({
      clientId: process.env.GITHUB_ID!,
      clientSecret: process.env.GITHUB_SECRET!,
    }),
  ],
  callbacks: {
    // ① ログイン時: usersテーブルを email 基準でUPSERT
    async signIn({ user }) {
      try {
        // GitHubがメール非公開のケースを明示的に拒否
        if (!user.email) return false;

        // email一意を前提にUPSERT（INSERT or UPDATE）
        db.prepare(`
          INSERT INTO users(name, email, image)
          VALUES(?,?,?)
          ON CONFLICT(email)
          DO UPDATE SET
            name  = excluded.name,
            image = excluded.image
        `).run(user.name ?? null, user.email, user.image ?? null);

        return true;
      } catch (e) {
        console.error("signIn error:", e);
        return false; // 拒否するとNextAuthのエラーページへ
      }
    },

    // ② JWT生成/更新時: users.id を token.userId に詰める
    async jwt({ token, user }) {
      try {
        // 初回サインイン時は user.email、以降は token.email から解決
        const email = (user?.email ?? token.email) as string | undefined;
        if (email) {
          const row = db
            .prepare("SELECT id FROM users WHERE email = ?")
            .get(email) as { id: number } | undefined;

          if (row?.id) {
            // token は自由拡張OKだが型的には any キャストが安全
            (token as any).userId = row.id;
          }
        }
      } catch (e) {
        console.error("jwt callback error:", e);
      }
      return token;
    },

    // ③ セッション作成時: token.userId を session.user.id へコピー
    async session({ session, token }) {
      if (session.user) {
        (session.user as any).id = (token as any).userId as number | undefined;
      }
      return session;
    },
  },

  // 署名用シークレット（必須）
  secret: process.env.NEXTAUTH_SECRET,
};