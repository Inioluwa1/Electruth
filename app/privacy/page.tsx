import { PLACEHOLDER_PAGES } from "@/lib/strings";
import styles from "./page.module.css";

export const metadata = {
  title: PLACEHOLDER_PAGES.privacy.title,
  description: PLACEHOLDER_PAGES.privacy.subtitle,
};

export default function PrivacyPage() {
  return (
    <div className={`container ${styles.page}`}>
      <h1 className={styles.title}>{PLACEHOLDER_PAGES.privacy.title}</h1>
      <p className={styles.subtitle}>{PLACEHOLDER_PAGES.privacy.subtitle}</p>
      <div className={styles.card}>
        <p>{PLACEHOLDER_PAGES.privacy.body}</p>
      </div>
    </div>
  );
}
