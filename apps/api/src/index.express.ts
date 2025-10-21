import express from 'express'
import cors from 'cors'
import authRoutes from './routes/auth.routes.js'
import usersRoutes from './routes/users.routes.js'
import rolesRoutes from './routes/roles.routes.js'
import categoriesRoutes from './routes/categories.routes.express.js'
import assetsRoutes from './routes/assets.routes.express.js'

const app = express()

// Middleware
app.use(cors())
app.use(express.json())

// Health check
app.get('/health', (req, res) => {
  res.json({ ok: true, timestamp: new Date().toISOString() })
})

// Rutas
app.use('/api/auth', authRoutes)
app.use('/api/users', usersRoutes)
app.use('/api/roles', rolesRoutes)
app.use('/api/categories', categoriesRoutes)
app.use('/api/assets', assetsRoutes)

const port = Number(process.env.PORT || 4000)
app.listen(port, '0.0.0.0', () => {
  console.log(`🚀 API corriendo en http://localhost:${port}`)
  console.log(`📦 Sistema de Gestión de Inventarios disponible en las rutas:`)
  console.log(`   AUTH:`)
  console.log(`     POST   /api/auth/register - Registrar usuario`)
  console.log(`     POST   /api/auth/login - Iniciar sesión`)
  console.log(`     GET    /api/auth/me - Información del usuario`)
  console.log(`     GET    /api/auth/roles - Obtener roles disponibles`)
  console.log(`   USERS:`)
  console.log(`     GET    /api/users - Listar usuarios`)
  console.log(`     GET    /api/users/:id - Obtener usuario`)
  console.log(`     PUT    /api/users/:id - Actualizar usuario`)
  console.log(`     DELETE /api/users/:id - Eliminar usuario`)
  console.log(`   ROLES:`)
  console.log(`     GET    /api/roles - Listar roles`)
  console.log(`     GET    /api/roles/:id - Obtener rol`)
  console.log(`     POST   /api/roles - Crear rol`)
  console.log(`     PUT    /api/roles/:id - Actualizar rol`)
  console.log(`     DELETE /api/roles/:id - Eliminar rol`)
  console.log(`   CATEGORIES:`)
  console.log(`     GET    /api/categories - Listar categorías`)
  console.log(`     POST   /api/categories - Crear categoría`)
  console.log(`   ASSETS:`)
  console.log(`     GET    /api/assets - Listar activos`)
  console.log(`     POST   /api/assets - Crear activo`)
})
