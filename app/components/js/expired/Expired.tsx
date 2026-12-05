import Link from "next/link";
import styles from "./Expired.module.scss";

const ExpiredSession = () => {
  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <div className={styles.iconContainer}>
          <svg
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            className={styles.icon}
          >
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </div>

        <h1 className={styles.title}>Session Expired</h1>
        <p className={styles.description}>
          For your security, your session has timed out due to inactivity.
          Please restart to continue.
        </p>

        <Link href="/?yt=you" className={styles.button}>
          Start Over
        </Link>
      </div>
    </div>
  );
};

export default ExpiredSession;
