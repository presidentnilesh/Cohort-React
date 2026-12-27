import React, { useRef, useState } from 'react'


const Form = () => {

  console.log("form rendering ")
  // const [formData, setFormData] = useState({})
  const formRef = useRef({})

  const [products, setProducts] = useState({})
  console.log("This is products :" , products)

  const onSubmit = (e) => {
    e.preventDefault();
  

  let obj = {
    pName : formRef.current.productName.value,
    price : formRef.current.price.value,
    category : formRef.current.category.value,
    image : formRef.current.image.value
  }
  setProducts(obj);

};

  return (
    <div >
      <form
        onSubmit={onSubmit} className='flex flex-col p-4 gap-3 w-100 border rounded-2 xl border-gray-300 bg-white ml-3 mt-4 '>
        <input
          ref={(e) => formRef.current.productName = e}
          className='border rounded border-black p-2' type="text" placeholder='Product Name' />

        <input
        ref={(e) => formRef.current.price = e}
          className='border rounded border-black p-2' type="text" placeholder='Price' />

        <span>Select category : </span> <select
        ref={(e) => formRef.current.category = e}
          className='border rounded border-black p-2' >
          <option value="Men">Men</option>
          <option value="Women">Women</option>
          <option value="Kids">Kids</option>
        </select>

        <input
          ref={(e) => formRef.current.image = e}
          className='border rounded border-black p-4 h-40 ' type="text" placeholder='image' />
        <button className='p-3  border rounded bg-blue-600 text-white'>CREATE</button>
      </form>

      <h1>Product Name is : {products.pName}</h1>
      <h1>Product Price is : {products.price}</h1>
      <h1>Product category is : {products.category}</h1>
      <h1>Product Image is : {products.image}</h1>
    </div>
  )
}

export default Form