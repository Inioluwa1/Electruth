"use client";

import { buildWhatsAppShareUrl } from "@/lib/candidates";
import { ShareIcon } from "./Icons";
import styles from "./ShareButton.module.css";

interface ShareButtonProps {
  text: string;
  url: string;
  label: string;
}

export function ShareButton({ text, url, label }: ShareButtonProps) {
  const shareHref = buildWhatsAppShareUrl(text, url);

  return (
    <a
      href={shareHref}
      target="_blank"
      rel="noopener noreferrer"
      className={styles.link}
    >
      <ShareIcon />
      <span>{label}</span>
    </a>
  );
}
