import { Button } from "./Button";
import { SearchIcon } from "./Icons";
import styles from "./EmptyState.module.css";

interface EmptyStateProps {
  title: string;
  body: string;
  actionLabel?: string;
  actionHref?: string;
  onActionClick?: () => void;
}

export function EmptyState({
  title,
  body,
  actionLabel,
  actionHref,
  onActionClick,
}: EmptyStateProps) {
  return (
    <div className={styles.empty}>
      <span className={styles.iconCircle} aria-hidden="true">
        <SearchIcon />
      </span>
      <h2 className={styles.title}>{title}</h2>
      <p className={styles.body}>{body}</p>
      {actionLabel && (actionHref || onActionClick) ? (
        <div className={styles.actions}>
          {actionHref ? (
            <Button href={actionHref} variant="primary">
              {actionLabel}
            </Button>
          ) : (
            <Button variant="secondary" onClick={onActionClick}>
              {actionLabel}
            </Button>
          )}
        </div>
      ) : null}
    </div>
  );
}
