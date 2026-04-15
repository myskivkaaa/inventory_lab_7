import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

// Імпорт сторінок
import AdminInventory from './pages/AdminInventory';
import AdminInventoryCreate from './pages/AdminInventoryCreate';
import AdminInventoryEdit from './pages/AdminInventoryEdit';
import AdminInventoryDetails from './pages/AdminInventoryDetails';

function App() {
  return (
    <Router>
      <div className="app-container">
        {/* Проста навігація для адмінки */}
        <nav style={{ padding: '20px', backgroundColor: '#f4f4f4', marginBottom: '20px' }}>
          <Link to="/" style={{ marginRight: '20px' }}>Склад (Адмін)</Link>
          <Link to="/create">Додати товар</Link>
        </nav>

        <main style={{ padding: '0 20px' }}>
          <Routes>
            {/* Головна сторінка адмінки зі списком [cite: 42] */}
            <Route path="/" element={<AdminInventory />} />
            
            {/* Сторінка створення [cite: 43] */}
            <Route path="/create" element={<AdminInventoryCreate />} />
            
            {/* Сторінка редагування [cite: 44] */}
            <Route path="/edit/:id" element={<AdminInventoryEdit />} />
            
            {/* Сторінка деталей [cite: 45] */}
            <Route path="/details/:id" element={<AdminInventoryDetails />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
}

export default App;