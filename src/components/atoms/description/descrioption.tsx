import React from 'react'
import styles from './descrioption.module.scss'

type LabelProps = {
    label: string;
  };
  

export default function Descrioption({label} : LabelProps) {
  return (
    <div className={styles.descrioption}>
      {label}
    </div>
  )
}
