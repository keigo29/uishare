import React from 'react'
import Title from '@/components/atoms/title/title'
import Description from '@/components/atoms/description/descrioption'
import styles from './card.module.scss'
import Link from 'next/link'

type CardProps = {
    id: string;
    name: string;
    category: string;
    description: string;
    code: string;
    style: string;
    imageUrl: string;
  };
  

export default function Card({ id, name, description, imageUrl}: Omit<CardProps, 'code' | 'style'>) {

  return (
    <Link className={styles.card} href={`/parts/${id}`}>
        <div className={styles.img}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        {imageUrl ?   <img src={imageUrl} alt={name} /> : <img src='/uploads/ui.png' alt="デフォルト画像" />}
        </div>
        <Title as='h3' label={name}/>
        <Description label={description} />
        {/* <Code code={code} />
        <Code code={style} /> */}
    </Link>
  )
}
