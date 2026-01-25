import React, { useState, useEffect } from 'react';
import './App.css';

function App() {
  const [tasks, setTasks] = useState([]);
  const [input, setInput] = useState('');

  // 1. Fetch tasks from backend on load
  useEffect(() => {
    fetch('http://localhost:5000/tasks')
      .then(res => res.json())
      .then(data => setTasks(data))
      .catch(err => console.error("Error fetching tasks:", err));
  }, []);

  // 2. Add a new task
const addTask = async () => {
  if (!input) return;
  const res = await fetch('http://localhost:5000/tasks', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ text: input })
  });
  const newTask = await res.json();
  setTasks([...tasks, newTask]);
  setInput('');
};

  // 3. Delete a task
const deleteTask = async (id) => {
  console.log("Deleting ID:", id);
  await fetch(`http://localhost:5000/tasks/${id}`, {
    method: 'DELETE'
  });
  setTasks(tasks.filter(task => task._id !== id));
};

const toggleTask = async (id, currentStatus) => {
  const res = await fetch(`http://localhost:5000/tasks/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ completed: !currentStatus }) 
  });

  const updatedTask = await res.json();
  setTasks(tasks.map(task => 
    task._id === id ? updatedTask : task
  ));
};

  return (
    <div className="App">
      <header className="app-header">
        <h1>Task Manager</h1>
      </header>
      
      <div className="input-group">
        <input 
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="What needs to be done?"
          onKeyPress={(e) => e.key === 'Enter' && addTask()}
        />
        <button onClick={addTask}>Add Task</button>
      </div>

      <ul className="task-list">
        {tasks.map(task => (
          <li key={task._id} className={`task-item ${task.completed ? 'completed' : ''}`}>
            <span 
              onClick={() => toggleTask(task._id, task.completed)}
              style={{ textDecoration: task.completed ? 'line-through' : 'none', cursor: 'pointer' }}
            >
              {task.text}
            </span>
            <button className="delete-btn" onClick={() => deleteTask(task._id)}>
              Delete
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;