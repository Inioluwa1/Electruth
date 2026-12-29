import { Link } from "@/lib/navigation";
import { SITE_STRINGS } from "@/lib/strings";
import { CheckIcon } from "./Icons";
import styles from "./Logo.module.css";

interface LogoProps {
  compact?: boolean;
  inverse?: boolean;
}

export function Logo({ compact = false, inverse = false }: LogoProps) {
  const classes = [
    styles.logoLink,
    compact ? styles.compact : "",
    inverse ? styles.inverse : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <Link href="/" className={classes} aria-label={`${SITE_STRINGS.brandName} home`}>
      <span className={styles.mark} aria-hidden="true">
        <CheckIcon />
      </span>
      <span className={styles.textGroup}>
        <span className={styles.brandName}>{SITE_STRINGS.brandName}</span>
        <span className={styles.tagline}>{SITE_STRINGS.tagline}</span>
      </span>
    </Link>
  );
}
