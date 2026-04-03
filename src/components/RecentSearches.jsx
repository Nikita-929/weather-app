import { useEffect, useState } from 'react'
import { FiX, FiChevronDown } from 'react-icons/fi'
import { getRecentSearches, removeRecentSearch } from '../utils/helpers'
import { getTheme } from '../utils/weatherTheme'

export default function RecentSearches({ onSelect, theme }) {
  const [searches, setSearches] = useState([])
  const [open, setOpen] = useState(false)
  const activeTheme = theme || getTheme('Clear')
  const textColor = activeTheme.textColor

  useEffect(() => {
    setSearches(getRecentSearches())
  }, [])

  if (searches.length === 0) {
    return null
  }

  const removeCity = (city) => {
    removeRecentSearch(city)
    const updated = getRecentSearches()
    setSearches(updated)
    if (updated.length === 0) setOpen(false)
  }

  return (
    <div className="relative inline-block w-full sm:w-auto">
      <button
        className="flex items-center justify-between gap-2 px-4 py-3 rounded-xl text-base w-full sm:w-auto shadow-xl transition duration-300 active:scale-95 backdrop-blur-md"
        style={{
          backgroundColor: activeTheme.cardBg,
          color: textColor,
          border: `2.5px solid ${textColor}`,
        }}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span className="flex items-center gap-2">🕒 Recent</span>
        <FiChevronDown className={`transition-transform duration-300 ${open ? 'rotate-180' : ''}`} size={20} />
      </button>

      {open && (
        <div
          className="absolute top-full right-0 mt-2 rounded-xl p-2 shadow-2xl z-50 min-w-[200px] w-full sm:w-64 overflow-hidden backdrop-blur-xl"
          style={{
            backgroundColor: activeTheme.dropdownBg,
            border: `2.5px solid ${textColor}`,
          }}
        >
          <div className="max-h-60 overflow-y-auto custom-scrollbar">
            {searches.map((city) => (
              <div
                key={city}
                className="flex justify-between items-center p-3 rounded-lg cursor-pointer hover:bg-white/10 transition duration-200 text-base group"
                style={{ color: textColor }}
              >
                <span onClick={() => { onSelect(city); setOpen(false); }} className="truncate flex-1 mr-2">{city}</span>
                <button
                  onClick={(e) => { e.stopPropagation(); removeCity(city); }}
                  className="p-1 rounded-full hover:bg-red-500/30 text-red-500 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <FiX size={20} />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}

