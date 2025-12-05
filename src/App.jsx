import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'


function App() {
  
  const [todolist,setTodolist]=useState([])

  const saveToDo=(event)=>{
    const todoname=event.target.todoname.value;
    
    if (!todolist.includes(todoname)){
        const finaltodolist=[...todolist,todoname]
        setTodolist(finaltodolist)
    }
    else{
      alert("already exists")
    }
    event.preventDefault();
  }

  const list=todolist.map((value,index)=>{
    return(
      <TodolistItems value={value} key={index} indexNum={index} 
      todolist={todolist} setTodolist={setTodolist}/>
    )
  })

  

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-100 to-indigo-300 flex justify-center items-start pt-20  ">
      <div className="bg-white w-[380px] rounded-2xl shadow-xl p-6">
        <h1 className="text-center text-lg font-bold text-indigo-700">✨ To-Do List ✨</h1>

        <form onSubmit={saveToDo} className="mt-6 flex items-center gap-2">
          <input 
            type="text" 
            name='todoname' 
            placeholder='Enter your task'  
            className="flex-1 px-3 py-2 border rounded-lg border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
            required
          />
          <button className="px-4 py-2 bg-indigo-500 hover:bg-indigo-600 text-white rounded-lg transition font-medium">
            Add
          </button>
        </form>

        <ul className="mt-8 space-y-3">
          {list}
        </ul>
      </div>
    </div>
  )
}

export default App

function TodolistItems({value,indexNum,todolist,setTodolist}){
  const [status,setStatus]=useState(false)  
  const deleteRow=()=>{
      const finalData=todolist.filter((val,i)=>i!=indexNum)
      setTodolist(finalData)
    }
    const checkStatus=()=>{
      setStatus(!status)
    }

  return(
     <li  onClick={checkStatus} 
     className="flex justify-between items-center bg-indigo-100 text-indigo-700 px-3 py-2 rounded-lg shadow-sm 
     hover:bg-indigo-200 transition cursor-pointer">

      {/* text only gets line-through */}
      <span className={`${status ? 'line-through text-gray-500' : 'text-indigo-700'}`}>
        {value}
      </span>
      <span 
        onClick={(e) => { e.stopPropagation(); deleteRow(); }} 
        className="cursor-pointer text-red-500 hover:text-red-700 font-bold text-lg">
        &times;
      </span>
    </li>
  )
}
