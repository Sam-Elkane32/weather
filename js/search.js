// ============================================
// WEATHER APP - SEARCH PAGE (search-page.html)
// ============================================
// API Configuration
const API_KEY = "1e3e8f230b6064d27976e41163a82b77";
const BASE_URL = "https://api.openweathermap.org/data/2.5";

// DOM Elements
const searchInput = document.querySelector(".searchinput");
const message = document.querySelector(".message");
const errorMessage = document.querySelector(".error-message");
const errorText = document.getElementById("error-text");
const returnBox = document.querySelector(".return");
const loadingIndicator = document.getElementById("loading-indicator");

// ============================================
// API FUNCTIONS
// ============================================

/**
 * Fetches current weather data for a city
 * @param {string} city - City name to search for
 * @returns {Promise<Object>} Weather data object
 */
async function fetchWeather(city) {
  try {
    const response = await fetch(
      `${BASE_URL}/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`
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
    
    if (!data || !data.name) {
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
  message.style.display = "none";
  errorMessage.style.display = "none";
  returnBox.style.display = "none";
  if (loadingIndicator) {
    loadingIndicator.style.display = "block";
  }
}

/**
 * Hides loading indicator
 */
function hideLoading() {
  if (loadingIndicator) {
    loadingIndicator.style.display = "none";
  }
}

/**
 * Shows error message
 * @param {string} msg - Error message to display
 */
function showError(msg) {
  message.style.display = "none";
  returnBox.style.display = "none";
  hideLoading();
  errorMessage.style.display = "block";
  if (errorText) {
    errorText.textContent = msg;
  }
}

/**
 * Clears weather UI
 */
function clearWeatherUI() {
  const cityNameEl = document.querySelector(".city-name");
  const weatherTempEl = document.querySelector(".weather-temp");
  const weatherImgEl = document.querySelector(".weather-img");
  const windEl = document.querySelector(".wind");
  const pressureEl = document.querySelector(".pressure");
  const humidityEl = document.querySelector(".humidity");
  const sunriseEl = document.querySelector(".sunrise");
  const sunsetEl = document.querySelector(".sunset");

  if (cityNameEl) cityNameEl.textContent = "";
  if (weatherTempEl) weatherTempEl.textContent = "";
  if (weatherImgEl) weatherImgEl.src = "";
  if (windEl) windEl.textContent = "";
  if (pressureEl) pressureEl.textContent = "";
  if (humidityEl) humidityEl.textContent = "";
  if (sunriseEl) sunriseEl.textContent = "";
  if (sunsetEl) sunsetEl.textContent = "";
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
 * Displays weather data
 * @param {Object} data - Weather data from API
 */
function displayWeather(data) {
  // Update city name and temperature
  const cityNameEl = document.querySelector(".city-name");
  const weatherTempEl = document.querySelector(".weather-temp");
  const weatherImgEl = document.querySelector(".weather-img");
  const windEl = document.querySelector(".wind");
  const pressureEl = document.querySelector(".pressure");
  const humidityEl = document.querySelector(".humidity");
  const sunriseEl = document.querySelector(".sunrise");
  const sunsetEl = document.querySelector(".sunset");

  if (cityNameEl) {
    cityNameEl.textContent = data.name;
  }
  
  if (weatherTempEl) {
    weatherTempEl.textContent = `${Math.floor(data.main.temp)}°`;
  }

  // Update weather icon
  const weatherCondition = data.weather[0].main;
  const iconPath = getWeatherIcon(weatherCondition);
  if (weatherImgEl) {
    weatherImgEl.src = iconPath;
    weatherImgEl.alt = data.weather[0].description;
  }

  // Update weather details
  if (windEl) {
    windEl.textContent = `${Math.floor(data.wind.speed)} m/s`;
  }
  
  if (pressureEl) {
    pressureEl.textContent = `${Math.floor(data.main.pressure)} hPa`;
  }
  
  if (humidityEl) {
    humidityEl.textContent = `${Math.floor(data.main.humidity)}%`;
  }

  // Update sunrise and sunset
  if (sunriseEl) {
    const sunriseTime = new Date(data.sys.sunrise * 1000);
    sunriseEl.textContent = sunriseTime.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  }
  
  if (sunsetEl) {
    const sunsetTime = new Date(data.sys.sunset * 1000);
    sunsetEl.textContent = sunsetTime.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  // Update additional metrics
  const visibilityEl = document.querySelector(".visibility");
  const cloudinessEl = document.querySelector(".cloudiness");
  const feelsLikeEl = document.querySelector(".feels-like");
  const tempMaxEl = document.querySelector(".temp-max");
  const tempMinEl = document.querySelector(".temp-min");

  if (visibilityEl) {
    const visibility = data.visibility ? (data.visibility / 1000).toFixed(1) : "N/A";
    visibilityEl.textContent = `${visibility} km`;
  }

  if (cloudinessEl) {
    cloudinessEl.textContent = `${data.clouds.all}%`;
  }

  if (feelsLikeEl) {
    feelsLikeEl.textContent = `${Math.floor(data.main.feels_like)}°`;
  }

  if (tempMaxEl) {
    tempMaxEl.textContent = `${Math.floor(data.main.temp_max)}°`;
  }

  if (tempMinEl) {
    tempMinEl.textContent = `${Math.floor(data.main.temp_min)}°`;
  }

  // Add fade-in class
  returnBox.classList.add("fade-in");

  // Show weather box
  hideLoading();
  message.style.display = "none";
  errorMessage.style.display = "none";
  returnBox.style.display = "block";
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
    displayWeather(data);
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
}

// Initialize: Show placeholder message
window.addEventListener("DOMContentLoaded", function () {
  clearWeatherUI();
  if (message) {
    message.style.display = "block";
  }
  if (returnBox) {
    returnBox.style.display = "none";
  }
  if (errorMessage) {
    errorMessage.style.display = "none";
  }
  if (loadingIndicator) {
    loadingIndicator.style.display = "none";
  }
});
