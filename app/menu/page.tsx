import { ChevronRightIcon } from "@/components/Icons";
import { Link } from "@/lib/navigation";
import { MENU_STRINGS, NAV_STRINGS } from "@/lib/strings";
import styles from "./page.module.css";

export const metadata = {
  title: MENU_STRINGS.title,
  description: MENU_STRINGS.subtitle,
};

const MENU_LINKS = [
  { href: "/about", label: NAV_STRINGS.about },
  { href: "/corrections", label: NAV_STRINGS.corrections },
  { href: "/funding", label: NAV_STRINGS.funding },
  { href: "/privacy", label: NAV_STRINGS.privacy },
];

export default function MenuPage() {
  return (
    <div className={`container ${styles.page}`}>
      <h1 className={styles.title}>{MENU_STRINGS.title}</h1>
      <p className={styles.subtitle}>{MENU_STRINGS.subtitle}</p>
      <ul className={styles.list}>
        {MENU_LINKS.map((item) => (
          <li key={item.href} className={styles.item}>
            <Link href={item.href} className={styles.link}>
              <span>{item.label}</span>
              <span className={styles.chevron} aria-hidden="true">
                <ChevronRightIcon />
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
