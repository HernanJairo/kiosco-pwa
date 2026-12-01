# Yapa — Sistema de Gestión para Kiosco (KioscoApp)

> **Tu kiosco, al toque.** Aplicación web progresiva (PWA) para gestionar un kiosco escolar o de barrio desde el celular o la PC: catálogo, ventas, fiados, encargos con QR, vencimientos y reportes.

- **Demo en vivo:** https://kiosco-pwa.vercel.app
- **Proyecto integrador:** Práctica Profesionalizante III — Tecnicatura Superior en Ciencia de Datos e IA — IES N.º 6 Perico (Jujuy).
- **Versión:** 1.4.0

---

## 1. ¿Qué es Yapa?

Muchos kioscos todavía controlan el stock "de memoria" o en papel, anotan los fiados en un cuaderno, descubren los productos vencidos cuando ya es tarde y se saturan en la hora pico. **Yapa** digitaliza todo ese circuito en una sola app instalable:

- El **cliente** (por ejemplo, un alumno) mira el catálogo, arma un encargo y lo retira con un código QR.
- El **vendedor** cobra rápido en un punto de venta (POS), registra fiados y prepara encargos.
- El **administrador** controla productos, vencimientos, clientes, personal, configuración y reportes.

Los datos se sincronizan **en tiempo real** entre todos los dispositivos mediante Cloud Firestore y la app sigue funcionando **sin internet** (caché persistente offline + Service Worker).

## 2. Roles del sistema

| Rol | Cómo ingresa | Qué puede hacer |
|---|---|---|
| **Cliente** | DNI, correo o teléfono + PIN de 4 dígitos (puede auto-registrarse) | Catálogo, Mi Billetera (saldo y fiados), Mis Encargos, Mi Carnet QR, Historial y Soporte |
| **Vendedor** | Usuario (DNI o username) + PIN de 4 dígitos | Terminal POS, Cobranzas, Encargos, Stock Rápido, Catálogo, Clientes, Ventas, Mi Actividad y Mi Cuenta |
| **Administrador** | Usuario + PIN de 4 dígitos | Todo lo del vendedor + Productos, Vencimientos, Notificaciones, Reportes y Configuración (personal, fiados, encargos, datos del kiosco) |

La separación de vistas se define en `src/App.jsx` (mapas `TABS` y `MODULOS` por rol) y la sesión se valida contra la lista `ROLES_VALIDOS` en `src/context/KioscoContext.jsx`.

### Usuarios de demostración (seedData)

| Rol | Usuario | PIN |
|---|---|---|
| Administrador | `admin` | `1234` |
| Vendedor | `vendedor` | `1234` |
| Cliente | DNI `45111222` | `1234` |

> La pantalla de login incluye accesos rápidos de demo para cada rol.

## 3. Módulos principales

| Módulo | Responsable | Funcionalidad | Carpeta / archivos principales |
|---|---|---|---|
| **M1** | Jairo Almazán | Login y registro con PIN, gestión de los 3 roles, arquitectura general y conexión con la base de datos | `modulos/modulo1_catalogo_auth/LoginPanel.jsx`, `context/`, `firebase/`, `services/`, `App.jsx`, `components/layout/` |
| **M2** | Nadia Peralta | ABM de productos, categorías, fotos y trazabilidad de movimientos de stock | `modulos/modulo2_productos/` |
| **M3** | Joaquín Flores | Control de vencimientos con semáforo preventivo (rojo / amarillo / verde) | `modulos/modulo3_vencimientos/` |
| **M4** | Rocío Espinosa | Catálogo público, encargos y credencial QR del cliente | `modulos/modulo1_catalogo_auth/CatalogoPublico.jsx`, `modulos/modulo4_clientes/` |
| **M5 + M6** | Fanny Toro | Billetera digital, Terminal POS y libreta de fiados / cobranzas | `modulos/modulo4_clientes/BilleteraCliente.jsx`, `modulos/modulo5_ventas/` |
| **M7** | Mauro Cruz | Reportes, analítica operativa y dashboard ejecutivo | `modulos/modulo6_reportes/`, `utils/reportes.js` |

## 4. Arquitectura y diseño UX/UI (Módulo 1)

Yapa está construida con una **arquitectura en capas** pensada para que los seis integrantes puedan trabajar por módulo sin conflictos:

