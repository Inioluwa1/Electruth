"use client";

import React, { useId, useRef, useState } from "react";
import { formatFileSize } from "@/lib/corrections";
import { CORRECTION_STRINGS } from "@/lib/strings";
import { UploadIcon } from "./Icons";
import styles from "./FileDropzone.module.css";

interface FileDropzoneProps {
  file: File | null;
  onFileChange: (file: File | null) => void;
  hasError?: boolean;
}

export function FileDropzone({
  file,
  onFileChange,
  hasError = false,
}: FileDropzoneProps) {
  const inputId = useId();
  const inputRef = useRef<HTMLInputElement | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    setIsDragging(false);
    const dropped = event.dataTransfer.files?.[0] ?? null;
    if (dropped) {
      onFileChange(dropped);
    }
  };

  const handleDragOver = (event: React.DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    if (!isDragging) {
      setIsDragging(true);
    }
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleRemove = () => {
    onFileChange(null);
    if (inputRef.current) {
      inputRef.current.value = "";
    }
  };

  const classes = [
    styles.zone,
    isDragging ? styles.dragging : "",
    hasError ? styles.hasError : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      className={classes}
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
    >
      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept=".pdf,.png,.jpg,.jpeg,application/pdf,image/png,image/jpeg"
        className="sr-only"
        onChange={(event) => {
          const picked = event.target.files?.[0] ?? null;
          onFileChange(picked);
        }}
      />

      {file ? (
        <div className={styles.fileCard}>
          <div className={styles.fileMeta}>
            <p className={styles.fileName}>{file.name}</p>
            <p className={styles.fileSize}>{formatFileSize(file.size)}</p>
          </div>
          <button
            type="button"
            className={styles.removeButton}
            onClick={handleRemove}
          >
            {CORRECTION_STRINGS.dropzoneRemove}
          </button>
        </div>
      ) : (
        <>
          <span className={styles.icon} aria-hidden="true">
            <UploadIcon />
          </span>
          <p className={styles.prompt}>{CORRECTION_STRINGS.dropzonePrompt}</p>
          <p className={styles.hint}>{CORRECTION_STRINGS.dropzoneHint}</p>
          <label htmlFor={inputId} className={styles.chooseButton}>
            {CORRECTION_STRINGS.dropzoneChoose}
          </label>
        </>
      )}
    </div>
  );
}
