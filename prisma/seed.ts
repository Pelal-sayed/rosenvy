import { PrismaClient } from '../app/generated/prisma'
import bcrypt from 'bcryptjs'

const prisma = new PrismaClient()

async function main() {
  const hashedPassword = await bcrypt.hash('123456', 10)

  const admin = await prisma.user.upsert({
    where: { email: 'admin@rosenvy.com' },
    update: {},
    create: {
      email: 'admin@rosenvy.com',
      password: hashedPassword,
      name: 'Admin',
      role: 'ADMIN',
    },
  })

  console.log('✅ Admin created:', admin.email)
}

main()
 .catch((e) => console.error(e))
 .finally(async () => await prisma.$disconnect())