import Image from "next/image";
import styles from "./page.module.css";
import AddUsers from "./components/AddUsers";
import DisplayUsers from "./components/DisplayUsers";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>Home Page</h1>
        <AddUsers />
        <DisplayUsers></DisplayUsers>
      </main>
    </div>
  );
}
