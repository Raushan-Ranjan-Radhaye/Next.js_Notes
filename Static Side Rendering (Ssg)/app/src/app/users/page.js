import React from 'react'
import { getUser } from '../services/getUsers';
import Link from 'next/link';

export const dynamic = 'force-dynamic';

async function Users() {
    const getUserList = await getUser();
    const users = getUserList;
    console.log(users);
  return (
    <div>
      <h1>Users </h1>
        {
          users.map((user) => (
            <div key={user.id} style={{marginBottom: '20px', padding: '10px', border: '1px solid black'}}>
              <h2>{user.title}</h2>
              <p>{user.body}</p>
              <h2>
                <Link href={`/users/${user.id}`}>Read More</Link>
              </h2>
            </div>
          ))
        }
    </div>
  )
}

export default Users
