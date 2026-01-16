import Image from "next/image";
import styles from "./page.module.css";
import { Roboto } from "next/font/google";

const roboto = Roboto({
  weight: ["100", "300", "400", "500", "700", "900"],
  subsets: ["latin"],
  variable: "--font-roboto",
});
export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1 className={roboto.className}>Font Optimization</h1>
      </main>
    </div>
  );
}
