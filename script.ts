import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
  console.log("🚀 Начинаем работу с базой...")

  // 1. Создаем пользователя
  const user = await prisma.user.create({
    data: {
      name: 'Alice', // Можешь поменять имя на свое
      email: 'alice@example.com',
    },
  })
  console.log('✅ Создан новый пользователь:', user)

  // 2. Читаем всех
  const allUsers = await prisma.user.findMany()
  console.log('📦 Все пользователи в базе:', allUsers)
}

main()
  .then(async () => {
    await prisma.$disconnect()
  })
  .catch(async (e) => {
    console.error(e)
    await prisma.$disconnect()
    process.exit(1)
  });