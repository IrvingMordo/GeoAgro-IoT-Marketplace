<p align="center">
  <img src="assets/banner.png" alt="GeoAgro IoT & Marketplace Banner" width="100%">
</p>

<h1 align="center">🌾 GeoAgro IoT & Marketplace</h1>

<p align="center">
  <strong>Plataforma inteligente de monitoreo agrícola IoT con mercado de comercio justo integrado.</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Spring_Boot-3.x-6DB33F?style=for-the-badge&logo=spring-boot&logoColor=white" alt="Spring Boot">
  <img src="https://img.shields.io/badge/Angular-17+-DD0031?style=for-the-badge&logo=angular&logoColor=white" alt="Angular">
  <img src="https://img.shields.io/badge/Java-17-ED8B00?style=for-the-badge&logo=openjdk&logoColor=white" alt="Java">
  <img src="https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white" alt="MongoDB">
  <img src="https://img.shields.io/badge/Tailwind_CSS-3.x-38B2AC?style=for-the-badge&logo=tailwind-css&logoColor=white" alt="Tailwind CSS">
</p>

---

## 📋 Descripción General

**GeoAgro IoT & Marketplace** es una solución tecnológica integral diseñada para modernizar la agricultura y empoderar a los productores locales. Combina la ingesta de telemetría de sensores de campo en tiempo real con una plataforma de comercio electrónico directo, eliminando intermediarios innecesarios y fomentando un modelo de negocio sostenible y transparente.

---

## 🚀 Características Principales

* **📡 Telemetría IoT en Tiempo Real:** Ingesta y almacenamiento eficiente de lecturas de sensores de campo (humedad, temperatura, pH del suelo) en base de datos documental.
* **🚨 Motor de Alertas Inteligente:** Un scheduler interno analiza automáticamente las métricas críticas del cultivo y genera alertas automáticas si se detectan anomalías.
* **⚡ Server-Sent Events (SSE):** Las alertas de campo se transmiten de inmediato al frontend del usuario en tiempo real sin necesidad de polling repetitivo.
* **🗺️ Mapa Interactivo e Interfaz Angular:** Panel de control responsivo con mapa interactivo (Leaflet) para geolocalizar parcelas agrícolas y monitorear sensores en vivo.
* **🛒 Marketplace de Comercio Justo:** Catálogo de productos agrícolas dinámico con soporte CRUD completo para la compra y venta directa entre productores y clientes.
* **🔒 Seguridad Robusta con JWT:** Autenticación de usuarios y protección de rutas críticas de negocio mediante JSON Web Tokens (JWT) y Spring Security.

---

## 📐 Arquitectura de la Plataforma

El siguiente diagrama ilustra el flujo de datos desde la ingesta de telemetría en campo hasta la visualización reactiva del usuario final:

```mermaid
graph TD
    %% Estilos de nodos
    classDef iot fill:#85C1E9,stroke:#2E86C1,stroke-width:2px,color:#1B4F72;
    classDef backend fill:#D5F5E3,stroke:#2ECC71,stroke-width:2px,color:#145A32;
    classDef database fill:#FCF3CF,stroke:#F1C40F,stroke-width:2px,color:#7D6608;
    classDef frontend fill:#FADBD8,stroke:#E74C3C,stroke-width:2px,color:#78281F;

    %% Flujos de Telemetría
    subgraph Dispositivos de Campo [Dispositivos IoT]
        S[Sensores de Cultivo]:::iot
    end

    subgraph Capa Backend [Servidor Spring Boot 3]
        BE[Controlador Telemetría /api/v1/telemetry]:::backend
        Job[Scheduled Alert Job]:::backend
        SSE[SSE Emitter /alerts/stream]:::backend
    end

    subgraph Capa Datos [Base de Datos]
        DB[(MongoDB Atlas)]:::database
    end

    subgraph Capa Cliente [Frontend Angular 17]
        FE[Panel Dashboard / Leaflet Map]:::frontend
    end

    S -->|1. Envía JSON de Telemetría via POST| BE
    BE -->|2. Guarda lectura| DB
    Job -->|3. Consulta lecturas críticas cada 30s| DB
    Job -->|4. Detecta sequías e inserta alarma| DB
    Job -->|5. Transmite alertas en tiempo real| SSE
    SSE -->|6. Server-Sent Events (SSE)| FE
    FE -->|7. Muestra alertas y actualiza estado| FE
```

