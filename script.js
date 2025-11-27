const API_KEY = 'a6ebb87caa675ae0eccda9df4a3fd24f';
const BASE_URL = 'https://api.openweathermap.org/data/2.5';


const locationInput = document.getElementById('locationInput');
const searchBtn = document.getElementById('searchBtn');
const locationBtn = document.getElementById('locationBtn');
const currentWeather = document.getElementById('currentWeather');
const forecast = document.getElementById('forecast');
const error = document.getElementById('error');

searchBtn.addEventListener('click', () => {
    const location = locationInput.value.trim();
    if (location) {
        getWeatherByLocation(location);
    }
});

locationInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const location = locationInput.value.trim();
        if (location) {
            getWeatherByLocation(location);
        }
    }
});

// Clear error when user starts typing
locationInput.addEventListener('input', () => {
    hideError();
});

locationBtn.addEventListener('click', getCurrentLocationWeather);



async function getWeatherByLocation(location) {
    hideError();
    const currentData = await fetchWeatherData(`${BASE_URL}/weather?q=${location}&appid=${API_KEY}&units=metric`);
    const forecastData = await fetchWeatherData(`${BASE_URL}/forecast?q=${location}&appid=${API_KEY}&units=metric`);
    
    if (currentData && forecastData) {
        displayCurrentWeather(currentData);
        displayForecast(forecastData);
    }
}

async function getWeatherByCoords(lat, lon) {
    hideError();
    const currentData = await fetchWeatherData(`${BASE_URL}/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);
    const forecastData = await fetchWeatherData(`${BASE_URL}/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`);
    
    if (currentData && forecastData) {
        displayCurrentWeather(currentData);
        displayForecast(forecastData);
    }
}

async function fetchWeatherData(url) {
    try {
        const response = await fetch(url);
        const data = await response.json();
        
        if (!response.ok || data.cod === '404') {
            return null;
        }
        
        return data;
    } catch (error) {
        return null;
    }
}

function getCurrentLocationWeather() {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            async (position) => {
                const { latitude, longitude } = position.coords;
                
                // Show location name
                const locationData = await fetchWeatherData(`${BASE_URL}/weather?lat=${latitude}&lon=${longitude}&appid=${API_KEY}&units=metric`);
                if (locationData) {
                    document.getElementById('currentLocationText').textContent = locationData.name + ', ' + locationData.sys.country;
                    document.getElementById('locationDisplay').classList.remove('hidden');
                }
                
                getWeatherByCoords(latitude, longitude);
            },
            () => {
                // Silent fail - no error message
            }
        );
    }
}

// Auto-load user location on page load
window.addEventListener('load', () => {
    getCurrentLocationWeather();
});

function displayCurrentWeather(data) {
    const { name, main, weather, wind } = data;
    
    document.getElementById('temperature').textContent = `${Math.round(main.temp)}°C`;
    document.getElementById('description').textContent = weather[0].description;
    document.getElementById('humidity').textContent = `${main.humidity}%`;
    document.getElementById('windSpeed').textContent = `${wind.speed} m/s`;
    document.getElementById('location').textContent = name;
    document.getElementById('weatherIcon').src = `https://openweathermap.org/img/wn/${weather[0].icon}@2x.png`;
    
    currentWeather.classList.remove('hidden');
}

function displayForecast(data) {
    const forecastCards = document.getElementById('forecastCards');
    forecastCards.innerHTML = '';
    
    const dailyForecasts = data.list.filter((item, index) => index % 8 === 0).slice(0, 5);
    
    dailyForecasts.forEach(item => {
        const date = new Date(item.dt * 1000);
        const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
        
        const card = document.createElement('div');
        card.className = 'forecast-card';
        card.innerHTML = `
            <div class="forecast-date">${dayName}</div>
            <img class="forecast-icon" src="https://openweathermap.org/img/wn/${item.weather[0].icon}.png" alt="Weather">
            <div class="forecast-temp">${Math.round(item.main.temp)}°C</div>
            <div class="forecast-desc">${item.weather[0].description}</div>
        `;
        
        forecastCards.appendChild(card);
    });
    
    forecast.classList.remove('hidden');
}

function showError(message) {
    document.getElementById('errorText').textContent = message;
    error.classList.remove('hidden');
    currentWeather.classList.add('hidden');
    forecast.classList.add('hidden');
    
    // Auto-hide error after 5 seconds
    setTimeout(() => {
        hideError();
    }, 5000);
}

function hideError() {
    error.classList.add('hidden');
}

// Add close button functionality
document.getElementById('closeError').addEventListener('click', hideError);