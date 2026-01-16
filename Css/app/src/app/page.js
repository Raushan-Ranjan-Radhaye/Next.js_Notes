import Image from "next/image";
import styles from './page.module.css';


export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <div className={styles.intro}>
          <h1>Home page hai</h1>
          <h2>HEADING 2 I MAI PAGE</h2>
        </div>
      </main>
    </div>
  );
}
