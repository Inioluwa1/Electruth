import { PROFILE_STRINGS } from "@/lib/strings";
import styles from "./SamplePhoto.module.css";

interface SamplePhotoProps {
  name: string;
  photoUrl?: string;
  size?: "sm" | "md" | "lg";
}

const SIZE_PX: Record<"sm" | "md" | "lg", number> = {
  sm: 56,
  md: 72,
  lg: 96,
};

export function SamplePhoto({
  name,
  photoUrl,
  size = "md",
}: SamplePhotoProps) {
  const dimension = SIZE_PX[size];
  const altText = `${PROFILE_STRINGS.samplePhotoAlt} ${name}`;

  if (photoUrl) {
    return (
      <div className={`${styles.frame} ${styles[size]}`}>
        <img
          src={photoUrl}
          alt={name}
          width={dimension}
          height={dimension}
          loading="lazy"
          className={styles.image}
        />
      </div>
    );
  }

  return (
    <div
      className={`${styles.frame} ${styles[size]}`}
      role="img"
      aria-label={altText}
    >
      <svg
        className={styles.silhouette}
        viewBox="0 0 64 64"
        fill="none"
        aria-hidden="true"
      >
        <circle cx="32" cy="22" r="11" fill="currentColor" opacity="0.55" />
        <path
          d="M12 56C12 44.5 21 37 32 37C43 37 52 44.5 52 56"
          fill="currentColor"
          opacity="0.55"
        />
      </svg>
    </div>
  );
}
