import { Request, Response, NextFunction } from 'express'
import { verifyToken, type JWTPayload } from './jwt.js'

// Tipos de permisos del sistema
export const PERMISSIONS = {
  // Usuarios
  USERS_CREATE: 'users.create',
  USERS_READ: 'users.read',
  USERS_UPDATE: 'users.update',
  USERS_DELETE: 'users.delete',
  
  // Roles
  ROLES_CREATE: 'roles.create',
  ROLES_READ: 'roles.read',
  ROLES_UPDATE: 'roles.update',
  ROLES_DELETE: 'roles.delete',
  
  // Activos
  ASSETS_CREATE: 'assets.create',
  ASSETS_READ: 'assets.read',
  ASSETS_UPDATE: 'assets.update',
  ASSETS_DELETE: 'assets.delete',
  
  // Categorías
  CATEGORIES_CREATE: 'categories.create',
  CATEGORIES_READ: 'categories.read',
  CATEGORIES_UPDATE: 'categories.update',
  CATEGORIES_DELETE: 'categories.delete',
  
  // Asignaciones
  ASSIGNMENTS_CREATE: 'assignments.create',
  ASSIGNMENTS_READ: 'assignments.read',
  ASSIGNMENTS_UPDATE: 'assignments.update',
  ASSIGNMENTS_DELETE: 'assignments.delete'
} as const

// Extender el tipo Request para incluir el usuario autenticado
declare global {
  namespace Express {
    interface Request {
      user?: JWTPayload
    }
  }
}

// Middleware para verificar autenticación
export function requireAuth(req: Request, res: Response, next: NextFunction) {
  try {
    const authHeader = req.headers.authorization
    const token = extractTokenFromHeader(authHeader)

    if (!token) {
      return res.status(401).json({
        success: false,
        error: 'Token de acceso requerido'
      })
    }

    const payload = verifyToken(token)
    req.user = payload
    next()
  } catch (error) {
    return res.status(401).json({
      success: false,
      error: 'Token inválido o expirado'
    })
  }
}

// Middleware para verificar permisos específicos
export function requirePermission(permission: string) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Usuario no autenticado'
      })
    }

    const userPermissions = req.user.permissions || []
    
    if (!userPermissions.includes(permission)) {
      return res.status(403).json({
        success: false,
        error: 'No tienes permisos para realizar esta acción'
      })
    }

    next()
  }
}

// Middleware para verificar múltiples permisos (OR)
export function requireAnyPermission(permissions: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Usuario no autenticado'
      })
    }

    const userPermissions = req.user.permissions || []
    const hasPermission = permissions.some(permission => 
      userPermissions.includes(permission)
    )
    
    if (!hasPermission) {
      return res.status(403).json({
        success: false,
        error: 'No tienes permisos para realizar esta acción'
      })
    }

    next()
  }
}

// Middleware para verificar múltiples permisos (AND)
export function requireAllPermissions(permissions: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Usuario no autenticado'
      })
    }

    const userPermissions = req.user.permissions || []
    const hasAllPermissions = permissions.every(permission => 
      userPermissions.includes(permission)
    )
    
    if (!hasAllPermissions) {
      return res.status(403).json({
        success: false,
        error: 'No tienes todos los permisos necesarios para realizar esta acción'
      })
    }

    next()
  }
}

// Middleware para verificar rol específico
export function requireRole(role: string) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Usuario no autenticado'
      })
    }

    if (req.user.role !== role) {
      return res.status(403).json({
        success: false,
        error: 'No tienes el rol necesario para realizar esta acción'
      })
    }

    next()
  }
}

// Middleware para verificar múltiples roles
export function requireAnyRole(roles: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    if (!req.user) {
      return res.status(401).json({
        success: false,
        error: 'Usuario no autenticado'
      })
    }

    if (!roles.includes(req.user.role)) {
      return res.status(403).json({
        success: false,
        error: 'No tienes el rol necesario para realizar esta acción'
      })
    }

    next()
  }
}

// Función auxiliar para extraer token del header
function extractTokenFromHeader(authHeader?: string): string | null {
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return null
  }
  return authHeader.substring(7) // Remove 'Bearer ' prefix
}

// Función para verificar si un usuario tiene un permiso específico
export function hasPermission(user: JWTPayload, permission: string): boolean {
  const userPermissions = user.permissions || []
  return userPermissions.includes(permission)
}

// Función para verificar si un usuario tiene un rol específico
export function hasRole(user: JWTPayload, role: string): boolean {
  return user.role === role
}
