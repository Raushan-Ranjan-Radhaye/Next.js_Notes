"use client"

import React from 'react'
import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addUser } from '../redux/slice'

function AddUsers() {
  const [name, setName] = useState('')
  const dispatch = useDispatch()

  const userDispatch = () => {
    if (name.trim()) {
      dispatch(addUser({ name }))
      setName('')
    }
  }
  return (
    <div>
        <input type="text"
        name="" id=""
        onChange={(e)=>setName(e.target.value)}
        placeholder='Add New User' />
        <button className='btn' onClick={userDispatch}>Add User</button>
    </div>
  )
}

export default AddUsers
