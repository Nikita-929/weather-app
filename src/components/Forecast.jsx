import { getTheme, getWeatherIcon } from '../utils/weatherTheme'
import { convertTemperature } from '../utils/helpers'

export default function Forecast({ forecast, weather, tempUnit = 'C' }) {
  if (!forecast || !forecast.list) {
    return null
  }

  const theme = weather ? getTheme(weather.weather[0].main) : getTheme('Clear')
  const textColor = theme.textColor

  // Get unique days
  const days = {}
  forecast.list.forEach((item) => {
    const date = new Date(item.dt * 1000)
    const day = date.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' })

    if (!days[day]) {
      days[day] = {
        date: day,
        temp_min: item.main.temp_min,
        temp_max: item.main.temp_max,
        weather: item.weather[0],
        dt: item.dt,
      }
    } else {
      days[day].temp_min = Math.min(days[day].temp_min, item.main.temp_min)
      days[day].temp_max = Math.max(days[day].temp_max, item.main.temp_max)
    }
  })

  const forecastDays = Object.values(days).slice(0, 7)

  return (
    <div className="w-full">
      <h3 className="text-2xl sm:text-3xl font-bold mb-6 drop-shadow-md" style={{ color: textColor }}>Forecast</h3>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4">
        {forecastDays.map((day) => (
          <div
            key={day.dt}
            className="rounded-xl p-4 text-center transition duration-300 hover:scale-105 shadow-xl backdrop-blur-md flex flex-col justify-between h-full min-h-[180px]"
            style={{
              backgroundColor: theme.cardBg,
              border: `2.5px solid ${textColor}`,
              color: textColor,
            }}
          >
            <div>
              <p className="mb-3 text-sm sm:text-base border-b pb-2 uppercase tracking-wide" style={{ borderColor: `${textColor}44` }}>{day.date}</p>
              <p className="text-4xl sm:text-5xl mb-3 flex justify-center drop-shadow-xl">
                {getWeatherIcon(day.weather.main)}
              </p>
              <p className="text-xs sm:text-sm mb-4 font-bold capitalize opacity-90">{day.weather.main}</p>
            </div>
            <div className="flex justify-between items-center px-1 sm:px-2 gap-2 mt-auto">
              <div className="flex-1">
                <p className="text-[10px] sm:text-xs mb-1 opacity-70 uppercase tracking-tighter">Min</p>
                <p className="text-lg sm:text-xl font-bold">
                  {convertTemperature(day.temp_min, tempUnit)}°
                </p>
              </div>
              <div className="w-[1.5px] h-10 opacity-30" style={{ backgroundColor: textColor }}></div>
              <div className="flex-1">
                <p className="text-[10px] sm:text-xs mb-1 opacity-70 uppercase tracking-tighter">Max</p>
                <p className="text-lg sm:text-xl font-bold">
                  {convertTemperature(day.temp_max, tempUnit)}°
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
