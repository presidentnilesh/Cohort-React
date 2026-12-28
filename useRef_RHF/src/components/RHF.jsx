import React from 'react'
import {useForm} from 'react-hook-form';

const RHF = () => {

    console.log("react hook form rendering ")

    let {register , handleSubmit , reset , formState:{errors}} = useForm();

    const formSubmit = (data)=> {
        console.log(data)
        reset();    // it reset the form by making it empty 
    }

  return (
        <div >
            <h1 className='mt-9 pl-4 mb-0 bold'>React Hook form </h1>
      <form
      onSubmit={handleSubmit(formSubmit)}
        className='flex mt-0 flex-col p-4 gap-3 w-100 border rounded-2 xl border-gray-300 bg-white ml-3 '>
        <input
        {...register("productName")}
          className='border rounded border-black p-2' type="text" placeholder='Product Name' />

        <input
        {...register("price")}
          className='border rounded border-black p-2' type="text" placeholder='Price' />

      <input
        {...register("category")}
       className='border rounded border-black p-2 ' type="text" placeholder='Category' />

        <input
        {...register("image")}
          className='border rounded border-black p-4 h-40 ' type="text" placeholder='image' />
        <button className='p-3  border rounded bg-blue-600 text-white'>CREATE</button>
      </form>
    </div>
  )
}

export default RHF