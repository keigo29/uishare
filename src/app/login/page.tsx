'use client';
import React from 'react'
import styles from './page.module.scss'
import Title from '@/components/atoms/title/title'
import { signIn, signOut } from "next-auth/react";

export default function page() {
  return (
   
    <section>
      <Title label='ログイン/新規登録' />
    {/* ② GitHubログインボタン */}
    <button onClick={() => signIn('github')}>GitHubでログイン</button>
    <br/>
    {/* ③ ログアウトボタン */}
    <button onClick={() => signOut()}>ログアウト</button>
  </section>
  )
}
