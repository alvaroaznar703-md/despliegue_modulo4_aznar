# TP Final - Módulo 4

## Descripción

Este proyecto consiste en el desarrollo de una API REST utilizando Node.js y Express. La aplicación permite registrar usuarios, iniciar sesión mediante autenticación con JWT y acceder a un perfil protegido mediante un token.

## Tecnologías utilizadas

- Node.js
- Express
- Sequelize
- MySQL
- JWT (JSON Web Token)
- bcryptjs
- dotenv

## Instalación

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

## Configuración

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

## Ejecutar el proyecto

Modo desarrollo:

```bash
npm run dev
```

Modo producción:

```bash
npm start
```

## Endpoints

### Usuarios

| Método | Endpoint | Descripción |
|---------|----------|-------------|
| POST | /api/usuarios | Registrar un usuario |

### Autenticación

| Método | Endpoint | Descripción |
|---------|----------|-------------|
| POST | /api/login | Iniciar sesión y obtener un token JWT |

### Perfil

| Método | Endpoint | Descripción |
|---------|----------|-------------|
| GET | /api/perfil | Obtener el perfil del usuario autenticado |

## Autenticación

Las rutas protegidas requieren enviar el token JWT en el encabezado de la solicitud.

Ejemplo:

```
Authorization: Bearer TU_TOKEN
```

## Estructura del proyecto

```
├── database
│   ├── connection.js
│   └── models
├── middlewares
├── routes
├── controllers
├── services
├── .env
├── index.js
└── package.json
```

## Autor

Alvaro Aznar


