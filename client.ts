// Сразу проверяем, что файл запустился
console.log("🏁 Скрипт клиента запущен!");

async function testServer() {
  try {
    console.log("⏳ Пытаюсь подключиться к http://localhost:3000/users...");

    const randomEmail = `user${Date.now()}@test.com`;

    const response = await fetch('http://localhost:3000/users', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name: 'Bob The Builder',
        email: randomEmail
      })
    });

    console.log("📡 Статус ответа:", response.status);

    if (!response.ok) {
      throw new Error(`Ошибка сервера: ${response.statusText}`);
    }

    const result = await response.json();
    console.log("✅ УСПЕХ! Ответ от сервера:", result);

  } catch (error) {
    console.error("❌ ОШИБКА ПОДКЛЮЧЕНИЯ:", error);
  }
}

testServer();