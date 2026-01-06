import express from 'express';
import { PrismaClient } from '@prisma/client';

const prisma = new PrismaClient();
const app = express();
const PORT = 3000;

// Обязательно: разрешаем серверу читать JSON из запросов
app.use(express.json());

// 1. Читаем пользователей (GET)
app.get('/users', async (req, res) => {
  const users = await prisma.user.findMany();
  res.json(users);
});

// 2. Создаем пользователя (POST) <--- НОВАЯ ЧАСТЬ
app.post('/users', async (req, res) => {
  try {
    const { name, email } = req.body; // Получаем данные от клиента
    
    const newUser = await prisma.user.create({
      data: { name, email },
    });
    
    console.log("✅ Добавлен юзер:", newUser.name);
    res.json(newUser); // Отвечаем клиенту созданным объектом
  } catch (error) {
    res.status(400).json({ error: 'Ошибка! Возможно, такой email уже занят.' });
  }
});

app.listen(PORT, () => {
  console.log(`🚀 Сервер готов: http://localhost:${PORT}`);
});