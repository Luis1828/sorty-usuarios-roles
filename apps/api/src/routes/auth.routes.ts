import { Router } from 'express'
import { register, login, me, getAvailableRoles } from '../controllers/auth.controller.express.js'
import { requireAuth } from '../auth/authorization.js'

const router = Router()

// Rutas públicas
router.post('/register', register)
router.post('/login', login)
router.get('/roles', getAvailableRoles) // Obtener roles para el formulario de registro

// Rutas protegidas
router.get('/me', requireAuth, me)

export default router
