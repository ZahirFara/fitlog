# FitLog — Workout Tracker

Aplicación web serverless para el registro y seguimiento de entrenamientos.  
Desarrollada como proyecto final para la materia de Aplicaciones Web.

---

## Stack Tecnológico

| Capa | Tecnología | Justificación |
|------|-----------|---------------|
| Frontend | React 18 + Vite | SPA con HMR, ecosistema amplio, ideal para apps con estado dinámico |
| Estilos | Tailwind CSS | Utility-first, diseño consistente sin CSS custom extenso |
| Routing | React Router v6 | Estándar de facto para SPAs en React |
| Auth | Supabase Auth | JWT-based, email/password out-of-the-box, sin backend propio |
| Base de datos | Supabase (PostgreSQL) | RLS nativo para aislamiento de datos por usuario |
| Deploy | Vercel | CI/CD automático desde GitHub, edge network global |

---

## Funcionalidades

### Implementadas
- [x] Registro de usuario (email + contraseña)
- [x] Inicio y cierre de sesión
- [x] Dashboard con estadísticas personales
- [x] Crear entreno con múltiples ejercicios (series, reps, peso)
- [x] Listar todos los entrenos del usuario
- [x] Editar entreno existente
- [x] Eliminar entreno
- [x] Edición de perfil (nombre)
- [x] Datos aislados por usuario mediante RLS en Supabase

### Extras implementados
- [x] Edición de datos del usuario
- [x] Conventional Commits
- [x] Pull Requests entre ramas

---

## Estructura del Proyecto

```
fitlog/
├── public/
│   └── favicon.svg
├── src/
│   ├── components/
│   │   ├── Layout/
│   │   │   ├── Layout.jsx      # Shell principal con Navbar
│   │   │   └── Navbar.jsx      # Navegación + logout
│   │   └── UI/
│   │       └── Spinner.jsx     # Loading state
│   ├── context/
│   │   └── AuthContext.jsx     # Estado global de autenticación
│   ├── hooks/
│   │   └── useWorkouts.js      # CRUD de entrenos contra Supabase
│   ├── lib/
│   │   └── supabase.js         # Cliente Supabase inicializado
│   ├── pages/
│   │   ├── Login.jsx           # Inicio de sesión
│   │   ├── Register.jsx        # Registro
│   │   ├── Dashboard.jsx       # Home con stats y últimos entrenos
│   │   ├── WorkoutsPage.jsx    # Lista de todos los entrenos
│   │   ├── WorkoutFormPage.jsx # Crear / editar entreno
│   │   └── ProfilePage.jsx     # Perfil de usuario
│   ├── App.jsx                 # Routing y protección de rutas
│   ├── main.jsx                # Entry point
│   └── index.css               # Tailwind + estilos globales
├── supabase_schema.sql         # DDL + RLS policies para Supabase
├── .env.example                # Variables de entorno requeridas
├── vercel.json                 # Rewrite para SPA routing
└── README.md
```

---

## Arquitectura

```
Browser (React SPA)
      │
      ├── Auth requests ──────► Supabase Auth (JWT)
      │                               │
      └── Data requests ──────► Supabase PostgREST API
                                      │
                              PostgreSQL + RLS
                          (aislamiento por user_id)
```

La aplicación **no tiene backend propio**. Todo se resuelve:
- **Autenticación**: Supabase Auth emite JWTs
- **Datos**: Supabase expone una API REST automática sobre PostgreSQL
- **Seguridad**: Row Level Security garantiza que cada usuario solo accede a sus propios datos
- **Deploy**: Vercel sirve el bundle estático con rewrites para SPA routing

---

## Modelo de Datos

```
workouts
  id          UUID PK
  user_id     UUID → auth.users (FK, ON DELETE CASCADE)
  name        TEXT
  date        DATE
  notes       TEXT nullable
  created_at  TIMESTAMPTZ
  updated_at  TIMESTAMPTZ

exercises
  id          UUID PK
  workout_id  UUID → workouts (FK, ON DELETE CASCADE)
  name        TEXT
  sets        INTEGER nullable
  reps        INTEGER nullable
  weight      NUMERIC nullable
  created_at  TIMESTAMPTZ
```

---

## Setup Local

### 1. Clonar el repositorio

```bash
git clone https://github.com/<usuario>/fitlog.git
cd fitlog
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar Supabase

1. Crear proyecto en [supabase.com](https://supabase.com)
2. Ir a **SQL Editor** y ejecutar el contenido de `supabase_schema.sql`
3. Copiar las credenciales desde **Project Settings > API**

### 4. Variables de entorno

```bash
cp .env.example .env
```

Completar `.env`:

```env
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu-anon-key
```

### 5. Correr en desarrollo

```bash
npm run dev
```

### 6. Build para producción

```bash
npm run build
```

---

## Deploy en Vercel

1. Push del repo a GitHub
2. Importar proyecto en [vercel.com](https://vercel.com)
3. Agregar variables de entorno en Vercel Dashboard:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Deploy automático en cada push a `main`

---

## Estrategia de Ramas

```
main        ← producción, siempre funcional
develop     ← integración
alumno-1    ← desarrollo frontend / layout
alumno-2    ← desarrollo CRUD / lógica de datos
```

Flujo: `feature branch → PR a develop → merge → PR a main`

### Conventional Commits

```
feat:     nueva funcionalidad
fix:      corrección de bug
refactor: refactorización sin cambio de comportamiento
style:    cambios de estilos/formateo
docs:     documentación
chore:    tareas de mantenimiento
```

---

## Decisiones Técnicas

**¿Por qué React en lugar de Astro?**  
La app tiene estado dinámico abundante (auth, formularios reactivos, listas actualizadas en tiempo real). Astro está optimizado para contenido estático; React es más adecuado para SPAs con alto grado de interactividad.

**¿Por qué Supabase en lugar de Firebase?**  
PostgreSQL con RLS ofrece control más preciso sobre el aislamiento de datos. La integración de Auth + DB en una sola plataforma reduce complejidad. La API REST auto-generada (PostgREST) elimina la necesidad de escribir endpoints.

**¿Por qué no backend propio?**  
El enunciado pide arquitectura serverless. Supabase actúa como BaaS completo: no hace falta un servidor Node/Express para este caso de uso. Las políticas RLS reemplazan la lógica de autorización que iría en un backend.

---

## Integrantes

| Nombre | Rol | Rama |
|--------|-----|------|
| Alumno 1 | Frontend / Layout / Auth UI | `alumno-1` |
| Alumno 2 | CRUD / Hooks / Supabase | `alumno-2` |

---

*Proyecto académico — ORT Buenos Aires*
