import { Request, Response } from 'express'
import { 
  getAllRoles, 
  getRoleById, 
  createRole, 
  updateRole, 
  deleteRole 
} from '../auth/service.js'
import { createRoleSchema, updateRoleSchema } from '../auth/schemas.js'
import { z } from 'zod'

// Obtener todos los roles
export async function getRoles(req: Request, res: Response) {
  try {
    const roles = await getAllRoles()
    
    res.json({
      success: true,
      data: roles
    })
  } catch (error) {
    console.error('Error getting roles:', error)
    res.status(500).json({
      success: false,
      error: 'Error interno del servidor'
    })
  }
}

// Obtener rol por ID
export async function getRole(req: Request, res: Response) {
  try {
    const { id } = req.params
    
    if (!id) {
      return res.status(400).json({
        success: false,
        error: 'ID de rol requerido'
      })
    }

    const role = await getRoleById(id)
    
    if (!role) {
      return res.status(404).json({
        success: false,
        error: 'Rol no encontrado'
      })
    }

    res.json({
      success: true,
      data: role
    })
  } catch (error) {
    console.error('Error getting role:', error)
    res.status(500).json({
      success: false,
      error: 'Error interno del servidor'
    })
  }
}

// Crear rol
export async function createRoleController(req: Request, res: Response) {
  try {
    // Validar datos de entrada
    const validatedData = createRoleSchema.parse(req.body)
    
    const newRole = await createRole(validatedData)
    
    res.status(201).json({
      success: true,
      data: newRole,
      message: 'Rol creado correctamente'
    })
  } catch (error) {
    console.error('Error creating role:', error)
    
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        error: 'Datos de entrada inválidos',
        details: error.errors
      })
    }

    if (error instanceof Error) {
      if (error.message.includes('Ya existe un rol con ese nombre')) {
        return res.status(409).json({
          success: false,
          error: error.message
        })
      }
    }

    res.status(500).json({
      success: false,
      error: 'Error interno del servidor'
    })
  }
}

// Actualizar rol
export async function updateRoleController(req: Request, res: Response) {
  try {
    const { id } = req.params
    
    if (!id) {
      return res.status(400).json({
        success: false,
        error: 'ID de rol requerido'
      })
    }

    // Validar datos de entrada
    const validatedData = updateRoleSchema.parse(req.body)
    
    const updatedRole = await updateRole(id, validatedData)
    
    res.json({
      success: true,
      data: updatedRole,
      message: 'Rol actualizado correctamente'
    })
  } catch (error) {
    console.error('Error updating role:', error)
    
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        error: 'Datos de entrada inválidos',
        details: error.errors
      })
    }

    if (error instanceof Error) {
      if (error.message.includes('no encontrado')) {
        return res.status(404).json({
          success: false,
          error: error.message
        })
      }
      
      if (error.message.includes('Ya existe un rol con ese nombre')) {
        return res.status(409).json({
          success: false,
          error: error.message
        })
      }
    }

    res.status(500).json({
      success: false,
      error: 'Error interno del servidor'
    })
  }
}

// Eliminar rol
export async function deleteRoleController(req: Request, res: Response) {
  try {
    const { id } = req.params
    
    if (!id) {
      return res.status(400).json({
        success: false,
        error: 'ID de rol requerido'
      })
    }

    await deleteRole(id)
    
    res.json({
      success: true,
      message: 'Rol eliminado correctamente'
    })
  } catch (error) {
    console.error('Error deleting role:', error)
    
    if (error instanceof Error) {
      if (error.message.includes('no encontrado')) {
        return res.status(404).json({
          success: false,
          error: error.message
        })
      }
      
      if (error.message.includes('hay usuarios asignados')) {
        return res.status(409).json({
          success: false,
          error: error.message
        })
      }
    }

    res.status(500).json({
      success: false,
      error: 'Error interno del servidor'
    })
  }
}
