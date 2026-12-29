"use client";

import React, { useId } from "react";
import { SearchIcon } from "./Icons";
import styles from "./SearchBar.module.css";

interface SearchBarProps {
  value: string;
  onChange: (value: string) => void;
  onSubmit: (value: string) => void;
  label: string;
  placeholder: string;
  buttonLabel: string;
  size?: "default" | "large";
}

export function SearchBar({
  value,
  onChange,
  onSubmit,
  label,
  placeholder,
  buttonLabel,
  size = "default",
}: SearchBarProps) {
  const inputId = useId();

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSubmit(value);
  };

  return (
    <form
      onSubmit={handleSubmit}
      className={`${styles.form} ${size === "large" ? styles.large : ""}`}
      role="search"
    >
      <label htmlFor={inputId} className="sr-only">
        {label}
      </label>
      <div className={styles.inputWrap}>
        <span className={styles.icon} aria-hidden="true">
          <SearchIcon />
        </span>
        <input
          id={inputId}
          type="search"
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          className={styles.input}
          autoComplete="off"
        />
      </div>
      <button type="submit" className={styles.submitButton}>
        {buttonLabel}
      </button>
    </form>
  );
}
