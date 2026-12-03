
import React, { useState, useEffect } from "react";
import SearchBar from "./components/SearchBar";
import WeatherCard from "./components/WeatherCard";
import { getWeather } from "./services/WeatherService";
import "./App.css";

function App() {
    // City currently being used for the weather request
    const [city, setCity] = useState("Toronto");

    // Text currently entered in the search box
    const [searchInput, setSearchInput] = useState("Toronto");

    // Weather information returned by the API
    const [weather, setWeather] = useState(null);

    // Loading and error states
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    // Fetch weather when the selected city changes
    useEffect(() => {
        setLoading(true);
        setError("");

        let subscription;

        try {
            // Subscribe to the weather Observable
            subscription = getWeather(city).subscribe({
                next: (data) => {
                    setWeather(data);
                    setLoading(false);
                },
                error: (err) => {
                    setError(err.message);
                    setWeather(null);
                    setLoading(false);
                }
            });
        } catch (err) {
            // Handle errors that happen before the Observable is created
            setError(err.message);
            setWeather(null);
            setLoading(false);
        }

        // Unsubscribe when the city changes or the component is removed
        return () => {
            if (subscription) {
                subscription.unsubscribe();
            }
        };
    }, [city]);

    // Called when the user submits the search form
    function handleSearch(searchCity) {
        setCity(searchCity);
    }

    return (
        <div className="app-container">

            {/* Application header */}
            <header className="app-header">
                <div className="brand">
                    <div className="brand-icon">☀</div>

                    <div>
                        <h2>WeatherNow</h2>
                        <p>Weather at a glance</p>
                    </div>
                </div>

                <div className="header-label">
                    CURRENT WEATHER
                </div>
            </header>

            <main className="main-content">

                {/* City search section */}
                <section className="search-section">
                    <div>
                        <h1>Find your city's weather</h1>
                        <p>
                            Get current weather conditions from cities around the world.
                        </p>
                    </div>

                    <SearchBar
                        city={searchInput}
                        setCity={setSearchInput}
                        onSearch={handleSearch}
                    />
                </section>

                {/* Loading message */}
                {loading && (
                    <div className="status-message">
                        <span className="loading-dot"></span>
                        Getting the latest weather information...
                    </div>
                )}

                {/* Error message */}
                {error && (
                    <div className="error-message">
                        <strong>Unable to get weather</strong>
                        <p>{error}</p>
                    </div>
                )}

                {/* Display weather after a successful API response */}
                {!loading && !error && weather && (
                    <WeatherCard weather={weather} />
                )}

            </main>

            {/* Application footer */}
            <footer className="app-footer">
                <p>COMP3123 Lab Test 2 | 101577665</p>
                <p>Weather data provided by OpenWeatherMap</p>
            </footer>

        </div>
    );
}

export default App;
