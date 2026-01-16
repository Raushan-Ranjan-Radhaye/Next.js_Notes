import React from 'react'
import Link from 'next/link';

function Page() {
  return (
    <div>
      <h1>Student List</h1>
      <ul>
        <li>
            <Link href="/studentlist/1">Anil</Link>
        </li>
        <Link href="/studentlist/2"></Link>
        <li>john</li>
      </ul>
    </div>
  )
}

export default Page
