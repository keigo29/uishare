import { db } from "@/lib/db";
import { NextResponse, NextRequest } from "next/server";
import fs from "fs";
import { join } from "path";



export const runtime = "nodejs";

export async function DELETE( _request, { params }){
        const id = params.id;

        try{
            const selectStmt= db.prepare("SELECT * FROM components WHERE id = ?");
            const component= selectStmt.get(id);

            const deleteStmt = db.prepare("DELETE FROM components WHERE id = ?");
            const result = deleteStmt.run(id); // ← まずDB削除


            if(!component){
                console.warn(`画像が確認できませんでした(id=${id})`)
            }else{
            const imagePath = component.image;
            if(imagePath){
                const fullPath = join(process.cwd(),'public',imagePath);
                if(fs.existsSync(fullPath)) fs.unlinkSync(fullPath)

            }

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

export async function PATCH(req, { params }) {
    const component = await req.json();
    const id =params.id
      const stmt = db.prepare(`
    UPDATE components
    SET
      name = ?,
      category = ?,
      description = ?,
      code = ?,
      style = ?,
      image = ?
    WHERE id = ?
  `);


 
    try {
        const result = stmt.run(
            component.name,
            component.category,
            component.description,
            component.code,
            component.style,
            component.image,
            id
          );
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