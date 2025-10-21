import { Router } from 'express'
import { 
  getUsers, 
  getUser, 
  updateUserController, 
  deleteUserController 
} from '../controllers/users.controller.js'
import { requireAuth, requirePermission, PERMISSIONS } from '../auth/authorization.js'

const router = Router()

// Todas las rutas requieren autenticación
router.use(requireAuth)

// GET /api/users - Obtener todos los usuarios
router.get('/', 
  requirePermission(PERMISSIONS.USERS_READ),
  getUsers
)

// GET /api/users/:id - Obtener usuario por ID
router.get('/:id', 
  requirePermission(PERMISSIONS.USERS_READ),
  getUser
)

// PUT /api/users/:id - Actualizar usuario
router.put('/:id', 
  requirePermission(PERMISSIONS.USERS_UPDATE),
  updateUserController
)

// DELETE /api/users/:id - Eliminar usuario
router.delete('/:id', 
  requirePermission(PERMISSIONS.USERS_DELETE),
  deleteUserController
)

export default router
