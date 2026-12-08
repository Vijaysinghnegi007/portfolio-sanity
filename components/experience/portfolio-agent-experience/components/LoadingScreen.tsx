import styles from "../../portfolio-agent-experience.module.css";

type LoadingScreenProps = {
  visible: boolean;
};

export function LoadingScreen({ visible }: LoadingScreenProps) {
  return (
    <div
      className={styles.loaderOverlay}
      data-visible={visible}
      aria-hidden={!visible}
    >
      <div className={styles.loaderGrid} aria-hidden="true" />

      <div className={styles.loaderContent}>
        <p className={styles.loaderEyebrow}>DIGITAL EXPERIENCE / 001</p>

        <h1 className={styles.loaderTitle}>
          Vijay Negi<span>.</span>
        </h1>

        <p className={styles.loaderDescription}>
          Preparing something thoughtfully built.
        </p>

        <div className={styles.loaderTrack} aria-hidden="true">
          <span />
        </div>

        <div className={styles.loaderMeta}>
          <span>INITIALIZING THE CANVAS</span>
          <span>PLEASE STAND BY</span>
        </div>
      </div>
    </div>
  );
}
