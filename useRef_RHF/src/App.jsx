import { useRef, useState } from 'react'
import Form from './components/Form'
import RHF from './components/RHF'

function App() {


  console.log("App rebdering.. ")
  const [count, setCount] = useState(0)
  let inpref = useRef()


  return (
    <div className='h-screen bg-gray-400 '>
      <h1>this is the form for the products </h1>
      {/* <Form /> */}
      <RHF />
    </div>
  )
}

export default App
