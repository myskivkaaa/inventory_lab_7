const BASE_URL = 'http://localhost:5000';

export const inventoryApi = {
  // 1. Отримати всі позиції (GET /inventory) [cite: 63]
  getAll: async () => {
    const response = await fetch(`${BASE_URL}/inventory`);
    return await response.json();
  },

  // 2. Створити нову позицію (POST /register, multipart/form-data) [cite: 70-73]
  create: async (formData) => {
    const response = await fetch(`${BASE_URL}/register`, {
      method: 'POST',
      body: formData, // FormData автоматично встановлює потрібний заголовок
    });
    return await response.json();
  },

  // 3. Отримати деталі одного об'єкта (GET /inventory/:id) [cite: 77-78]
  getById: async (id) => {
    const response = await fetch(`${BASE_URL}/inventory/${id}`);
    return await response.json();
  },

  // 4. Оновити текстові дані (PUT /inventory/:id, JSON) [cite: 88-90]
  updateText: async (id, data) => {
    const response = await fetch(`${BASE_URL}/inventory/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(data),
    });
    return await response.json();
  },

  // 5. Оновити тільки фото (PUT /inventory/:id/photo, multipart/form-data) [cite: 95-96]
  updatePhoto: async (id, formData) => {
    const response = await fetch(`${BASE_URL}/inventory/${id}/photo`, {
      method: 'PUT',
      body: formData,
    });
    return await response.json();
  },

  // 6. Видалити позицію (DELETE /inventory/:id) [cite: 99-100]
  delete: async (id) => {
    const response = await fetch(`${BASE_URL}/inventory/${id}`, {
      method: 'DELETE',
    });
    return await response.json();
  }
};