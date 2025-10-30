import React from 'react'
import styles from './title.module.scss'

type TitleProps = {
    label: string;
    as?: "h1" | "h2" | "h3" | "h4" | "h5" | "h6"; // optionalでOK
  };
  
  export default function Title({ label, as: Tag = "h1" }: TitleProps) {
    return <Tag className={styles.PageTitle}>{label}</Tag>;
  }
  
  