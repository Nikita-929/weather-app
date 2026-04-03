import { useState } from 'react'
import { FiSearch } from 'react-icons/fi'

export default function SearchBar({ onSearch, isLoading, theme }) {
  const [searchValue, setSearchValue] = useState('')
  const textColor = theme.textColor

  const handleSearch = () => {
    if (searchValue.trim()) {
      onSearch(searchValue)
      setSearchValue('')
    }
  }

  const handleKeyPress = (e) => {
    if (e.key === 'Enter') {
      handleSearch()
    }
  }

  return (
    <div className="w-full">
      <div className="flex flex-row gap-2">
        <div className="relative flex-1">
          <input
            type="text"
            value={searchValue}
            onChange={(e) => setSearchValue(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Search for a city..."
            disabled={isLoading}
            className="w-full px-4 py-3 rounded-xl focus:outline-none transition duration-300 disabled:opacity-50 font-extrabold text-base shadow-lg backdrop-blur-md placeholder:text-current placeholder:opacity-50"
            style={{
              border: `2.5px solid ${textColor}`,
              backgroundColor: theme.cardBg,
              color: textColor,
            }}
          />
        </div>
        <button
          onClick={handleSearch}
          disabled={isLoading}
          className="px-6 py-3 rounded-xl transition duration-300 hover:scale-105 active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2 text-base shadow-xl"
          style={{
            backgroundColor: textColor,
            color: theme.buttonText,
            border: `2.5px solid ${textColor}`,
          }}
        >
          <FiSearch size={22} className="stroke-[3]" />
          <span className="hidden sm:inline">Search</span>
        </button>
      </div>
    </div>
  )
}
