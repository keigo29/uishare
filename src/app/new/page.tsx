"use client";

import React, {useState } from "react";
import PageTitle from "@/components/atoms/title/title";
import styles from "./page.module.scss";
import Container from "@/components/layout/Container/container";
import { useRouter } from "next/navigation";


type FormData = {
    name: string;
    category: string;
    description: string;
    code: string;
    style: string;
    image: string;
};

export default function New() {
    const [formData, setFormData] = useState({
        name: "",
        category: "",
        description: "",
        code: "",
        style: "",
        image: null as File | null,
    });
    const [preview,setPreview] = useState('');

    const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>)=>{
        if (!e.target.files) return;
        const file = e.target.files[0]
        if (!file) {
            return
          }
      
        setFormData(prev => ({ ...prev, image: file }))
        const url=URL.createObjectURL(file);
        setPreview(url)
    }

    // formタグのonSubmitイベント型」
    const handleChange = (
        e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
    ) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev, // いままで入力した内容をそのまま残して
            [name]: value, // 今入力したフィールドだけ上書きする
        }));
    };

    const router = useRouter(); //useRouterフックを定義し

    const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
        e.preventDefault();
        const data = new FormData();
        

            data.append("name", formData.name);
            data.append("category", formData.category);
            data.append("description", formData.description);
            data.append("code", formData.code);
            data.append("style", formData.style);
            if (formData.image) data.append("file", formData.image);

            const uploadRes = await fetch('/api/upload', { method: "POST", body: data});
            const {url} = await uploadRes.json();

        const response = await fetch("/api/components", {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ ...formData, image: url }),
        });
        const result = await response.json();
        console.log(result); // Handle response (success or error message)
        if (response.ok) {
            setFormData({
                name: "",
                category: "",
                description: "",
                code: "",
                style: "",
                image: null as File | null,
            });

            alert("UIの正常に投稿できました。");
               
                router.push("/parts")


        }
    };

    return (
        <section>
            <div className="Inner">
                <PageTitle label="投稿" />
                <Container>
                <form className={styles.form} action="POST" onSubmit={handleSubmit}>
                    <div  className={styles.form__label}>
               
                        <span>プレビュー/スクリーンショット</span>
                        {preview ?   <img src={preview} /> : <> </>}
                        <input
                            name="image"
                            // text ステートが持っている入力中テキストの値を value として表示

                            // onChange イベント（＝入力テキストの変化）を text ステートに反映する
                            onChange={handleImageChange}
                            type="file"
                            placeholder="ボタン"
                        />
                    </div>
                    <div className={styles.form__label}>

                        <span>UI名</span>
                        <input
                            name="name"
                            // text ステートが持っている入力中テキストの値を value として表示
                            value={formData.name}
                            // onChange イベント（＝入力テキストの変化）を text ステートに反映する
                            onChange={handleChange}
                            type="text"
                        />
                    </div>
               
                    <div  className={styles.form__label}>
                        <span>カテゴリ</span>
                        <input
                            name="category"
                            // text ステートが持っている入力中テキストの値を value として表示
                            value={formData.category}
                            // onChange イベント（＝入力テキストの変化）を text ステートに反映する
                            onChange={handleChange}
                            type="text"
                        />
                    </div>
                    <div  className={styles.form__label}>
                        <span>説明</span>
                        <input
                            name="description"
                            // text ステートが持っている入力中テキストの値を value として表示
                            value={formData.description}
                            // onChange イベント（＝入力テキストの変化）を text ステートに反映する
                            onChange={handleChange}
                            type="text"
                        />
                    </div>

                    <div className={styles.new__label}>
                        <span>HTML/JSX</span>
                        <textarea
                            value={formData.code}
                            onChange={handleChange}
                            name="code"
                            placeholder="<a 
                            href='https://abehiroshi.la.coocan.jp/'>
                            俳優のホームページ
                            </a>"
                            rows={10}
                        />
                    </div>
                    <div className={styles.new__label}>
                        <span>Style</span>
                        <textarea
                            value={formData.style}
                            onChange={handleChange}
                            name="style"
                            placeholder="a{
    text-decoration: none;

}"
                            rows={10}
                        />
                    </div>

                    <input type="submit" value="投稿する" className='inputButton' />
                </form>
                </Container>
            </div>
        </section>
    );
}
