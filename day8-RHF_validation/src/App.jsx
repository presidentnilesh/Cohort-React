import React, { useState } from 'react'
import Navbar from './components/Navbar'
import UserCard from './components/UserCard'
import Form from './components/Form'

const App = () => {

  const [toggle, setToggle] = useState(false)

  return (
    <div className='p-3 h-screen flex flex-col '>
      <Navbar />

      {
        toggle ? <div className='flex  flex-wrap'>
          <UserCard />
        </div> : <div>
          <Form />
        </div>
      }
    </div>
  )
}

export default App