# VENOMOUS — E-commerce

Tienda online full stack para venta de accesorios alternativos (corsets, arneses, chokers, cinturones y muñequeras). El proyecto está separado en dos carpetas: una API REST en Node/Express conectada a MongoDB y un frontend en Next.js con App Router.

## Tecnologías utilizadas

- **Frontend:** Next.js 16 (App Router), React, TypeScript, Tailwind CSS
- **Backend:** Node.js, Express, TypeScript
- **Base de datos:** MongoDB + Mongoose
- **Autenticación:** JWT en cookies `httpOnly` con control de roles (`customer` / `admin`)

## Estructura del proyecto

```text
venomous-ecommerce/
├── backend/    # API REST, modelos de Mongoose, controladores y autenticación
└── frontend/   # Interfaz de tienda, carrito persistente y panel de administración
```

## Requisitos previos

- Node.js 20 o superior
- npm
- Una base de datos en MongoDB Atlas (o instancia local de MongoDB)

---

## 1. Configuración y ejecución del Backend

1. Entrar a la carpeta del servidor e instalar dependencias:

```bash
cd backend
npm install
```

2.  Crear un archivo `.env` en la raíz de `backend/` (se puede copiar de `.env.example`) y completar las variables. Los valores reales se piden al equipo :

```
PORT=3000
MONGODB_URI=mongodb+srv://<usuario>:<contraseña>@<cluster>.mongodb.net/<base>?retryWrites=true&w=majority
JWT_SECRET=<texto largo y aleatorio, de 32 caracteres o más>
JWT_EXPIRES_IN=1d
```

3. Levantar el servidor en modo desarrollo:

```bash
npm run dev
```

La API queda corriendo en `http://localhost:3000`. Para comprobar que responde bien, entrar a `http://localhost:3000/api/health`.

---

## 2. Configuración y ejecución del Frontend

1. En otra terminal, entrar a la carpeta `frontend` e instalar dependencias:

```bash
cd frontend
npm install
```

2. Crear un archivo `.env.local` en `frontend/` (tomando como referencia `.env.example`):

```env
API_URL=http://localhost:3000
```

> **Nota:** No agregar `/api` ni barra `/` al final de la URL. En producción (Vercel) esta misma variable debe apuntar a la URL pública del backend en Render.

3. Levantar el frontend en desarrollo:

```bash
npm run dev
```

La aplicación abrirá en `http://localhost:3001`.

### Probar build de producción en local

Si quieres verificar el compilado antes de desplegar:

```bash
npm run build
npx next start -p 3001
```

---

## Funcionalidades principales

- **Catálogo público:** Listado de productos activos, filtrado por categoría desde el menú desplegable, buscador en tiempo real y vista de detalle por producto.
- **Carrito de compras:** Gestión de cantidades, cálculo de subtotales y persistencia en `localStorage`.
- **Cuentas y roles:** Registro de usuarios, inicio y cierre de sesión mediante Server Actions y cookies `httpOnly`.
- **Panel de administración (`/admin`):** Gestión de productos (crear, editar, activar/desactivar y baja lógica) y creación de categorías para usuarios con rol `admin`.
