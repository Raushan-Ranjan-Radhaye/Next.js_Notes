'use client'// ye hamye se top[ me hoga
// te client side ka code hoga
import Image from "next/image";
import styles from "./page.module.css";
import { useState } from "react";
export default function Home() {
  const [name, setname] = useState("Rahul");// click kar ne par ham yaha par ham value ko change kate hai
  const apple = () =>{
    alert("Fruit")
    setname('raushan')
  }
  return (
  <main className={styles.main}>
    <h1>Events, function and State, {name}</h1>
    <button onClick={()=>alert("Clicked")}>Click Me</button><br></br>
    <button onClick={apple}>Click Me</button>
  </main>
  );
}
