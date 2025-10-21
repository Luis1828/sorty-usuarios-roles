import { Request, Response } from 'express'
import { registerUser, loginUser, getAllRoles } from '../auth/service.js'
import { registerSchema, loginSchema } from '../auth/schemas.js'
import { z } from 'zod'

// Registrar usuario
export async function register(req: Request, res: Response) {
  try {
    const validatedData = registerSchema.parse(req.body)
    const result = await registerUser(validatedData)
    
    res.status(201).json({
      success: true,
      message: 'Usuario registrado exitosamente',
      data: result
    })
  } catch (error) {
    console.error('Error in register:', error)
    
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        error: 'Datos de entrada inválidos',
        details: error.errors
      })
    }

    if (error instanceof Error) {
      if (error.message === 'El usuario ya existe') {
        return res.status(409).json({
          success: false,
          error: error.message
        })
      }
      
      if (error.message.includes('rol por defecto')) {
        return res.status(500).json({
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

// Iniciar sesión
export async function login(req: Request, res: Response) {
  try {
    const validatedData = loginSchema.parse(req.body)
    const result = await loginUser(validatedData)
    
    res.json({
      success: true,
      message: 'Login exitoso',
      data: result
    })
  } catch (error) {
    console.error('Error in login:', error)
    
    if (error instanceof z.ZodError) {
      return res.status(400).json({
        success: false,
        error: 'Datos de entrada inválidos',
        details: error.errors
      })
    }

    if (error instanceof Error) {
      if (error.message === 'Credenciales inválidas') {
        return res.status(401).json({
          success: false,
          error: error.message
        })
      }
      
      if (error.message === 'La cuenta está desactivada') {
        return res.status(401).json({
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

// Obtener información del usuario actual
export async function me(req: Request, res: Response) {
  try {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Usuario no autenticado'
      })
    }

    res.json({
      success: true,
      data: {
        user: req.user
      }
    })
  } catch (error) {
    console.error('Error in me:', error)
    res.status(500).json({
      success: false,
      error: 'Error interno del servidor'
    })
  }
}

// Obtener roles disponibles (para el formulario de registro)
export async function getAvailableRoles(req: Request, res: Response) {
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
