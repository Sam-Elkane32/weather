// ============================================
// WEATHER APP - MAIN PAGE (index.html)
// ============================================
// API Configuration
const API_KEY = "1e3e8f230b6064d27976e41163a82b77";
const BASE_URL = "https://api.openweathermap.org/data/2.5";

// DOM Elements
const searchInput = document.getElementById("search-input");
const placeholderMessage = document.getElementById("placeholder-message");
const weatherContent = document.getElementById("weather-content");
const loadingIndicator = document.getElementById("loading-indicator");
const errorMessage = document.getElementById("error-message");
const errorText = document.getElementById("error-text");

// ============================================
// API FUNCTIONS
// ============================================

/**
 * Fetches current weather and forecast data for a city
 * @param {string} city - City name to search for
 * @returns {Promise<Object>} Weather data object
 */
async function fetchWeather(city) {
  try {
    const response = await fetch(
      `${BASE_URL}/forecast?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
    );

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("City not found. Please check the spelling and try again.");
      } else if (response.status === 401) {
        throw new Error("API key error. Please contact support.");
      } else {
        throw new Error(`API error: ${response.status}`);
      }
    }

    const data = await response.json();
    
    if (!data || !data.list || data.list.length === 0) {
      throw new Error("No weather data available for this city.");
    }

    return data;
  } catch (error) {
    if (error.message.startsWith("City not found") || error.message.startsWith("API error")) {
      throw error;
    } else if (error.message === "Failed to fetch") {
      throw new Error("Network error. Please check your internet connection.");
    } else {
      throw new Error(error.message || "An unknown error occurred.");
    }
  }
}

// ============================================
// UI FUNCTIONS
// ============================================

/**
 * Shows loading indicator
 */
function showLoading() {
  placeholderMessage.style.display = "none";
  weatherContent.style.display = "none";
  errorMessage.style.display = "none";
  loadingIndicator.style.display = "block";
}

/**
 * Hides loading indicator
 */
function hideLoading() {
  loadingIndicator.style.display = "none";
}

/**
 * Shows error message
 * @param {string} message - Error message to display
 */
function showError(message) {
  placeholderMessage.style.display = "none";
  weatherContent.style.display = "none";
  loadingIndicator.style.display = "none";
  errorMessage.style.display = "block";
  errorText.textContent = message;
}

/**
 * Clears all weather UI elements
 */
function clearWeatherUI() {
  const cityNameEl = document.getElementById("city-name");
  const weatherIconEl = document.querySelector(".weather-icon");
  const metricEl = document.getElementById("metric");
  const weatherMainDescEl = document.getElementById("weather-main-desc");
  const humidityEl = document.getElementById("humidity");
  const feelsLikeEl = document.getElementById("feels-like");
  const weatherIconsEl = document.querySelector(".weather-icons");
  const tempMinEl = document.getElementById("temp-min-today");
  const tempMaxEl = document.getElementById("temp-max-today");
  const weatherMainTodayEl = document.getElementById("weather-main-today");
  const forecastBoxEl = document.getElementById("future-forecast-box");

  if (cityNameEl) cityNameEl.textContent = "";
  if (weatherIconEl) weatherIconEl.src = "";
  if (metricEl) metricEl.textContent = "";
  if (weatherMainDescEl) weatherMainDescEl.textContent = "";
  if (humidityEl) humidityEl.textContent = "";
  if (feelsLikeEl) feelsLikeEl.textContent = "";
  if (weatherIconsEl) weatherIconsEl.src = "";
  if (tempMinEl) tempMinEl.textContent = "";
  if (tempMaxEl) tempMaxEl.textContent = "";
  if (weatherMainTodayEl) weatherMainTodayEl.textContent = "";
  if (forecastBoxEl) forecastBoxEl.innerHTML = "";
}

/**
 * Gets weather icon based on weather condition
 * @param {string} condition - Weather condition (main)
 * @returns {string} Path to weather icon
 */
function getWeatherIcon(condition) {
  const conditionLower = condition.toLowerCase();
  
  if (conditionLower === "rain" || conditionLower === "drizzle") {
    return "img/rain.png";
  } else if (conditionLower === "clear" || conditionLower === "clear sky") {
    return "img/sun.png";
  } else if (conditionLower === "snow") {
    return "img/snow.png";
  } else if (conditionLower === "clouds" || conditionLower === "smoke") {
    return "img/cloud.png";
  } else if (conditionLower === "mist" || conditionLower === "fog") {
    return "img/mist.png";
  } else if (conditionLower === "haze") {
    return "img/haze.png";
  } else if (conditionLower === "thunderstorm") {
    return "img/thunderstorm.png";
  } else {
    return "img/sun.png"; // default
  }
}

/**
 * Displays current weather information
 * @param {Object} data - Weather data from API
 */
function displayCurrentWeather(data) {
  const current = data.list[0];
  const cityName = data.city.name;
  const temp = Math.floor(current.main.temp);
  const description = current.weather[0].description;
  const humidity = Math.floor(current.main.humidity);
  const feelsLike = Math.floor(current.main.feels_like);
  const tempMin = Math.floor(current.main.temp_min);
  const tempMax = Math.floor(current.main.temp_max);
  const weatherCondition = current.weather[0].main;

  // Update city name
  document.getElementById("city-name").textContent = cityName;

  // Update temperature
  document.getElementById("metric").textContent = `${temp}°`;

  // Update weather description
  const weatherMainDesc = document.getElementById("weather-main-desc");
  if (weatherMainDesc) {
    weatherMainDesc.textContent = description;
  }
  
  // Update humidity and feels like
  document.getElementById("humidity").textContent = humidity;
  document.getElementById("feels-like").textContent = feelsLike;

  // Update weather icons
  const iconPath = getWeatherIcon(weatherCondition);
  document.querySelector(".weather-icon").src = iconPath;
  document.querySelector(".weather-icons").src = iconPath;

  // Update today's forecast
  document.getElementById("temp-min-today").textContent = `${tempMin}°`;
  document.getElementById("temp-max-today").textContent = `${tempMax}°`;
  document.getElementById("weather-main-today").textContent = description;

  // Update last updated time
  const lastUpdatedEl = document.getElementById("last-updated");
  if (lastUpdatedEl) {
    const now = new Date();
    const timeString = now.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    lastUpdatedEl.textContent = `Last updated: ${timeString}`;
  }

  // Add fade-in class
  weatherContent.classList.add("fade-in");

  // Show weather content
  hideLoading();
  weatherContent.style.display = "flex";
  placeholderMessage.style.display = "none";
  errorMessage.style.display = "none";
}

/**
 * Displays 5-day forecast
 * @param {Object} data - Weather data from API
 */
function displayForecast(data) {
  const forecastBox = document.getElementById("future-forecast-box");
  forecastBox.innerHTML = "";

  // Group forecasts by date
  const dailyForecasts = {};
  const dayNames = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];

  data.list.forEach((item) => {
    const date = item.dt_txt.split(" ")[0];
    
    if (!dailyForecasts[date]) {
      const day = new Date(date).getDay();
      dailyForecasts[date] = {
        dayName: dayNames[day],
        temperature: Math.floor(item.main.temp),
        description: item.weather[0].description,
        weatherCondition: item.weather[0].main.toLowerCase(),
      };
    }
  });

  // Create forecast cards
  let forecastHTML = "";
  let count = 0;
  
  for (const date in dailyForecasts) {
    if (count >= 6) break; // Limit to 6 days
    
    const forecast = dailyForecasts[date];
    const iconPath = getWeatherIcon(forecast.weatherCondition);

    forecastHTML += `
      <div class="weather-forecast-box">
        <div class="day-weather">
          <span>${forecast.dayName}</span>
        </div>
        <div class="weather-icon-forecast">
          <img src="${iconPath}" alt="${forecast.description}" />
        </div>
        <div class="temp-weather">
          <span>${forecast.temperature}°</span>
        </div>
        <div class="weather-main-forecast">${forecast.description}</div>
      </div>
    `;
    
    count++;
  }

  forecastBox.innerHTML = forecastHTML;
}

// ============================================
// VALIDATION FUNCTIONS
// ============================================

/**
 * Validates city input
 * @param {string} city - City name to validate
 * @returns {Object} Validation result with isValid and message
 */
function validateCityInput(city) {
  const trimmed = city.trim();

  if (!trimmed) {
    return { isValid: false, message: "Please enter a city name." };
  }

  if (/^\d+$/.test(trimmed)) {
    return { isValid: false, message: "City name cannot be numbers only." };
  }

  if (trimmed.length < 2) {
    return { isValid: false, message: "City name must be at least 2 characters." };
  }

  return { isValid: true, message: "" };
}

// ============================================
// MAIN SEARCH FUNCTION
// ============================================

/**
 * Handles city search
 * @param {string} city - City name to search for
 */
async function searchCity(city) {
  // Validate input
  const validation = validateCityInput(city);
  if (!validation.isValid) {
    showError(validation.message);
    return;
  }

  // Show loading
  showLoading();

  try {
    // Fetch weather data
    const data = await fetchWeather(city.trim());

    // Display weather
    displayCurrentWeather(data);
    displayForecast(data);
  } catch (error) {
    showError(error.message);
  }
}

// ============================================
// EVENT LISTENERS
// ============================================

// Search on Enter key
if (searchInput) {
  searchInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter" || event.keyCode === 13) {
      const city = searchInput.value;
      if (city) {
        searchCity(city);
      }
    }
  });

  // Also allow search on input blur (optional)
  searchInput.addEventListener("blur", function () {
    const city = searchInput.value.trim();
    if (city) {
      searchCity(city);
    }
  });
}

// Info Modal handlers
const infoButton = document.getElementById("info-button");
const infoModal = document.getElementById("info-modal");
const modalClose = document.getElementById("modal-close");

if (infoButton && infoModal) {
  infoButton.addEventListener("click", () => {
    infoModal.classList.add("show");
  });
}

if (modalClose && infoModal) {
  modalClose.addEventListener("click", () => {
    infoModal.classList.remove("show");
  });
}

if (infoModal) {
  infoModal.addEventListener("click", (e) => {
    if (e.target === infoModal) {
      infoModal.classList.remove("show");
    }
  });
}

// Initialize: Show placeholder message
window.addEventListener("DOMContentLoaded", function () {
  clearWeatherUI();
  placeholderMessage.style.display = "block";
  weatherContent.style.display = "none";
  loadingIndicator.style.display = "none";
  errorMessage.style.display = "none";
});
