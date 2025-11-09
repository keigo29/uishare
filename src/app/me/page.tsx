import { getServerSession } from "next-auth"; // v4: これを使う
import { authOptions } from "@/lib/auth";     // さっき定義したOptions
import { redirect } from "next/navigation";
import { db } from "@/lib/db";
import Card from "@/components/molecules/Card/card";
import Container from "@/components/layout/Container/container";
import Title from "@/components/atoms/title/title";


export default async function page() {
    const session = await getServerSession(authOptions);
    const user = session?.user ?? null;
    if(!user){
        redirect("/api/auth/signin")
    }
    // ③ users.id の確定（session.user.id を優先。無ければ email → id 解決）
    let userId = (user as any).id as number | undefined;
    if(!userId && user.email){
        const stmt = db.prepare('SELECT id FROM users WHERE email =?')
        const result = stmt.get(session.user.email)
        userId = result?.id ?? undefined;
    }
     // ④ それでも取得できなければサインインへ（初回直後の同期ズレ対策）
  if (!userId) redirect("/api/auth/signin");

  // ⑤ プロフィール情報を必要な列だけ取得
  const profile = db
    .prepare("SELECT id, name, email, image, created_at FROM users WHERE id = ?")
    .get(userId) as
    | { id: number; name: string | null; email: string; image?: string | null; created_at?: string }
    | undefined;
    if(! profile){return}

  const components = db.prepare('SELECT id, name, category, image, created_at, user_id FROM components WHERE user_id = ? ORDER BY datetime(created_at) DESC').all(userId);

  return (
    <div>
        <Container>
                <Title label={profile?.name ? profile.name : "No Name"} /> 
                <img
                    src={profile?.image ?? "/avatar.svg"}
                    alt={profile?.name ?? "user"}
                    width={124}
                    height={124}
                />
                <p>{profile?.email ?? "-"}</p>
                <p>登録日: {profile?.created_at ?? "-"}</p>
                <h2>My Components</h2>
                <Container flex>
                {components.map((component) => (
                    <Card
                    key={component.id}
                    id={component.id}
                    name={component.name}
                    imageUrl={component.image}
                    category={component.category}
                    description={component.description}
                    code={component.code} // ← ココ！
                    style={component.style} // ← ココ！
                    />
                ))}
              </Container>
        </Container>
    </div>
  )
}

