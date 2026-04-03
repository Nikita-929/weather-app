import { FiAlertCircle } from 'react-icons/fi'
import { getTheme } from '../utils/weatherTheme'

export default function ErrorMessage({ message }) {
  const theme = getTheme('Rain')
  const textColor = theme.textColor

  return (
    <div
      className="rounded-xl p-4 flex items-center gap-3 shadow-lg backdrop-blur-md"
      style={{
        backgroundColor: 'rgba(211, 0, 0, 0.4)',
        border: `2.5px solid ${textColor}`,
      }}
    >
      <FiAlertCircle size={28} className="flex-shrink-0" style={{ color: textColor }} />
      <p style={{ color: textColor }} className="font-bold text-base">{message}</p>
    </div>
  )
}
