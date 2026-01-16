import styles from "./page.module.css";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        {process.env.NODE_ENV !== 'development' && (
          <h1>You are in production mode</h1>
        )}
        <h1>ABABHINANDAN KUMAR</h1>
      </main>
    </div>
  );
}
