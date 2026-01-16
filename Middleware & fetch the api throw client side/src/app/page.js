"use client"
//iska matlab hai hai ye sab code mera browser se data lega tab load hoga

// lakin ham ("use client") ka use nahi karte hai to bydefault ye server side ko jata hai
import Link from 'next/link'
import styles from './page.module.css'
import {useRouter} from 'next/navigation'


export default function Home() {
  const router = useRouter();
  const navigate=(name)=>{
    router.push(name)
  }
  return (
    <main>
     <h1>Dynamic Routing</h1> 
     <Link href="/login" >Go to Login Page</Link>
     <br />
     <br />
     <Link href="/about" >Go to About Page</Link>
     <br />
     <br />
     <button onClick={()=>navigate("/login")} >Go to Login Page</button>
     <button onClick={()=>navigate("/about")} >Go to About Page</button>
     <br></br>
     <Link href='/productlist'>Go to productlist</Link>


    </main>
  )
}


