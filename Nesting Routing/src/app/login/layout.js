"use client"

import React from 'react'
import { usePathname } from 'next/navigation'
function Layout({children}) {
  const pathname = usePathname();
  console.log(usePathname)
  return (
    <div>
      <h1>Common Layout for Login Screen</h1>
      {
        children// children hai
      }
    </div>
  )
}

export default Layout

// ham yaha pare common layout baan rahi hai jo iska parent par all route par show hoga

// file name alway ham (layout.js) se banayenge ham common layout
