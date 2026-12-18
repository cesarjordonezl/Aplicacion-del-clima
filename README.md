# Aplicación del Clima

Aplicación web Full Stack desarrollada con React, Node.js y Express que permite consultar las condiciones meteorológicas actuales de diferentes ciudades y localidades mediante la API de OpenWeather.

El proyecto cuenta con un frontend interactivo y un backend independiente encargado de gestionar las solicitudes al servicio meteorológico y proteger la API Key mediante variables de entorno.

## Demo

**Aplicación publicada:**  
https://climacesarordonez.netlify.app/

**Backend:**  
https://aplicacion-del-clima-duoe.onrender.com

**Repositorio:**  
https://github.com/cesarjordonezl/Aplicacion-del-clima

## Características principales

- Consulta del clima actual.
- Búsqueda de ciudades y localidades por país.
- Detección de ubicación mediante GPS.
- Visualización de temperatura en Celsius y Fahrenheit.
- Información de humedad, viento y presión atmosférica.
- Fondos dinámicos según las condiciones meteorológicas.
- Manejo de errores de conexión y consultas.
- Interfaz adaptable a dispositivos móviles.
- Backend independiente con Node.js y Express.
- Protección de la API Key mediante variables de entorno.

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

**Herramientas**
- Git
- GitHub
- Netlify
- Render

## Estructura del proyecto

```text
Aplicacion-del-clima/
│
├── backend/
│   ├── server.js
│   ├── package.json
│   └── .gitignore
│
├── public/
│   └── fondos/
│├── screenshots/
│   └── pantalla-principal.png
├── src/
│   ├── components/
│   ├── App.jsx
│   └── index.css
│
├── package.json
├── README.md
└── .gitignore
```

## Instalación y ejecución local

### 1. Clonar el repositorio

```bash
git clone https://github.com/cesarjordonezl/Aplicacion-del-clima.git

cd Aplicacion-del-clima
```

### 2. Instalar dependencias del frontend

```bash
npm install
```

### 3. Configurar el backend

Entrar en la carpeta del backend:

```bash
cd backend
```

Instalar las dependencias:

```bash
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
npm start
```

El servidor estará disponible en:

```text
http://localhost:3000
```

### 5. Ejecutar el frontend

Abrir una segunda terminal y regresar a la carpeta principal del proyecto:

```bash
npm run dev
```

Vite mostrará la dirección local donde estará disponible la aplicación.

## Seguridad

La API Key de OpenWeather se almacena en una variable de entorno del backend y no se expone directamente en el frontend.

El archivo `.env` está excluido del repositorio mediante `.gitignore` para evitar publicar información sensible.

## Despliegue

- **Frontend:** desplegado en Netlify.
- **Backend:** desplegado en Render.
- **Control de versiones:** Git y GitHub.

## Autor

**César Ordoñez**

Ingeniero de Sistemas | Desarrollador Web Full Stack Junior

Colombia

Proyecto personal de desarrollo web, creado como parte de mi proceso de aprendizaje y fortalecimiento de habilidades Full Stack.

## Capturas de pantalla

### Pantalla principal
![Pantalla principal](screenshots/pantalla-principal.png)

### Búsqueda de ciudades
![Búsqueda de ciudades](screenshots/busqueda-ciudad.png)

### Información meteorológica
![Información meteorológica](screenshots/clima-ciudad.png)

### Versión móvil
![Versión móvil](screenshots/vista-movil.png)