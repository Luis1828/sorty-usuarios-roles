import { Router } from 'express'
import { 
  getAllCategories,
  getCategoryById,
  createCategory,
  updateCategory,
  deleteCategory
} from '../controllers/categories.controller.express.js'
import { requireAuth, requirePermission, PERMISSIONS } from '../auth/authorization.js'

const router = Router()

// Todas las rutas requieren autenticación
router.use(requireAuth)

// Rutas CRUD de categorías
router.get('/', 
  requirePermission(PERMISSIONS.CATEGORIES_READ),
  getAllCategories
)

router.get('/:id', 
  requirePermission(PERMISSIONS.CATEGORIES_READ),
  getCategoryById
)

router.post('/', 
  requirePermission(PERMISSIONS.CATEGORIES_CREATE),
  createCategory
)

router.put('/:id', 
  requirePermission(PERMISSIONS.CATEGORIES_UPDATE),
  updateCategory
)

router.delete('/:id', 
  requirePermission(PERMISSIONS.CATEGORIES_DELETE),
  deleteCategory
)

export default router
