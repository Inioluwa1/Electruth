import { INEC_LINKS } from "@/lib/inec";
import { Link } from "@/lib/navigation";
import { FOOTER_STRINGS, NAV_STRINGS } from "@/lib/strings";
import { Logo } from "./Logo";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.grid}>
          <div className={styles.brandCol}>
            <Logo inverse />
            <p className={styles.description}>{FOOTER_STRINGS.description}</p>
          </div>

          <div>
            <h2 className={styles.heading}>{FOOTER_STRINGS.linksHeading}</h2>
            <ul className={styles.linkList}>
              <li>
                <Link href="/" className={styles.link}>
                  {NAV_STRINGS.home}
                </Link>
              </li>
              <li>
                <Link href="/candidates" className={styles.link}>
                  {NAV_STRINGS.candidates}
                </Link>
              </li>
              <li>
                <Link href="/polling-unit" className={styles.link}>
                  {NAV_STRINGS.pollingUnit}
                </Link>
              </li>
              <li>
                <Link href="/corrections" className={styles.link}>
                  {NAV_STRINGS.corrections}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className={styles.heading}>{FOOTER_STRINGS.policiesHeading}</h2>
            <ul className={styles.linkList}>
              <li>
                <Link href="/about" className={styles.link}>
                  {NAV_STRINGS.about}
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h2 className={styles.heading}>
              {FOOTER_STRINGS.officialToolsHeading}
            </h2>
            <ul className={styles.linkList}>
              <li>
                <a
                  href={INEC_LINKS.registrationCheck}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  INEC Registration Check
                </a>
              </li>
              <li>
                <a
                  href={INEC_LINKS.pollingUnitLocator}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  INEC Polling Unit Locator
                </a>
              </li>
              <li>
                <a
                  href={INEC_LINKS.resultsPortal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  INEC Results Portal
                </a>
              </li>
              <li>
                <a
                  href={INEC_LINKS.mainSite}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.link}
                >
                  INEC Website
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="container">
        <div className={styles.bottomBar}>
          <p className={styles.values}>{FOOTER_STRINGS.values}</p>
          <p className={styles.copyright}>{FOOTER_STRINGS.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
