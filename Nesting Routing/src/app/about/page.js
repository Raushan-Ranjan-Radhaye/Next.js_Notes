"use client";

import Link from "next/link"
import { useRouter } from "next/navigation";

const About = () => {
  const router = useRouter();

  return (
    <div className="container mx-auto">
      <h1 className="text-3xl font-bold">About</h1>
      <button onClick={()=>router.push('/')}>Go to Home Page</button>
      <br /><br />
      <Link href='/about/aboutstudent'>Go to the StudentAbout</Link>
    </div>
  )
}

export default About
