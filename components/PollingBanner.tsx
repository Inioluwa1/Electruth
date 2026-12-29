import { HOME_STRINGS } from "@/lib/strings";
import { Button } from "./Button";
import { MapPinIcon } from "./Icons";
import styles from "./PollingBanner.module.css";

export function PollingBanner() {
  return (
    <section className={styles.banner} aria-label={HOME_STRINGS.pollingBannerTitle}>
      <div className={styles.content}>
        <span className={styles.iconBox} aria-hidden="true">
          <MapPinIcon />
        </span>
        <div>
          <h2 className={styles.title}>{HOME_STRINGS.pollingBannerTitle}</h2>
          <p className={styles.body}>{HOME_STRINGS.pollingBannerBody}</p>
        </div>
      </div>
      <div className={styles.actions}>
        <Button href="/polling-unit" variant="primary">
          {HOME_STRINGS.pollingBannerAction}
        </Button>
      </div>
    </section>
  );
}
