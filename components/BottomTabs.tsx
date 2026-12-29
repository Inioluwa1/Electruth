"use client";

import { Link, usePathname } from "@/lib/navigation";
import { NAV_STRINGS } from "@/lib/strings";
import { HomeIcon, MapPinIcon, MenuIcon, UsersIcon } from "./Icons";
import styles from "./BottomTabs.module.css";

function isMenuRoute(pathname: string): boolean {
  return (
    pathname === "/menu" ||
    pathname === "/about" ||
    pathname === "/funding" ||
    pathname === "/privacy" ||
    pathname.startsWith("/corrections")
  );
}

export function BottomTabs() {
  const pathname = usePathname();

  const homeActive = pathname === "/";
  const candidatesActive =
    pathname === "/candidates" || pathname.startsWith("/candidates/");
  const pollingActive =
    pathname === "/polling-unit" || pathname.startsWith("/polling-unit/");
  const menuActive = isMenuRoute(pathname);

  return (
    <nav className={styles.bottomNav} aria-label="Mobile navigation">
      <Link
        href="/"
        className={`${styles.tab} ${homeActive ? styles.tabActive : ""}`}
        aria-current={homeActive ? "page" : undefined}
      >
        <HomeIcon />
        <span className={styles.label}>{NAV_STRINGS.home}</span>
      </Link>

      <Link
        href="/candidates"
        className={`${styles.tab} ${candidatesActive ? styles.tabActive : ""}`}
        aria-current={candidatesActive ? "page" : undefined}
      >
        <UsersIcon />
        <span className={styles.label}>{NAV_STRINGS.candidates}</span>
      </Link>

      <Link
        href="/polling-unit"
        className={`${styles.tab} ${pollingActive ? styles.tabActive : ""}`}
        aria-current={pollingActive ? "page" : undefined}
      >
        <MapPinIcon />
        <span className={styles.label}>{NAV_STRINGS.pollingUnitShort}</span>
      </Link>

      <Link
        href="/menu"
        className={`${styles.tab} ${menuActive ? styles.tabActive : ""}`}
        aria-current={menuActive ? "page" : undefined}
      >
        <MenuIcon />
        <span className={styles.label}>{NAV_STRINGS.menu}</span>
      </Link>
    </nav>
  );
}
