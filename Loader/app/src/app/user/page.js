'use client'

import React, { useState, useEffect } from 'react'
import Loading from './loading'

async function userList() {
  try {
    let response = await fetch('https://jsonplaceholder.typicode.com/users')
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`)
    }
    let data = await response.json()
    return data
  } catch (error) {
    console.error('Fetch error:', error)
    return []
  }
}

function User() {
  const [users, setUsers] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchUsers = async () => {
      const data = await userList()
      setUsers(data)
      setLoading(false)
      console.log(data)
    }
    fetchUsers()
  }, [])

  if (loading) {
    return <Loading />
  }

  return (
    <div>
      <h1>Api User</h1>
      {users.map((user) => (
        <div key={user.id}>
          <h2>{user.name}</h2>
          <p>{user.email}</p>
        </div>
      ))}
    </div>
  )
}

export default User
