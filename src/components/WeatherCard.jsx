import { WiHumidity, WiDirectionUp, WiTime3, WiDaySunny, WiMoonWaningCrescent3 } from 'react-icons/wi'
import { getTheme, getWeatherIcon } from '../utils/weatherTheme'
import { convertTemperature, getLocalTime, isDaytime } from '../utils/helpers'

export default function WeatherCard({ weather, tempUnit = 'C' }) {
  if (!weather) {
    return (
      <div className="text-center py-8 text-gray-500">
        Search for a city to see weather information
      </div>
    )
  }

  const theme = getTheme(weather.weather[0].main)
  const textColor = theme.textColor
  const temp = convertTemperature(weather.main.temp, tempUnit)
  const feelsLike = convertTemperature(weather.main.feels_like, tempUnit)
  const tempMin = convertTemperature(weather.main.temp_min, tempUnit)
  const tempMax = convertTemperature(weather.main.temp_max, tempUnit)
  const icon = getWeatherIcon(weather.weather[0].main)
  const localTime = getLocalTime(weather.timezone)
  const isDay = isDaytime(weather)

  return (
    <div className="rounded-2xl p-4 sm:p-6 lg:p-8 shadow-2xl" style={{
      backgroundColor: theme.cardBg,
      backdropFilter: 'blur(16px)',
      border: `2.5px solid ${textColor}`,
    }}>
      <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between mb-6 sm:mb-8">
        <div className="mb-4 sm:mb-0 flex-1 min-w-0">
          <h2 className="text-xl sm:text-2xl lg:text-3xl xl:text-4xl font-bold mb-2 truncate" style={{ color: textColor }}>
            {weather.name}, {weather.sys.country}
          </h2>
          <div className="flex flex-wrap items-center gap-3 mt-1">
            <p style={{ color: textColor }} className="capitalize text-sm sm:text-base opacity-90">
              {weather.weather[0].description}
            </p>
            <div className="h-4 w-[1.5px] bg-current opacity-30" style={{ backgroundColor: textColor }}></div>
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs sm:text-sm shadow-sm" style={{ backgroundColor: 'rgba(0,0,0,0.1)', color: textColor }}>
              <WiTime3 size={18} />
              <span>{localTime}</span>
            </div>
            <div className="flex items-center gap-1.5 px-3 py-1 rounded-full text-xs sm:text-sm shadow-sm" style={{ backgroundColor: isDay ? 'rgba(255,223,0,0.2)' : 'rgba(0,0,0,0.2)', color: textColor }}>
              {isDay ? <WiDaySunny size={18} className="text-yellow-400" /> : <WiMoonWaningCrescent3 size={18} className="text-blue-200" />}
              <span>{isDay ? 'Day' : 'Night'}</span>
            </div>
          </div>
        </div>
        <div className="text-4xl sm:text-5xl lg:text-6xl xl:text-7xl flex justify-center sm:justify-end flex-shrink-0 drop-shadow-xl">{icon}</div>
      </div>

      <div className="mb-4 sm:mb-6">
        <div className="flex items-baseline">
          <span className="text-4xl sm:text-5xl lg:text-6xl font-bold" style={{ color: textColor }}>{temp}°</span>
          <span className="text-xl sm:text-2xl lg:text-3xl ml-2" style={{ color: textColor }}>{tempUnit}</span>
        </div>
        <p style={{ color: textColor }} className="mt-2 text-sm sm:text-base opacity-90">
          Feels like {feelsLike}°{tempUnit}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 sm:gap-4 mb-4">
        <div className="rounded-lg p-3 sm:p-4 shadow-sm bg-black/5" style={{
          border: `1.5px solid ${textColor}`,
        }}>
          <p style={{ color: textColor }} className="text-xs sm:text-sm mb-1 opacity-80 uppercase tracking-wider">Min</p>
          <p className="text-xl sm:text-2xl font-bold" style={{ color: textColor }}>{tempMin}°</p>
        </div>
        <div className="rounded-lg p-3 sm:p-4 shadow-sm bg-black/5" style={{
          border: `1.5px solid ${textColor}`,
        }}>
          <p style={{ color: textColor }} className="text-xs sm:text-sm mb-1 opacity-80 uppercase tracking-wider">Max</p>
          <p className="text-xl sm:text-2xl font-bold" style={{ color: textColor }}>{tempMax}°</p>
        </div>
        <div className="rounded-lg p-3 sm:p-4 shadow-sm bg-black/5" style={{
          border: `1.5px solid ${textColor}`,
        }}>
          <p style={{ color: textColor }} className="text-xs sm:text-sm mb-1 opacity-80 uppercase tracking-wider">Pressure</p>
          <p className="text-xl sm:text-2xl font-bold" style={{ color: textColor }}>{weather.main.pressure} mb</p>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
        <div className="rounded-lg p-3 sm:p-4 flex items-center gap-3 shadow-sm bg-black/5" style={{
          border: `1.5px solid ${textColor}`,
        }}>
          <WiHumidity size={32} style={{ color: textColor }} />
          <div>
            <p style={{ color: textColor }} className="text-xs sm:text-sm opacity-80 uppercase tracking-wider">Humidity</p>
            <p className="text-lg sm:text-2xl font-bold" style={{ color: textColor }}>{weather.main.humidity}%</p>
          </div>
        </div>
        <div className="rounded-lg p-3 sm:p-4 flex items-center gap-3 shadow-sm bg-black/5" style={{
          border: `1.5px solid ${textColor}`,
        }}>
          <WiDirectionUp size={32} style={{ color: textColor }} />
          <div>
            <p style={{ color: textColor }} className="text-xs sm:text-sm opacity-80 uppercase tracking-wider">Wind Speed</p>
            <p className="text-lg sm:text-2xl font-bold" style={{ color: textColor }}>{weather.wind.speed} m/s</p>
          </div>
        </div>
      </div>

      {weather.clouds && (
        <div className="rounded-lg p-4 mt-4 shadow-sm bg-black/5" style={{
          border: `1.5px solid ${textColor}`,
        }}>
          <p style={{ color: textColor }} className="text-sm mb-2 opacity-80 uppercase tracking-wider">Cloud Coverage</p>
          <div className="flex items-center gap-3">
            <div className="flex-1 rounded-full h-3 bg-black/10">
              <div
                className="h-3 rounded-full shadow-inner"
                style={{
                  width: `${weather.clouds.all}%`,
                  backgroundColor: textColor,
                }}
              ></div>
            </div>
            <span className="font-bold" style={{ color: textColor }}>{weather.clouds.all}%</span>
          </div>
        </div>
      )}

      {weather.visibility && (
        <div className="rounded-lg p-4 mt-4 shadow-sm bg-black/5" style={{
          border: `1.5px solid ${textColor}`,
        }}>
          <p style={{ color: textColor }} className="text-sm mb-1 opacity-80 uppercase tracking-wider">Visibility</p>
          <p className="text-2xl font-bold" style={{ color: textColor }}>
            {(weather.visibility / 1000).toFixed(1)} km
          </p>
        </div>
      )}
    </div>
  )
}
