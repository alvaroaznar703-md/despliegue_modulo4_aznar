# TP Final - Módulo 4

## Descripción

Este proyecto consiste en el desarrollo de una API REST utilizando **Node.js**, **Express** y **Sequelize** conectada a una base de datos **MySQL**.

La aplicación implementa un sistema de gestión de usuarios con operaciones CRUD, autenticación mediante **JWT (JSON Web Token)** y protección de rutas para acceder a información privada del usuario autenticado.

---

# Tecnologías utilizadas

- Node.js
- Express
- MySQL
- Sequelize
- JWT (JSON Web Token)
- bcryptjs
- dotenv

---

# Instalación

1. Clonar el repositorio:

```bash
git clone https://github.com/TU_USUARIO/TU_REPOSITORIO.git
```

2. Ingresar a la carpeta del proyecto:

```bash
cd TU_REPOSITORIO
```

3. Instalar las dependencias:

```bash
npm install
```

---

# Configuración

Crear un archivo `.env` en la raíz del proyecto con las siguientes variables:

```env
PORT=3000

DB_HOST=localhost
DB_PORT=3306
DB_NAME=nombre_base_de_datos
DB_USER=usuario
DB_PASSWORD=contraseña

JWT_SECRET=tu_clave_secreta
```

---

# Ejecutar el proyecto

## Modo desarrollo

```bash
npm run dev
```

Inicia el servidor con reinicio automático cada vez que se modifica un archivo.

## Modo producción

```bash
npm start
```

Inicia el servidor sin reinicio automático.

---

# Funcionalidades

- Registro de usuarios.
- Inicio de sesión.
- Encriptación de contraseñas mediante bcryptjs.
- Generación de tokens JWT.
- Protección de rutas mediante middleware de autenticación.
- Consulta del perfil del usuario autenticado.
- Operaciones CRUD completas sobre usuarios.
- Persistencia de datos utilizando MySQL y Sequelize.

---

# Endpoints

## Usuarios

### Obtener todos los usuarios

| Método | Endpoint |
|---------|----------|
| GET | /api/usuarios |

Obtiene la lista de todos los usuarios registrados.

---

### Obtener un usuario por ID

| Método | Endpoint |
|---------|----------|
| GET | /api/usuarios/:id |

Devuelve la información de un usuario específico.

---

### Crear un usuario

| Método | Endpoint |
|---------|----------|
| POST | /api/usuarios |

Registra un nuevo usuario almacenando la contraseña encriptada.

---

### Actualizar un usuario

| Método | Endpoint |
|---------|----------|
| PUT | /api/usuarios/:id |

Actualiza los datos de un usuario existente.

---

### Eliminar un usuario

| Método | Endpoint |
|---------|----------|
| DELETE | /api/usuarios/:id |

Elimina un usuario de la base de datos.

---

## Autenticación

### Iniciar sesión

| Método | Endpoint |
|---------|----------|
| POST | /api/login |

Valida las credenciales del usuario y devuelve un token JWT.

---

## Perfil

### Obtener perfil del usuario autenticado

| Método | Endpoint |
|---------|----------|
| GET | /api/perfil |

Permite acceder al perfil únicamente si el token JWT es válido.

---

# Autenticación

Las rutas protegidas requieren enviar el token JWT en el encabezado de la solicitud.

Ejemplo:

```
Authorization: Bearer TU_TOKEN
```

---

# Estructura del proyecto

```
├── controllers
│   ├── auth.controller.js
│   ├── perfil.controller.js
│   └── usuario.controller.js
│
├── services
│   ├── auth.service.js
│   ├── perfil.service.js
│   └── usuario.service.js
│
├── routes
│   ├── auth.routes.js
│   ├── perfil.routes.js
│   └── usuario.routes.js
│
├── middlewares
│   ├── auth.middleware.js
│   └── validate.middleware.js
│
├── database
│   ├── connection.js
│   └── models
│       └── usuario.js
│
├── .env
├── index.js
└── package.json
```

---

# Seguridad

- Las contraseñas se almacenan encriptadas utilizando **bcryptjs**.
- La autenticación se realiza mediante **JWT**.
- Las rutas protegidas verifican la validez del token antes de permitir el acceso.

---

# Autor

**Alvaro Aznar**
