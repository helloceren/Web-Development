const API_KEY = "3e7d2f27c12c3ebc0968eeebdd6eb0b3";
const API_URL = "https://api.openweathermap.org/data/2.5/weather";

const cityInput = document.getElementById("city-input");
const searchBtn = document.getElementById("search-btn");
const weatherResult = document.getElementById("weather-result");


async function getWeather(city) {
    const url = `${API_URL}?q=${city}&appid=${API_KEY}&units=metric`;

    try {
        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("City not found");
        }

        const data = await response.json();

        const cityName = data.name;
        const temperature = data.main.temp;
        const description = data.weather[0].description;
        const humidity = data.main.humidity;

        weatherResult.innerHTML = `
            <h2>${cityName}</h2>
            <p>Temperature: ${temperature}°C</p>
            <p>Weather: ${description}</p>
            <p>Humidity: ${humidity}%</p>
        `;

    } catch (error) {
        weatherResult.innerHTML = `
            <p>Unable to find weather data.</p>
        `;

        console.log(error);
    }
}


searchBtn.addEventListener("click", () => {
    const city = cityInput.value.trim();

    if (city === "") {
        weatherResult.innerHTML = `
            <p>Please enter a city.</p>
        `;
        return;
    }

    getWeather(city);
});