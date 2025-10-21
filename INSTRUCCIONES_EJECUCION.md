# 🚀 Instrucciones para Ejecutar el Sistema de Gestión de Inventarios

## 📋 Prerrequisitos

- Node.js (versión 18 o superior)
- PostgreSQL (base de datos)
- pnpm (gestor de paquetes)

## 🛠️ Instalación y Configuración

### 1. Instalar dependencias

```bash
# Desde la raíz del proyecto
pnpm install
```

### 2. Configurar la base de datos

1. **Crear base de datos PostgreSQL:**
   ```sql
   -- Conectar a PostgreSQL como usuario sorty
   CREATE DATABASE sorty;
   ```

2. **Configurar variables de entorno:**
   Crear archivo `.env` en `apps/api/` con:
   ```env
   DATABASE_URL="postgresql://sorty:sorty@localhost:5501/sorty"
   JWT_SECRET="sorty-jwt-secret-key-2024"
   PORT=4000
   ```

### 3. Ejecutar migraciones y poblar datos

```bash
# Ir al directorio del API
cd apps/api

# Ejecutar migraciones
npx prisma migrate dev

# Poblar roles iniciales
npm run seed:roles
```

## 🚀 Ejecutar el Sistema

### Opción 1: Ejecutar todo desde la raíz (Recomendado)

```bash
# Desde la raíz del proyecto
pnpm dev
```

### Opción 2: Ejecutar por separado

**Terminal 1 - Backend (API):**
```bash
cd apps/api
pnpm dev
```

**Terminal 2 - Frontend (Web):**
```bash
cd apps/web
pnpm dev
```

## 🌐 Acceso al Sistema

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:4000
- **Health Check:** http://localhost:4000/health

## 👤 Usuarios por Defecto

Después de ejecutar `npm run seed:roles`, tendrás estos roles disponibles:

1. **Administrador** - Acceso total al sistema
2. **Encargado de Inventario** - Gestión de activos y categorías  
3. **Responsable de Activo** - Visualización de activos asignados

## 🔐 Primer Usuario

Para crear el primer usuario administrador:

1. Ve a http://localhost:5173/register
2. Completa el formulario de registro
3. Selecciona el rol "Administrador"
4. Una vez registrado, podrás gestionar usuarios y roles

## 📁 Estructura del Proyecto

```
sorty/
├── apps/
│   ├── api/                 # Backend (Express + Prisma)
│   │   ├── src/
│   │   │   ├── auth/       # Autenticación y autorización
│   │   │   ├── controllers/ # Controladores
│   │   │   ├── routes/     # Rutas
│   │   │   └── scripts/    # Scripts de seed
│   │   └── prisma/         # Base de datos
│   └── web/                # Frontend (React + Vite)
│       ├── src/
│       │   ├── components/ # Componentes React
│       │   ├── pages/      # Páginas
│       │   ├── contexts/   # Contextos (Auth)
│       │   └── hooks/      # Hooks personalizados
└── packages/               # Paquetes compartidos
```

## 🛡️ Sistema de Permisos

El sistema incluye 3 roles con permisos específicos:

### Administrador
- ✅ Gestión completa de usuarios
- ✅ Gestión completa de roles
- ✅ Gestión completa de activos
- ✅ Gestión completa de categorías

### Encargado de Inventario
- ✅ Gestión de activos (CRUD)
- ✅ Gestión de categorías (CRUD)
- ✅ Gestión de asignaciones

### Responsable de Activo
- ✅ Visualización de activos asignados
- ✅ Solicitudes de mantenimiento

## 🔧 Comandos Útiles

```bash
# Ver logs de la base de datos
npx prisma studio

# Resetear base de datos
npx prisma migrate reset

# Ejecutar tests
pnpm test

# Build para producción
pnpm build
```

## 🐛 Solución de Problemas

### Error de conexión a la base de datos
- Verificar que PostgreSQL esté ejecutándose
- Revisar la URL de conexión en `.env`
- Verificar que la base de datos `sorty` exista

### Error de permisos
- Verificar que el usuario tenga el rol correcto
- Revisar los permisos asignados al rol

### Error de CORS
- Verificar que el frontend esté en el puerto 5173
- Verificar que el backend esté en el puerto 4000

## 📞 Soporte

Si tienes problemas, verifica:
1. Que todas las dependencias estén instaladas
2. Que la base de datos esté configurada correctamente
3. Que los puertos no estén ocupados
4. Que las variables de entorno estén configuradas
