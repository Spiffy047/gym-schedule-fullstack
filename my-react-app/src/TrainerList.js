import React from 'react';

const TrainerList = ({ trainers, onDelete, onEdit }) => {
  return (
    <div className="trainer-list-container">
      <h2>Available Trainers</h2>
      <ul className="trainer-list">
        {trainers.map(trainer => (
          <li key={trainer.id} className="trainer-item">
            <div className="trainer-info">
              <h3>{trainer.name}</h3>
              <p><strong>Specialization:</strong> {trainer.specialization}</p>
              <p><strong>Bio:</strong> {trainer.bio}</p>
              <p><strong>Phone:</strong> {trainer.phone_number}</p>
            </div>
            <div className="trainer-actions">
              <button className="edit-button" onClick={() => onEdit(trainer)}>Edit</button>
              <button className="delete-button" onClick={() => onDelete(trainer.id)}>Delete</button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TrainerList;