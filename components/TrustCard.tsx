import { DocumentIcon, EyeIcon, ScaleIcon, ShieldIcon } from "./Icons";
import styles from "./TrustCard.module.css";

interface TrustCardProps {
  iconId: "source-backed" | "transparent" | "neutral" | "right-to-check";
  title: string;
  body: string;
}

function renderTrustIcon(iconId: TrustCardProps["iconId"]) {
  switch (iconId) {
    case "source-backed":
      return <DocumentIcon />;
    case "transparent":
      return <EyeIcon />;
    case "neutral":
      return <ScaleIcon />;
    case "right-to-check":
      return <ShieldIcon />;
  }
}

export function TrustCard({ iconId, title, body }: TrustCardProps) {
  return (
    <article className={styles.card}>
      <span className={styles.iconBox} aria-hidden="true">
        {renderTrustIcon(iconId)}
      </span>
      <h3 className={styles.title}>{title}</h3>
      <p className={styles.body}>{body}</p>
    </article>
  );
}
