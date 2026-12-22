import React from 'react'

const UserCard = ({user}) => {
  return (
    <div className='bg-gray-300 m-10 flex flex-col gap-4 rounded border border-gray-400 p-4'>
        <div className='w-40 h-50 overflow-hidden rounded'>
            <img className='h-full w-full' src={user.image} alt="image" />
        </div>
    <div>
        <h1>{user.name}</h1>
        <p>{user.email}</p>
    </div>
    <button>Delete</button>
    </div>
  )
}

export default UserCard