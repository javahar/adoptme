import React, { useState, useEffect } from 'react';
import './App.css';

interface Pet {
  id?: number;
  name: string;
  type: string;
  breed: string;
  age: number;
  description: string;
  available: boolean;
}

const App: React.FC = () => {
  const [pets, setPets] = useState<Pet[]>([]);
  const [formData, setFormData] = useState<Pet>({
    name: '',
    type: '',
    breed: '',
    age: 0,
    description: '',
    available: true
  });

  useEffect(() => {
    fetchPets();
  }, []);

  const fetchPets = async () => {
    try {
      const response = await fetch('http://localhost:8080/api/pets');
      const data = await response.json();
      setPets(data);
    } catch (error) {
      console.error('Error fetching pets:', error);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const response = await fetch('http://localhost:8080/api/pets', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData),
      });
      
      if (response.ok) {
        setFormData({
          name: '',
          type: '',
          breed: '',
          age: 0,
          description: '',
          available: true
        });
        fetchPets();
      }
    } catch (error) {
      console.error('Error creating pet:', error);
    }
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: name === 'age' ? Math.max(0, parseInt(value) || 0) : value
    }));
  };

  return (
    <div className="App">
      <header className="App-header">
        <h1>Pet Adoption Center</h1>
        
        <div className="form-container">
          <h2>Add New Pet</h2>
          <form onSubmit={handleSubmit} className="pet-form">
            <input
              type="text"
              name="name"
              placeholder="Pet Name"
              value={formData.name}
              onChange={handleChange}
              required
            />
            <select
              name="type"
              value={formData.type}
              onChange={handleChange}
              required
            >
              <option value="">Select Type</option>
              <option value="Dog">Dog</option>
              <option value="Cat">Cat</option>
              <option value="Bird">Bird</option>
              <option value="Rabbit">Rabbit</option>
              <option value="Horse">Horse</option>
              <option value="Parrot">Parrot</option>
              <option value="Fish">Fish</option>
              <option value="Reptile">Reptile</option>
              <option value="Hamster">Hamster</option>
              <option value="Guinea Pig">Guinea Pig</option>
              <option value="Other">Other</option>
            </select>
            <input
              type="text"
              name="breed"
              placeholder="Breed"
              value={formData.breed}
              onChange={handleChange}
              required
            />
            <label className="age-field" htmlFor="age">
              Age (years)
              <input
                id="age"
                type="number"
                name="age"
                placeholder="Age"
                min={0}
                value={formData.age}
                onChange={handleChange}
                required
              />
            </label>
            <textarea
              name="description"
              placeholder="Description"
              value={formData.description}
              onChange={handleChange}
              rows={3}
            />
            <button type="submit">Add Pet</button>
          </form>
        </div>

        <div className="pets-list">
          <h2>Available Pets</h2>
          {pets.length === 0 ? (
            <p>No pets available yet.</p>
          ) : (
            <div className="pets-grid">
              {pets.map(pet => (
                <div key={pet.id} className="pet-card">
                  <h3>{pet.name}</h3>
                  <p><strong>Type:</strong> {pet.type}</p>
                  <p><strong>Breed:</strong> {pet.breed}</p>
                  <p><strong>Age:</strong> {pet.age} years</p>
                  <p><strong>Description:</strong> {pet.description}</p>
                  <p><strong>Available:</strong> {pet.available ? 'Yes' : 'No'}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      </header>
    </div>
  );
};

export default App;