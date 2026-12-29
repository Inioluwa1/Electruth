"use client";

import { Button } from "@/components/Button";
import { ERROR_STRINGS } from "@/lib/strings";
import styles from "./error.module.css";

interface ErrorPageProps {
  reset?: () => void;
}

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <div className={`container ${styles.wrapper}`}>
      <div className={styles.card} role="alert">
        <h1 className={styles.title}>{ERROR_STRINGS.errorTitle}</h1>
        <p className={styles.body}>{ERROR_STRINGS.errorBody}</p>
        <div className={styles.actions}>
          {reset ? (
            <Button variant="primary" onClick={reset}>
              {ERROR_STRINGS.errorRetry}
            </Button>
          ) : null}
          <Button href="/" variant="secondary">
            {ERROR_STRINGS.errorHome}
          </Button>
        </div>
      </div>
    </div>
  );
}
