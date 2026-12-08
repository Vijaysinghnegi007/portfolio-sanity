import styles from "../../portfolio-agent-experience.module.css";

export function ReturningPanel() {
  return (
    <div className={styles.returningPanel}>
      <span className={styles.returningMark} aria-hidden="true">
        ✓
      </span>

      <span>PORTFOLIO ASSEMBLED</span>

      <span className={styles.returningSubtext}>
        Returning to the beginning
      </span>
    </div>
  );
}
