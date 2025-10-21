import { useEffect } from 'react'
import { Route, Routes, Navigate, Link } from 'react-router-dom'
import { AuthProvider, useAuth } from './contexts/AuthContext'
import RootRedirect from './components/RootRedirect'
import Login from './pages/Login'
import Register from './pages/Register'
import AssetsList from './pages/AssetsList'
import { AssetsDashboard } from './pages/AssetsDashboard'
import UsersManagement from './pages/UsersManagement'
import RolesManagement from './pages/RolesManagement'
import { usePermissions } from './hooks/usePermissions'

function AppContent() {
  const { user, logout } = useAuth()
  const { canManageUsers, canManageRoles, canViewAssets } = usePermissions()

  return (
    <Routes>
      <Route path="/" element={<RootRedirect />} />
      
      {/* Public routes - Sin protección */}
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      {/* Protected routes - Solo para usuarios autenticados */}
      <Route 
        path="/assets" 
        element={
          user ? (
            <div className="min-h-screen bg-gray-50">
              <header className="bg-white shadow">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="flex justify-between h-16">
                    <Link to="/assets" className="flex items-center hover:opacity-80 transition-opacity duration-200">
                      <img 
                        src="/images/logo.png" 
                        alt="Sorty Logo" 
                        className="h-16 w-auto"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                      />
                      <span className="text-2xl font-bold text-blue-600 -ml-2">
                        Sorty
                      </span>
                    </Link>
                    
                    <nav className="flex items-center space-x-4">
                      {canViewAssets() && (
                        <Link 
                          to="/assets"
                          className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium"
                        >
                          📦 Catálogo
                        </Link>
                      )}
                      {canViewAssets() && (
                        <Link 
                          to="/assets-old"
                          className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium"
                        >
                          Lista Simple
                        </Link>
                      )}
                      {canManageUsers() && (
                        <Link 
                          to="/users"
                          className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium"
                        >
                          👥 Usuarios
                        </Link>
                      )}
                      {canManageRoles() && (
                        <Link 
                          to="/roles"
                          className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium"
                        >
                          🔐 Roles
                        </Link>
                      )}
                      <div className="flex items-center space-x-4">
                        <span className="text-sm text-gray-600">
                          {user?.firstName && user?.lastName 
                            ? `${user.firstName} ${user.lastName}` 
                            : user?.email
                          } ({user?.role?.name})
                        </span>
                        <button
                          onClick={logout}
                          className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-md text-sm font-medium"
                        >
                          Cerrar Sesión
                        </button>
                      </div>
                    </nav>
                  </div>
                </div>
              </header>

              <main>
                <AssetsDashboard />
              </main>
            </div>
          ) : (
            <div className="flex justify-center items-center h-64">
              <div className="text-center">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Acceso Denegado</h2>
                <p className="text-gray-600">Debes iniciar sesión para acceder a esta página.</p>
                <Link 
                  to="/login" 
                  className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                >
                  Iniciar Sesión
                </Link>
              </div>
            </div>
          )
        } 
      />
      
      {/* Ruta para la lista simple de activos */}
      <Route 
        path="/assets-old" 
        element={
          user ? (
            <div className="min-h-screen bg-gray-50">
              <header className="bg-white shadow">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="flex justify-between h-16">
                    <Link to="/assets" className="flex items-center hover:opacity-80 transition-opacity duration-200">
                      <img 
                        src="/images/logo.png" 
                        alt="Sorty Logo" 
                        className="h-16 w-auto"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                      />
                      <span className="text-2xl font-bold text-blue-600 -ml-2">
                        Sorty
                      </span>
                    </Link>
                    
                    <nav className="flex items-center space-x-4">
                      {canViewAssets() && (
                        <Link 
                          to="/assets"
                          className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium"
                        >
                          📦 Catálogo
                        </Link>
                      )}
                      {canViewAssets() && (
                        <Link 
                          to="/assets-old"
                          className="text-blue-600 hover:text-blue-800 px-3 py-2 rounded-md text-sm font-medium"
                        >
                          Lista Simple
                        </Link>
                      )}
                      {canManageUsers() && (
                        <Link 
                          to="/users"
                          className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium"
                        >
                          👥 Usuarios
                        </Link>
                      )}
                      {canManageRoles() && (
                        <Link 
                          to="/roles"
                          className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium"
                        >
                          🔐 Roles
                        </Link>
                      )}
                      <div className="flex items-center space-x-4">
                        <span className="text-sm text-gray-600">
                          {user?.firstName && user?.lastName 
                            ? `${user.firstName} ${user.lastName}` 
                            : user?.email
                          } ({user?.role?.name})
                        </span>
                        <button
                          onClick={logout}
                          className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-md text-sm font-medium"
                        >
                          Cerrar Sesión
                        </button>
                      </div>
                    </nav>
                  </div>
                </div>
              </header>

              <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                <AssetsList />
              </main>
            </div>
          ) : (
            <div className="flex justify-center items-center h-64">
              <div className="text-center">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Acceso Denegado</h2>
                <p className="text-gray-600">Debes iniciar sesión para acceder a esta página.</p>
                <Link 
                  to="/login" 
                  className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                >
                  Iniciar Sesión
                </Link>
              </div>
            </div>
          )
        } 
      />

      {/* Ruta para gestión de usuarios */}
      <Route 
        path="/users" 
        element={
          user && canManageUsers() ? (
            <div className="min-h-screen bg-gray-50">
              <header className="bg-white shadow">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="flex justify-between h-16">
                    <Link to="/assets" className="flex items-center hover:opacity-80 transition-opacity duration-200">
                      <img 
                        src="/images/logo.png" 
                        alt="Sorty Logo" 
                        className="h-16 w-auto"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                      />
                      <span className="text-2xl font-bold text-blue-600 -ml-2">
                        Sorty
                      </span>
                    </Link>
                    
                    <nav className="flex items-center space-x-4">
                      {canViewAssets() && (
                        <Link 
                          to="/assets"
                          className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium"
                        >
                          📦 Catálogo
                        </Link>
                      )}
                      {canViewAssets() && (
                        <Link 
                          to="/assets-old"
                          className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium"
                        >
                          Lista Simple
                        </Link>
                      )}
                      {canManageUsers() && (
                        <Link 
                          to="/users"
                          className="text-blue-600 hover:text-blue-800 px-3 py-2 rounded-md text-sm font-medium"
                        >
                          👥 Usuarios
                        </Link>
                      )}
                      {canManageRoles() && (
                        <Link 
                          to="/roles"
                          className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium"
                        >
                          🔐 Roles
                        </Link>
                      )}
                      <div className="flex items-center space-x-4">
                        <span className="text-sm text-gray-600">
                          {user?.firstName && user?.lastName 
                            ? `${user.firstName} ${user.lastName}` 
                            : user?.email
                          } ({user?.role?.name})
                        </span>
                        <button
                          onClick={logout}
                          className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-md text-sm font-medium"
                        >
                          Cerrar Sesión
                        </button>
                      </div>
                    </nav>
                  </div>
                </div>
              </header>

              <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                <UsersManagement />
              </main>
            </div>
          ) : (
            <div className="flex justify-center items-center h-64">
              <div className="text-center">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Acceso Denegado</h2>
                <p className="text-gray-600">No tienes permisos para acceder a esta página.</p>
                <Link 
                  to="/assets" 
                  className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                >
                  Volver al Inicio
                </Link>
              </div>
            </div>
          )
        } 
      />

      {/* Ruta para gestión de roles */}
      <Route 
        path="/roles" 
        element={
          user && canManageRoles() ? (
            <div className="min-h-screen bg-gray-50">
              <header className="bg-white shadow">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="flex justify-between h-16">
                    <Link to="/assets" className="flex items-center hover:opacity-80 transition-opacity duration-200">
                      <img 
                        src="/images/logo.png" 
                        alt="Sorty Logo" 
                        className="h-16 w-auto"
                        onError={(e) => {
                          (e.target as HTMLImageElement).style.display = 'none';
                        }}
                      />
                      <span className="text-2xl font-bold text-blue-600 -ml-2">
                        Sorty
                      </span>
                    </Link>
                    
                    <nav className="flex items-center space-x-4">
                      {canViewAssets() && (
                        <Link 
                          to="/assets"
                          className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium"
                        >
                          📦 Catálogo
                        </Link>
                      )}
                      {canViewAssets() && (
                        <Link 
                          to="/assets-old"
                          className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium"
                        >
                          Lista Simple
                        </Link>
                      )}
                      {canManageUsers() && (
                        <Link 
                          to="/users"
                          className="text-gray-700 hover:text-blue-600 px-3 py-2 rounded-md text-sm font-medium"
                        >
                          👥 Usuarios
                        </Link>
                      )}
                      {canManageRoles() && (
                        <Link 
                          to="/roles"
                          className="text-blue-600 hover:text-blue-800 px-3 py-2 rounded-md text-sm font-medium"
                        >
                          🔐 Roles
                        </Link>
                      )}
                      <div className="flex items-center space-x-4">
                        <span className="text-sm text-gray-600">
                          {user?.firstName && user?.lastName 
                            ? `${user.firstName} ${user.lastName}` 
                            : user?.email
                          } ({user?.role?.name})
                        </span>
                        <button
                          onClick={logout}
                          className="bg-red-600 hover:bg-red-700 text-white px-3 py-2 rounded-md text-sm font-medium"
                        >
                          Cerrar Sesión
                        </button>
                      </div>
                    </nav>
                  </div>
                </div>
              </header>

              <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                <RolesManagement />
              </main>
            </div>
          ) : (
            <div className="flex justify-center items-center h-64">
              <div className="text-center">
                <h2 className="text-xl font-semibold text-gray-900 mb-2">Acceso Denegado</h2>
                <p className="text-gray-600">No tienes permisos para acceder a esta página.</p>
                <Link 
                  to="/assets" 
                  className="mt-4 inline-block bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
                >
                  Volver al Inicio
                </Link>
              </div>
            </div>
          )
        } 
      />
    </Routes>
  )
}

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  )
}
