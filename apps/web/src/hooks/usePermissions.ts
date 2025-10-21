import { useAuth } from '../contexts/AuthContext'

export const usePermissions = () => {
  const { user } = useAuth()

  const hasPermission = (permission: string): boolean => {
    if (!user || !user.role || !user.role.permissions) {
      return false
    }
    return user.role.permissions.includes(permission)
  }

  const hasAnyPermission = (permissions: string[]): boolean => {
    if (!user || !user.role || !user.role.permissions) {
      return false
    }
    return permissions.some(permission => user.role.permissions.includes(permission))
  }

  const hasAllPermissions = (permissions: string[]): boolean => {
    if (!user || !user.role || !user.role.permissions) {
      return false
    }
    return permissions.every(permission => user.role.permissions.includes(permission))
  }

  const hasRole = (roleName: string): boolean => {
    if (!user || !user.role) {
      return false
    }
    return user.role.name === roleName
  }

  const hasAnyRole = (roleNames: string[]): boolean => {
    if (!user || !user.role) {
      return false
    }
    return roleNames.includes(user.role.name)
  }

  const isAdmin = (): boolean => {
    return hasRole('Administrador')
  }

  const canManageUsers = (): boolean => {
    return hasAnyPermission(['users.create', 'users.read', 'users.update', 'users.delete'])
  }

  const canManageRoles = (): boolean => {
    return hasAnyPermission(['roles.create', 'roles.read', 'roles.update', 'roles.delete'])
  }

  const canManageAssets = (): boolean => {
    return hasAnyPermission(['assets.create', 'assets.read', 'assets.update', 'assets.delete'])
  }

  const canManageCategories = (): boolean => {
    return hasAnyPermission(['categories.create', 'categories.read', 'categories.update', 'categories.delete'])
  }

  const canViewAssets = (): boolean => {
    return hasPermission('assets.read')
  }

  return {
    hasPermission,
    hasAnyPermission,
    hasAllPermissions,
    hasRole,
    hasAnyRole,
    isAdmin,
    canManageUsers,
    canManageRoles,
    canManageAssets,
    canManageCategories,
    canViewAssets
  }
}
