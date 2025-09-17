import React, { useState, useEffect } from 'react';
import axios from 'axios';
import TrainerList from './TrainerList';
import TrainerForm from './TrainerForm';
import './App.css'; 

const API_URL = 'http://127.0.0.1:5000/trainers'; 

function App() {
  const [trainers, setTrainers] = useState([]);
  const [editingTrainer, setEditingTrainer] = useState(null); // NEW: State for editing

  useEffect(() => {
    fetchTrainers();
  }, []);

  const fetchTrainers = async () => {
    try {
      const response = await axios.get(API_URL);
      setTrainers(response.data);
    } catch (error) {
      console.error("Error fetching trainers:", error);
    }
  };

  const handleAddOrUpdateTrainer = async (trainerData) => {
    try {
      if (editingTrainer) {
        // UPDATE: If editingTrainer exists, make a PATCH request
        await axios.patch(`http://127.0.0.1:5000/get_trainer_by_id/${editingTrainer.id}`, trainerData);
      } else {
        // ADD: Otherwise, make a POST request
        await axios.post(API_URL, trainerData);
      }
      setEditingTrainer(null); // Clear editing state after submission
      fetchTrainers(); // Re-fetch data to update the list
    } catch (error) {
      console.error("Error adding or updating trainer:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await axios.delete(`http://127.0.0.1:5000/get_trainer_by_id/${id}`);
      fetchTrainers(); // Refresh the list
    } catch (error) {
      console.error("Error deleting trainer:", error);
    }
  };

  const handleEdit = (trainer) => {
    setEditingTrainer(trainer); // Set the trainer to be edited
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Gym Trainer Management</h1>
      </header>
      <main>
        <TrainerForm 
          onAddOrUpdateTrainer={handleAddOrUpdateTrainer} 
          editingTrainer={editingTrainer}
        />
        <TrainerList 
          trainers={trainers} 
          onDelete={handleDelete} 
          onEdit={handleEdit} 
        />
      </main>
    </div>
  );
}

export default App;