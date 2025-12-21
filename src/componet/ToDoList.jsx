import React from 'react'
import { BiCheckDouble, BiEdit, BiChieckCircle,BiReset,BiRefresh } from "react-icons/bi";
import './ToDoList.css';

function ToDoList() {
  return (
  <div className='todo-container'>
    <h1>To-DO List</h1>
    <div className='input-section'>
        <input type="text" className='input-field'/>
        <>
        <button className="update-btn"><BiCheckDouble/></button>
        <button className="cancel-btn"><BiRefresh/></button>
        <button className="add-btn">Add</button>


        </>
    </div>
  </div>
)
}

export default ToDoList