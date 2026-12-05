import Link from "next/link";
import styles from "./general.module.scss";

export default function NotFound() {
  return (
    <div className={styles.main}>
      <h2>Not Found</h2>
      <p>Could not find requested resource</p>
      <Link href="/" className={styles.action}>
        Return Home
      </Link>
    </div>
  );
}
