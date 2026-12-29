"use client";

import { Link } from "@/lib/navigation";
import { HOME_STRINGS } from "@/lib/strings";
import styles from "./PopularSearches.module.css";

interface PopularSearchesProps {
  items: string[];
  onSelect?: (term: string) => void;
}

export function PopularSearches({ items, onSelect }: PopularSearchesProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <div className={styles.row}>
      <span className={styles.label}>{HOME_STRINGS.popularSearchesLabel}</span>
      <ul className={styles.list}>
        {items.map((term) => (
          <li key={term}>
            {onSelect ? (
              <button
                type="button"
                className={styles.chip}
                onClick={() => onSelect(term)}
              >
                {term}
              </button>
            ) : (
              <Link
                href={`/candidates?q=${encodeURIComponent(term)}`}
                className={styles.chip}
              >
                {term}
              </Link>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
