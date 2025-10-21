import { PrismaClient } from '@prisma/client'
import argon2 from 'argon2'

const prisma = new PrismaClient()

async function createAdminUser() {
  console.log('👤 Creando usuario administrador...')

  try {
    // Buscar el rol de Administrador
    const adminRole = await prisma.role.findFirst({
      where: { name: 'Administrador' }
    })

    if (!adminRole) {
      console.error('❌ No se encontró el rol de Administrador. Ejecuta primero: npm run seed:roles')
      return
    }

    // Verificar si ya existe un usuario administrador
    const existingAdmin = await prisma.user.findFirst({
      where: {
        role: {
          name: 'Administrador'
        }
      }
    })

    if (existingAdmin) {
      console.log('✅ Ya existe un usuario administrador:', existingAdmin.email)
      return
    }

    // Crear usuario administrador
    const hashedPassword = await argon2.hash('admin123')
    
    const adminUser = await prisma.user.create({
      data: {
        email: 'admin@sorty.com',
        password: hashedPassword,
        firstName: 'Administrador',
        lastName: 'Sistema',
        roleId: adminRole.id,
        isActive: true
      },
      include: {
        role: true
      }
    })

    console.log('✅ Usuario administrador creado exitosamente!')
    console.log('📧 Email: admin@sorty.com')
    console.log('🔑 Contraseña: admin123')
    console.log('👤 Rol:', adminUser.role.name)

  } catch (error) {
    console.error('❌ Error creando usuario administrador:', error)
  } finally {
    await prisma.$disconnect()
  }
}

// Ejecutar el script
createAdminUser()
  .then(() => {
    console.log('🎉 Script completado!')
    process.exit(0)
  })
  .catch((error) => {
    console.error('❌ Script falló:', error)
    process.exit(1)
  })
