// /app/parts/[id]/page.tsx
// - params.id を受け取り DBから1件取得
// - 該当データがなければ notFound() を返す
import { db } from "@/lib/db";


import React from "react";
import PageTitle from "@/components/atoms/title/title";
import Container from "@/components/layout/Container/container";
import styles from './page.module.scss'
import { notFound } from "next/navigation";
import Descrioption from "@/components/atoms/description/descrioption";
import Code from "@/components/atoms/code/code";
import Title from "@/components/atoms/title/title";


export default async function partsDetail({ params }: { params: Promise<{ id: string }> }) {
    const {id} = await params;
    const stmt =   db.prepare("SELECT * FROM components WHERE id = ?");
    const component =  stmt.get(id);
    
    if(!component)return notFound();

  return (
    <div className={`Inner ${styles.partsDetail}`}>
        <Container flex>
        <div className={styles.left}>
        <div className={styles.TitleSection}>
            <PageTitle label={component.name} />
            </div>
            <div className={styles.img}>

            {component.image ?   <img src={component.image} /> : <img src='/uploads/ui.png' />}
            </div>
            <Descrioption label={component.description} />
            <div className={styles.TitleSection}>

            </div>
        </div>
        <div className={styles.right}>
        <div className={styles.section}>
            <Code code={component.code} codeType="HTML"/>
        </div>
        <div className={styles.section}>
           <Code code={component.style} codeType="css"/>
        </div>
        </div>
            
        </Container>
      
    </div>
  )
}
