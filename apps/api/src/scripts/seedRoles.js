import { PrismaClient } from '@prisma/client'

const prisma = new PrismaClient()

async function seedRoles() {
  console.log('🌱 Seeding roles...')
  console.log('🔗 Connecting to database...')

  // Definir los roles del sistema
  const roles = [
    {
      name: 'Administrador',
      description: 'Acceso total al sistema. Puede gestionar usuarios, roles, activos y todas las funcionalidades.',
      permissions: [
        'users.create',
        'users.read',
        'users.update',
        'users.delete',
        'roles.create',
        'roles.read',
        'roles.update',
        'roles.delete',
        'assets.create',
        'assets.read',
        'assets.update',
        'assets.delete',
        'categories.create',
        'categories.read',
        'categories.update',
        'categories.delete',
        'assignments.create',
        'assignments.read',
        'assignments.update',
        'assignments.delete'
      ]
    },
    {
      name: 'Encargado de Inventario',
      description: 'Puede gestionar activos (alta, baja, actualización) y categorías.',
      permissions: [
        'assets.create',
        'assets.read',
        'assets.update',
        'assets.delete',
        'categories.create',
        'categories.read',
        'categories.update',
        'categories.delete',
        'assignments.create',
        'assignments.read',
        'assignments.update',
        'assignments.delete'
      ]
    },
    {
      name: 'Responsable de Activo',
      description: 'Puede visualizar activos asignados y realizar solicitudes de mantenimiento.',
      permissions: [
        'assets.read',
        'assignments.read'
      ]
    }
  ]

  try {
    // Limpiar roles existentes
    await prisma.role.deleteMany()
    console.log('🧹 Cleaned existing roles')

    // Crear roles
    for (const roleData of roles) {
      const role = await prisma.role.create({
        data: roleData
      })
      console.log(`✅ Created role: ${role.name}`)
    }

    console.log('🎉 Roles seeded successfully!')
  } catch (error) {
    console.error('❌ Error seeding roles:', error)
    throw error
  } finally {
    await prisma.$disconnect()
  }
}

// Ejecutar el script
console.log('🚀 Starting seedRoles script...')
seedRoles()
  .then(() => {
    console.log('✅ Script completed successfully!')
    process.exit(0)
  })
  .catch((error) => {
    console.error('❌ Script failed:', error)
    process.exit(1)
  })

export { seedRoles }
