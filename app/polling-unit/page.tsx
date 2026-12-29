import { Button } from "@/components/Button";
import { ExternalLinkIcon } from "@/components/Icons";
import { Notice } from "@/components/Notice";
import { formatRecordDate } from "@/lib/candidates";
import { INEC_LINKS, KEY_DATES, VOTER_CHECKLIST_ITEMS } from "@/lib/inec";
import { POLLING_UNIT_STRINGS, SITE_STRINGS } from "@/lib/strings";
import styles from "./page.module.css";

export const metadata = {
  title: "Polling Unit Guide",
  description:
    "Check your voter registration and locate your polling unit using INEC's official tools.",
};

export default function PollingUnitPage() {
  return (
    <div className={`container ${styles.page}`}>
      <header className={styles.header}>
        <h1 className={styles.title}>{POLLING_UNIT_STRINGS.title}</h1>
        <p className={styles.subtitle}>{POLLING_UNIT_STRINGS.subtitle}</p>
      </header>

      <div className={styles.noticeWrap}>
        <Notice tone="warning" title={POLLING_UNIT_STRINGS.noticeTitle}>
          {POLLING_UNIT_STRINGS.noticeBody}
        </Notice>
      </div>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>
          {POLLING_UNIT_STRINGS.stepsHeading}
        </h2>
        <ol className={styles.stepsList}>
          <li className={styles.stepCard}>
            <span className={styles.stepNumber}>1</span>
            <h3 className={styles.stepTitle}>
              {POLLING_UNIT_STRINGS.step1Title}
            </h3>
            <p className={styles.stepBody}>{POLLING_UNIT_STRINGS.step1Body}</p>
            <Button
              href={INEC_LINKS.registrationCheck}
              variant="primary"
              external
              className={styles.stepAction}
              ariaLabel={`${POLLING_UNIT_STRINGS.step1Action} ${SITE_STRINGS.externalLinkHint}`}
            >
              <span>{POLLING_UNIT_STRINGS.step1Action}</span>
              <ExternalLinkIcon />
            </Button>
          </li>

          <li className={styles.stepCard}>
            <span className={styles.stepNumber}>2</span>
            <h3 className={styles.stepTitle}>
              {POLLING_UNIT_STRINGS.step2Title}
            </h3>
            <p className={styles.stepBody}>{POLLING_UNIT_STRINGS.step2Body}</p>
            <Button
              href={INEC_LINKS.pollingUnitLocator}
              variant="primary"
              external
              className={styles.stepAction}
              ariaLabel={`${POLLING_UNIT_STRINGS.step2Action} ${SITE_STRINGS.externalLinkHint}`}
            >
              <span>{POLLING_UNIT_STRINGS.step2Action}</span>
              <ExternalLinkIcon />
            </Button>
          </li>

          <li className={styles.stepCard}>
            <span className={styles.stepNumber}>3</span>
            <h3 className={styles.stepTitle}>
              {POLLING_UNIT_STRINGS.step3Title}
            </h3>
            <p className={styles.stepBody}>{POLLING_UNIT_STRINGS.step3Body}</p>
            <Button
              href="#voter-checklist"
              variant="secondary"
              className={styles.stepAction}
            >
              {POLLING_UNIT_STRINGS.step3Action}
            </Button>
          </li>
        </ol>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>
          {POLLING_UNIT_STRINGS.toolsHeading}
        </h2>
        <div className={styles.toolsGrid}>
          <article className={styles.toolCard}>
            <h3 className={styles.toolTitle}>
              {POLLING_UNIT_STRINGS.tool1Title}
            </h3>
            <p className={styles.toolBody}>{POLLING_UNIT_STRINGS.tool1Body}</p>
            <Button
              href={INEC_LINKS.registrationCheck}
              variant="secondary"
              external
              ariaLabel={`${POLLING_UNIT_STRINGS.tool1Title} ${SITE_STRINGS.externalLinkHint}`}
            >
              <span>{POLLING_UNIT_STRINGS.openTool}</span>
              <ExternalLinkIcon />
            </Button>
          </article>

          <article className={styles.toolCard}>
            <h3 className={styles.toolTitle}>
              {POLLING_UNIT_STRINGS.tool2Title}
            </h3>
            <p className={styles.toolBody}>{POLLING_UNIT_STRINGS.tool2Body}</p>
            <Button
              href={INEC_LINKS.pollingUnitLocator}
              variant="secondary"
              external
              ariaLabel={`${POLLING_UNIT_STRINGS.tool2Title} ${SITE_STRINGS.externalLinkHint}`}
            >
              <span>{POLLING_UNIT_STRINGS.openTool}</span>
              <ExternalLinkIcon />
            </Button>
          </article>
        </div>
      </section>

      <section className={styles.section}>
        <h2 className={styles.sectionTitle}>
          {POLLING_UNIT_STRINGS.datesHeading}
        </h2>
        <ul className={styles.listCard}>
          {KEY_DATES.map((item) => (
            <li key={item.id} className={styles.checkRow}>
              <h3 className={styles.checkTitle}>{item.title}</h3>
              <p className={styles.checkDetail}>{item.detail}</p>
              <p className={styles.checkMeta}>
                Source:{" "}
                <a
                  href={item.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.checkSourceLink}
                >
                  {item.sourceLabel}
                </a>{" "}
                · {SITE_STRINGS.asOfPrefix} {formatRecordDate(item.asOf)}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <section id="voter-checklist" className={styles.section}>
        <h2 className={styles.sectionTitle}>
          {POLLING_UNIT_STRINGS.checklistHeading}
        </h2>
        <ul className={styles.listCard}>
          {VOTER_CHECKLIST_ITEMS.map((item) => (
            <li key={item.id} className={styles.checkRow}>
              <h3 className={styles.checkTitle}>{item.title}</h3>
              <p className={styles.checkDetail}>{item.detail}</p>
              <p className={styles.checkMeta}>
                Source:{" "}
                <a
                  href={item.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.checkSourceLink}
                >
                  {item.sourceLabel}
                </a>{" "}
                · {SITE_STRINGS.asOfPrefix} {formatRecordDate(item.asOf)}
              </p>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
