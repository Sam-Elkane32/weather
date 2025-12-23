// ============================================
// WEATHER APP - WORLD PAGE (world-page.html)
// ============================================
// API Configuration
const API_KEY = "1e3e8f230b6064d27976e41163a82b77";
const BASE_URL = "https://api.openweathermap.org/data/2.5";

// DOM Elements
const searchInput = document.querySelector(".searchinput");
const section = document.querySelector(".add-section");
const navBtn = document.querySelector(".button");
const navIcon = document.querySelector(".btn-icon");
const normalMessage = document.querySelector(".normal-message");
const errorMessage = document.querySelector(".error-message");
const duplicateMessage = document.querySelector(".duplicate-message");
const addedMessage = document.querySelector(".added-message");
const cityBox = document.querySelector(".city-box");
const dateElement = document.querySelector(".date");
const sortSelect = document.getElementById("sort-select");

// Store weather data for sorting
let weatherDataCache = new Map();

// LocalStorage key
const STORAGE_KEY = "savedCities";

// ============================================
// DATE FUNCTION
// ============================================

/**
 * Updates the date display
 */
function updateDate() {
  if (!dateElement) return;

  const date = new Date().getDate();
  const months = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  const month = new Date().getMonth();
  const year = new Date().getFullYear();

  dateElement.textContent = `${months[month]} ${date}, ${year}`;
}

// ============================================
// LOCALSTORAGE FUNCTIONS
// ============================================

/**
 * Gets saved cities from localStorage
 * @returns {Array<string>} Array of city names
 */
function getSavedCities() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (error) {
    console.error("Error reading from localStorage:", error);
    return [];
  }
}

/**
 * Saves cities to localStorage
 * @param {Array<string>} cities - Array of city names
 */
function saveCities(cities) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cities));
  } catch (error) {
    console.error("Error saving to localStorage:", error);
  }
}

/**
 * Adds a city to saved cities (prevents duplicates)
 * @param {string} cityName - City name to add
 * @returns {boolean} True if added, false if duplicate
 */
function addCityToStorage(cityName) {
  const cities = getSavedCities();
  const normalized = cityName.trim().toLowerCase();

  // Check for duplicates
  if (cities.some((city) => city.toLowerCase() === normalized)) {
    return false;
  }

  cities.push(cityName.trim());
  saveCities(cities);
  return true;
}

/**
 * Removes a city from saved cities
 * @param {string} cityName - City name to remove
 */
function removeCityFromStorage(cityName) {
  const cities = getSavedCities();
  const filtered = cities.filter(
    (city) => city.toLowerCase() !== cityName.toLowerCase()
  );
  saveCities(filtered);
}

// ============================================
// API FUNCTIONS
// ============================================

/**
 * Fetches current weather data for a city
 * @param {string} cityName - City name to search for
 * @returns {Promise<Object>} Weather data object
 */
async function fetchWeather(cityName) {
  try {
    const response = await fetch(
      `${BASE_URL}/weather?q=${encodeURIComponent(cityName)}&appid=${API_KEY}&units=metric`
    );

    if (!response.ok) {
      if (response.status === 404) {
        throw new Error("City not found");
      } else if (response.status === 401) {
        throw new Error("API key error");
      } else {
        throw new Error(`API error: ${response.status}`);
      }
    }

    const data = await response.json();

    if (!data || !data.name) {
      throw new Error("No weather data available");
    }

    return data;
  } catch (error) {
    if (error.message.startsWith("City not found") || error.message.startsWith("API error")) {
      throw error;
    } else if (error.message === "Failed to fetch") {
      throw new Error("Network error");
    } else {
      throw new Error(error.message || "Unknown error");
    }
  }
}

// ============================================
// UI FUNCTIONS
// ============================================

/**
 * Shows normal message
 */
function showNormalMessage() {
  if (normalMessage) normalMessage.style.display = "block";
  if (errorMessage) errorMessage.style.display = "none";
  if (duplicateMessage) duplicateMessage.style.display = "none";
  if (addedMessage) addedMessage.style.display = "none";
}

/**
 * Shows error message (city not found)
 */
function showErrorMessage() {
  if (normalMessage) normalMessage.style.display = "none";
  if (errorMessage) errorMessage.style.display = "block";
  if (duplicateMessage) duplicateMessage.style.display = "none";
  if (addedMessage) addedMessage.style.display = "none";
}

/**
 * Shows duplicate message (city already added)
 */
