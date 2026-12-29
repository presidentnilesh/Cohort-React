import React from 'react'

const Navbar = () => {
  return (
    <div className='p-4 flex h-17 bg-black  rounded-2xl items-center justify-between'>
        <div>
          <img className='h-10 rounded-3xl' src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSle2Wkqc_Uw4g2Wlhfpxonk0LfgMwa7vYYaNcYzNR1oA&s=10" alt="users" />
        </div>
        <div className='flex gap-6 font-semibold'>
            <p>Home</p>
            <p>About</p>
            <p>Contact</p>
        </div>
        <button className='rounded-xl px-1.5 cursor-pointer bg-blue-600 p-1'>Create User</button>
    </div>
  )
}

export default Navbar