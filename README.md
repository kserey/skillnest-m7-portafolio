# skillnest-m7-portafolio
# Tienda Online Backend - Módulo 7 (Portafolio)

Backend para gestión de Usuarios y Pedidos utilizando Node.js, Express, PostgreSQL y Sequelize. Implementa seguridad mediante variables de entorno y consistencia de datos mediante transacciones.

## 🚀 Instalación y Configuración

1.  **Clonar repositorio e instalar dependencias:**
    ```bash
    npm install
    ```

2.  **Configurar Variables de Entorno:**
    Crea un archivo llamado `.env` en la raíz del proyecto (basado en el archivo `.env.example` si existiera) con las siguientes claves:
    ```env
    DB_USERNAME=tu_usuario_postgres
    DB_PASSWORD=tu_password
    DB_DATABASE=tienda_online
    DB_HOST=127.0.0.1
    DB_DIALECT=postgres
    PORT=3000
    ```

3.  **Base de Datos:**
    Asegúrate de crear una base de datos vacía llamada `tienda_online` en tu motor PostgreSQL.

4.  **Migraciones:**
    Ejecuta el siguiente comando para crear las tablas `Usuarios` y `Pedidos`:
    ```bash
    npx sequelize-cli db:migrate
    ```

5.  **Ejecutar:**
    ```bash
    npm run dev
    ```

## 📡 Endpoints (Pruebas)

### Usuarios
* `POST /usuarios`: Crear usuario. Requiere JSON `{ "nombre": "...", "email": "...", "password": "..." }`. Valida formato de email.
* `GET /usuarios`: Listar todos los usuarios.
* `PUT /usuarios/:id`: Actualizar usuario.
* `DELETE /usuarios/:id`: Borrar usuario.

### Pedidos
* `POST /pedidos`: Crea un pedido asociado a un usuario. **Usa Transacción**.
    * Body: `{ "usuarioId": 1, "producto": "Laptop", "cantidad": 1 }`
    * Si el `usuarioId` no existe, la transacción se revierte y devuelve error.
* `GET /usuarios/:id/pedidos`: Obtiene todos los pedidos de un usuario específico.

## 🛠 Tecnologías y Conceptos
* **Sequelize ORM:** Para modelado y migraciones.
* **Dotenv:** Para manejo seguro de credenciales (evita subir passwords al repositorio).
* **Transacciones:** Garantizan atomicidad al crear pedidos verificando la existencia del usuario.
* **Validaciones:** `isEmail` en el modelo Usuario.