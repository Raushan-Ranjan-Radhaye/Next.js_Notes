"use client";
// ye hamesa bdouble court me haga

import Link from "next/link"
import { useRouter } from "next/navigation";

const About = () => {
  const router = useRouter();

  return (
    <div className="container mx-auto">
      <h1 className="text-3xl font-bold">About</h1>
      <button onClick={()=>router.push('/')}>Go to Home Page</button>
    </div>
  )
}

export default About
