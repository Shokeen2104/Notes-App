import React from 'react'
import { useState } from "react";

const App = () => {

  const [title, setTitle] = useState("")
  const [details, setDetails] = useState("")
  const [task, setTask] = useState([])

  const submitHandler = (e) => {
    e.preventDefault()
    const newTask =[...task];
    newTask.push({title, details})
    setTask(newTask)  
    setTitle("")
    setDetails("")  
  }


  return (
    <div className='h-screen p-10 bg-black text-white lg:flex'>

      <form
        onSubmit={submitHandler}
        className='flex gap-4 lg:w-1/2 flex-col items-start'
      >

        <h1>ADD NOTES</h1>

        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          type="text"
          placeholder='enter notes heading'
          className='border-2 font-medium border-gray-300 rounded-lg px-4 py-2 w-full mr-4'
        />

        <textarea
          placeholder='enter notes description'
          className='border-2 border-gray-300 rounded-lg px-4 py-2 w-full h-40'
          value={details}
          onChange={(e) => setDetails(e.target.value)}
        />

        <button className='bg-white active: scale-95 text-black px-5 py-3 w-full rounded'>
          Add Note
        </button>

      </form>

      <div className='lg:w-1/2 p-10 lg:border-l'>

        <h1 className='text-2xl font-bold mb-4'>
          YOUR NOTES
        </h1>

        <div className="flex flex-wrap gap-4 h-full mt-5 overflow-auto">
          {task.map((elem, idx) => (
            <div key={idx} className='bg-gray-800 h-52 w-40 bg-cover rounded-lg p-5'>
              <h2 className='text-xl font-bold mb-2'>{elem.title}</h2>
              <p className='mt-4 leading-tight font-medium text-gray-500'>{elem.details}</p>
            </div>
          ))}
        </div>

      </div>

    </div>
  )
}

export default App