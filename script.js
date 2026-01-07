const API_KEY = '37ac9d1ecbf26ca1a46fd199ac48be09'; // OpenWeatherMap API key


document.getElementById('weatherBtn').addEventListener('click', getWeather);


async function getWeather() {
const city = document.getElementById('cityInput').value;
const resultDiv = document.getElementById('weatherResult');


if (!city) {
resultDiv.innerHTML = 'Please enter a city name.';
return;
}


resultDiv.innerHTML = 'Loading...';


try {
const response = await fetch(
`https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${API_KEY}`
);


if (!response.ok) {
throw new Error('City not found');
}


const data = await response.json();


resultDiv.innerHTML = `
<p><span class="label">Location:</span> ${data.name}, ${data.sys.country}</p>
<p><span class="label">Temperature:</span> ${data.main.temp}°C</p>
<p><span class="label">Weather:</span> ${data.weather[0].description}</p>
<p><span class="label">Humidity:</span> ${data.main.humidity}%</p>
<p><span class="label">Wind Speed:</span> ${data.wind.speed} m/s</p>
`;
} catch (error) {
console.error(error);
resultDiv.innerHTML = 'Error fetching weather data.';
}
}