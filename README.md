# VetCare Manager

Plataforma de gestión de pacientes para consultorios veterinarios. Cada veterinario
administra su propia cartera de pacientes, con aislamiento estricto de datos entre cuentas.

`React` `Vite` `Tailwind CSS` `Node.js` `Express` `MongoDB` `JWT`

---

## Funcionalidades

**Cuentas de veterinario**
- Registro con confirmación por correo electrónico antes de poder iniciar sesión
- Autenticación con JWT y contraseñas cifradas con bcrypt
- Recuperación de contraseña por token enviado al correo
- Edición de perfil y cambio de contraseña

**Pacientes**
- Alta, consulta, edición y baja de pacientes
- Cada paciente queda ligado al veterinario que lo registró; el middleware de autorización
  impide leer o modificar pacientes de otra cuenta

---

## Arquitectura

Monorepo con dos aplicaciones independientes.

```
backend/                    API REST — Express, patrón MVC
├── models/                 Veterinario.js · Paciente.js  (esquemas Mongoose)
├── controllers/            lógica de cada recurso
├── routers/                definición de rutas
├── middleware/             authMiddleware.js — verifica el JWT y adjunta el veterinario
├── helpers/                generarJWT · generarId · emailRegistro · emailOlvidePassword
└── config/db.js            conexión a MongoDB

frontend/                   SPA — React + React Router, consumo vía Axios
```

La autorización no se limita a validar el token: el middleware inyecta el veterinario
autenticado en la petición y cada controlador filtra por ese identificador antes de
devolver o modificar nada.

---

## Instalación

**Backend**

```bash
cd backend
npm install
npm run dev          # nodemon
```

**Frontend**

```bash
cd frontend
npm install
npm run dev          # vite
```

## Configuración

Crea un `.env` dentro de `backend/`:

```
MONGO_URI=
JWT_SECRET=
FRONTEND_URL=
EMAIL_HOST=
EMAIL_PORT=
EMAIL_USER=
EMAIL_PASS=
```

El envío de correos usa Nodemailer.

<!-- PENDIENTE: confirma los nombres exactos de las variables contra tu .env local
     y ajusta la lista si difiere. -->

---

## API

| Método | Ruta | Descripción |
|---|---|---|
| `POST` | `/api/veterinarios` | Registro de veterinario |
| `POST` | `/api/veterinarios/login` | Inicio de sesión, devuelve JWT |
| `GET` | `/api/veterinarios/confirmar/:token` | Confirmación de cuenta |
| `POST` | `/api/veterinarios/olvide-password` | Solicitud de recuperación |
| `GET` | `/api/pacientes` | Pacientes del veterinario autenticado |
| `POST` | `/api/pacientes` | Alta de paciente |
| `PUT` | `/api/pacientes/:id` | Edición |
| `DELETE` | `/api/pacientes/:id` | Baja |

<!-- PENDIENTE: verifica esta tabla contra backend/routers/*.js y corrige las rutas
     que no coincidan exactamente. -->

---

## Roadmap

<!-- PENDIENTE: estado del proyecto y siguientes pasos, o eliminar esta sección. -->
