import { getTheme } from '../utils/weatherTheme'

export default function LoadingSpinner() {
  const theme = getTheme('Clear')
  const textColor = theme.textColor

  return (
    <div className="flex flex-col items-center justify-center py-16 backdrop-blur-md rounded-2xl my-8" style={{ backgroundColor: 'rgba(0,0,0,0.1)' }}>
      <div
        className="w-16 h-16 rounded-full animate-spin"
        style={{
          border: '4px solid rgba(255, 255, 255, 0.2)',
          borderTop: `4px solid ${textColor}`,
        }}
      ></div>
      <p className="text-xl mt-6 font-bold tracking-wide shadow-sm" style={{ color: textColor }}>
        Fetching Weather Data...
      </p>
    </div>
  )
}
