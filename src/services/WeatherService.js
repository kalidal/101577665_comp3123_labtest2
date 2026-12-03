
import { from } from "rxjs";

// Get current weather information for a city
export function getWeather(city) {
    const apiKey = import.meta.env.VITE_OPENWEATHER_API_KEY;

    // Check whether the API key was loaded
    if (!apiKey) {
        throw new Error("API key is missing. Check your .env file.");
    }

    const url = `https://api.openweathermap.org/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${apiKey}&units=metric`;

    // Convert the Fetch request into an Observable
    return from(
        fetch(url).then(async (response) => {
            const data = await response.json();

            // Show the actual error returned by OpenWeatherMap
            if (!response.ok) {
                throw new Error(data.message || "Unable to get weather information.");
            }

            return data;
        })
    );
}