function showDuplicateMessage() {
  if (normalMessage) normalMessage.style.display = "none";
  if (errorMessage) errorMessage.style.display = "none";
  if (duplicateMessage) duplicateMessage.style.display = "block";
  if (addedMessage) addedMessage.style.display = "none";
  
  // Hide duplicate message after 3 seconds
  setTimeout(() => {
    if (duplicateMessage) duplicateMessage.style.display = "none";
    showNormalMessage();
  }, 3000);
}

/**
 * Shows success message
 */
function showSuccessMessage() {
  if (normalMessage) normalMessage.style.display = "none";
  if (errorMessage) errorMessage.style.display = "none";
  if (duplicateMessage) duplicateMessage.style.display = "none";
  if (addedMessage) addedMessage.style.display = "block";

  // Hide success message after 3 seconds
  setTimeout(() => {
    if (addedMessage) addedMessage.style.display = "none";
    showNormalMessage();
  }, 3000);
}

/**
 * Gets country flag emoji from country code
 * @param {string} countryCode - ISO country code (e.g., "US", "GB", "JP")
 * @returns {string} Flag emoji or empty string
 */
function getCountryFlag(countryCode) {
  if (!countryCode) return "";
  
  // Simple mapping for common countries
  const flagMap = {
    "US": "🇺🇸", "GB": "🇬🇧", "UK": "🇬🇧", "JP": "🇯🇵", "CN": "🇨🇳",
    "TW": "🇹🇼", "KR": "🇰🇷", "FR": "🇫🇷", "DE": "🇩🇪", "IT": "🇮🇹",
    "ES": "🇪🇸", "CA": "🇨🇦", "AU": "🇦🇺", "IN": "🇮🇳", "BR": "🇧🇷",
    "MX": "🇲🇽", "RU": "🇷🇺", "NL": "🇳🇱", "SE": "🇸🇪", "NO": "🇳🇴",
    "DK": "🇩🇰", "FI": "🇫🇮", "PL": "🇵🇱", "TR": "🇹🇷", "SA": "🇸🇦",
    "AE": "🇦🇪", "SG": "🇸🇬", "MY": "🇲🇾", "TH": "🇹🇭", "PH": "🇵🇭",
    "ID": "🇮🇩", "VN": "🇻🇳", "NZ": "🇳🇿", "ZA": "🇿🇦", "EG": "🇪🇬"
  };
  
  return flagMap[countryCode] || "";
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
 * Creates a weather card element
 * @param {Object} data - Weather data from API
 * @returns {HTMLElement} Weather card element
 */
function createWeatherCard(data) {
  // Store data for sorting
  weatherDataCache.set(data.name, data);

  // Extract weather condition early
  const weatherCondition = data.weather[0].main;

  const weatherBox = document.createElement("div");
  weatherBox.className = "weather-box";
  weatherBox.setAttribute("data-city", data.name);
  weatherBox.setAttribute("data-temp", Math.floor(data.main.temp));
  weatherBox.setAttribute("data-condition", weatherCondition);

  // Delete button - positioned absolutely at top-right
  const deleteBtn = document.createElement("button");
  deleteBtn.className = "delete-city";
  deleteBtn.innerHTML = '<i class="fa-solid fa-trash"></i>';
  deleteBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    removeCity(data.name);
  });

  // Content wrapper
  const contentDiv = document.createElement("div");
  contentDiv.className = "weather-box-content";

  const nameDiv = document.createElement("div");
  nameDiv.className = "name";

  const cityElement = document.createElement("div");
  cityElement.className = "city-name city";
  
  // Add country flag (simple mapping for common countries)
  const countryCode = data.sys.country;
  const flagEmoji = getCountryFlag(countryCode);
  if (flagEmoji) {
    const flagSpan = document.createElement("span");
    flagSpan.className = "country-flag";
    flagSpan.textContent = flagEmoji;
    cityElement.appendChild(flagSpan);
  }
  
  const cityText = document.createTextNode(data.name);
  cityElement.appendChild(cityText);

  const tempElement = document.createElement("div");
  tempElement.className = "weather-temp temp";
  tempElement.textContent = `${Math.floor(data.main.temp)}°`;

  const weatherIconDiv = document.createElement("div");
  weatherIconDiv.className = "weather-icon";

  const weatherImg = document.createElement("img");
  weatherImg.className = "weather";
  weatherImg.src = getWeatherIcon(weatherCondition);
  weatherImg.alt = data.weather[0].description;

  // Metrics bar
  const metricsDiv = document.createElement("div");
  metricsDiv.className = "weather-metrics";

  // Humidity metric
  const humidityItem = document.createElement("div");
  humidityItem.className = "metric-item";
  const humidityLabel = document.createElement("div");
  humidityLabel.className = "metric-label";
  humidityLabel.textContent = "Humidity";
  const humidityValue = document.createElement("div");
  humidityValue.className = "metric-value";
  humidityValue.textContent = `${Math.floor(data.main.humidity)}%`;
  humidityItem.appendChild(humidityLabel);
  humidityItem.appendChild(humidityValue);

  // Wind metric
  const windItem = document.createElement("div");
  windItem.className = "metric-item";
  const windLabel = document.createElement("div");
  windLabel.className = "metric-label";
  windLabel.textContent = "Wind";
  const windValue = document.createElement("div");
  windValue.className = "metric-value";
  windValue.textContent = `${Math.floor(data.wind.speed)} m/s`;
  windItem.appendChild(windLabel);
  windItem.appendChild(windValue);

  // Condition metric
  const conditionItem = document.createElement("div");
  conditionItem.className = "metric-item";
  const conditionLabel = document.createElement("div");
  conditionLabel.className = "metric-label";
  conditionLabel.textContent = "Condition";
  const conditionValue = document.createElement("div");
  conditionValue.className = "metric-value";
  conditionValue.textContent = weatherCondition;
  conditionItem.appendChild(conditionLabel);
  conditionItem.appendChild(conditionValue);

  // Assemble metrics
  metricsDiv.appendChild(humidityItem);
  metricsDiv.appendChild(windItem);
  metricsDiv.appendChild(conditionItem);

  // Assemble content
  nameDiv.appendChild(cityElement);
  nameDiv.appendChild(tempElement);
  contentDiv.appendChild(nameDiv);
  contentDiv.appendChild(weatherIconDiv);
  weatherIconDiv.appendChild(weatherImg);

  // Assemble card
  weatherBox.appendChild(deleteBtn);
  weatherBox.appendChild(contentDiv);
  weatherBox.appendChild(metricsDiv);

  return weatherBox;
}

