import { Button } from "@/components/Button";
import { ERROR_STRINGS } from "@/lib/strings";
import styles from "./not-found.module.css";

export const metadata = {
  title: ERROR_STRINGS.notFoundTitle,
  description: ERROR_STRINGS.notFoundBody,
};

export default function NotFound() {
  return (
    <div className={`container ${styles.wrapper}`}>
      <div className={styles.card}>
        <span className={styles.code}>404</span>
        <h1 className={styles.title}>{ERROR_STRINGS.notFoundTitle}</h1>
        <p className={styles.body}>{ERROR_STRINGS.notFoundBody}</p>
        <div className={styles.actions}>
          <Button href="/" variant="primary">
            {ERROR_STRINGS.notFoundHome}
          </Button>
          <Button href="/candidates" variant="secondary">
            {ERROR_STRINGS.notFoundCandidates}
          </Button>
        </div>
      </div>
    </div>
  );
}