---

## 🛠️ Requisitos Previos

Asegúrate de tener instalado lo siguiente en tu entorno local:
* ☕ [Java Development Kit (JDK) 17+](https://adoptium.net/temurin/releases/?version=17)
* 📦 [Apache Maven 3.9+](https://maven.apache.org/download.cgi)
* 🟢 [Node.js 18+](https://nodejs.org/) y `npm`
* ☁️ Cuenta en [MongoDB Atlas](https://www.mongodb.com/cloud/atlas/register) (o MongoDB Community Server instalado localmente)

---

## ⚙️ Configuración del Backend (Puerto 8080)

<details>
<summary>🔑 Configurar Base de Datos MongoDB Atlas (Paso a Paso)</summary>

Atlas ofrece un cluster **M0 Free** sin costo (512 MB de almacenamiento ideal para desarrollo). Sigue estos pasos para configurarlo:

### Paso 1 — Crear cuenta y cluster
1. Regístrate en [mongodb.com/cloud/atlas](https://www.mongodb.com/cloud/atlas/register).
2. En **Database** → **Build a Database**, elige el plan **M0 FREE**.
3. Selecciona tu proveedor y región más cercana (ej: `AWS / us-east-1`).
4. Dale un nombre a tu cluster (ej: `Cluster0`) y haz clic en **Create**.

### Paso 2 — Crear usuario de base de datos
1. En el asistente o en **Database Access** → **Add New Database User**:
   * **Authentication Method:** Password
   * **Username:** el que prefieras (ej: `geoagro_user`)
   * **Password:** genera una contraseña segura y guárdala.
   * **Database User Privileges:** `Read and write to any database`
2. Haz clic en **Add User**.

### Paso 3 — Configurar reglas de IP
1. Ve a **Network Access** → **Add IP Address**.
2. Para desarrollo local, selecciona **Allow Access from Anywhere** (`0.0.0.0/0`).
3. Confirma los cambios.

### Paso 4 — Obtener Connection String
1. Ve a **Database** → tu cluster → **Connect**.
2. Elige **Drivers** → **Java** (versión `4.11 or later`).
3. Copia la cadena de conexión. Se verá similar a esto:
   ```text
   mongodb+srv://geoagro_user:<password>@cluster0.xxxxx.mongodb.net/?retryWrites=true&w=majority&appName=Cluster0
   ```
4. Reemplaza `<password>` por tu contraseña real. Si tiene caracteres especiales (como `@`, `#`), codifícalos en URL (ej: `@` → `%40`).
5. Añade el nombre de la base de datos `geoagro` justo antes del signo `?`:
   ```text
   mongodb+srv://geoagro_user:MI_PASSWORD@cluster0.xxxxx.mongodb.net/geoagro?retryWrites=true&w=majority&appName=Cluster0
   ```
</details>

### 1. Variables de Entorno

Crea un archivo `.env` en la raíz del proyecto (junto a `pom.xml`) siguiendo este formato:

```env
MONGODB_URI=mongodb+srv://geoagro_user:TU_PASSWORD@cluster0.xxxxx.mongodb.net/geoagro?retryWrites=true&w=majority&appName=Cluster0
```

> 💡 **Nota:** Si no deseas usar variables de entorno globales, puedes copiar el archivo de configuración local y editarlo directamente:
> ```bash
> cp src/main/resources/application-local.yml.example src/main/resources/application-local.yml
> # Edita application-local.yml con tus datos y corre con:
> mvn spring-boot:run -Dspring-boot.run.profiles=local
> ```

### 2. Ejecutar el Servidor Backend

```bash
mvn spring-boot:run
```

El backend se levantará en `http://localhost:8080`.

---

## 📡 API Endpoints Principales

| Método | Ruta | Autenticación | Descripción |
| :--- | :--- | :---: | :--- |
| **POST** | `/api/v1/auth/register` | Pública 🔓 | Registro de nuevos usuarios |
| **POST** | `/api/v1/auth/login` | Pública 🔓 | Inicio de sesión (Retorna token JWT) |
| **POST** | `/api/v1/telemetry` | Pública 🔓 | Ingesta de lecturas de sensores IoT |
| **GET** | `/api/v1/alerts/stream` | Pública 🔓 | Stream SSE para alertas en tiempo real |
| **GET** | `/api/v1/alerts` | Pública 🔓 | Obtiene el historial completo de alertas |
| **GET** | `/api/v1/dashboard/stats` | Pública 🔓 | Estadísticas en tiempo real del panel |
| **GET** | `/api/v1/products` | Pública 🔓 | Listado del catálogo de productos |
| **POST** | `/api/v1/products` | Protegida 🔒 | Publicación de un nuevo producto (JWT) |
| **PUT** | `/api/v1/products/{id}` | Protegida 🔒 | Actualización de datos del producto (JWT) |
| **DELETE**| `/api/v1/products/{id}` | Protegida 🔒 | Eliminación de producto del catálogo (JWT) |

### Simular Telemetría (Prueba)

Puedes enviar lecturas simuladas al servidor backend usando `curl` desde tu terminal:

```bash
curl -X POST http://localhost:8080/api/v1/telemetry \
  -H "Content-Type: application/json" \
  -d '{
    "deviceId": "sensor-001",
    "farmId": "farm-central",
    "timestamp": "2024-06-10T12:00:00Z",
    "metrics": {
      "humidity": 15.5,
      "temperature": 28.3,
      "ph": 6.8
    }
  }'
```

*Nota: La lectura de humedad de `15.5%` es inferior al umbral mínimo del `20%`. El programador de tareas detectará esto en un lapso de 30 segundos y emitirá una alerta visual instantánea en el frontend.*

---

## 💻 Configuración del Frontend (Puerto 4200)

El frontend está desarrollado sobre **Angular** e implementa estilos estilizados con **TailwindCSS**.

```bash
cd frontend
npm install
npm start
```

Abre `http://localhost:4200` en tu navegador.

### 🔑 Credenciales de Demostración

Al iniciarse por primera vez, el backend crea de manera automática los siguientes datos de prueba:

| Campo | Valor de Prueba |
| :--- | :--- |
| **Email** | `demo@geoagro.com` |
| **Contraseña** | `demo123` |

Inicia sesión a través de la interfaz de usuario en la sección de login (`/login`) para obtener el token JWT y desbloquear la gestión completa de productos en el marketplace.

---

## 📂 Estructura del Proyecto

```text
├── src/main/java/com/geoagro/app/   # Backend (Spring Boot 3)
│   ├── config/                      # Configuración de Seguridad, CORS, MongoDB y JWT
│   ├── controller/                  # Endpoints REST (Controladores con @Valid)
│   ├── service/                     # Lógica de negocio (Servicios y sus implementaciones)
│   ├── repository/                  # Repositorios de datos para MongoDB
│   ├── model/                       # Clases de Dominio (Documentos Mongo) y DTOs
│   └── exception/                   # Manejo global de errores (@RestControllerAdvice)
├── frontend/                        # Frontend (Angular 17 + TailwindCSS)
│   └── src/app/
│       ├── core/                    # Servicios de API, guardias e Interceptor JWT
│       ├── shared/                  # Layouts generales (Navbar, footers, componentes comunes)
│       └── features/                # Páginas (Dashboard, Marketplace, Alertas)
├── assets/                          # Recursos visuales del proyecto (imágenes, banners)
└── pom.xml                          # Configuración de dependencias de Maven
```

---

## 👥 Contribuciones y Licencia

Este proyecto está bajo la Licencia MIT. Las contribuciones son bienvenidas para mejorar las funcionalidades de análisis agrícola y herramientas de comercio justo.