/**
 * Displays a city card
 * @param {Object} data - Weather data from API
 */
function displayCityCard(data) {
  if (!cityBox) return;

  // Check if box exists, create if not
  let box = cityBox.querySelector(".box");
  if (!box) {
    box = document.createElement("div");
    box.className = "box";
    cityBox.appendChild(box);
  }

  // Check if city already exists in DOM
  const existingCard = box.querySelector(`[data-city="${data.name}"]`);
  if (existingCard) {
    return; // City already displayed
  }

  // Create and add card
  const card = createWeatherCard(data);
  box.insertBefore(card, box.firstChild);
  
  // Update global summary
  updateGlobalSummary();
}

/**
 * Removes a city card from display
 * @param {string} cityName - City name to remove
 */
function removeCity(cityName) {
  if (!cityBox) return;

  const box = cityBox.querySelector(".box");
  if (!box) return;

  const card = box.querySelector(`[data-city="${cityName}"]`);
  if (card) {
    card.remove();
  }

  // Remove from storage
  removeCityFromStorage(cityName);

  // Remove from cache
  weatherDataCache.delete(cityName);

  // If no cities left, remove box
  if (box.children.length === 0) {
    box.remove();
  }
  
  // Update global summary
  updateGlobalSummary();
}

/**
 * Loads and displays all saved cities
 * @returns {Promise} Promise that resolves when cities are loaded
 */
