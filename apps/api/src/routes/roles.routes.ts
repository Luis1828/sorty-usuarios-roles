import { Router } from 'express'
import { 
  getRoles, 
  getRole, 
  createRoleController, 
  updateRoleController, 
  deleteRoleController 
} from '../controllers/roles.controller.js'
import { requireAuth, requirePermission, PERMISSIONS } from '../auth/authorization.js'

const router = Router()

// Todas las rutas requieren autenticación
router.use(requireAuth)

// GET /api/roles - Obtener todos los roles
router.get('/', 
  requirePermission(PERMISSIONS.ROLES_READ),
  getRoles
)

// GET /api/roles/:id - Obtener rol por ID
router.get('/:id', 
  requirePermission(PERMISSIONS.ROLES_READ),
  getRole
)

// POST /api/roles - Crear rol
router.post('/', 
  requirePermission(PERMISSIONS.ROLES_CREATE),
  createRoleController
)

// PUT /api/roles/:id - Actualizar rol
router.put('/:id', 
  requirePermission(PERMISSIONS.ROLES_UPDATE),
  updateRoleController
)

// DELETE /api/roles/:id - Eliminar rol
router.delete('/:id', 
  requirePermission(PERMISSIONS.ROLES_DELETE),
  deleteRoleController
)

export default router
