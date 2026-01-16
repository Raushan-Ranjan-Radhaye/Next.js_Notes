"use client"

import React from 'react'
import { useSelector } from 'react-redux'

function DisplayUsers() {
  const users = useSelector((state) => state.user.users)

  return (
    <div>
      <h1>User List</h1>
      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  )
}

export default DisplayUsers
