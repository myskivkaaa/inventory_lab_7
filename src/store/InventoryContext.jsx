/* eslint-disable react-refresh/only-export-components */
import React, { createContext, useState, useContext, useCallback } from 'react'; // Додали useCallback
import { inventoryApi } from '../services/inventoryApi';

export const InventoryContext = createContext();

export const InventoryProvider = ({ children }) => {
  const [inventory, setInventory] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Обгортаємо функцію в useCallback
  const fetchInventory = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const data = await inventoryApi.getAll();
      setInventory(data);
    } catch (err) {
      setError('Помилка при завантаженні даних: ' + err.message);
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []); // Порожній масив означає, що функція створиться один раз

  const deleteItem = async (id) => {
    try {
      await inventoryApi.delete(id);
      setInventory(prev => prev.filter(item => item.id !== id));
    } catch (err) {
      setError('Не вдалося видалити елемент: ' + err.message);
      console.error(err);
    }
  };

  return (
    <InventoryContext.Provider value={{ 
      inventory, 
      loading, 
      error, 
      fetchInventory, 
      deleteItem,
      setInventory 
    }}>
      {children}
    </InventoryContext.Provider>
  );
};

export const useInventory = () => useContext(InventoryContext);