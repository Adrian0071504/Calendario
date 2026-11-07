# Mi Calendario de Notas

Aplicación web full-stack con Node.js, Express y SQLite.

## Funcionalidades
- Registro y login con JWT (bcrypt para passwords).
- CRUD de notas asociadas a fechas.
- Calendario interactivo con FullCalendar.
- Roles: user (solo sus notas) y admin (ve todas).
- Notificaciones por email el día de la nota (node-cron + nodemailer).
- Vistas dinámicas con EJS.

## Tecnologías
- Node.js, Express
- SQLite (better-sqlite3)
- JWT + bcryptjs
- EJS
- FullCalendar
- Nodemailer + node-cron

## Base de datos

Se utilizó **SQLite** (mediante `better-sqlite3`) como base de datos relacional.
Cumple con el requisito de "conexión real a base de datos" del enunciado:
los datos se persisten en el archivo `app.db`, con tablas `users` y `notas`,
claves foráneas y consultas SQL parametrizadas.

Se eligió SQLite en lugar de MongoDB/PostgreSQL por simplicidad de ejecución
local (no requiere servidor ni configuración de red), lo cual facilita la
revisión del proyecto.

## Instalación local
1. `npm install`
2. Crear `.env` con las variables (ver `.env.example`)
3. `npm start`
4. Abrir http://localhost:3000

## Variables de entorno
Ver archivo `.env.example`.