async function loadSavedCities() {
  const cities = getSavedCities();
  
  if (cities.length === 0) {
    return;
  }

  // Create box if needed
  let box = cityBox.querySelector(".box");
  if (!box) {
    box = document.createElement("div");
    box.className = "box";
    cityBox.appendChild(box);
  }

  // Load each city
  for (const cityName of cities) {
    try {
      const data = await fetchWeather(cityName);
      displayCityCard(data);
    } catch (error) {
      // If city fails to load, remove it from storage
      removeCityFromStorage(cityName);
      console.error(`Failed to load city ${cityName}:`, error);
    }
  }
  
  return Promise.resolve();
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
 * Handles adding a new city
 * @param {string} cityName - City name to add
 */
async function addCity(cityName) {
  // Validate input
  const validation = validateCityInput(cityName);
  if (!validation.isValid) {
    showErrorMessage();
    return;
  }

  // Check if city already exists BEFORE fetching from API (to save API calls)
  const cities = getSavedCities();
  const normalized = cityName.trim().toLowerCase();
  if (cities.some((city) => city.toLowerCase() === normalized)) {
    showDuplicateMessage();
    return;
  }

  try {
    // Fetch weather data to verify city exists
    const data = await fetchWeather(cityName.trim());

    // Check again with the actual city name returned by API (in case of slight variations)
    const apiCityName = data.name.trim().toLowerCase();
    if (cities.some((city) => city.toLowerCase() === apiCityName)) {
      showDuplicateMessage();
      return;
    }

    // Add to storage
    const added = addCityToStorage(data.name);
    if (!added) {
      showDuplicateMessage();
      return;
    }

    // Display city card
    displayCityCard(data);

    // Show success message
    showSuccessMessage();

    // Clear input
    if (searchInput) {
      searchInput.value = "";
    }

    // Close modal after successful add (with slight delay to show success message)
    setTimeout(() => {
      closeAddModal();
    }, 1500);
  } catch (error) {
    // API error - city not found
    showErrorMessage();
  }
}

// ============================================
// EVENT LISTENERS
// ============================================

// Modal elements
const modalOverlay = document.getElementById("modal-overlay");

/**
 * Opens the add city modal
 */
function openAddModal() {
  if (section) {
    section.classList.add("show");
  }
  if (modalOverlay) {
    modalOverlay.classList.add("show");
  }
  if (navIcon) {
    navIcon.className = "fa-solid fa-circle-xmark btn-icon";
  }
  // Prevent body scroll when modal is open
  document.body.style.overflow = "hidden";
}

/**
 * Closes the add city modal
 */
function closeAddModal() {
  if (section) {
    section.classList.remove("show");
  }
  if (modalOverlay) {
    modalOverlay.classList.remove("show");
  }
  if (navIcon) {
    navIcon.className = "fa-solid fa-circle-plus btn-icon";
  }
  // Restore body scroll
  document.body.style.overflow = "";
}

// Toggle add section
if (navBtn && section) {
  navBtn.addEventListener("click", () => {
    const isOpen = section.classList.contains("show");
    if (isOpen) {
      closeAddModal();
    } else {
      openAddModal();
    }
  });
}

// Close modal when clicking overlay
if (modalOverlay) {
  modalOverlay.addEventListener("click", (e) => {
    if (e.target === modalOverlay) {
      closeAddModal();
    }
  });
}

// Close modal on Escape key
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && section && section.classList.contains("show")) {
    closeAddModal();
  }
});

// ============================================
// SORTING FUNCTIONS
// ============================================

/**
 * Sorts the city cards based on selected criteria
 * @param {string} sortType - Type of sort (temp-high, temp-low, alphabetical)
 */
function sortCities(sortType) {
  if (!cityBox) return;

  const box = cityBox.querySelector(".box");
  if (!box) return;

  const cards = Array.from(box.querySelectorAll(".weather-box"));
  if (cards.length === 0) return;

  cards.sort((a, b) => {
    const cityA = a.getAttribute("data-city");
    const cityB = b.getAttribute("data-city");

    switch (sortType) {
      case "temp-high":
        const tempA = parseInt(a.getAttribute("data-temp")) || 0;
        const tempB = parseInt(b.getAttribute("data-temp")) || 0;
        return tempB - tempA; // High to Low

      case "temp-low":
        const tempALow = parseInt(a.getAttribute("data-temp")) || 0;
        const tempBLow = parseInt(b.getAttribute("data-temp")) || 0;
        return tempALow - tempBLow; // Low to High

      case "alphabetical":
        return cityA.localeCompare(cityB); // A to Z

      default:
        return 0;
    }
  });

  // Reorder cards in DOM
  cards.forEach((card) => box.appendChild(card));
}

// Sort event listener
if (sortSelect) {
  sortSelect.addEventListener("change", (e) => {
    const sortType = e.target.value;
    if (sortType) {
      sortCities(sortType);
    }
  });
}

// ============================================
// GLOBAL SUMMARY FUNCTIONS
// ============================================

/**
 * Updates the global summary statistics
 */
