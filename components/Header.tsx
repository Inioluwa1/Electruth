"use client";

import { Link, usePathname } from "@/lib/navigation";
import { NAV_STRINGS, SITE_STRINGS } from "@/lib/strings";
import { SearchIcon } from "./Icons";
import { Logo } from "./Logo";
import styles from "./Header.module.css";

interface NavItem {
  href: string;
  label: string;
  matchPrefix?: string;
}

const NAV_ITEMS: NavItem[] = [
  { href: "/", label: NAV_STRINGS.home },
  { href: "/candidates", label: NAV_STRINGS.candidates, matchPrefix: "/candidates" },
  {
    href: "/polling-unit",
    label: NAV_STRINGS.pollingUnit,
    matchPrefix: "/polling-unit",
  },
  { href: "/about", label: NAV_STRINGS.about, matchPrefix: "/about" },
];

function isNavActive(pathname: string, item: NavItem): boolean {
  if (item.href === "/") {
    return pathname === "/";
  }
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

export function Header() {
  const pathname = usePathname();

  return (
    <header className={styles.header}>
      <div className={`container ${styles.inner}`}>
        <div className={styles.desktopLogo}>
          <Logo />
        </div>
        <div className={styles.mobileLogo}>
          <Logo compact />
        </div>

        <nav className={styles.nav} aria-label="Main navigation">
          {NAV_ITEMS.map((item) => {
            const active = isNavActive(pathname, item);
            const classes = [
              styles.navLink,
              active ? styles.navLinkActive : "",
            ]
              .filter(Boolean)
              .join(" ");

            return (
              <Link
                key={item.href}
                href={item.href}
                className={classes}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className={styles.desktopRight}>
          <span
            className={styles.langChip}
            aria-label={SITE_STRINGS.languageLabel}
            title={SITE_STRINGS.languageLabel}
          >
            {SITE_STRINGS.languageCode}
          </span>
        </div>

        <Link
          href="/candidates"
          className={styles.mobileSearchLink}
          aria-label={NAV_STRINGS.search}
        >
          <SearchIcon />
        </Link>
      </div>
    </header>
  );
}
