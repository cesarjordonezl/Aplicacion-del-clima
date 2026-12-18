const express = require("express");
const axios = require("axios");
const cors = require("cors");
require("dotenv").config();
const app = express();
app.use(cors({
  origin: [
    "http://localhost:5173",
    "http://localhost:5174",
    "https://climacesarordonez.netlify.app"
  ]
}));
const PORT = process.env.PORT || 3000;

console.log(
  "API Key configurada:",
  Boolean(process.env.OPENWEATHER_API_KEY)
);

app.get("/", (req, res) => {
  res.send("Backend funcionando correctamente");
});

app.get("/api/clima", async (req, res) => {
  try {
    const { lat, lon } = req.query;

   const latitud = Number(lat);
const longitud = Number(lon);

if (
  typeof lat !== "string" ||
  typeof lon !== "string" ||
  lat.trim() === "" ||
  lon.trim() === "" ||
  !Number.isFinite(latitud) ||
  !Number.isFinite(longitud) ||
  latitud < -90 ||
  latitud > 90 ||
  longitud < -180 ||
  longitud > 180
) {
  return res.status(400).json({
    mensaje: "Las coordenadas proporcionadas no son válidas."
  });
}

    const respuesta = await axios.get(
      "https://api.openweathermap.org/data/2.5/weather",
      {
        params: {
          lat,
          lon,
          appid: process.env.OPENWEATHER_API_KEY,
          lang: "es"
        },
        timeout: 10000
      }
    );

    res.json(respuesta.data);

    } catch (error) {
    console.error("Error al consultar el clima:", error.message);

    if (error.response) {
      return res.status(error.response.status).json({
        mensaje: "El servicio del clima devolvió un error."
      });
    }

    if (error.request) {
      return res.status(503).json({
        mensaje: "No fue posible conectar con el servicio del clima."
      });
    }

    return res.status(500).json({
      mensaje: "Ocurrió un error interno en el servidor."
    });
  }
});


app.get("/api/buscar", async (req, res) => {
  try {
    const { q } = req.query;

if (
  typeof q !== "string" ||
  q.trim() === ""
) {
  return res.status(400).json({
    mensaje: "Debes indicar una ciudad válida."
  });
}

    const respuesta = await axios.get(
      "https://api.openweathermap.org/geo/1.0/direct",
      {
        params: {
          q,
          limit: 5,
          appid: process.env.OPENWEATHER_API_KEY
        },
        timeout: 10000
      }
    );

    res.json(respuesta.data);

  } catch (error) {
    console.error("Error al buscar localidad:", error.message);

    if (error.response) {
  return res.status(error.response.status).json({
    mensaje: "El servicio del clima devolvió un error."
  });
}

if (error.request) {
  return res.status(503).json({
    mensaje: "No fue posible conectar con el servicio del clima."
  });
}

return res.status(500).json({
  mensaje: "Ocurrió un error interno en el servidor."
});


  }
});

app.listen(PORT, () => {
  console.log(`Servidor funcionando en el puerto ${PORT}`);
});