function updateGlobalSummary() {
  if (!cityBox) return;
  
  const box = cityBox.querySelector(".box");
  if (!box) {
    // Reset summary if no cities
    const totalCitiesEl = document.getElementById("total-cities");
    const hottestCityEl = document.getElementById("hottest-city");
    const coldestCityEl = document.getElementById("coldest-city");
    const avgTempEl = document.getElementById("avg-temp");
    
    if (totalCitiesEl) totalCitiesEl.textContent = "0";
    if (hottestCityEl) hottestCityEl.textContent = "-";
    if (coldestCityEl) coldestCityEl.textContent = "-";
    if (avgTempEl) avgTempEl.textContent = "-";
    return;
  }
  
  const cards = Array.from(box.querySelectorAll(".weather-box"));
  const totalCities = cards.length;
  
  if (totalCities === 0) {
    const totalCitiesEl = document.getElementById("total-cities");
    const hottestCityEl = document.getElementById("hottest-city");
    const coldestCityEl = document.getElementById("coldest-city");
    const avgTempEl = document.getElementById("avg-temp");
    
    if (totalCitiesEl) totalCitiesEl.textContent = "0";
    if (hottestCityEl) hottestCityEl.textContent = "-";
    if (coldestCityEl) coldestCityEl.textContent = "-";
    if (avgTempEl) avgTempEl.textContent = "-";
    return;
  }
  
  // Calculate statistics
  const temps = cards.map(card => ({
    city: card.getAttribute("data-city"),
    temp: parseInt(card.getAttribute("data-temp")) || 0
  }));
  
  const totalTemp = temps.reduce((sum, item) => sum + item.temp, 0);
  const avgTemp = Math.round(totalTemp / totalCities);
  
  const hottest = temps.reduce((max, item) => item.temp > max.temp ? item : max, temps[0]);
  const coldest = temps.reduce((min, item) => item.temp < min.temp ? item : min, temps[0]);
  
  // Update DOM
  const totalCitiesEl = document.getElementById("total-cities");
  const hottestCityEl = document.getElementById("hottest-city");
  const coldestCityEl = document.getElementById("coldest-city");
  const avgTempEl = document.getElementById("avg-temp");
  
  if (totalCitiesEl) totalCitiesEl.textContent = totalCities;
  if (hottestCityEl) hottestCityEl.textContent = `${hottest.city} (${hottest.temp}°)`;
  if (coldestCityEl) coldestCityEl.textContent = `${coldest.city} (${coldest.temp}°)`;
  if (avgTempEl) avgTempEl.textContent = `${avgTemp}°`;
}

// ============================================
// FILTERING FUNCTIONS
// ============================================

/**
 * Filters city cards based on selected filter
 * @param {string} filterType - Type of filter (all, hot, cold, clear, clouds, rain)
 */
function filterCities(filterType) {
  if (!cityBox) return;
  
  const box = cityBox.querySelector(".box");
  if (!box) return;
  
  const cards = Array.from(box.querySelectorAll(".weather-box"));
  
  cards.forEach(card => {
    const temp = parseInt(card.getAttribute("data-temp")) || 0;
    const condition = card.getAttribute("data-condition") || "";
    
    let shouldShow = true;
    
    switch (filterType) {
      case "all":
        shouldShow = true;
        break;
      case "hot":
        shouldShow = temp > 20;
        break;
      case "cold":
        shouldShow = temp < 10;
        break;
      case "clear":
        shouldShow = condition.toLowerCase() === "clear";
        break;
      case "clouds":
        shouldShow = condition.toLowerCase() === "clouds";
        break;
      case "rain":
        shouldShow = condition.toLowerCase() === "rain" || condition.toLowerCase() === "drizzle";
        break;
      default:
        shouldShow = true;
    }
    
    if (shouldShow) {
      card.classList.remove("hidden");
    } else {
      card.classList.add("hidden");
    }
  });
}

// Filter button event listeners
const filterButtons = document.querySelectorAll(".filter-btn");
filterButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    // Remove active class from all buttons
    filterButtons.forEach(b => b.classList.remove("active"));
    // Add active class to clicked button
    btn.classList.add("active");
    // Apply filter
    const filterType = btn.getAttribute("data-filter");
    filterCities(filterType);
  });
});

// Search on Enter key
if (searchInput) {
  searchInput.addEventListener("keydown", function (event) {
    if (event.key === "Enter" || event.keyCode === 13) {
      const city = searchInput.value;
      if (city) {
        addCity(city);
      }
    }
  });
}

// Initialize
window.addEventListener("DOMContentLoaded", function () {
  updateDate();
  showNormalMessage();
  loadSavedCities().then(() => {
    // Update summary after cities are loaded
    setTimeout(() => {
      updateGlobalSummary();
    }, 500);
  });
});
