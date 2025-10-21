import { Request, Response } from 'express'
import { CategoryService } from '../assets/categoryService.js'
import { createCategorySchema, updateCategorySchema } from '../assets/schemas.js'
import { z } from 'zod'

// Obtener todas las categorías
export async function getAllCategories(req: Request, res: Response) {
  try {
    const categories = await CategoryService.getAllCategories()
    res.json({ success: true, data: categories })
  } catch (error: any) {
    console.error('Error getting categories:', error)
    res.status(500).json({ success: false, error: error.message })
  }
}

// Obtener categoría por ID
export async function getCategoryById(req: Request, res: Response) {
  try {
    const { id } = req.params
    const category = await CategoryService.getCategoryById(id)
    res.json({ success: true, data: category })
  } catch (error: any) {
    console.error('Error getting category by ID:', error)
    res.status(404).json({ success: false, error: error.message })
  }
}

// Crear categoría
export async function createCategory(req: Request, res: Response) {
  try {
    const validatedData = createCategorySchema.parse(req.body)
    const category = await CategoryService.createCategory(validatedData)
    
    res.status(201).json({ success: true, data: category })
  } catch (error: any) {
    console.error('Error creating category:', error)
    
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

// Actualizar categoría
export async function updateCategory(req: Request, res: Response) {
  try {
    const { id } = req.params
    const validatedData = updateCategorySchema.parse(req.body)
    const category = await CategoryService.updateCategory(id, validatedData)
    
    res.json({ success: true, data: category })
  } catch (error: any) {
    console.error('Error updating category:', error)
    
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

// Eliminar categoría
export async function deleteCategory(req: Request, res: Response) {
  try {
    const { id } = req.params
    await CategoryService.deleteCategory(id)
    
    res.json({ success: true, message: 'Categoría eliminada correctamente' })
  } catch (error: any) {
    console.error('Error deleting category:', error)
    
    if (error.message.includes('no encontrado')) {
      return res.status(404).json({ success: false, error: error.message })
    }
    
    if (error.message.includes('tiene activos asociados')) {
      return res.status(409).json({ success: false, error: error.message })
    }
    
    res.status(500).json({ success: false, error: error.message })
  }
}
