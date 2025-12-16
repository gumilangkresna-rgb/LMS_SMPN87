import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function main() {
    // Admin
    await prisma.user.upsert({
        where: { username: 'admin' },
        update: {},
        create: {
            username: 'admin',
            password: 'password', // Plain text for demo
            name: 'Administrator',
            role: 'ADMIN',
        },
    })

    // Teacher
    await prisma.user.upsert({
        where: { username: 'guru' },
        update: {},
        create: {
            username: 'guru',
            password: 'password',
            name: 'Budi Santoso',
            role: 'TEACHER',
        },
    })

    // Student
    await prisma.user.upsert({
        where: { username: 'siswa' },
        update: {},
        create: {
            username: 'siswa',
            password: 'password',
            name: 'Andi Pratama',
            role: 'STUDENT',
        },
    })

    console.log('Seeding finished.')
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error(e)
        await prisma.$disconnect()
        process.exit(1)
    })
