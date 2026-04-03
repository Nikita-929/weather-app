# Smart Weather Dashboard

A modern, responsive, and feature-rich weather dashboard built with React, Vite, and Tailwind CSS. This application provides real-time weather information, 7-day forecasts, and an interactive map interface, all wrapped in a dynamic UI that changes based on weather conditions.

## 🚀 Functionality

The Smart Weather Dashboard serves as a comprehensive tool for users to:
- Access real-time weather data for any city globally.
- Visualize weather patterns through an integrated interactive map.
- Plan ahead with a detailed 7-day weather forecast.
- Quickly toggle between Celsius and Fahrenheit units.
- View weather for their current geographical location with a single click.
- Keep track of their search history for quick access to frequently checked cities.

## ✨ Key Features

- **Real-time Weather Data**: Fetches current temperature, humidity, wind speed, pressure, and visibility using the OpenWeather API.
- **7-Day Forecast**: Displays a week-long outlook with daily minimum and maximum temperatures and weather condition icons.
- **Interactive Map**: Integrates Leaflet maps to visualize the city's location, allowing users to explore the area and fetch weather data by clicking on the map.
- **Geolocation Support**: Automatically detects and displays weather for the user's current location upon request.
- **Dynamic Theming**: The UI background and theme colors automatically adjust based on the current weather condition (e.g., Clear, Rain, Snow, Clouds).
- **Recent Searches**: Saves the last 5 searched cities in the browser's local storage for quick retrieval.
- **Temperature Toggle**: Easy switching between Metric (Celsius) and Imperial (Fahrenheit) units.
- **Responsive Design**: Fully optimized for mobile, tablet, and desktop screens using Tailwind CSS.
- **Visual Effects**: Includes rain and snow particle effects for an immersive experience.

## 🛠 Tech Stack

- **Frontend**: [React](https://reactjs.org/) + [Vite](https://vitejs.dev/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **API Communication**: [Axios](https://axios-http.com/)
- **Maps**: [Leaflet](https://leafletjs.com/) & [React-Leaflet](https://react-leaflet.js.org/)
- **Icons**: [React Icons](https://react-icons.github.io/react-icons/)
- **State Management**: React Hooks (useState, useEffect)
- **Persistence**: Browser LocalStorage

## 📁 Project Structure

```text
smart-weather-app/
├── src/
│   ├── components/      # Reusable UI components (WeatherCard, Map, SearchBar, etc.)
│   ├── services/        # API integration logic (OpenWeather API calls)
│   ├── utils/           # Helper functions, constants, and theme definitions
│   ├── App.jsx          # Main application logic and layout
│   ├── index.css        # Global styles and Tailwind directives
│   └── main.jsx         # Application entry point
├── public/              # Static assets
├── .env.example         # Template for environment variables
├── package.json         # Project dependencies and scripts
├── tailwind.config.js   # Tailwind CSS configuration
└── vite.config.js       # Vite configuration
```

## 🔮 Future Scope

- **Advanced Metrics**: Integration of air quality index (AQI), UV index, and pollen count.
- **Multi-language Support**: Localizing the dashboard for international users.
- **User Accounts**: Allowing users to create profiles and save multiple favorite locations.
- **Severe Weather Alerts**: Real-time push notifications for extreme weather warnings.
- **Data Visualization**: Adding interactive charts to visualize temperature and precipitation trends over time.
- **Dark/Light Mode**: A manual toggle for user-preferred display modes.

## ⚙️ Setup & Installation

1. **Clone the repository**:
   ```bash
   git clone <repository-url>
   cd smart-weather-app
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Configure environment variables**:
   Create a `.env` file in the root directory (refer to `.env.example`) and add your OpenWeather API key:
   ```bash
   VITE_OPENWEATHER_API_KEY=your_api_key_here
   ```

4. **Start the development server**:
   ```bash
   npm run dev
   ```

## 🏗 Build & Deployment

To create an optimized production build:
```bash
npm run build
```
The output will be in the `dist/` folder, ready for deployment to platforms like Vercel, Netlify, or GitHub Pages.

---
Built with ❤️ using React and OpenWeather API.
