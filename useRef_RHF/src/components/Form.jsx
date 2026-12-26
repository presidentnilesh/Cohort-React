import React, { useState } from 'react'


const Form = () => {

  console.log("form is rerendering...")
  const [formData, setFormData] = useState({})
  console.log(formData)

  const onSubmit = (e) => {
    e.preventDefault();
    console.log(formData)
  }

  return (
    <div >
      <form
        onSubmit={onSubmit} className='flex flex-col p-4 gap-3 w-100 border rounded-2 xl border-gray-300 bg-white ml-3 mt-4 '>
        <input
          onChange={(e) => setFormData({ ...formData, productName: e.target.value })}
          className='border rounded border-black p-2' type="text" placeholder='Product Name' />
        <input
          onChange={(e) => setFormData({ ...formData, price: e.target.value })}
          className='border rounded border-black p-2' type="text" placeholder='Price' />
        <input
          onChange={(e) => setFormData({ ...formData, category: e.target.value })}
          className='border rounded border-black p-2' type="text" placeholder='Category' />
        <span>Select category : </span> <select className='border rounded border-black p-2' >
          <option value="Men">Men</option>
          <option value="Women">Women</option>
          <option value="Kids">Kids</option>
        </select>
        <input
          onChange={(e) => setFormData({ ...formData, image: e.target.value })}
          className='border rounded border-black p-4 h-40 ' type="text" placeholder='image' />
        <button className='p-3  border rounded bg-blue-600 text-white'>CREATE</button>
      </form>
    </div>
  )
}

export default Form