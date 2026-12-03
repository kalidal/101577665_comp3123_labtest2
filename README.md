
# WeatherApp- COMP3123 Lab Test 2

## Student Information

- Student ID: 101577665
- Course: COMP3123
- Project: Lab Test 2
- GitHub: https://github.com/kalidal/101577665_comp3123_labtest2

## Project Description

WeatherApp is a React application that displays
current weather information for different cities.

Users can search for a city and view its current
temperature, weather conditions, humidity, wind
speed and other weather information.

## Technologies Used

- React
- JavaScript
- HTML
- CSS
- OpenWeatherMap API
- Fetch API
- RxJS
- Vite

## API Used

OpenWeatherMap Current Weather API.

https://openweathermap.org/current

## Application Features

- Search weather by city.
- Display current temperature in Celsius.
- Display weather conditions and icons.
- Show humidity and wind speed.
- Show atmospheric pressure.
- Show minimum and maximum temperatures.
- Display visibility and cloud coverage.
- Handle loading and error messages.

## Installation Instructions

1. Clone the repository.

   git clone https://github.com/kalidal/101577665_comp3123_labtest2.git

2. Navigate to the project.

   cd 101577665_comp3123_labtest2

3. Install dependencies.

   npm install

4. Create a .env file in the project root.

5. Add your OpenWeatherMap API key.

   VITE_OPENWEATHER_API_KEY=YOUR_API_KEY

6. Start the application.

   npm run dev

## Production Build

Run:

npm run build

## Screenshots

Add screenshots of the application below.

### Main Weather Dashboard

![Weather Dashboard](screenshots/dashboard.png)

### Invalid Search

![Invalid Search](screenshots/invalid.png)

### Postman API Response

![Postman Response](screenshots/postman.png)

## Hosting

Hosted using Vercel.

Deployment URL: https://101577665-comp3123-labtest2-plum.vercel.app/

## Notes

The application uses the OpenWeatherMap current
weather endpoint. Weather results depend on the
API response and the city entered by the user.
