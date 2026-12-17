# Aplicación del Clima

Aplicación web desarrollada con React y Node.js que permite consultar las condiciones meteorológicas actuales de diferentes localidades mediante la API de OpenWeather.

## Características

- Consulta del clima actual.
- Búsqueda de ciudades y localidades por país.
- Detección de ubicación mediante GPS.
- Visualización de temperatura en Celsius y Fahrenheit.
- Información de humedad, viento y presión atmosférica.
- Fondos dinámicos según las condiciones meteorológicas.
- Manejo de errores de conexión y consultas.
- Interfaz adaptable a dispositivos móviles.
- Backend con Node.js y Express para proteger la API Key.

## Tecnologías utilizadas

**Frontend**
- React
- JavaScript
- HTML5
- CSS3
- Axios
- Vite

**Backend**
- Node.js
- Express
- Axios
- dotenv
- CORS

**Servicio meteorológico**
- OpenWeather API

## Instalación

### 1. Clonar el repositorio

```bash
git clone URL_DE_TU_REPOSITORIO
cd Aplicacion-del-clima
```

### 2. Instalar dependencias del frontend

```bash
npm install
```

### 3. Configurar el backend

```bash
cd backend
npm install
```

Crear un archivo `.env` dentro de la carpeta `backend` con las siguientes variables:

```env
PORT=3000
OPENWEATHER_API_KEY=TU_API_KEY
```

Reemplazar `TU_API_KEY` por una clave válida de OpenWeather.

### 4. Ejecutar el backend

Desde la carpeta `backend`:

```bash
node server.js
```

El servidor estará disponible en:

`http://localhost:3000`

### 5. Ejecutar el frontend

Abrir otra terminal, regresar a la carpeta principal y ejecutar:

```bash
npm run dev
```

Vite mostrará la dirección local donde podrás abrir la aplicación.

## Seguridad

La API Key de OpenWeather se almacena en una variable de entorno del backend. No debe incluirse en el frontend ni publicarse en GitHub.

## Autor
César Ordoñez

Ingeniero de Sistemas | Desarrollador Web Full Stack Junior

Colombia

Proyecto personal de desarrollo web, creado como parte de mi proceso de aprendizaje y fortalecimiento de habilidades Full Stack.