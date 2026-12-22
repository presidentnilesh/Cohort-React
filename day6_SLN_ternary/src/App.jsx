import React, { useState } from 'react'
import Login from './components/Login'
import Register from './components/Register'
import UserCard from './components/UserCard'

const App = () => {

  const [toggle, setToggle] = useState(false)
  const [users, setUsers] = useState([])

  return (
    <div className='bg-gray-500 h-screen '>
      <Register setUsers={setUsers} setToggle={setToggle} />
      <div className='flex gap-4 '>
        {users.map((elem) =>( <UserCard user={elem} />))}; 
        {/* in this we ca going through all the users and then storing them in elem and then doing things with users by accessing it in usercard  */}

      </div>
    </div>
  )
}

export default App