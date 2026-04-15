import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { inventoryApi } from '../services/inventoryApi';

const AdminInventoryEdit = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  
  // Стани для текстових даних
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  
  // Стан для нового фото
  const [newPhoto, setNewPhoto] = useState(null);
  
  const [loading, setLoading] = useState(true);

  // 1. Завантажуємо поточні дані
  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await inventoryApi.getById(id);
        setName(data.inventory_name);
        setDescription(data.description);
      } catch (err) {
        console.error(err);
        alert('Помилка при завантаженні даних');
      } finally {
        setLoading(false);
      }
    };
    loadData();
  }, [id]);

  // 2. Оновлення тільки тексту (JSON)
  const handleUpdateText = async (e) => {
    e.preventDefault();
    try {
      await inventoryApi.updateText(id, { inventory_name: name, description });
      alert('Текст оновлено!');
    } catch (err) {
      console.error(err);
      alert('Помилка при оновленні тексту');
    }
  };

  // 3. Оновлення тільки фото (multipart/form-data)
  const handleUpdatePhoto = async (e) => {
    e.preventDefault();
    if (!newPhoto) return alert('Виберіть файл!');

    const formData = new FormData();
    formData.append('photo', newPhoto);

    try {
      await inventoryApi.updatePhoto(id, formData);
      alert('Фото оновлено!');
      window.location.reload(); // Перевантажимо, щоб побачити нове фото
    } catch (err) {
      console.error(err);
      alert('Помилка при оновленні фото');
    }
  };

  if (loading) return <p>Завантаження...</p>;

  return (
    <div className="edit-page">
      <h2>Редагування інвентарю</h2>
      <button onClick={() => navigate('/')}>Повернутися</button>

      <div style={{ marginTop: '20px', display: 'flex', gap: '40px' }}>
        {/* Форма 1: Текст */}
        <form onSubmit={handleUpdateText} style={{ border: '1px solid #ccc', padding: '15px' }}>
          <h3>Текстові дані</h3>
          <label>Назва:</label><br/>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} /><br/><br/>
          <label>Опис:</label><br/>
          <textarea value={description} onChange={(e) => setDescription(e.target.value)} /><br/><br/>
          <button type="submit">Оновити текст</button>
        </form>

        {/* Форма 2: Фото */}
        <form onSubmit={handleUpdatePhoto} style={{ border: '1px solid #ccc', padding: '15px' }}>
          <h3>Зміна зображення</h3>
          <input type="file" onChange={(e) => setNewPhoto(e.target.files[0])} /><br/><br/>
          <button type="submit">Оновити тільки фото</button>
        </form>
      </div>
    </div>
  );
};

export default AdminInventoryEdit;