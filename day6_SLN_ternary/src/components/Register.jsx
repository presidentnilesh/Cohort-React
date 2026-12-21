import React, { useState } from 'react'

const Register = ({ setToggle }, e) => {

  const [formData, setFormData] = useState({
    name: "Aman",
    email: "a@a.com",
    password: "123"
  })


  const [users, setUsers] = useState([])


  console.log(formData)



  const handelChange = (e) => {
    let { name, value } = e.target;
    setFormData({ ...formData, [name]: value })
  }
  const submited = (e) => {
    e.preventDefault();
    setUsers([...users, formData])

    // console.log(formData)  // this will only print the vales that we have given in the registration form .
    // e.target.reset()    // this is use to reset all the inputs. 
  }

  return (
    <div className='bg-white p-4 rounded-xl  flex flex-col '>
      <p>Register form</p>
      <form onSubmit={submited} className='flex flex-col gap-4 m-4' action="">
        <input value={formData.name} name="name" onChange={handelChange} className='p-2 border border-gray-300 rounded' type="text" placeholder='Name' />

        <input value={formData.email} name="email" onChange={handelChange} className='p-2 border border-gray-300 rounded' type="text" placeholder='Email' />
        <input value={formData.password} name="password" onChange={handelChange} className='p-2 border border-gray-300 rounded' type="password" placeholder='Password' />
        <button onClick={submited} className='bg-blue-600 text-white rounded p-2 '>Register</button>
      </form>
      <div className='p-4 flex flex-col '>
        <p>Already have an account ? <span onClick={() => setToggle((prev) => !prev)} className='text-blue-600 cursor-pointer'>Login here .</span> </p>
      </div>
    </div>
  )
}

export default Register