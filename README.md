🚀 Proyecto Alicorp

Este proyecto está compuesto por:
🔙 Backend: NestJS (alicorp-api)
🎨 Frontend: Angular (frontend)

📋 Requisitos
Node.js (v18 o superior recomendado)
Angular CLI

Verificar versiones:
node -v
npm -v
ng version

🔙 Backend – alicorp-api (NestJS)
1️⃣ Entrar a la carpeta
cd alicorp-api

2️⃣ Instalar dependencias
npm install

3️⃣ Ejecutar en modo desarrollo
npm run start:dev


El backend correrá por defecto en:
http://localhost:3000

🏗️ Producción
npm run build
npm run start:prod

🎨 Frontend – frontend (Angular)
1️⃣ Entrar a la carpeta
cd frontend

2️⃣ Instalar dependencias
npm install

3️⃣ Ejecutar el proyecto
ng serve
o
npm start


El frontend correrá por defecto en:
http://localhost:4200

⚙️ Notas adicionales
Asegúrate de que el backend esté corriendo antes de iniciar el frontend.
Verifica que las URLs del backend estén correctamente configuradas en el archivo environment.ts.
Si el proyecto usa variables de entorno, crea el archivo .env en el backend antes de ejecutar.
