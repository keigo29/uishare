import { NextResponse, NextRequest } from "next/server";
import { adminDb } from "@/lib/firebase/server";
import { redirect } from "next/navigation";

import { getServerSession } from "next-auth";           
import { authOptions } from "@/lib/auth";              

export const runtime = "nodejs";

type ComponentData = {
    id: string; // Changed from number to string for Firestore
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

    // users.id (Firestoreではemail)
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    let user_id = (user as any).id as string | undefined;
    if(!user_id && user.email){
        user_id = user.email;
    }
    
    if (!user_id) redirect("/api/auth/signin");

    const { name, category, description, code, style, image }: ComponentInput =
        await req.json();

    if (!name || !code) {
        return NextResponse.json(
            { error: "必須項目を入力してください" },
            { status: 400 }
        );
    }

    try {
        const componentsRef = adminDb.collection("components");
        const newDoc = await componentsRef.add({
            name,
            category,
            description: description ?? null,
            code,
            style,
            image: image ?? null,
            user_id,
            created_at: new Date().toISOString()
        });

        return NextResponse.json({ success: true, id: newDoc.id });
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
    try {
        const snapshot = await adminDb.collection("components")
            .orderBy("created_at", "desc")
            .get();
        
        const components: ComponentData[] = snapshot.docs.map(doc => {
            const data = doc.data();
            return {
                id: doc.id,
                name: data.name,
                category: data.category,
                description: data.description,
                code: data.code,
                style: data.style,
                image: data.image,
                created_at: data.created_at,
                user_id: data.user_id,
            };
        });
        
        return NextResponse.json(components);
    } catch (error) {
        console.error("GET components error:", error);
        return NextResponse.json(
            { error: "コンポーネント取得中にエラーが発生しました。" },
            { status: 500 }
        );
    }
}