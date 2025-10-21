// API client configuration
const API_BASE_URL = (import.meta.env?.VITE_API_URL as string) || 'http://localhost:4000'

export interface ApiResponse<T = any> {
  success: boolean
  message?: string
  data?: T
  error?: string
}

export interface Role {
  id: string
  name: string
  description?: string
  permissions: string[]
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface User {
  id: string
  email: string
  firstName?: string
  lastName?: string
  role: Role
  isActive: boolean
  createdAt: string
  updatedAt: string
}

export interface AuthResponse {
  user: User
  token: string
}

class ApiClient {
  private baseURL: string
  private token: string | null = null

  constructor(baseURL: string) {
    this.baseURL = baseURL
    // Load token from localStorage on initialization
    this.token = localStorage.getItem('auth_token')
  }

  setToken(token: string | null) {
    this.token = token
    if (token) {
      localStorage.setItem('auth_token', token)
    } else {
      localStorage.removeItem('auth_token')
    }
  }

  getToken() {
    return this.token
  }

  private async request<T>(
    endpoint: string,
    options: RequestInit = {}
  ): Promise<ApiResponse<T>> {
    const url = `${this.baseURL}${endpoint}`
    
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
      ...(options.headers as Record<string, string>),
    }

    // Add authorization header if token exists
    if (this.token) {
      headers.Authorization = `Bearer ${this.token}`
      console.log('🔑 ApiClient: Sending request with token:', this.token.substring(0, 20) + '...')
    } else {
      console.log('❌ ApiClient: No token available for request to:', endpoint)
    }

    try {
      const response = await fetch(url, {
        ...options,
        headers,
      })

      // Si la respuesta no es ok, intentar obtener el mensaje de error
      if (!response.ok) {
        let errorMessage = `HTTP error! status: ${response.status}`
        
        try {
          const errorData = await response.json()
          errorMessage = errorData.error || errorData.message || errorMessage
        } catch {
          // Si no se puede parsear el JSON, usar el mensaje por defecto
        }
        
        throw new Error(errorMessage)
      }

      const data = await response.json()
      return data
    } catch (error) {
      console.error('API request failed:', error)
      throw error
    }
  }

  // Auth endpoints
  async register(email: string, password: string, firstName?: string, lastName?: string): Promise<ApiResponse<AuthResponse>> {
    return this.request<AuthResponse>('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, firstName, lastName }),
    })
  }

  async login(email: string, password: string): Promise<ApiResponse<AuthResponse>> {
    return this.request<AuthResponse>('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    })
  }

  async getMe(): Promise<ApiResponse<{ user: User }>> {
    return this.request<{ user: User }>('/api/auth/me')
  }

  async getAvailableRoles(): Promise<ApiResponse<Role[]>> {
    return this.request<Role[]>('/api/auth/roles')
  }

  // Users endpoints
  async getUsers(): Promise<ApiResponse<User[]>> {
    return this.request<User[]>('/api/users')
  }

  async getUser(id: string): Promise<ApiResponse<User>> {
    return this.request<User>(`/api/users/${id}`)
  }

  async updateUser(id: string, data: Partial<User>): Promise<ApiResponse<User>> {
    return this.request<User>(`/api/users/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    })
  }

  async deleteUser(id: string): Promise<ApiResponse> {
    return this.request(`/api/users/${id}`, {
      method: 'DELETE',
    })
  }

  // Roles endpoints
  async getRoles(): Promise<ApiResponse<Role[]>> {
    return this.request<Role[]>('/api/roles')
  }

  async getRole(id: string): Promise<ApiResponse<Role>> {
    return this.request<Role>(`/api/roles/${id}`)
  }

  async createRole(data: Omit<Role, 'id' | 'createdAt' | 'updatedAt'>): Promise<ApiResponse<Role>> {
    return this.request<Role>('/api/roles', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  }

  async updateRole(id: string, data: Partial<Role>): Promise<ApiResponse<Role>> {
    return this.request<Role>(`/api/roles/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    })
  }

  async deleteRole(id: string): Promise<ApiResponse> {
    return this.request(`/api/roles/${id}`, {
      method: 'DELETE',
    })
  }

  // Assets endpoints
  async getAssets(): Promise<ApiResponse<{ items: any[] }>> {
    return this.request<{ items: any[] }>('/api/assets')
  }

  // Health check
  async healthCheck(): Promise<ApiResponse> {
    return this.request('/health')
  }
}

export const apiClient = new ApiClient(API_BASE_URL)