import React from 'react'
import styles from './container.module.scss'


type Props = {
  children: React.ReactNode;
  flex?: boolean; // ← 追加（省略時はfalse）
};

export default function Container({ children, flex = false }: Props) {
  return (
    <div
      className={`${styles.container} ${flex ? styles.flex : ""}`}
    >
      {children}
    </div>
  );
}
