import "./App.css";

import React, { useState, useEffect } from 'react';
import axios from 'axios';

function App() {

  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [filter, setFilter] = useState("all");

  // Charger toutes les tâches
  useEffect(() => {
    axios.get("http://localhost:5000/tasks")
    .then((res) => setTasks(res.data));
  }, []);

  // Ajouter une tâche
  const handleAddTask = () => {
    if (!newTask) return;

    axios.post("http://localhost:5000/tasks", { title: newTask })
    .then(res => {
      setTasks([...tasks, res.data]);
      setNewTask("");
    });
  };

  // Marquer comme terminée / non terminée
  const toggleTask = (id) => {
    axios.put(`http://localhost:5000/tasks/${id}/toggle`)
    .then(res => {
      setTasks(tasks.map(t => t._id === id ? res.data : t));
    });
  };

  // Supprimer une tâche
  const deleteTask = (id) => {
    axios.delete(`http://localhost:5000/tasks/${id}`)
    .then(() => {
      setTasks(tasks.filter(t => t._id !== id));
    });
  };

  // Filtrage des tâches
  const filteredTasks = tasks.filter(task => {
    if (filter === "completed") return task.completed;
    if (filter === "pending") return !task.completed;
    return true;
  });

  return (
    <div className="app-container">
      <h1>Liste des tâches</h1>

      {/* Ajouter une tâche */}
      <input
        type="text"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        placeholder="Ajouter une tâche"
      />
      <button onClick={handleAddTask}>Ajouter</button>

      {/* Filtres */}
      <div style={{ marginTop: 20 }}>
        <button onClick={() => setFilter("all")}>Toutes</button>
        <button onClick={() => setFilter("completed")}>Terminées</button>
        <button onClick={() => setFilter("pending")}>Non terminées</button>
      </div>

      {/* Liste des tâches */}
      <ul style={{ marginTop: 20 }}>
        {filteredTasks.map(task => (
          <li key={task._id} style={{ marginBottom: 10 }}>
            
            {/* Titre avec style si terminée */}
            <span className={`task-title ${task.completed ? "completed" : ""}`}>
              {task.title}
            </span>

            {/* Bouton terminer */}
            <div className="task-actions">

            <button className="toggle-btn" onClick={() => toggleTask(task._id)}>
              {task.completed ? "Annuler" : "Terminer"}
            </button>

            {/* Bouton supprimer */}

            <button className="delete-btn" onClick={() => deleteTask(task._id)}>
              Supprimer
            </button>

            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;
