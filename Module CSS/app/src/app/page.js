import Image from "next/image";
import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1 className="main">Home Page hai</h1>
        <h2 className="main"> Home page 2</h2>
        <p className="main">Some text</p>
      </main>
    </div>
  );
}
