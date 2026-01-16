import Image from 'next/image'
//  yahi harams msin file hai isime me ham compountent bana kae use kar te hai
import styles from './page.module.css'
export default function Home() {
  return (
    <div>
      {/* main yaha par parent tag hota hsi isisme code ilkna hai */}
      <main className={styles.main}>
        <h1 className={styles.title}>hello world</h1>
        <p className={styles.description}>hello world</p>
        <User name="raushan" />
      </main>
    </div>
  )
}

const User = (props) => {
  return (
    <div>
      <h1>{props.name}</h1>
    </div>
  )
}