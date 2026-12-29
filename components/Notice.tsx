import React from "react";
import { AlertIcon, ShieldIcon } from "./Icons";
import styles from "./Notice.module.css";

interface NoticeProps {
  tone?: "info" | "warning" | "danger";
  title?: string;
  children: React.ReactNode;
}

export function Notice({ tone = "info", title, children }: NoticeProps) {
  return (
    <div
      className={`${styles.notice} ${styles[tone]}`}
      role={tone === "danger" ? "alert" : "note"}
    >
      <span className={styles.iconWrap} aria-hidden="true">
        {tone === "info" ? <ShieldIcon /> : <AlertIcon />}
      </span>
      <div className={styles.content}>
        {title ? <p className={styles.title}>{title}</p> : null}
        <div className={styles.body}>{children}</div>
      </div>
    </div>
  );
}