1. **Presentación (`src/modulos/`, `src/components/`):** interfaz **mobile-first** prototipada con apoyo de **v0 (Vercel)** e inspirada en aplicaciones modernas de delivery/comercio (paleta `#009DE0`, tipografía `Plus Jakarta Sans`, navegación en *sidebar* en escritorio y cajón lateral *drawer* en celular).
2. **Ruteo y control de acceso (`src/App.jsx`):** mapas declarativos `TABS` y `MODULOS` que montan únicamente las vistas permitidas para el rol activo (`cliente`, `vendedor` o `admin`).
3. **Estado global y reglas de negocio (`src/context/`):** `KioscoContext.jsx` centraliza la sesión, el estado reactivo y las acciones; `operaciones.js` encapsula las validaciones puras (alta con DNI/PIN único, integridad del último administrador activo, fiados y encargos).
4. **Persistencia (`src/firebase/firestoreService.js`, `src/services/firebase.js`):** suscripciones `onSnapshot` en tiempo real por colección, transacciones `runTransaction` anti-sobreventa, caché offline multi-pestaña (`persistentLocalCache`) y respaldo en `localStorage`.

## 5. Stack tecnológico

- **Frontend:** React 19 + Vite 8
- **Estilos y UX/UI:** Tailwind CSS 3 + CSS por módulo, tipografía `Plus Jakarta Sans`, íconos `lucide-react`
- **Base de datos:** Cloud Firestore (Firebase 13, plan Spark) con `persistentLocalCache` (modo offline multi-pestaña) y transacciones `runTransaction` anti-sobreventa
- **QR:** `qrcode` (generación) y `html5-qrcode` (escaneo con cámara)
- **PWA:** `public/manifest.json` + Service Worker propio (`public/sw.js`, estrategia Network First para HTML)
- **Calidad:** Oxlint + scripts de QA con Puppeteer y pruebas E2E contra Firestore (`scripts/`)
- **Despliegue:** Vercel (`vercel.json` con rewrites SPA y cabeceras sin caché para `sw.js` e `index.html`)

## 6. Estructura del proyecto

```
kiosco-pwa/
├── public/               # manifest.json, sw.js, íconos PWA e imágenes
├── scripts/              # QA (Puppeteer, E2E Firestore), íconos y guías
├── src/
│   ├── App.jsx           # Ruteo por rol (TABS / MODULOS)
│   ├── main.jsx          # Punto de entrada + KioscoProvider
│   ├── context/          # KioscoContext (estado global, auth), operaciones.js (reglas de negocio), seedData.js
│   ├── firebase/         # firestoreService.js (colecciones, suscripciones y transacciones)
│   ├── services/         # firebase.js (inicialización y caché offline)
│   ├── components/       # layout (TopBar, RoleNav, Footer) y UI reutilizable
│   ├── modulos/          # Módulos funcionales del sistema
│   └── utils/            # Formato, acceso, reportes, imágenes, WhatsApp
├── firestore.rules       # Reglas de seguridad de Firestore
├── vercel.json           # Configuración de despliegue
└── .env.example          # Variables de entorno de Firebase
```

## 7. Requisitos previos

- **Node.js 20 o superior** (probado con Node 22) y **npm**
- **Git**
- Opcional: un proyecto propio de **Firebase** con Cloud Firestore habilitado (si no, se usa la configuración embebida del proyecto `kiosko-45709`)

## 8. Instalación y puesta en marcha en local

```bash
# 1. Clonar el repositorio
git clone https://github.com/HernanJairo/kiosco-pwa.git
cd kiosco-pwa

# 2. Instalar dependencias
npm install

# 3. Configurar variables de entorno
cp .env.example .env
#    (editar .env si se quiere apuntar a otro proyecto de Firebase)

# 4. Arrancar el servidor de desarrollo
npm run dev
#    → abrir http://localhost:5173
```

Otros comandos útiles:

| Comando | Descripción |
|---|---|
| `npm run build` | Genera la versión de producción en `dist/` |
| `npm run preview` | Sirve localmente la build de producción |
| `npm run lint` | Analiza el código con Oxlint |
| `node scripts/qa-e2e-firestore.mjs` | Pruebas de integración contra Firestore (limpia lo que crea) |

