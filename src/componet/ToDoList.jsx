import React from 'react'
import './ToDoList.css';

function ToDoList() {
  return (
  <div className='todo-container'>
    <h1>To-DO List</h1>
    <div className='input-section'>
        <input type="text" className='input-field'/>
    </div>
  </div>
)
}

export default ToDoList