import React from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../contexts/AuthContext'
import { usePermissions } from '../hooks/usePermissions'

interface ProtectedRouteProps {
  children: React.ReactNode
  requiredPermission?: string
  requiredPermissions?: string[]
  requiredRole?: string
  requiredRoles?: string[]
  requireAll?: boolean // Si true, requiere todos los permisos/roles, si false, requiere al menos uno
  fallback?: React.ReactNode
  requireAuth?: boolean // Si false, solo permite acceso si NO está autenticado
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requiredPermission,
  requiredPermissions,
  requiredRole,
  requiredRoles,
  requireAll = false,
  requireAuth = true,
  fallback = (
    <div className="flex justify-center items-center h-64">
      <div className="text-center">
        <h2 className="text-xl font-semibold text-gray-900 mb-2">Acceso Denegado</h2>
        <p className="text-gray-600">No tienes permisos para acceder a esta página.</p>
      </div>
    </div>
  )
}) => {
  const { user, loading } = useAuth()
  const navigate = useNavigate()
  const { 
    hasPermission, 
    hasAnyPermission, 
    hasAllPermissions, 
    hasRole, 
    hasAnyRole 
  } = usePermissions()

  // Mostrar loading mientras se verifica la autenticación
  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-lg">Verificando permisos...</div>
      </div>
    )
  }

  // Si requireAuth es false, solo permitir acceso si NO está autenticado (rutas públicas)
  if (requireAuth === false) {
    if (user) {
      // Si está autenticado, redirigir a la página principal
      navigate('/assets', { replace: true })
      return null
    }
    // Si no está autenticado, permitir acceso
    return <>{children}</>
  }

  // Si no hay usuario autenticado y se requiere autenticación
  if (!user) {
    return fallback
  }

  // Verificar permisos específicos
  if (requiredPermission && !hasPermission(requiredPermission)) {
    return <>{fallback}</>
  }

  if (requiredPermissions && requiredPermissions.length > 0) {
    const hasRequiredPermissions = requireAll 
      ? hasAllPermissions(requiredPermissions)
      : hasAnyPermission(requiredPermissions)
    
    if (!hasRequiredPermissions) {
      return <>{fallback}</>
    }
  }

  // Verificar roles específicos
  if (requiredRole && !hasRole(requiredRole)) {
    return <>{fallback}</>
  }

  if (requiredRoles && requiredRoles.length > 0) {
    if (!hasAnyRole(requiredRoles)) {
      return <>{fallback}</>
    }
  }

  // Si pasa todas las verificaciones, mostrar el contenido
  return <>{children}</>
}

export default ProtectedRoute