/* eslint-env node */
const express = require('express');
const cors = require('cors');
const multer = require('multer');
const path = require('path');
const fs = require('fs');

const app = express();
app.use(cors());
app.use(express.json());

// Створюємо папку для фото, якщо її немає
const uploadDir = './uploads';
if (!fs.existsSync(uploadDir)){
    fs.mkdirSync(uploadDir);
}
app.use('/uploads', express.static('uploads'));

const storage = multer.diskStorage({
  destination: uploadDir,
  filename: (req, file, cb) => cb(null, Date.now() + path.extname(file.originalname))
});
const upload = multer({ storage });

let inventory = []; // Тут зберігатимуться дані, поки сервер запущений

// Маршрути згідно з завданням
app.get('/inventory', (req, res) => res.json(inventory));

app.post('/register', upload.single('photo'), (req, res) => {
  const { inventory_name, description } = req.body;
  if (!inventory_name) return res.status(400).json({ error: 'Назва обовʼязкова' });
  const newItem = {
    id: Date.now().toString(),
    inventory_name,
    description,
    photo: req.file ? `http://localhost:5000/uploads/${req.file.filename}` : null
  };
  inventory.push(newItem);
  res.status(201).json(newItem);
});

app.get('/inventory/:id', (req, res) => {
  const item = inventory.find(i => i.id === req.params.id);
  item ? res.json(item) : res.status(404).send('Не знайдено');
});

app.put('/inventory/:id', (req, res) => {
  const { inventory_name, description } = req.body;
  inventory = inventory.map(item => 
    item.id === req.params.id ? { ...item, inventory_name, description } : item
  );
  res.json({ success: true });
});

app.put('/inventory/:id/photo', upload.single('photo'), (req, res) => {
  if (!req.file) return res.status(400).send('Файл не завантажено');
  inventory = inventory.map(item => 
    item.id === req.params.id ? { ...item, photo: `http://localhost:5000/uploads/${req.file.filename}` } : item
  );
  res.json({ success: true });
});

app.delete('/inventory/:id', (req, res) => {
  inventory = inventory.filter(i => i.id !== req.params.id);
  res.json({ success: true });
});

app.listen(5000, () => console.log('Сервер працює на http://localhost:5000'));