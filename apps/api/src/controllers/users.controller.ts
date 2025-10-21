import { Request, Response } from 'express'
import { 
  getAllUsers, 
  getUserById, 
  updateUser, 
  deleteUser 
} from '../auth/service.js'
import { updateUserSchema } from '../auth/schemas.js'
import { z } from 'zod'

// Obtener todos los usuarios
export async function getUsers(req: Request, res: Response) {
  try {
    const users = await getAllUsers()
    
    res.json({
      success: true,
      data: users
    })
  } catch (error) {
    console.error('Error getting users:', error)
    res.status(500).json({
      success: false,
      error: 'Error interno del servidor'
    })
  }
}

// Obtener usuario por ID
export async function getUser(req: Request, res: Response) {
  try {
    const { id } = req.params
    
    if (!id) {
      return res.status(400).json({
        success: false,
        error: 'ID de usuario requerido'
      })
    }

    const user = await getUserById(id)
    
    if (!user) {
      return res.status(404).json({
        success: false,
        error: 'Usuario no encontrado'
      })
    }

    res.json({
      success: true,
      data: user
    })
  } catch (error) {
    console.error('Error getting user:', error)
    res.status(500).json({
      success: false,
      error: 'Error interno del servidor'
    })
  }
}

// Actualizar usuario
export async function updateUserController(req: Request, res: Response) {
  try {
    const { id } = req.params
    
    if (!id) {
      return res.status(400).json({
        success: false,
        error: 'ID de usuario requerido'
      })
    }

    // Validar datos de entrada
    const validatedData = updateUserSchema.parse(req.body)
    
    const updatedUser = await updateUser(id, validatedData)
    
    res.json({
      success: true,
      data: updatedUser,
      message: 'Usuario actualizado correctamente'
    })
  } catch (error) {
    console.error('Error updating user:', error)
    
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
      
      if (error.message.includes('no existe')) {
        return res.status(400).json({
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

// Eliminar usuario
export async function deleteUserController(req: Request, res: Response) {
  try {
    const { id } = req.params
    
    if (!id) {
      return res.status(400).json({
        success: false,
        error: 'ID de usuario requerido'
      })
    }

    // No permitir que un usuario se elimine a sí mismo
    if (req.user?.userId === id) {
      return res.status(400).json({
        success: false,
        error: 'No puedes eliminar tu propia cuenta'
      })
    }

    await deleteUser(id)
    
    res.json({
      success: true,
      message: 'Usuario eliminado correctamente'
    })
  } catch (error) {
    console.error('Error deleting user:', error)
    
    if (error instanceof Error) {
      if (error.message.includes('no encontrado')) {
        return res.status(404).json({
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
