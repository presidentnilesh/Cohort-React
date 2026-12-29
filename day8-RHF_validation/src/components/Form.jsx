import React from 'react'

const Form = () => {
  return (
    <div>
        <h1>Create Form</h1>
        <form>
            <input type="text" placeholder='Enter Name' />
            <input type="email" placeholder='Enter Email' />
            <input type="number" placeholder='Enter Contact' />
            <input type="url" placeholder='Enter image Url' />
            <button>Add User</button>
        </form>
    </div>
  )
}

export default Form