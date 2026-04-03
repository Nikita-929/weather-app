import { MapContainer, TileLayer, Marker, Popup, useMap } from 'react-leaflet'
import 'leaflet/dist/leaflet.css'
import L from 'leaflet'
import { getTheme } from '../utils/weatherTheme'

// Fix Leaflet marker icons
delete L.Icon.Default.prototype._getIconUrl
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon-2x.png',
  iconUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-icon.png',
  shadowUrl: 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/marker-shadow.png',
})

function RecenterMap({ lat, lon }) {
  const map = useMap()

  if (lat && lon) {
    map.setView([lat, lon], 10)
  }

  return null
}

export default function WeatherMap({ weather, onMapClick }) {
  const theme = weather ? getTheme(weather.weather[0].main) : getTheme('Clear')
  const textColor = theme.textColor

  if (!weather) {
    return (
      <div
        className="w-full h-96 rounded-xl flex items-center justify-center text-center backdrop-blur-md"
        style={{
          backgroundColor: theme.cardBg,
          border: `2.5px solid ${textColor}`,
          color: textColor,
        }}
      >
        <p className="font-extrabold text-lg">Map will appear here after you search for a city</p>
      </div>
    )
  }

  const { lat, lon } = weather.coord

  return (
    <div
      className="rounded-xl overflow-hidden shadow-2xl h-64 sm:h-80 lg:h-[500px] flex flex-col relative"
      style={{
        border: `3px solid ${textColor}`,
        backgroundColor: 'rgba(0, 0, 0, 0.2)',
      }}
    >
      <div className="absolute top-4 left-4 z-[1000] pointer-events-none">
        <h2 
          style={{ 
            color: theme.buttonText,
            backgroundColor: textColor,
          }} 
          className="font-bold text-sm sm:text-base px-4 py-2 rounded-xl shadow-2xl backdrop-blur-md border border-white/20"
        >
          📍 {weather.name}, {weather.sys?.country}
        </h2>
      </div>
      <MapContainer
        center={[lat, lon]}
        zoom={10}
        scrollWheelZoom
        style={{ width: '100%', height: '100%' }}
        whenCreated={(map) => {
          map.on('click', (e) => {
            if (onMapClick) {
              onMapClick(e.latlng)
            }
          })
        }}
      >
        <RecenterMap lat={lat} lon={lon} />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <Marker position={[lat, lon]}>
          <Popup>
            <div className="font-bold">{weather.name}, {weather.sys?.country}</div>
            <div className="capitalize">{weather.weather?.[0]?.description}</div>
            <div className="font-semibold">{Math.round(weather.main.temp)}°C</div>
          </Popup>
        </Marker>
      </MapContainer>
    </div>
  )
}

