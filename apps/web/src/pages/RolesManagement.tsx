import React, { useState, useEffect } from 'react'
import { apiClient, type Role } from '../lib/api'

const PERMISSIONS = {
  USERS_CREATE: 'users.create',
  USERS_READ: 'users.read',
  USERS_UPDATE: 'users.update',
  USERS_DELETE: 'users.delete',
  ROLES_CREATE: 'roles.create',
  ROLES_READ: 'roles.read',
  ROLES_UPDATE: 'roles.update',
  ROLES_DELETE: 'roles.delete',
  ASSETS_CREATE: 'assets.create',
  ASSETS_READ: 'assets.read',
  ASSETS_UPDATE: 'assets.update',
  ASSETS_DELETE: 'assets.delete',
  CATEGORIES_CREATE: 'categories.create',
  CATEGORIES_READ: 'categories.read',
  CATEGORIES_UPDATE: 'categories.update',
  CATEGORIES_DELETE: 'categories.delete',
  ASSIGNMENTS_CREATE: 'assignments.create',
  ASSIGNMENTS_READ: 'assignments.read',
  ASSIGNMENTS_UPDATE: 'assignments.update',
  ASSIGNMENTS_DELETE: 'assignments.delete'
} as const

const PERMISSION_GROUPS = {
  'Usuarios': [PERMISSIONS.USERS_CREATE, PERMISSIONS.USERS_READ, PERMISSIONS.USERS_UPDATE, PERMISSIONS.USERS_DELETE],
  'Roles': [PERMISSIONS.ROLES_CREATE, PERMISSIONS.ROLES_READ, PERMISSIONS.ROLES_UPDATE, PERMISSIONS.ROLES_DELETE],
  'Activos': [PERMISSIONS.ASSETS_CREATE, PERMISSIONS.ASSETS_READ, PERMISSIONS.ASSETS_UPDATE, PERMISSIONS.ASSETS_DELETE],
  'Categorías': [PERMISSIONS.CATEGORIES_CREATE, PERMISSIONS.CATEGORIES_READ, PERMISSIONS.CATEGORIES_UPDATE, PERMISSIONS.CATEGORIES_DELETE],
  'Asignaciones': [PERMISSIONS.ASSIGNMENTS_CREATE, PERMISSIONS.ASSIGNMENTS_READ, PERMISSIONS.ASSIGNMENTS_UPDATE, PERMISSIONS.ASSIGNMENTS_DELETE]
}

