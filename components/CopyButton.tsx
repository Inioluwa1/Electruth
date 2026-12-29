"use client";

import { useState } from "react";
import { copyTextToClipboard } from "@/lib/clipboard";
import { CheckIcon, CopyIcon } from "./Icons";
import styles from "./CopyButton.module.css";

interface CopyButtonProps {
  text: string;
  label: string;
  copiedLabel: string;
}

export function CopyButton({ text, label, copiedLabel }: CopyButtonProps) {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    const ok = await copyTextToClipboard(text);
    if (ok) {
      setCopied(true);
      setTimeout(() => {
        setCopied(false);
      }, 2200);
    }
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={`${styles.button} ${copied ? styles.copied : ""}`}
      aria-live="polite"
    >
      {copied ? <CheckIcon /> : <CopyIcon />}
      <span>{copied ? copiedLabel : label}</span>
    </button>
  );
}
