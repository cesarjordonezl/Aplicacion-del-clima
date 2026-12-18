import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";
import WeatherCard from "./components/weatherCard";
import countries from "i18n-iso-countries";
import es from "i18n-iso-countries/langs/es.json";

countries.registerLocale(es);
const obtenerCodigoPais = (nombrePais) => {
  return countries.getAlpha2Code(nombrePais, "es");
};

const obtenerNombrePais = (codigoPais) => {
  return countries.getName(codigoPais, "es");
};

console.log("País ES:", obtenerNombrePais("ES"));
console.log("País CO:", obtenerNombrePais("CO"));
console.log("País US:", obtenerNombrePais("US"));

function App() {
  const [coords, setCoords] = useState()
  const [weather, setWeather] = useState()
  const [temp, setTemp] = useState()
  const [error, setError] = useState("")
  const [loading, setLoading] = useState(true);
  const [background, setBackground] = useState("");
  const [city, setCity] = useState("");
  const [places, setPlaces] = useState([]);
  const obtenerUbicacion = () => {
  setLoading(true);
  setError("");

  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const obj = {
        lat: pos.coords.latitude,
        lon: pos.coords.longitude,
      };
      setCoords(obj);
    },
    () => {
      setError("No fue posible obtener tu ubicación.");
      setLoading(false);
    }
  );
};

const buscarCiudad = (e) => {
  e.preventDefault();

  if (!city.trim()) {
    setError("Escribe el nombre de una ciudad.");
    return;
  }

  setLoading(true);
  setError("");
  setPlaces([]);
  const partes = city.split(",");
  const ciudad = partes[0].trim();
  const pais = partes[1]?.trim();
  let codigoPais;

if (pais) {
  codigoPais = obtenerCodigoPais(pais);

  if (!codigoPais) {
    setError("No reconocemos ese país. Comprueba el nombre.");
    setLoading(false);
    return;
  }
} else {
  codigoPais = "";
}
const consulta = codigoPais ? `${ciudad},${codigoPais}` : ciudad;
 const url = `https://aplicacion-del-clima-duoe.onrender.com/api/buscar?q=${encodeURIComponent(consulta)}`;

axios.get(url, { timeout: 10000 })
  .then((res) => {
    setPlaces(res.data);
    setLoading(false);

    if (res.data.length === 0) {
      setError("No se encontraron localidades con ese nombre.");
    }
  })
  .catch(err => {
  if (err.response?.status === 401) {
    setError("La clave de acceso a OpenWeather no es válida.");

  } else if (err.response?.status === 404) {
    setError("No se encontró el servicio de búsqueda.");

  } else if (err.request) {
    setError("No recibimos respuesta. Comprueba tu conexión a internet.");

  } else {
    setError("No fue posible buscar esa localidad.");
  }

  setLoading(false);
});
};
const seleccionarCiudad = (place) => {
  setCoords({
    lat: place.lat,
    lon: place.lon
  });

  setCity(place.name);
  setPlaces([]);
  setError("");
  setLoading(true);
};

  useEffect(() => {
  obtenerUbicacion();
}, []);

  useEffect(() => {
        if (coords) {const url = `https://aplicacion-del-clima-duoe.onrender.com/api/clima?lat=${coords.lat}&lon=${coords.lon}`;
         axios
        .get(url, { timeout: 10000 })
        .then(res => {
          setWeather(res.data)
          const condition = res.data.weather[0].main;
          if (condition === "Clear") {setBackground("/fondos/soleado.jpg");
          } else if (condition === "Clouds") {setBackground("/fondos/nublado.jpg");
          } else if (condition === "Rain" || condition === "Drizzle")
          { setBackground("/fondos/lluvioso.jpg");
          } else if (condition === "Thunderstorm") {
           setBackground("/fondos/tormenta.jpg");
          } else {
           setBackground("/fondos/nublado.jpg");
          }
          setLoading(false);
          const obj = {
            celsius: (res.data.main.temp - 273.15).toFixed(1),
            fahrenheit: ((res.data.main.temp - 273.15) * 9 / 5 + 32).toFixed(1)
        }
        setTemp(obj)

        })
       .catch(err => {
  if (err.response?.status === 401) {
    setError("La clave de acceso a OpenWeather no es válida.");

  } else if (err.response?.status === 404) {
    setError("No se encontró información del clima para esta localidad.");

  } else if (err.request) {
    setError("No recibimos respuesta. Comprueba tu conexión a internet.");

  } else {
    setError("No fue posible obtener la información del clima.");
  }

  setLoading(false);
});
     }
  }, [coords]);

  return (
  <div className="fondo-clima"
    style={{
      backgroundImage: background ? `url(${background})` : "none"
    }}
  >
    <form
  className="buscador-ciudad"
  onSubmit={buscarCiudad}
>
  <input
    type="text"
    placeholder="Escribe una ciudad..."
    value={city}
    onChange={(e) => setCity(e.target.value)}
  />
  <button type="submit" disabled={loading}>
    Buscar
  </button>

  <button type="button"
  onClick={obtenerUbicacion}
  disabled={loading}
>
  Mi ubicación
</button>
</form>

{places.length > 0 && (
  <ul className="lista-localidades">
    {places.map((place, index) => (
      <li key={`${place.lat}-${place.lon}-${index}`}>
        <button
          type="button"
          onClick={() => seleccionarCiudad(place)}
        >
          {place.name}
          {place.state ? `, ${place.state}` : ""}
          {place.country ? `, ${obtenerNombrePais(place.country)}` : ""}
        </button>
      </li>
    ))}
  </ul>
)}

    {error ? (
  <div className="error-clima">
    <p>{error}</p>
    <button onClick={obtenerUbicacion}>
      Intentar nuevamente
    </button>
  </div>
    ) : loading ? (
      <div className="cargando">
  <div className="spinner"></div>
  <p>Consultando el clima...</p>
  <small>Obteniendo información meteorológica...</small>
</div>
    ) : (
      <WeatherCard weather={weather} temp={temp} />
    )}
  </div>
);
}

export default App;
