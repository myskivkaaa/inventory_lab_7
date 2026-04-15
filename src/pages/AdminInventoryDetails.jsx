import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { inventoryApi } from '../services/inventoryApi';

const AdminInventoryDetails = () => {
  const { id } = useParams(); // Отримуємо ID з адресної стрілки
  const navigate = useNavigate();
  const [item, setItem] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchItem = async () => {
      try {
        const data = await inventoryApi.getById(id);
        setItem(data);
      } catch (err) {
        setError('Не вдалося завантажити деталі товару');
        console.error(err); // Тепер err використовується
      } finally {
        setLoading(false);
      }
    };
    fetchItem();
  }, [id]);

  if (loading) return <p>Завантаження детальнної інформації...</p>;
  if (error) return <p style={{ color: 'red' }}>{error}</p>;
  if (!item) return <p>Товар не знайдено</p>;

  return (
    <div className="details-page">
      <button onClick={() => navigate('/')}>← Назад до списку</button>
      
      <div style={{ marginTop: '20px', border: '1px solid #ccc', padding: '20px' }}>
        <h2>{item.inventory_name}</h2>
        <p><strong>Опис:</strong> {item.description || 'Опис відсутній'}</p>
        
        <div>
          <strong>Повне зображення:</strong><br/>
          {item.photo ? (
            <img 
              src={item.photo} 
              alt={item.inventory_name} 
              style={{ maxWidth: '100%', maxHeight: '500px', marginTop: '10px' }} 
            />
          ) : (
            <p>Зображення відсутнє</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminInventoryDetails;