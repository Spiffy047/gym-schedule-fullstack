import React, { useState, useEffect } from 'react';

const TrainerForm = ({ onAddOrUpdateTrainer, editingTrainer }) => {
  const [name, setName] = useState('');
  const [bio, setBio] = useState('');
  const [specialization, setSpecialization] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');

  // Use useEffect to populate the form fields when editingTrainer changes
  useEffect(() => {
    if (editingTrainer) {
      setName(editingTrainer.name);
      setBio(editingTrainer.bio);
      setSpecialization(editingTrainer.specialization);
      setPhoneNumber(editingTrainer.phone_number);
    } else {
      // Clear fields if no trainer is being edited
      setName('');
      setBio('');
      setSpecialization('');
      setPhoneNumber('');
    }
  }, [editingTrainer]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const trainerData = { name, bio, specialization, phone_number: phoneNumber };
    onAddOrUpdateTrainer(trainerData);
  };

  return (
    <div className="trainer-form-container">
      <h2>{editingTrainer ? 'Edit Trainer' : 'Add New Trainer'}</h2>
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label>Name:</label>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Bio:</label>
          <input type="text" value={bio} onChange={(e) => setBio(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Specialization:</label>
          <input type="text" value={specialization} onChange={(e) => setSpecialization(e.target.value)} required />
        </div>
        <div className="form-group">
          <label>Phone Number:</label>
          <input type="text" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} required />
        </div>
        <button type="submit">
          {editingTrainer ? 'Update Trainer' : 'Add Trainer'}
        </button>
      </form>
    </div>
  );
};

export default TrainerForm;