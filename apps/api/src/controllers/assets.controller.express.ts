import { Request, Response } from 'express'
import { AssetService } from '../assets/assetService.js'
import { 
  createAssetSchema, 
  updateAssetSchema, 
  assetFiltersSchema,
  changeStatusSchema 
} from '../assets/schemas.js'
import { z } from 'zod'

// Obtener todos los activos
export async function getAllAssets(req: Request, res: Response) {
  try {
    const filters = assetFiltersSchema.parse(req.query)
    const result = await AssetService.getAssets(filters)
    res.json({ success: true, data: result })
  } catch (error: any) {
    console.error('Error getting assets:', error)
    res.status(500).json({ success: false, error: error.message })
  }
}

// Obtener activo por ID
export async function getAssetById(req: Request, res: Response) {
  try {
    const { id } = req.params
    const asset = await AssetService.getAssetById(id)
    res.json({ success: true, data: asset })
  } catch (error: any) {
    console.error('Error getting asset by ID:', error)
    res.status(404).json({ success: false, error: error.message })
  }
}

// Obtener activo por código
export async function getAssetByCode(req: Request, res: Response) {
  try {
    const { code } = req.params
    const asset = await AssetService.getAssetByCode(code)
    res.json({ success: true, data: asset })
  } catch (error: any) {
    console.error('Error getting asset by code:', error)
    res.status(404).json({ success: false, error: error.message })
  }
}

// Crear activo
export async function createAsset(req: Request, res: Response) {
  try {
    const validatedData = createAssetSchema.parse(req.body)
    const userId = req.user?.userId
    
    if (!userId) {
      return res.status(401).json({ success: false, error: 'Usuario no autenticado' })
    }

    const asset = await AssetService.createAsset(validatedData, userId)
    res.status(201).json({ success: true, data: asset })
  } catch (error: any) {
    console.error('Error creating asset:', error)
    
    if (error instanceof z.ZodError) {
      return res.status(400).json({ 
        success: false, 
        error: 'Datos de entrada inválidos',
        details: error.errors 
      })
    }
    
    res.status(400).json({ success: false, error: error.message })
  }
}

// Actualizar activo
export async function updateAsset(req: Request, res: Response) {
  try {
    const { id } = req.params
    const validatedData = updateAssetSchema.parse(req.body)
    const asset = await AssetService.updateAsset(id, validatedData)
    
    res.json({ success: true, data: asset })
  } catch (error: any) {
    console.error('Error updating asset:', error)
    
    if (error instanceof z.ZodError) {
      return res.status(400).json({ 
        success: false, 
        error: 'Datos de entrada inválidos',
        details: error.errors 
      })
    }
    
    if (error.message.includes('no encontrado')) {
      return res.status(404).json({ success: false, error: error.message })
    }
    
    res.status(400).json({ success: false, error: error.message })
  }
}

// Cambiar estado del activo
export async function changeAssetStatus(req: Request, res: Response) {
  try {
    const { id } = req.params
    const validatedData = changeStatusSchema.parse(req.body)
    const asset = await AssetService.changeAssetStatus(id, validatedData.status)
    
    res.json({ success: true, data: asset })
  } catch (error: any) {
    console.error('Error changing asset status:', error)
    
    if (error instanceof z.ZodError) {
      return res.status(400).json({ 
        success: false, 
        error: 'Datos de entrada inválidos',
        details: error.errors 
      })
    }
    
    if (error.message.includes('no encontrado')) {
      return res.status(404).json({ success: false, error: error.message })
    }
    
    res.status(400).json({ success: false, error: error.message })
  }
}

// Eliminar activo
export async function deleteAsset(req: Request, res: Response) {
  try {
    const { id } = req.params
    await AssetService.deleteAsset(id)
    
    res.json({ success: true, message: 'Activo eliminado correctamente' })
  } catch (error: any) {
    console.error('Error deleting asset:', error)
    
    if (error.message.includes('no encontrado')) {
      return res.status(404).json({ success: false, error: error.message })
    }
    
    res.status(500).json({ success: false, error: error.message })
  }
}

// Obtener estadísticas de activos
export async function getAssetStats(req: Request, res: Response) {
  try {
    const stats = await AssetService.getAssetStats()
    res.json({ success: true, data: stats })
  } catch (error: any) {
    console.error('Error getting asset stats:', error)
    res.status(500).json({ success: false, error: error.message })
  }
}
