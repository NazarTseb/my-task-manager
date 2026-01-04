// backend/server.js
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

// Middleware
app.use(cors()); // Allow frontend to connect
app.use(express.json()); // Parse JSON bodies

// "Database" (In-memory storage for simplicity)
let tasks = [
    { id: 1, text: "Learn React", completed: false },
    { id: 2, text: "Build a Node App", completed: false }
];

// GET: Fetch all tasks
app.get('/tasks', (req, res) => {
    res.json(tasks);
});

// POST: Add a new task
app.post('/tasks', (req, res) => {
    const newTask = {
        id: Date.now(), // Unique ID based on timestamp
        text: req.body.text,
        completed: false
    };
    tasks.push(newTask);
    res.json(newTask);
});

// DELETE: Remove a task
app.delete('/tasks/:id', (req, res) => {
    const { id } = req.params;
    tasks = tasks.filter(task => task.id != id);
    res.json({ message: "Task deleted" });
});

// Start Server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});