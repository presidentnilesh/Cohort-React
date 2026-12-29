import React from 'react'

const UserCard = () => {
  return (
    <div className='bg-gray-500 rounded-xl h-109 w-63 m-4 p-3 border-blue-300 border flex flex-col'>
        <div className='object-fit h-fullw-full '>
            <img className='rounded-xl' src="https://i.pinimg.com/1200x/b8/9c/db/b89cdbc07c177e1ed88cf3d99452c2ac.jpg" alt="Image" />
        </div>
        <div className='p-2 flex flex-col gap-3' >
            <h1>Name : </h1>
            <p className='text-sm'>Email :</p>
            <p className='text-sm'>Contact :</p>
        </div>
        <div className='w-full mt-auto flex justify-between'>
            <button className='border text-white border-blue-400 rounded p-1 px-1.5 bg-yellow-600'>Update</button>
            <button className='border text-white border-blue-400 rounded p-1 px-1.5 bg-red-700'>Delete</button>
        </div>
    </div>
  )
}

export default UserCard