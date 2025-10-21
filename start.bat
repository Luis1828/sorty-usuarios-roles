@echo off
echo 🚀 Iniciando Sistema de Gestión de Inventarios...
echo.

echo 📦 Instalando dependencias...
pnpm install

echo.
echo 🗄️ Configurando base de datos...
echo Creando archivo .env con configuración de sorty:sorty@localhost:5501
cd apps/api
echo DATABASE_URL="postgresql://sorty:sorty@localhost:5501/sorty" > .env
echo JWT_SECRET="sorty-jwt-secret-key-2024" >> .env
echo PORT=4000 >> .env

echo.
echo 🗄️ Ejecutando migraciones de base de datos...
npx prisma migrate dev

echo.
echo 🌱 Poblando roles iniciales...
npm run seed:roles

echo.
echo 🚀 Iniciando servidores...
cd ../..
pnpm dev

pause
