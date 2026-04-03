import axios from 'axios'
import { API_BASE_URL, FORECAST_COUNT } from '../utils/constants'

const API_KEY = import.meta.env.VITE_OPENWEATHER_API_KEY
const BASE_URL = API_BASE_URL

const ensureApiKey = () => {
  if (!API_KEY || API_KEY.trim().length === 0 || API_KEY.includes('YOUR_API_KEY')) {
    const err = new Error('Missing OpenWeather API key. Set VITE_OPENWEATHER_API_KEY in .env')
    err.code = 'MISSING_API_KEY'
    throw err
  }
}

const apiRequest = async (endpoint, params) => {
  ensureApiKey()
  try {
    const response = await axios.get(`${BASE_URL}/${endpoint}`, {
      params: {
        ...params,
        appid: API_KEY,
        units: 'metric',
      },
    })
    return response.data
  } catch (error) {
    throw error
  }
}

export const weatherApi = {
  getCurrentWeather: (city) => apiRequest('weather', { q: city }),
  getForecast: (city) => apiRequest('forecast', { q: city, cnt: FORECAST_COUNT }),
  getCurrentWeatherByCoords: (lat, lon) => apiRequest('weather', { lat, lon }),
  getForecastByCoords: (lat, lon) => apiRequest('forecast', { lat, lon, cnt: FORECAST_COUNT }),
}
