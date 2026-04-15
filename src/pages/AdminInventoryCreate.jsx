import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { inventoryApi } from '../services/inventoryApi';

const AdminInventoryCreate = () => {
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [photo, setPhoto] = useState(null);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    // Валідація обов'язкового поля [cite: 67, 74]
    if (!name.trim()) {
      alert('Назва інвентарю є обовʼязковою!');
      return;
    }

    setLoading(false);
    
    // Створення об'єкта FormData для відправки файлів [cite: 72-73]
    const formData = new FormData();
    formData.append('inventory_name', name);
    formData.append('description', description);
    if (photo) {
      formData.append('photo', photo);
    }

    try {
      setLoading(true);
      await inventoryApi.create(formData);
      alert('Товар успішно додано!');
      navigate('/'); // Повернення до списку
    } catch (err) {
      alert('Помилка при створенні: ' + err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="create-page">
      <h2>Додати нову позицію</h2>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '400px' }}>
        <div>
          <label>Назва (обовʼязково):</label><br/>
          <input 
            type="text" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            placeholder="Введіть назву"
          />
        </div>

        <div>
          <label>Опис:</label><br/>
          <textarea 
            value={description} 
            onChange={(e) => setDescription(e.target.value)} 
            placeholder="Введіть опис"
          />
        </div>

        <div>
          <label>Фото:</label><br/>
          <input 
            type="file" 
            accept="image/*" 
            onChange={(e) => setPhoto(e.target.files[0])} 
          />
        </div>

        <button type="submit" disabled={loading}>
          {loading ? 'Збереження...' : 'Створити позицію'}
        </button>
        <button type="button" onClick={() => navigate('/')}>Скасувати</button>
      </form>
    </div>
  );
};

export default AdminInventoryCreate;