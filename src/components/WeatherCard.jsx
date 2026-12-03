
import React from "react";

function WeatherCard({ weather }) {
    if (!weather) {
        return null;
    }

    // Get the icon code provided by the OpenWeatherMap API
    const iconCode = weather.weather[0].icon;

    // Create the official OpenWeatherMap weather icon URL
    const iconUrl = `https://openweathermap.org/img/wn/${iconCode}@2x.png`;

    return (
        <div className="weather-card">

            {/* Left side: Main weather information */}
            <section className="weather-overview">

                <div className="weather-location">
                    <span className="section-label">CURRENT CONDITIONS</span>

                    <h2>{weather.name}, {weather.sys.country}</h2>

                    <p>Today's weather</p>
                </div>

                <div className="weather-main">
                    <img
                        src={iconUrl}
                        alt={weather.weather[0].description}
                    />

                    <div className="temperature-info">
                        <h1>{Math.round(weather.main.temp)}°C</h1>

                        <p className="weather-description">
                            {weather.weather[0].description}
                        </p>
                    </div>
                </div>

                <div className="feels-like">
                    <span>Feels like</span>
                    <strong>{Math.round(weather.main.feels_like)}°C</strong>
                </div>

                <div className="weather-summary">
                    <p>
                        Current weather conditions in {weather.name}.
                    </p>
                </div>

            </section>

            {/* Right side: Additional weather information */}
            <section className="weather-information">

                <div className="details-heading">
                    <div>
                        <span className="section-label">WEATHER REPORT</span>
                        <h3>Weather details</h3>
                    </div>

                    <span className="details-symbol">☁</span>
                </div>

                <div className="weather-details">

                    <div className="detail-item">
                        <span>💧 Humidity</span>
                        <strong>{weather.main.humidity}%</strong>
                    </div>

                    <div className="detail-item">
                        <span>🌬 Wind Speed</span>
                        <strong>{weather.wind.speed} m/s</strong>
                    </div>

                    <div className="detail-item">
                        <span>🌡 Pressure</span>
                        <strong>{weather.main.pressure} hPa</strong>
                    </div>

                    <div className="detail-item">
                        <span>👁 Visibility</span>
                        <strong>{(weather.visibility / 1000).toFixed(1)} km</strong>
                    </div>

                    <div className="detail-item">
                        <span>↓ Minimum</span>
                        <strong>{Math.round(weather.main.temp_min)}°C</strong>
                    </div>

                    <div className="detail-item">
                        <span>↑ Maximum</span>
                        <strong>{Math.round(weather.main.temp_max)}°C</strong>
                    </div>

                    <div className="detail-item">
                        <span>☁ Cloud Coverage</span>
                        <strong>{weather.clouds.all}%</strong>
                    </div>

                    <div className="detail-item">
                        <span>📍 Coordinates</span>
                        <strong>
                            {weather.coord.lat.toFixed(2)}, {weather.coord.lon.toFixed(2)}
                        </strong>
                    </div>

                </div>

            </section>

        </div>
    );
}

export default WeatherCard;
