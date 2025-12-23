# 🌤️ Weather App

A modern, responsive weather application that provides real-time weather information, detailed forecasts, and a world weather dashboard. Features a beautiful dark mode with premium UI design.

![Weather App](https://img.shields.io/badge/Weather-App-blue?style=for-the-badge)
![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=black)

## 📋 Table of Contents

- [Features](#-features)
- [Pages](#-pages)
- [Technologies](#-technologies)
- [Installation](#-installation)
- [Usage](#-usage)
- [Project Structure](#-project-structure)
- [API Configuration](#-api-configuration)
- [Dark Mode](#-dark-mode)
- [Screenshots](#-screenshots)
- [Contributing](#-contributing)
- [License](#-license)

## ✨ Features

### Core Functionality
- **Real-time Weather Data** - Get current weather conditions for any city worldwide
- **6-Day Forecast** - Extended weather forecast with daily predictions
- **Detailed Weather Information** - Comprehensive metrics including:
  - Atmospheric conditions (pressure, humidity, visibility, cloudiness)
  - Wind conditions (speed, direction)
  - Temperature details (feels like, max/min)
  - Sun cycle (sunrise, sunset)
- **World Weather Dashboard** - Track multiple cities simultaneously
- **City Search** - Search by city, state, or country name
- **Responsive Design** - Works seamlessly on desktop, tablet, and mobile devices

### UI/UX Features
- **Dark Mode / Light Mode** - Toggle between themes with persistent preference
- **Premium Dark Mode Design** - Polished, modern interface with:
  - Layered backgrounds for visual depth
  - Glassmorphism effects on cards
  - Soft glow shadows and smooth transitions
  - Accent colors for different metric types
- **Smooth Animations** - Fade-in effects and hover interactions
- **Modern Typography** - Clean, readable fonts with proper hierarchy
- **Floating Action Buttons** - Easy access to app information

## 📄 Pages

### 1. **Today's Weather** (`index.html`)
- Main landing page
- Quick city search
- Current weather display with large temperature
- Today's forecast card
- 6-day extended forecast
- Weather icons with animations

### 2. **Detailed Weather Information** (`search-page.html`)
- Comprehensive weather metrics dashboard
- Hero weather card with prominent temperature display
- Organized sections for different weather aspects
- Metric cards with glassmorphism design
- Accent-colored icons for visual distinction

### 3. **World Weather Dashboard** (`world-page.html`)
- Multi-city weather tracking
- Global summary statistics (total cities, hottest, coldest, average temp)
- Filter buttons (All, Hot, Cold, Clear, Clouds, Rain)
- Sort functionality (temperature, alphabetical)
- Add/remove cities dynamically
- Weather condition-based card gradients

## 🛠️ Technologies

- **HTML5** - Semantic markup
- **CSS3** - Modern styling with:
  - CSS Variables for theming
  - Flexbox and Grid layouts
  - Animations and transitions
  - Media queries for responsiveness
- **JavaScript (Vanilla)** - No frameworks, pure JS
- **Font Awesome** - Icon library
- **Google Fonts (Rubik)** - Typography
- **OpenWeatherMap API** - Weather data source

## 🚀 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd weather
   ```

2. **Get API Key**
   - Sign up at [OpenWeatherMap](https://openweathermap.org/api)
   - Get your free API key
   - Replace the API key in the JavaScript files:
     - `js/main.js`
     - `js/search.js`
     - `js/world.js`
   
   ```javascript
   const API_KEY = "YOUR_API_KEY_HERE";
   ```

3. **Open the application**
   - Simply open `index.html` in a web browser
   - Or use a local server:
     ```bash
     # Using Python
     python -m http.server 8000
     
     # Using Node.js (http-server)
     npx http-server
     
     # Using PHP
     php -S localhost:8000
     ```

4. **Access the app**
   - Navigate to `http://localhost:8000` in your browser

## 💻 Usage

### Basic Usage
1. **Search for a city** - Enter a city name in the search bar
2. **View weather** - See current conditions and forecast
3. **Toggle theme** - Click the moon/sun icon (🌙/☀️) in the top-right corner
4. **Navigate** - Use the bottom navigation bar to switch between pages

### Detailed Weather Page
- Search for detailed metrics
- View comprehensive weather data
- Hover over metric cards for interactive effects

### World Dashboard
- Click the "+" button to add cities
- Use filter buttons to view specific conditions
- Sort cities by temperature or alphabetically
- Click the delete icon (×) to remove cities

## 📁 Project Structure

```
weather/
│
├── index.html              # Main page (Today's Weather)
├── search-page.html        # Detailed Weather Information
├── world-page.html         # World Weather Dashboard
│
├── css/
│   ├── style.css          # Styles for index.html
│   ├── search.css         # Styles for search-page.html
│   └── world.css          # Styles for world-page.html
│
├── js/
│   ├── main.js            # Logic for index.html
│   ├── search.js          # Logic for search-page.html
│   ├── world.js           # Logic for world-page.html
│   └── theme.js           # Dark/Light mode toggle
│
└── img/
    ├── icon.png           # App icon
    ├── sun.png            # Weather icons
    ├── cloud.png
    ├── rain.png
    ├── snow.png
    ├── thunderstorm.png
    ├── mist.png
    └── haze.png
```

## 🔑 API Configuration

The app uses the **OpenWeatherMap API** for weather data:

- **Current Weather API** - Real-time conditions
- **5 Day / 3 Hour Forecast API** - Extended forecasts
- **Geocoding API** - City location data

### API Endpoints Used:
- Current Weather: `https://api.openweathermap.org/data/2.5/weather`
- Forecast: `https://api.openweathermap.org/data/2.5/forecast`
- Geocoding: `https://api.openweathermap.org/geo/1.0/direct`

### Rate Limits:
- Free tier: 60 calls/minute
- 1,000,000 calls/month

## 🌙 Dark Mode

The app features a premium dark mode with:

### Design Principles
- **Layered Backgrounds** - Creates visual depth
- **Soft Glow Shadows** - Replaces harsh shadows
- **Glassmorphism** - Frosted glass effect on cards
- **Accent Colors** - Different colors for metric types
- **Smooth Transitions** - 0.3s ease animations

### Color Palette (Dark Mode)
- **Background**: `#0a0e1a` → `#1a1f3a` (gradient)
- **Cards**: `rgba(30, 40, 75, 0.9)`
- **Primary Text**: `#f5f5f7` (off-white)
- **Secondary Text**: `rgba(200, 210, 230, 0.75)`
- **Muted Text**: `rgba(180, 190, 210, 0.6)`

### Theme Persistence
- Theme preference is saved in `localStorage`
- Automatically loads saved theme on page reload
- Works across all pages consistently

## 📸 Screenshots

### Features Overview
- ✅ Responsive design for all screen sizes
- ✅ Real-time weather updates
- ✅ Beautiful animations and transitions
- ✅ Intuitive navigation
- ✅ Error handling and loading states
- ✅ Accessible UI components

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Guidelines
- Follow existing code style
- Test on multiple browsers
- Ensure responsive design works
- Update documentation if needed

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 👨‍💻 Developer

**Weather App Team**

- Built with ❤️ using vanilla JavaScript
- No frameworks or dependencies required
- Pure HTML, CSS, and JavaScript

## 🙏 Acknowledgments

- [OpenWeatherMap](https://openweathermap.org/) - Weather data API
- [Font Awesome](https://fontawesome.com/) - Icons
- [Google Fonts](https://fonts.google.com/) - Typography

## 📞 Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Check existing documentation
- Review code comments for implementation details

---

**Made with ☀️ and 🌧️ for weather enthusiasts everywhere!**

