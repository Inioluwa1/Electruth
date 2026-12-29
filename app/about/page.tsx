import { Button } from "@/components/Button";
import { OriginBadge } from "@/components/OriginBadge";
import { ABOUT_STRINGS, ORIGIN_DESCRIPTIONS } from "@/lib/strings";
import type { OriginState } from "@/lib/types";
import styles from "./page.module.css";

export const metadata = {
  title: "About",
  description:
    "Learn how ElectTruth NG works, how to read origin badges, how we stay fair, and who maintains this civic record.",
};

const ORIGIN_ORDER: OriginState[] = [
  "official-record",
  "self-declared",
  "campaign-claim",
  "disputed",
  "retracted",
];

export default function AboutPage() {
  return (
    <div className={`container ${styles.page}`}>
      <header className={styles.header}>
        <h1 className={styles.title}>{ABOUT_STRINGS.title}</h1>
        <p className={styles.subtitle}>{ABOUT_STRINGS.subtitle}</p>
      </header>

      {ABOUT_STRINGS.sections.slice(0, 2).map((section) => (
        <section key={section.id} className={styles.section}>
          <h2 className={styles.sectionHeading}>{section.heading}</h2>
          <p className={styles.body}>{section.body}</p>
        </section>
      ))}

      <section className={styles.section}>
        <h2 className={styles.sectionHeading}>
          {ABOUT_STRINGS.originLegendHeading}
        </h2>
        <p className={styles.body}>{ABOUT_STRINGS.originLegendIntro}</p>
        <ul className={styles.legendList}>
          {ORIGIN_ORDER.map((state) => (
            <li key={state} className={styles.legendItem}>
              <span className={styles.legendBadgeCol}>
                <OriginBadge state={state} />
              </span>
              <span className={styles.legendDesc}>
                {ORIGIN_DESCRIPTIONS[state]}
              </span>
            </li>
          ))}
        </ul>
      </section>

      {ABOUT_STRINGS.sections.slice(2).map((section) => (
        <section key={section.id} className={styles.section}>
          <h2 className={styles.sectionHeading}>{section.heading}</h2>
          <p className={styles.body}>{section.body}</p>
          {section.id === "submit-correction" ? (
            <div className={styles.actionRow}>
              <Button href="/corrections" variant="primary">
                Submit a correction
              </Button>
            </div>
          ) : null}
        </section>
      ))}

      <section className={styles.section}>
        <h2 className={styles.sectionHeading}>
          {ABOUT_STRINGS.contactsHeading}
        </h2>
        <p className={styles.body}>{ABOUT_STRINGS.contactsBody}</p>
      </section>
    </div>
  );
}
