# 🏈 NFL Teams Explorer

Mini-blog de equipos de la NFL construido con **Vite + React + React Router v6**.  
Consume la API de [SportsData.io](https://sportsdata.io/) para obtener información en tiempo real de todos los equipos activos.

> **Nivel declarado: Senior (100 pts)**

---

## 📋 Requisitos cumplidos

### Base (Junior)
- [x] Proyecto generado con `npm create vite@latest`
- [x] `react-router-dom` v6
- [x] Mínimo 3 rutas: `/`, `/items`, `/items/:id`
- [x] Datos en espacio separado (API externa, no hardcodeados)
- [x] `useParams` en la página de detalle
- [x] Navegación con `<Link>` / `<NavLink>`, no con `<a>`
- [x] Página 404 para rutas no encontradas

### Mid (+3 características)
- [x] Página 404 (`NotFound.jsx`) para cualquier ruta no encontrada
- [x] Búsqueda y filtro por conferencia en `/items`
- [x] Botón "Ver detalle de un equipo aleatorio" en Home usando `useNavigate`
- [x] Componentes reutilizables con props documentadas: `TeamCard`, `StadiumInfo`, `TeamBadge`

### Senior (+3 características adicionales)
- [x] Estado global con **Context API** — tema claro/oscuro (`ThemeContext`)
- [x] 3 componentes con **PropTypes** definidos: `TeamCard`, `StadiumInfo`, `TeamBadge`
- [x] Consumo de **API externa** (SportsData.io NFL API)

---

## 🚀 Cómo correr el proyecto

### 1. Clonar el repositorio

```bash
git clone <URL_DEL_REPO>
cd ejercicio4
```

### 2. Instalar dependencias

```bash
npm install
```

### 3. Configurar variables de entorno

Crea un archivo `.env` en la raíz del proyecto con el siguiente contenido:

```env
VITE_SPORTSDATA_API_KEY=tu_api_key_aqui
```

> ⚠️ El archivo `.env` **no se sube al repositorio** (está en `.gitignore`).  
> Puedes obtener tu propia API key gratuita en [sportsdata.io](https://sportsdata.io/).  
> La key usada en desarrollo: `c91dddfa166249b19b8079f3f116427e` (NFL Free Tier).

### 4. Iniciar el servidor de desarrollo

```bash
npm run dev
```

La aplicación estará disponible en `http://localhost:5173`.

---

## 🗂️ Estructura del proyecto

```
src/
├── components/
│   ├── Layout.jsx          # Layout principal con navbar y toggle de tema
│   ├── Layout.css
│   ├── TeamCard.jsx        # Tarjeta de equipo con PropTypes ✅
│   ├── TeamCard.css
│   ├── TeamBadge.jsx       # Badge de conferencia/división con PropTypes ✅
│   └── StadiumInfo.jsx     # Info del estadio con PropTypes ✅
├── context/
│   └── ThemeContext.jsx    # Context API para tema claro/oscuro ✅
├── pages/
│   ├── Home.jsx            # Ruta /
│   ├── Home.css
│   ├── Items.jsx           # Ruta /items (listado con búsqueda y filtro)
│   ├── Items.css
│   ├── ItemDetail.jsx      # Ruta /items/:id (detalle con useParams)
│   ├── ItemDetail.css
│   └── NotFound.jsx        # Ruta * (página 404)
├── App.jsx                 # Configuración de rutas con React Router v6
├── main.jsx
└── index.css
```

---

## 🛣️ Rutas

| Ruta | Componente | Descripción |
|------|------------|-------------|
| `/` | `Home` | Página principal con equipos destacados aleatorios y botón de equipo aleatorio |
| `/items` | `Items` | Listado completo con búsqueda y filtro por conferencia |
| `/items/:id` | `ItemDetail` | Detalle de un equipo (useParams + useNavigate) |
| `*` | `NotFound` | Página 404 para rutas no encontradas |

---

## 🧩 Componentes reutilizables

### `TeamCard`
Muestra la tarjeta de un equipo con su logo, nombre, conferencia y botón de detalle.

| Prop | Tipo | Requerida | Descripción |
|------|------|-----------|-------------|
| `team` | `shape` | ✅ | Objeto con `TeamID`, `FullName`, `Conference`, `Division`, `PrimaryColor`, `SecondaryColor`, `WikipediaLogoUrl` |

### `TeamBadge`
Badge que muestra la conferencia y división de un equipo.

| Prop | Tipo | Requerida | Descripción |
|------|------|-----------|-------------|
| `conference` | `string` | ✅ | Conferencia del equipo (AFC / NFC) |
| `division` | `string` | ✅ | División del equipo |

### `StadiumInfo`
Muestra información del estadio de un equipo.

| Prop | Tipo | Requerida | Descripción |
|------|------|-----------|-------------|
| `stadium` | `shape` | ❌ | Objeto con `Name`, `City`, `State`, `Capacity`, `PlayingSurface` |

---

## 🌐 API utilizada

**SportsData.io — NFL API**

- **Endpoint:** `GET https://api.sportsdata.io/v3/nfl/scores/json/AllTeams`
- **Autenticación:** Query param `?key=VITE_SPORTSDATA_API_KEY`
- **Documentación:** https://sportsdata.io/developers/api-documentation/nfl

---

## 🎨 Características adicionales

- **Tema claro/oscuro** con Context API — persistido via `data-theme` en el `<html>`
- **Filtro por conferencia** (AFC / NFC / Todos) en la página de equipos
- **Búsqueda en tiempo real** por nombre de equipo
- **Equipo aleatorio** — botón en Home que navega al detalle de un equipo al azar
- **Colores dinámicos** — las tarjetas usan los colores primario/secundario de cada equipo

---

## 📹 Demo

El video de demostración mostrando las 3 rutas en funcionamiento se encuentra en la carpeta `/demo`.

---

## 🛠️ Tecnologías

- [Vite](https://vite.dev/) v6
- [React](https://react.dev/) v19
- [React Router DOM](https://reactrouter.com/) v6
- [prop-types](https://www.npmjs.com/package/prop-types) v15
- [SportsData.io NFL API](https://sportsdata.io/)
