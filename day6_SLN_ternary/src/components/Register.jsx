import React, { useState } from 'react'

const Register = ({ setToggle , setUsers }, e) => {

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    image:""
  })



  const handelChange = (e) => {
    let { name, value } = e.target;
    setFormData({ ...formData, [name]: value })
  }
  const submited = (e) => {
    e.preventDefault();
    setUsers((prev) => [...prev, formData]) // this will take previous data and add with the data that we have entered . by writing the users in app , we can send the setusers data to the userscard also . as the app acts as the parent and register and usercard acts as the child .. and in react we can only send props from parent to the children .

    setFormData({
      name:"",
      email:"",
      password:"",
      image:""
    })
    // console.log(formData)  // this will only print the vales that we have given in the registration form .

  }

  return (
    <div className='bg-white p-4 rounded-xl w-150 flex flex-col '>
      <p>Register form</p>
      <form onSubmit={submited}  className='flex flex-col gap-4 m-4' action="">
        <input required value={formData.name}  name="name" onChange={handelChange} className='p-2 border border-gray-300 rounded' type="text" placeholder='Name' />

        <input required value={formData.email}  name="email" onChange={handelChange} className='p-2 border border-gray-300 rounded' type="text" placeholder='Email' />
        <input required value={formData.password} name="password" onChange={handelChange} className='p-2 border border-gray-300 rounded' type="password" placeholder='Password' />
        <input required value={formData.image} name="image" onChange={handelChange} className='p-2 border border-gray-300 rounded' type="url" placeholder='image URL' />
        <button type="submit" className='bg-blue-600 text-white rounded p-2 '>Register</button>
      </form>
      <div className='p-4 flex flex-col '>
        <p>Already have an account ? <span onClick={() => setToggle((prev) => !prev)} className='text-blue-600 cursor-pointer'>Login here .</span> </p>
      </div>
    </div>
  )
}

export default Register