/**
 * Utility functions for weather data and storage
 */

export const getRecentSearches = () => {
  const searches = localStorage.getItem('recentSearches')
  return searches ? JSON.parse(searches) : []
}

export const addRecentSearch = (city) => {
  const searches = getRecentSearches()
  const filtered = searches.filter((s) => s.toLowerCase() !== city.toLowerCase())
  const updated = [city, ...filtered].slice(0, 5)
  localStorage.setItem('recentSearches', JSON.stringify(updated))
}

export const removeRecentSearch = (city) => {
  const searches = getRecentSearches()
  const filtered = searches.filter((s) => s.toLowerCase() !== city.toLowerCase())
  localStorage.setItem('recentSearches', JSON.stringify(filtered))
}

export const getTemperatureUnit = () => {
  return localStorage.getItem('tempUnit') || 'C'
}

export const setTemperatureUnit = (unit) => {
  localStorage.setItem('tempUnit', unit)
}

export const convertTemperature = (celsius, unit) => {
  if (unit === 'F') {
    return Math.round((celsius * 9) / 5 + 32)
  }
  return Math.round(celsius)
}

export const getErrorMessage = (error) => {
  if (error.code === 'MISSING_API_KEY') {
    return 'Missing OpenWeather API key. Set VITE_OPENWEATHER_API_KEY in .env.'
  }
  if (error.response?.status === 404) {
    return 'City not found. Please try another search.'
  }
  if (error.response?.status === 401) {
    return 'Invalid API key. Please check your configuration.'
  }
  if (!error.response) {
    return 'Network error. Please check your connection.'
  }
  return 'Unable to fetch weather data. Please try again.'
}

export const getLocalTime = (timezoneOffset) => {
  const now = new Date()
  const utc = now.getTime() + now.getTimezoneOffset() * 60000
  const localTime = new Date(utc + 1000 * timezoneOffset)
  return localTime.toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  })
}

export const isDaytime = (weatherData) => {
  if (!weatherData || !weatherData.sys) return true
  const now = Math.floor(Date.now() / 1000)
  const { sunrise, sunset } = weatherData.sys
  return now > sunrise && now < sunset
}

