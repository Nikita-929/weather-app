import { useEffect, useState } from 'react'
import { weatherApi } from './services/weatherApi'
import SearchBar from './components/SearchBar'
import WeatherCard from './components/WeatherCard'
import Forecast from './components/Forecast'
import WeatherMap from './components/WeatherMap'
import WeatherBackground from './components/WeatherBackground'
import LoadingSpinner from './components/LoadingSpinner'
import ErrorMessage from './components/ErrorMessage'
import RecentSearches from './components/RecentSearches'
import TemperatureToggle from './components/TemperatureToggle'
import {
  getTheme,
} from './utils/weatherTheme'
import {
  addRecentSearch,
  getTemperatureUnit,
  setTemperatureUnit,
  getErrorMessage,
  isDaytime,
} from './utils/helpers'
import { APP_NAME, DEFAULT_CITY } from './utils/constants'

function App() {
  const [weather, setWeather] = useState(null)
  const [forecast, setForecast] = useState(null)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const [tempUnit, setTempUnit] = useState(getTemperatureUnit())

  const theme = weather ? getTheme(weather.weather[0].main) : getTheme('Clear')

  const updateWeatherState = async (fetchDataPromise) => {
    setIsLoading(true)
    setError(null)
    try {
      const [currentData, forecastData] = await fetchDataPromise()
      setWeather(currentData)
      setForecast(forecastData)
      addRecentSearch(currentData.name)
    } catch (err) {
      setError(getErrorMessage(err))
      setWeather(null)
      setForecast(null)
    } finally {
      setIsLoading(false)
    }
  }

  const loadWeather = (query) => {
    updateWeatherState(() => Promise.all([
      weatherApi.getCurrentWeather(query),
      weatherApi.getForecast(query),
    ]))
  }

  const handleSearch = (value) => {
    if (!value?.trim()) {
      setError('Please enter a city name.')
      return
    }
    loadWeather(value.trim())
  }

  const handleRecentSelect = (value) => {
    loadWeather(value)
  }

  const handleGeoLocate = () => {
    if (!navigator.geolocation) {
      setError('Geolocation not supported in this browser.')
      return
    }

    setIsLoading(true)
    setError(null)
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const { latitude, longitude } = position.coords
        updateWeatherState(() => Promise.all([
          weatherApi.getCurrentWeatherByCoords(latitude, longitude),
          weatherApi.getForecastByCoords(latitude, longitude),
        ]))
      },
      () => {
        setError('Unable to retrieve your location. Please allow location access.')
        setIsLoading(false)
      },
      { enableHighAccuracy: true, timeout: 10000 },
    )
  }

  const handleMapClick = (latlng) => {
    if (!latlng) return
    updateWeatherState(() => Promise.all([
      weatherApi.getCurrentWeatherByCoords(latlng.lat, latlng.lng),
      weatherApi.getForecastByCoords(latlng.lat, latlng.lng),
    ]))
  }

  const toggleUnit = (unit) => {
    setTempUnit(unit)
    setTemperatureUnit(unit)
  }

  useEffect(() => {
    if (!weather) {
      loadWeather(DEFAULT_CITY)
    }
  }, [])

  const isDay = isDaytime(weather)

  return (
    <>
      <WeatherBackground 
        condition={weather?.weather?.[0]?.main || 'Clear'} 
        isDay={isDay} 
      />
      <div
        className="min-h-screen py-4 sm:py-6 lg:py-8 px-2 sm:px-4 lg:px-8 xl:px-12 relative"
      >
        <div className="max-w-6xl mx-auto relative z-10">
        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 mb-6 sm:mb-8">
          <h1 className="text-3xl sm:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tighter drop-shadow-[0_4px_4px_rgba(0,0,0,0.5)] text-white">
            {APP_NAME}
          </h1>

          <div className="flex flex-col sm:flex-row gap-2 items-start sm:items-center">
            <button
              onClick={handleGeoLocate}
              className="px-3 sm:px-4 py-2 rounded-lg transition duration-200 text-sm sm:text-base whitespace-nowrap shadow-lg backdrop-blur-md"
              style={{
                backgroundColor: theme.cardBg,
                color: theme.textColor,
                border: `2.5px solid ${theme.textColor}`,
              }}
            >
              📍 Get Location
            </button>
            <TemperatureToggle value={tempUnit} onChange={toggleUnit} theme={theme} />
          </div>
        </div>

        <div className="mb-6">
          <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center">
            <div className="flex-1 w-full">
              <SearchBar onSearch={handleSearch} isLoading={isLoading} theme={theme} />
            </div>
            <RecentSearches onSelect={handleRecentSelect} theme={theme} />
          </div>
        </div>

        {error && <ErrorMessage message={error} />}

        {isLoading && <LoadingSpinner />}

        {!isLoading && weather && (
          <div className="flex flex-col gap-10 sm:gap-12">
            <div className="flex flex-col gap-10">
              <WeatherCard weather={weather} tempUnit={tempUnit} />
              <Forecast forecast={forecast} weather={weather} tempUnit={tempUnit} />
            </div>

            <div className="mb-8">
              <h2 className="text-2xl font-bold mb-4 drop-shadow-md" style={{ color: theme.textColor }}>Map Location</h2>
              <WeatherMap weather={weather} onMapClick={handleMapClick} />
            </div>
          </div>
        )}
        </div>
      </div>
    </>
  )
}
export default App
