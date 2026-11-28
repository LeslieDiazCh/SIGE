# SIGE-SM

Sistema de Gestión Estudiantil desarrollado con React, Spring Boot y PostgreSQL.

## Requisitos

- Java 21
- Node.js 20.19 o superior
- PostgreSQL 17

## Instalación

1. Crear la base de datos:

   ```sql
   CREATE DATABASE sigesm;
   ```

2. Ejecutar el backend:

   ```bash
   cd backend
   ./mvnw spring-boot:run
   ```

   Si PostgreSQL usa otras credenciales, definir las variables `DB_USER` y `DB_PASSWORD`.

3. Ejecutar el frontend:

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

4. Abrir http://localhost:5173

## Usuarios de prueba

| Rol | Usuario | Contraseña |
|---|---|---|
| Administrador | admin | Admin#2026 |
| Docente | D10234 | 41237856 |
| Estudiante | 20231045 | 72345618 |

## Pruebas

```bash
cd backend
./mvnw test
```

La colección de Postman se encuentra en `docs/postman`.
