// Weather App 2023 - Professional JavaScript Implementation
// Built by Kanugula Shivashanker
// Backend Developer transitioning to Full-Stack

class WeatherApp {
    constructor() {
        // Note: Replace with your actual OpenWeatherMap API key
        this.API_KEY = 'YOUR_API_KEY_HERE';
        this.BASE_URL = 'https://api.openweathermap.org/data/2.5';
        
        this.init();
    }

    init() {
        this.bindEventListeners();
        this.updateCurrentDate();
        this.loadDefaultWeather();
    }

    bindEventListeners() {
        const searchBtn = document.getElementById('searchBtn');
        const cityInput = document.getElementById('cityInput');

        searchBtn.addEventListener('click', () => this.handleSearch());
        
        cityInput.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.handleSearch();
            }
        });

        // Add input validation
        cityInput.addEventListener('input', (e) => {
            const value = e.target.value;
            if (value.length > 0) {
                searchBtn.disabled = false;
            }
        });
    }

    updateCurrentDate() {
        const now = new Date();
        const options = { 
            weekday: 'long', 
            year: 'numeric', 
            month: 'long', 
            day: 'numeric' 
        };
        
        document.getElementById('currentDate').textContent = 
            now.toLocaleDateString('en-US', options);
    }

    async handleSearch() {
        const cityInput = document.getElementById('cityInput');
        const city = cityInput.value.trim();

        if (!city) {
            this.showError('Please enter a city name');
            return;
        }

        try {
            this.showLoading();
            const weatherData = await this.fetchWeatherData(city);
            const forecastData = await this.fetchForecastData(city);
            
            this.displayWeatherData(weatherData);
            this.displayForecastData(forecastData);
            this.hideLoading();
            
        } catch (error) {
            this.hideLoading();
            this.showError('City not found. Please check the spelling and try again.');
            console.error('Weather fetch error:', error);
        }
    }

    async fetchWeatherData(city) {
        // Demo implementation - In real app, uncomment API call
        /*
        const response = await fetch(
            {this.BASE_URL}/weather?q={city}&appid={this.API_KEY}&units=metric
        );
        
        if (!response.ok) {
            throw new Error('Weather data not found');
        }
        
        return await response.json();
        */

        // Demo data for showcase
        return this.getDemoWeatherData(city);
    }

    async fetchForecastData(city) {
        // Demo implementation - In real app, uncomment API call
        /*
        const response = await fetch(
            {this.BASE_URL}/forecast?q={city}&appid={this.API_KEY}&units=metric
        );
        
        if (!response.ok) {
            throw new Error('Forecast data not found');
        }
        
        return await response.json();
        */

        // Demo data for showcase
        return this.getDemoForecastData();
    }

    getDemoWeatherData(city) {
        const demos = {
            'london': {
                name: 'London',
                main: { temp: 15, feels_like: 13, humidity: 78 },
                weather: [{ main: 'Clouds', description: 'overcast clouds' }],
                wind: { speed: 12 }
            },
            'tokyo': {
                name: 'Tokyo',
                main: { temp: 22, feels_like: 24, humidity: 65 },
                weather: [{ main: 'Clear', description: 'clear sky' }],
                wind: { speed: 8 }
            },
            'new york': {
                name: 'New York',
                main: { temp: 18, feels_like: 16, humidity: 72 },
                weather: [{ main: 'Rain', description: 'light rain' }],
                wind: { speed: 15 }
            }
        };

        const cityKey = city.toLowerCase();
        return demos[cityKey] || {
            name: city.charAt(0).toUpperCase() + city.slice(1),
            main: { temp: 20, feels_like: 22, humidity: 60 },
            weather: [{ main: 'Clear', description: 'clear sky' }],
            wind: { speed: 10 }
        };
    }

    getDemoForecastData() {
        const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri'];
        const temps = [18, 22, 19, 25, 21];
        const conditions = ['☀️', '⛅', '🌧️', '☀️', '⛅'];

        return {
            list: days.map((day, index) => ({
                dt_txt: day,
                main: { temp: temps[index] },
                weather: [{ main: 'Demo' }]
            }))
        };
    }

    displayWeatherData(data) {
        // Update city name
        document.getElementById('cityName').textContent = data.name;
        
        // Update temperature
        document.getElementById('temperature').textContent = Math.round(data.main.temp);
        
        // Update weather description
        document.getElementById('description').textContent = data.weather[0].description;
        
        // Update weather details
        document.getElementById('humidity').textContent = {data.main.humidity}%;
        document.getElementById('windSpeed').textContent = {data.wind.speed} km/h;
        document.getElementById('feelsLike').textContent = {Math.round(data.main.feels_like)}°C;
        
        // Update weather icon based on condition
        const weatherIcon = this.getWeatherIcon(data.weather[0].main);
        document.getElementById('weatherIcon').textContent = weatherIcon;
        
        // Show weather section
        document.getElementById('weatherSection').style.display = 'block';
    }

    displayForecastData(data) {
        const forecastContainer = document.getElementById('forecastContainer');
        forecastContainer.innerHTML = '';

        // Process forecast data (taking every 8th item for daily forecast)
        const dailyForecasts = data.list.slice(0, 5);

        dailyForecasts.forEach((forecast, index) => {
            const forecastItem = document.createElement('div');
            forecastItem.className = 'forecast-item';
            
            const date = new Date();
            date.setDate(date.getDate() + index + 1);
            const dayName = date.toLocaleDateString('en-US', { weekday: 'short' });
            
            forecastItem.innerHTML = 
                <div class="forecast-date">{dayName}</div>
                <div class="forecast-icon">{this.getWeatherIcon('Demo')}</div>
                <div class="forecast-temp">{Math.round(forecast.main.temp)}°C</div>
            ;
            
            forecastContainer.appendChild(forecastItem);
        });

        document.getElementById('forecastSection').style.display = 'block';
    }

    getWeatherIcon(condition) {
        const icons = {
            'Clear': '☀️',
            'Clouds': '⛅',
            'Rain': '🌧️',
            'Drizzle': '🌦️',
            'Thunderstorm': '⛈️',
            'Snow': '❄️',
            'Mist': '🌫️',
            'Demo': '🌤️'
        };
        
        return icons[condition] || '🌤️';
    }

    showLoading() {
        const searchBtn = document.getElementById('searchBtn');
        searchBtn.innerHTML = '<span class="loading"></span> Loading...';
        searchBtn.disabled = true;
    }

    hideLoading() {
        const searchBtn = document.getElementById('searchBtn');
        searchBtn.innerHTML = '🔍 Get Weather';
        searchBtn.disabled = false;
    }

    showError(message) {
        // Remove existing error messages
        const existingError = document.querySelector('.error');
        if (existingError) {
            existingError.remove();
        }

        // Create and show new error message
        const errorElement = document.createElement('div');
        errorElement.className = 'error';
        errorElement.textContent = message;

        const searchSection = document.querySelector('.search-section');
        searchSection.appendChild(errorElement);

        // Auto-remove error after 5 seconds
        setTimeout(() => {
            if (errorElement.parentNode) {
                errorElement.remove();
            }
        }, 5000);
    }

    loadDefaultWeather() {
        // Load default weather for demonstration
        setTimeout(() => {
            document.getElementById('cityInput').value = 'London';
            // You can uncomment this to load default weather
            // this.handleSearch();
        }, 1000);
    }
}

// Initialize the Weather App when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new WeatherApp();
});

// Professional error handling
window.addEventListener('error', (e) => {
    console.error('Application error:', e.error);
});

// API Key reminder for developers
console.log('🌤️ Weather App 2023');
console.log('📝 Remember to add your OpenWeatherMap API key in script.js');
console.log('🔗 Get your free API key at: https://openweathermap.org/api');
console.log('👨‍💻 Built by Kanugula Shivashanker');
