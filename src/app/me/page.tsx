import { getServerSession } from "next-auth"; // v4: これを使う
import { authOptions } from "@/lib/auth";     // さっき定義したOptions
import { redirect } from "next/navigation";
import { adminDb } from "@/lib/firebase/server";
import Card from "@/components/molecules/Card/card";
import Container from "@/components/layout/Container/container";
import Title from "@/components/atoms/title/title";

export default async function page() {
    const session = await getServerSession(authOptions);
    const user = session?.user ?? null;
    if(!user){
        redirect("/api/auth/signin")
    }

    // users.id はFirestoreではemailを使用
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let userId = (user as any).id as string | undefined;
    if(!userId && user.email){
        userId = user.email;
    }
    if (!userId) redirect("/api/auth/signin");

    // プロフィール情報を取得
    const profileDoc = await adminDb.collection("users").doc(userId).get();
    if(!profileDoc.exists){return}
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const profile = profileDoc.data() as any;

    // コンポーネント取得
    const componentsSnapshot = await adminDb.collection("components")
        .where("user_id", "==", userId)
        .get();

    // 複合インデックス制約を回避するためメモリ内でソート
    const components = componentsSnapshot.docs
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        .map(doc => ({ id: doc.id, ...doc.data() } as any))
        .sort((a, b) => new Date(b.created_at).getTime() - new Date(a.created_at).getTime());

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
                <p>登録日: {profile?.updatedAt ?? "-"}</p>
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

