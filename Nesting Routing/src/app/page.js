'use client'
import Link from "next/link";
import styles from "./page.module.css";
import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();
  const navigate = (name) => {
    router.push(name);
  }
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <h1>Home</h1>
        <Link href="/about">Go to About</Link>
        <br></br>
        <Link href="/login">Go to Login</Link>
        <br></br>

        <Link href="/login">Go to Login</Link>
        <br></br>

        <Link href="/login">Go to Login</Link>
        <br></br>
        <button onClick={()=>router.push('/login')}>Go to Login Page</button>
        <button onClick={()=>router.push('/about')}>Go to About Page</button>


      </main>
    </div>
  );
}
