import { adminDb } from "@/lib/firebase/server";
import { NextResponse, NextRequest } from "next/server";
import fs from "fs";
import { join } from "path";

export const runtime = "nodejs";

export async function DELETE( _request: NextRequest, { params }: { params: Promise<{ id: string }> }){
    const { id } = await params;

    try{
        const docRef = adminDb.collection("components").doc(id);
        const docSnap = await docRef.get();
        
        if(!docSnap.exists) {
            console.warn(`コンポーネントが確認できませんでした(id=${id})`);
            return NextResponse.json({ success: true });
        }
        
        const component = docSnap.data();
        await docRef.delete(); // ← まずDB削除

        if(component && component.image){
            const fullPath = join(process.cwd(),'public',component.image);
            if(fs.existsSync(fullPath)) fs.unlinkSync(fullPath)
        }
        
        return NextResponse.json({ success: true });
    }catch(error){
        if(error instanceof Error){
            console.error(error.message);
        }
        return NextResponse.json(
            { error: "コンポーネント消去中にエラーが発生しました。" },
            { status: 500 }
        );
    }
}

export async function PATCH(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
    const component = await req.json();
    const { id } = await params;

    try {
        const docRef = adminDb.collection("components").doc(id);
        await docRef.update({
            name: component.name,
            category: component.category,
            description: component.description ?? null,
            code: component.code,
            style: component.style,
            image: component.image ?? null
        });
        return NextResponse.json({ success: true });
    } catch (error) {
        if(error instanceof Error){
            console.error(error.message);
        }
        return NextResponse.json(
            { error: "コンポーネント編集にエラーが発生しました。" },
            { status: 500 }
        );
    }
}