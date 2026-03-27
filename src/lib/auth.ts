// src/lib/auth.ts
// ───────────────────────────────────────────────────────────────
// 目的: NextAuth(v4) の設定(Options)を定義してエクスポートする。
//       ルートハンドラ側(app/api/auth/[...nextauth]/route.ts)で利用する。
// ポイント:
//  - セッションはJWT方式に統一（App Routerとの相性◎）
//  - GitHubログイン時に users を email 基準でUPSERT(Firestore)
//  - JWTに users.id (ここではemail) を埋め込み → session.user.id として使えるようにする
//  - GitHubでメール非公開のユーザーは今回は拒否（設計を明確化）
// 前提:
//  - DB: Firestore（/lib/firebase/server）
//  - usersコレクションのドキュメントIDにemailを使用
// ───────────────────────────────────────────────────────────────

import type { NextAuthOptions } from "next-auth";
import GitHubProvider from "next-auth/providers/github";
import { adminDb } from "@/lib/firebase/server";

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
    // ① ログイン時: usersコレクションを email 基準でUPSERT
    async signIn({ user }) {
      try {
        // GitHubがメール非公開のケースを明示的に拒否
        if (!user.email) return false;

        // emailをドキュメントIDとしてUPSERT（set merge: true）
        await adminDb.collection("users").doc(user.email).set(
          {
            name: user.name ?? null,
            email: user.email,
            image: user.image ?? null,
            updatedAt: new Date().toISOString(),
          },
          { merge: true }
        );

        return true;
      } catch (e) {
        console.error("signIn error:", e);
        return false; // 拒否するとNextAuthのエラーページへ
      }
    },

    // ② JWT生成/更新時: usersのID(ここではemail)を token.userId に詰める
    async jwt({ token, user }) {
      try {
        // 初回サインイン時は user.email、以降は token.email から解決
        const email = (user?.email ?? token.email) as string | undefined;
        if (email) {
          // FirestoreのusersコレクションはemailをIDとしているためそのまま使用
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
          (token as any).userId = email;
        }
      } catch (e) {
        console.error("jwt callback error:", e);
      }
      return token;
    },

    // ③ セッション作成時: token.userId を session.user.id へコピー
    async session({ session, token }) {
      if (session.user) {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        (session.user as any).id = (token as any).userId as string | undefined;
      }
      return session;
    },
  },

  // 署名用シークレット（必須）
  secret: process.env.NEXTAUTH_SECRET,
};