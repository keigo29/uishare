import React from 'react'
import Image from 'next/image'
import Code from '@/components/atoms/code/code'
import Title from '@/components/atoms/title/title'
import Description from '@/components/atoms/description/descrioption'
import styles from './card.module.scss'
import Link from 'next/link'

type CardProps = {
    id: number;
    name: string;
    category: string;
    description: string;
    code: string;
    style: string;
    imageUrl: string;
  };
  

export default function Card({ id, name, description, code, style, imageUrl}: CardProps) {

  return (
    <Link className={styles.card} href={`/parts/${id}`}>
        <div className={styles.img}>

        {imageUrl ?   <img src={imageUrl} /> : <img src='/uploads/ui.png' />}
        </div>
        <Title as='h3' label={name}/>
        <Description label={description} />
        {/* <Code code={code} />
        <Code code={style} /> */}
    </Link>
  )
}
