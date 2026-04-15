import React from 'react';

const InventoryTable = ({ data, onDelete, onEdit, onView }) => {
  return (
    <table border="1" style={{ width: '100%', borderCollapse: 'collapse', marginTop: '20px' }}>
      <thead>
        <tr style={{ backgroundColor: '#eee' }}>
          <th>Назва інвентарю</th>
          <th>Опис</th>
          <th>Фото (прев'ю)</th>
          <th>Дії</th>
        </tr>
      </thead>
      <tbody>
        {data.map((item) => (
          <tr key={item.id} style={{ textAlign: 'center' }}>
            <td>{item.inventory_name}</td>
            <td>{item.description}</td>
            <td>
              {item.photo ? (
                <img 
                  src={item.photo} 
                  alt={item.inventory_name} 
                  style={{ width: '50px', height: '50px', objectFit: 'cover' }} 
                />
              ) : (
                'Немає фото'
              )}
            </td>
            <td>
              <button onClick={() => onView(item.id)}>Переглянути</button>
              <button onClick={() => onEdit(item.id)}>Редагувати</button>
              <button onClick={() => onDelete(item.id)} style={{ color: 'red' }}>Видалити</button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
};

export default InventoryTable;