import { Router } from 'express'
import { 
  getAllAssets,
  getAssetById,
  getAssetByCode,
  createAsset,
  updateAsset,
  changeAssetStatus,
  deleteAsset,
  getAssetStats
} from '../controllers/assets.controller.express.js'
import { requireAuth, requirePermission, PERMISSIONS } from '../auth/authorization.js'

const router = Router()

// Todas las rutas requieren autenticación
router.use(requireAuth)

// Rutas de activos
router.get('/', 
  requirePermission(PERMISSIONS.ASSETS_READ),
  getAllAssets
)

router.post('/', 
  requirePermission(PERMISSIONS.ASSETS_CREATE),
  createAsset
)

router.get('/code/:code', 
  requirePermission(PERMISSIONS.ASSETS_READ),
  getAssetByCode
)

router.get('/:id', 
  requirePermission(PERMISSIONS.ASSETS_READ),
  getAssetById
)

router.put('/:id', 
  requirePermission(PERMISSIONS.ASSETS_UPDATE),
  updateAsset
)

router.patch('/:id/status', 
  requirePermission(PERMISSIONS.ASSETS_UPDATE),
  changeAssetStatus
)

router.delete('/:id', 
  requirePermission(PERMISSIONS.ASSETS_DELETE),
  deleteAsset
)

// Estadísticas
router.get('/stats', 
  requirePermission(PERMISSIONS.ASSETS_READ),
  getAssetStats
)

export default router
