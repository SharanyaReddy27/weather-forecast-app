import React from "react";

function ForecastDay({ data }) {
  const date = new Date(data.dt_txt);

  return (
    <div className="forecast-card">
      <h5>
        {date.toLocaleDateString("en-US", {
          day: "2-digit",
          month: "short",
        })}
      </h5>

      <p>
        {date.toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        })}
      </p>

      <img
        src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`}
        alt="weather"
      />

      <h4>{data.main.temp}°C</h4>
    </div>
  );
}

export default ForecastDay;