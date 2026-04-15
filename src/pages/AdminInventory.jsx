import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useInventory } from '../store/InventoryContext';
import InventoryTable from '../components/inventory/InventoryTable';

const AdminInventory = () => {
  const { inventory, loading, error, fetchInventory, deleteItem } = useInventory();
  const navigate = useNavigate();

// Завантажуємо дані при вході на сторінку
  useEffect(() => {
    fetchInventory();
  }, [fetchInventory]); // Додали fetchInventory сюди

  const handleDelete = async (id) => {
    if (window.confirm('Ви впевнені, що хочете видалити цей елемент?')) {
      await deleteItem(id);
    }
  };

  return (
    <div className="admin-page">
      <h1>Адміністрування складу</h1>
      
      {/* Відображення станів завантаження та помилок */}
      {loading && <p>Завантаження даних...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}
      
      {!loading && inventory.length === 0 && !error && (
        <p>На складі поки що немає товарів.</p>
      )}

      {/* Сама таблиця */}
      {!loading && inventory.length > 0 && (
        <InventoryTable 
          data={inventory} 
          onDelete={handleDelete} 
          onEdit={(id) => navigate(`/edit/${id}`)}
          onView={(id) => navigate(`/details/${id}`)}
        />
      )}
    </div>
  );
};

export default AdminInventory;