import React, { useState } from "react";

const WeatherCard = ({ weather, temp }) => {
  const [isCelsius, setIsCelsius] = useState(true);
  const handleChangeTemp = () => setIsCelsius(!isCelsius);

  return (

    <div className="caja">
    <article>
      <h1>Mi aplicación del clima</h1>
      <h2>
      {weather?.name ?? "Consultando ubicación"}, {weather?.sys?.country ?? ""}
      </h2>
      <div className="datos">
        <div className="img">
          <img
            src={
              weather &&
              `https://openweathermap.org/img/wn/${weather.weather[0].icon}@4x.png`
            }
            alt={`Icono del clima: ${weather?.weather?.[0]?.description || "condición actual"}`}
          />
        </div>
        <section>
          <h3>{weather?.weather?.[0]?.description || "Cargando descripción..."}</h3>
          <ul className="columnas">
            <li>
              <span>Velocidad del viento</span>
              <span className="resp">{weather?.wind?.speed ?? "--"} m/s</span>
            </li>
            <li>
              <span>Nubosidad</span>
              <span>{weather?.clouds?.all ?? "--"} %</span>
            </li>
            <li>
              <span>Presión</span>
              <span>{weather?.main?.pressure ?? "--"} hPa</span>
            </li>
          </ul>
        </section>
      </div>

      <h2 className="temperatura">
      {isCelsius ? `${temp?.celsius} °C` : `${temp?.fahrenheit} °F`}
      </h2>
      <button className="bto-cambio" onClick={handleChangeTemp}>
  {isCelsius ? "Cambiar a °F" : "Cambiar a °C"}
</button>
    </article>

    </div>
  );
};

export default WeatherCard;
