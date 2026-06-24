function CurrentWeatherCard({ data, city }) {
  return (
    <div className="main-weather-card">
      <div className="weather-title">
        <div>
          <h2>
            Current Weather in <span>{city}</span>
          </h2>
          <p>📍 Telangana, India</p>
        </div>

        <div className="date-pill">
          📅 {new Date().toLocaleDateString("en-IN", {
            day: "2-digit",
            month: "long",
            year: "numeric",
          })}
        </div>
      </div>

      <div className="weather-content">
        <div className="weather-icon-area">
          <img
            src={`https://openweathermap.org/img/wn/${data.weather[0].icon}@4x.png`}
            alt="weather"
          />
        </div>

        <div className="temp-area">
          <h1>{data.main.temp}°C</h1>
          <p>{data.weather[0].description}</p>
        </div>

        <div className="weather-details">
          <div className="detail-card">
            <span>💨</span>
            <div>
              <p>Wind</p>
              <h4>{data.wind.speed} m/s</h4>
            </div>
          </div>

          <div className="detail-card">
            <span>🌡️</span>
            <div>
              <p>Feels like</p>
              <h4>{data.main.feels_like}°C</h4>
            </div>
          </div>

          <div className="detail-card">
            <span>💧</span>
            <div>
              <p>Humidity</p>
              <h4>{data.main.humidity}%</h4>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default CurrentWeatherCard;