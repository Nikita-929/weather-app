import { useState } from 'react'
import { getTheme } from '../utils/weatherTheme'

export default function TemperatureToggle({ value, onChange, theme }) {
  const activeTheme = theme || getTheme('Clear')
  const textColor = activeTheme.textColor

  return (
    <div className="flex items-center gap-0 rounded-xl p-1 transition duration-300 shadow-lg backdrop-blur-md" style={{
      backgroundColor: activeTheme.toggleBg,
      border: `2.5px solid ${textColor}`,
    }}>
      <button
        onClick={() => onChange('C')}
        className="px-4 sm:px-6 py-2 rounded-lg transition duration-300 text-sm sm:text-base active:scale-95"
        style={{
          backgroundColor: value === 'C' ? textColor : 'transparent',
          color: value === 'C' ? activeTheme.buttonText : textColor,
          fontWeight: value === 'C' ? 'bold' : 'normal',
        }}
      >
        °C
      </button>
      <button
        onClick={() => onChange('F')}
        className="px-4 sm:px-6 py-2 rounded-lg transition duration-300 text-sm sm:text-base active:scale-95"
        style={{
          backgroundColor: value === 'F' ? textColor : 'transparent',
          color: value === 'F' ? activeTheme.buttonText : textColor,
          fontWeight: value === 'F' ? 'bold' : 'normal',
        }}
      >
        °F
      </button>
    </div>
  )
}
