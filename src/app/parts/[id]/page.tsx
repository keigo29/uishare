import { adminDb } from "@/lib/firebase/server";
import React from "react";
import PageTitle from "@/components/atoms/title/title";
import Container from "@/components/layout/Container/container";
import styles from './page.module.scss'
import { notFound } from "next/navigation";
import Descrioption from "@/components/atoms/description/descrioption";
import Code from "@/components/atoms/code/code";

export default async function partsDetail({ params }: { params: Promise<{ id: string }> }) {
    const {id} = await params;
    const docSnap = await adminDb.collection("components").doc(id).get();
    if(!docSnap.exists) return notFound();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const component = docSnap.data() as any;
  return (
    <div className={`Inner ${styles.partsDetail}`}>
        <Container flex>
        <div className={styles.left}>
        <div className={styles.TitleSection}>
            <PageTitle label={component.name} />
            </div>
            <div className={styles.img}>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            {component.image ? <img src={component.image} alt={component.name} /> : <img src='/uploads/ui.png' alt="デフォルトUI画像" />}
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
