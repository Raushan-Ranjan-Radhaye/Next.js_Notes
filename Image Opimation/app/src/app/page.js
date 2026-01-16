import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>Home Page</h1>
        <Image
          src="/google.jpg"
          alt="Vercel Logo"
          className={styles.logo}
          width={100}
          height={100}
        />
      </main>
    </div>
  );
}
