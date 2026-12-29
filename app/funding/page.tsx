import { PLACEHOLDER_PAGES } from "@/lib/strings";
import styles from "./page.module.css";

export const metadata = {
  title: PLACEHOLDER_PAGES.funding.title,
  description: PLACEHOLDER_PAGES.funding.subtitle,
};

export default function FundingPage() {
  return (
    <div className={`container ${styles.page}`}>
      <h1 className={styles.title}>{PLACEHOLDER_PAGES.funding.title}</h1>
      <p className={styles.subtitle}>{PLACEHOLDER_PAGES.funding.subtitle}</p>
      <div className={styles.card}>
        <p>{PLACEHOLDER_PAGES.funding.body}</p>
      </div>
    </div>
  );
}
