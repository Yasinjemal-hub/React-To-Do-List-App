import React, { useState } from 'react'
import { BiCheckDouble, BiEdit, BiCheckCircle,BiReset,BiTrash,BiRefresh } from "react-icons/bi";
import './ToDoList.css';

function ToDoList() {
  const[todos, setTodos]= useState([])
  const[inputvalue, setInputvalue]= useState('')
  const[editIndex, setEditIndex]= useState(-1)

  const addtodo=()=>{
   if(inputvalue.trim()!==''){
   if(editIndex!==-1){
    const updateToDO=[...todos]
   updateToDO[editIndex]={task:inputvalue, completed: updateToDO[editIndex].completed}
   setTodos(updateToDO)
   setInputvalue('')
   setEditIndex(-1)
   }
   else{
    setTodos([...todos, {task: inputvalue, completed: false}])
    setInputvalue('')
   }
}
  }

  const startEdit=(index)=>{
    setInputvalue(todos[index].task)
    setEditIndex(index)
  }

  const cancelEdit=()=>{
    setInputvalue('')
    setEditIndex(-1)

  }

  const removeTodo=(index)=>{
    const updateTodo= todos.filter((_, i)=> i !== index)
    setTodos(updateTodo)
  }
const togglecompleted = (index) => {
  const updatesTodos = [...todos]
  updatesTodos[index].completed = !updatesTodos[index].completed
  setTodos(updatesTodos)
}

  return (
  <div className='todo-container'>
    <h1>To-DO List</h1>
    <div className='input-section'>
        <input type="text" value={inputvalue} onChange={(e)=>setInputvalue(e.target.value)} placeholder='Enter a new task' className='input-field'/>

        {editIndex !==-1 ? (

        <>
        <button onClick={addtodo} className="update-btn"><BiCheckDouble/></button>
        <button onClick={cancelEdit} className="cancel-btn"><BiRefresh/></button>
        </>
        ) :(
           <button onClick={addtodo} className="add-btn">Add</button>
        )}
    </div>

    <ul className='todo-list'>
      {todos.map((todo, index)=>(
      <li className={todo.completed ? 'completed' : ''}>
         {todo.task}

        <div className='btn-group'>
          <button onClick={()=>startEdit(index)} className='btn-edit'><BiEdit/></button>
          <button onClick={()=>removeTodo(index)} className='btn-remove'><BiTrash/></button>
          <button onClick={()=>togglecompleted(index)} className='btn-done'>
            {todo.completed ? <BiReset/> : <BiCheckCircle/>}
          </button>

        </div>
        </li>
      ))
      }
    </ul>
  </div>
)
}


export default ToDoList;