### Variables de entorno

| Variable | Descripción |
|---|---|
| `VITE_FIREBASE_API_KEY` | API key web del proyecto Firebase |
| `VITE_FIREBASE_AUTH_DOMAIN` | Dominio de autenticación |
| `VITE_FIREBASE_PROJECT_ID` | ID del proyecto (por defecto `kiosko-45709`) |
| `VITE_FIREBASE_STORAGE_BUCKET` | Bucket (no se usa Storage; las fotos van en WebP dentro del documento) |
| `VITE_FIREBASE_MESSAGING_SENDER_ID` | ID de mensajería |
| `VITE_FIREBASE_APP_ID` | ID de la app web |

Si faltan, `src/services/firebase.js` usa la configuración embebida (la config web de Firebase es pública por diseño; la seguridad la dan las reglas de Firestore).

### Base de datos (Cloud Firestore)

1. Crear un proyecto en [Firebase Console](https://console.firebase.google.com) y habilitar **Cloud Firestore**.
2. Copiar las credenciales web en `.env`.
3. Publicar las reglas de `firestore.rules` (Firestore → Reglas → pegar → Publicar).
4. Al primer arranque, la app **siembra automáticamente** el catálogo demo (`seedData.js`) y deja la marca `meta/semilla` para no volver a sembrar.

Colecciones utilizadas: `productos`, `clientes`, `ventas`, `encargos`, `solicitudes`, `notificaciones`, `personal`, más los documentos `configuracion/general` y `meta/semilla`.

> Para trabajar 100 % sin Firebase, cambiar `USE_FIREBASE = false` en `src/context/KioscoContext.jsx`: los datos quedan en `localStorage`.

## 9. Despliegue en Vercel

1. Importar el repositorio en [Vercel](https://vercel.com) (framework detectado: **Vite**).
2. Build command: `npm run build` · Output directory: `dist`.
3. Cargar las variables `VITE_FIREBASE_*` en *Project Settings → Environment Variables*.
4. Cada push a `main` genera un nuevo despliegue en **https://kiosco-pwa.vercel.app**.

Desde el navegador del celular o la PC se puede **instalar la app** ("Agregar a pantalla de inicio" / ícono de instalación).

## 10. Estado del proyecto

### ✅ Funciona en vivo

- Login y auto-registro de clientes con PIN, acceso de vendedor y administrador, cambio y recupero de PIN.
- Vistas y menús separados por rol; gestión de personal con la regla "siempre debe quedar un admin activo".
- Catálogo público, ABM de productos con fotos comprimidas a WebP y Stock Rápido.
- Terminal POS (efectivo, transferencia, saldo y fiado) con transacciones anti-sobreventa entre dispositivos.
- Billetera del cliente, libreta de fiados con reglas antifraude y cobranzas.
- Encargos con QR, asignación exclusiva al vendedor y entrega en caja.
- Semáforo de vencimientos, centro de notificaciones y reportes con recomendaciones.
- Instalación como PWA, sincronización en tiempo real y funcionamiento offline.

### 🔧 Mejoras pendientes

- Migrar el acceso por PIN a **Firebase Authentication** y endurecer `firestore.rules` por rol (hoy las reglas permiten lectura/escritura a las colecciones de la app).
- Guardar los PIN con hash en lugar de texto plano.
- Control de vencimientos por **lote** con lógica FIFO/FEFO estricta (hoy el semáforo prioriza por fecha de vencimiento del producto).
- Integración con pasarelas de pago (Mercado Pago) y notificaciones push.
- Pruebas unitarias automatizadas en CI y exportación de reportes a PDF/Excel.

## 11. Equipo

| Integrante | Módulo |
|---|---|
| Hernán Jairo Gerardo Almazán | M1 — Diseño UX/UI, arquitectura, autenticación, roles y base de datos |
| Nadia Peralta | M2 — Productos y categorías |
| Joaquín Flores | M3 — Vencimientos |
| Rocío Espinosa | M4 — Catálogo, encargos y QR |
| Fanny Toro | M5 + M6 — Billetera, POS y fiados |
| Mauro Cruz | M7 — Reportes y analítica |

Docente: **Prof. Ing. Ricardo Daniel Corimayo** — IES N.º 6 Perico, Jujuy.
