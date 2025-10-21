import argon2 from 'argon2'
import { PrismaClient } from '@prisma/client'
import { generateToken, type JWTPayload } from './jwt.js'
import type { RegisterInput, LoginInput, UpdateUserInput, CreateRoleInput, UpdateRoleInput } from './schemas.js'

const prisma = new PrismaClient()

export async function registerUser(data: RegisterInput) {
  // Verificar si el usuario ya existe
  const existingUser = await prisma.user.findUnique({
    where: { email: data.email }
  })

  if (existingUser) {
    throw new Error('El usuario ya existe')
  }

  // Buscar el rol por defecto "Responsable de Activo"
  const defaultRole = await prisma.role.findFirst({
    where: { name: 'Responsable de Activo' }
  })

  if (!defaultRole) {
    throw new Error('No se encontró el rol por defecto. Contacta al administrador.')
  }

  // Hash de la contraseña
  const hashedPassword = await argon2.hash(data.password)

  // Crear usuario con rol por defecto
  const user = await prisma.user.create({
    data: {
      email: data.email,
      password: hashedPassword,
      firstName: data.firstName,
      lastName: data.lastName,
      roleId: defaultRole.id
    },
    include: {
      role: true
    }
  })

  // Generar token
  const payload: JWTPayload = {
    userId: user.id,
    email: user.email,
    role: user.role.name,
    permissions: user.role.permissions
  }

  const token = generateToken(payload)

  return {
    user: {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      isActive: user.isActive,
      createdAt: user.createdAt
    },
    token
  }
}

export async function loginUser(data: LoginInput) {
  // Buscar usuario con su rol
  const user = await prisma.user.findUnique({
    where: { email: data.email },
    include: {
      role: true
    }
  })

  if (!user) {
    throw new Error('Credenciales inválidas')
  }

  if (!user.isActive) {
    throw new Error('La cuenta está desactivada')
  }

  // Verificar contraseña
  const isValidPassword = await argon2.verify(user.password, data.password)

  if (!isValidPassword) {
    throw new Error('Credenciales inválidas')
  }

  // Generar token
  const payload: JWTPayload = {
    userId: user.id,
    email: user.email,
    role: user.role.name,
    permissions: user.role.permissions
  }

  const token = generateToken(payload)

  return {
    user: {
      id: user.id,
      email: user.email,
      firstName: user.firstName,
      lastName: user.lastName,
      role: user.role,
      isActive: user.isActive,
      createdAt: user.createdAt
    },
    token
  }
}

// Funciones para gestión de usuarios
export async function getAllUsers() {
  return await prisma.user.findMany({
    include: {
      role: true
    },
    orderBy: {
      createdAt: 'desc'
    }
  })
}

export async function getUserById(id: string) {
  return await prisma.user.findUnique({
    where: { id },
    include: {
      role: true
    }
  })
}

export async function updateUser(id: string, data: UpdateUserInput) {
  // Verificar que el usuario existe
  const existingUser = await prisma.user.findUnique({
    where: { id }
  })

  if (!existingUser) {
    throw new Error('Usuario no encontrado')
  }

  // Si se está cambiando el rol, verificar que existe
  if (data.roleId) {
    const role = await prisma.role.findUnique({
      where: { id: data.roleId }
    })

    if (!role) {
      throw new Error('El rol especificado no existe')
    }
  }

  return await prisma.user.update({
    where: { id },
    data,
    include: {
      role: true
    }
  })
}

export async function deleteUser(id: string) {
  // Verificar que el usuario existe
  const existingUser = await prisma.user.findUnique({
    where: { id }
  })

  if (!existingUser) {
    throw new Error('Usuario no encontrado')
  }

  return await prisma.user.delete({
    where: { id }
  })
}

// Funciones para gestión de roles
export async function getAllRoles() {
  return await prisma.role.findMany({
    orderBy: {
      name: 'asc'
    }
  })
}

export async function getRoleById(id: string) {
  return await prisma.role.findUnique({
    where: { id }
  })
}

export async function createRole(data: CreateRoleInput) {
  // Verificar que el nombre del rol no existe
  const existingRole = await prisma.role.findUnique({
    where: { name: data.name }
  })

  if (existingRole) {
    throw new Error('Ya existe un rol con ese nombre')
  }

  return await prisma.role.create({
    data
  })
}

export async function updateRole(id: string, data: UpdateRoleInput) {
  // Verificar que el rol existe
  const existingRole = await prisma.role.findUnique({
    where: { id }
  })

  if (!existingRole) {
    throw new Error('Rol no encontrado')
  }

  // Si se está cambiando el nombre, verificar que no existe otro con ese nombre
  if (data.name && data.name !== existingRole.name) {
    const roleWithSameName = await prisma.role.findUnique({
      where: { name: data.name }
    })

    if (roleWithSameName) {
      throw new Error('Ya existe un rol con ese nombre')
    }
  }

  return await prisma.role.update({
    where: { id },
    data
  })
}

export async function deleteRole(id: string) {
  // Verificar que el rol existe
  const existingRole = await prisma.role.findUnique({
    where: { id }
  })

  if (!existingRole) {
    throw new Error('Rol no encontrado')
  }

  // Verificar que no hay usuarios con este rol
  const usersWithRole = await prisma.user.findMany({
    where: { roleId: id }
  })

  if (usersWithRole.length > 0) {
    throw new Error('No se puede eliminar el rol porque hay usuarios asignados a él')
  }

  return await prisma.role.delete({
    where: { id }
  })
}