const RolesManagement: React.FC = () => {
  const [roles, setRoles] = useState<Role[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [editingRole, setEditingRole] = useState<Role | null>(null)

  const [formData, setFormData] = useState({
    name: '',
    description: '',
    permissions: [] as string[],
    isActive: true
  })

  useEffect(() => {
    loadRoles()
  }, [])

  const loadRoles = async () => {
    try {
      setLoading(true)
      const response = await apiClient.getRoles()
      if (response.success && response.data) {
        setRoles(response.data)
      }
    } catch (err) {
      setError('Error al cargar los roles')
      console.error('Error loading roles:', err)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateRole = async (e: React.FormEvent) => {
    e.preventDefault()
    try {
      const response = await apiClient.createRole(formData)
      if (response.success) {
        setShowCreateModal(false)
        resetForm()
        loadRoles()
      } else {
        setError(response.error || 'Error al crear rol')
      }
    } catch (err) {
      setError('Error al crear rol')
      console.error('Error creating role:', err)
    }
  }

  const handleUpdateRole = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!editingRole) return

    try {
      const response = await apiClient.updateRole(editingRole.id, formData)
      if (response.success) {
        setShowCreateModal(false)
        setEditingRole(null)
        resetForm()
        loadRoles()
      } else {
        setError(response.error || 'Error al actualizar rol')
      }
    } catch (err) {
      setError('Error al actualizar rol')
      console.error('Error updating role:', err)
    }
  }

  const handleDeleteRole = async (roleId: string) => {
    if (!confirm('¿Estás seguro de que quieres eliminar este rol?')) {
      return
    }

    try {
      const response = await apiClient.deleteRole(roleId)
      if (response.success) {
        loadRoles()
      } else {
        setError(response.error || 'Error al eliminar rol')
      }
    } catch (err) {
      setError('Error al eliminar rol')
      console.error('Error deleting role:', err)
    }
  }

  const resetForm = () => {
    setFormData({
      name: '',
      description: '',
      permissions: [],
      isActive: true
    })
  }

  const startEditing = (role: Role) => {
    setEditingRole(role)
    setFormData({
      name: role.name,
      description: role.description || '',
      permissions: [...role.permissions],
      isActive: role.isActive
    })
    setShowCreateModal(true)
  }

  const togglePermission = (permission: string) => {
    setFormData(prev => ({
      ...prev,
      permissions: prev.permissions.includes(permission)
        ? prev.permissions.filter(p => p !== permission)
        : [...prev.permissions, permission]
    }))
  }

  const toggleGroup = (groupPermissions: string[]) => {
    const allSelected = groupPermissions.every(p => formData.permissions.includes(p))
    
    if (allSelected) {
      // Deseleccionar todo el grupo
      setFormData(prev => ({
        ...prev,
        permissions: prev.permissions.filter(p => !groupPermissions.includes(p))
      }))
    } else {
      // Seleccionar todo el grupo
      setFormData(prev => ({
        ...prev,
        permissions: [...new Set([...prev.permissions, ...groupPermissions])]
      }))
    }
  }

  if (loading) {
    return (
      <div className="flex justify-center items-center h-64">
        <div className="text-lg">Cargando roles...</div>
      </div>
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">Gestión de Roles</h1>
        <button
          onClick={() => {
            resetForm()
            setEditingRole(null)
            setShowCreateModal(true)
          }}
          className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700"
        >
          Crear Rol
        </button>
      </div>

      {error && (
        <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded mb-4">
          {error}
        </div>
      )}

      <div className="grid gap-6">
        {roles.map((role) => (
          <div key={role.id} className="bg-white shadow rounded-lg p-6">
            <div className="flex justify-between items-start">
              <div className="flex-1">
                <h3 className="text-lg font-medium text-gray-900">{role.name}</h3>
                {role.description && (
                  <p className="text-sm text-gray-600 mt-1">{role.description}</p>
                )}
                <div className="mt-3">
                  <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                    role.isActive 
                      ? 'bg-green-100 text-green-800' 
                      : 'bg-red-100 text-red-800'
                  }`}>
                    {role.isActive ? 'Activo' : 'Inactivo'}
                  </span>
                </div>
                <div className="mt-4">
                  <h4 className="text-sm font-medium text-gray-700 mb-2">Permisos:</h4>
                  <div className="flex flex-wrap gap-2">
                    {role.permissions.map((permission) => (
                      <span
                        key={permission}
                        className="inline-flex items-center px-2 py-1 rounded-md text-xs font-medium bg-blue-100 text-blue-800"
                      >
                        {permission}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
              <div className="flex space-x-4 ml-4">
                <button
                  onClick={() => startEditing(role)}
                  className="px-3 py-1 text-sm font-medium text-indigo-600 bg-indigo-50 hover:bg-indigo-100 rounded-md transition-colors"
                >
                  ✏️ Editar
                </button>
                <button
                  onClick={() => handleDeleteRole(role.id)}
                  className="px-3 py-1 text-sm font-medium text-red-600 bg-red-50 hover:bg-red-100 rounded-md transition-colors"
                >
                  🗑️ Eliminar
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal de Creación/Edición */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <h3 className="text-lg font-medium text-gray-900 mb-4">
                {editingRole ? 'Editar Rol' : 'Crear Rol'}
              </h3>
              
              <form onSubmit={editingRole ? handleUpdateRole : handleCreateRole}>
                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nombre del Rol
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Descripción
                  </label>
                  <textarea
                    value={formData.description}
                    onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                    className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500"
                    rows={3}
                  />
                </div>

                <div className="mb-4">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Permisos
                  </label>
                  <div className="space-y-4">
                    {Object.entries(PERMISSION_GROUPS).map(([groupName, groupPermissions]) => (
                      <div key={groupName} className="border rounded-lg p-4">
                        <div className="flex items-center justify-between mb-2">
                          <h4 className="text-sm font-medium text-gray-900">{groupName}</h4>
                          <button
                            type="button"
                            onClick={() => toggleGroup(groupPermissions)}
                            className="text-xs text-blue-600 hover:text-blue-800"
                          >
                            {groupPermissions.every(p => formData.permissions.includes(p)) 
                              ? 'Deseleccionar todo' 
                              : 'Seleccionar todo'
                            }
                          </button>
                        </div>
                        <div className="grid grid-cols-2 gap-2">
                          {groupPermissions.map((permission) => (
                            <label key={permission} className="flex items-center">
                              <input
                                type="checkbox"
                                checked={formData.permissions.includes(permission)}
                                onChange={() => togglePermission(permission)}
                                className="mr-2"
                              />
                              <span className="text-sm text-gray-700">{permission}</span>
                            </label>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {editingRole && (
                  <div className="mb-4">
                    <label className="flex items-center">
                      <input
                        type="checkbox"
                        checked={formData.isActive}
                        onChange={(e) => setFormData({ ...formData, isActive: e.target.checked })}
                        className="mr-2"
                      />
                      <span className="text-sm font-medium text-gray-700">Rol activo</span>
                    </label>
                  </div>
                )}

                <div className="flex justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => {
                      setShowCreateModal(false)
                      setEditingRole(null)
                      resetForm()
                    }}
                    className="px-4 py-2 text-sm font-medium text-gray-700 bg-gray-200 rounded-md hover:bg-gray-300"
                  >
                    Cancelar
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700"
                  >
                    {editingRole ? 'Actualizar' : 'Crear'}
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default RolesManagement
