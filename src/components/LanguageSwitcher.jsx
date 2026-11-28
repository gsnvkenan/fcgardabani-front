import { useEffect, useRef, useState } from 'react'
import { LANGUAGES, LOGIN_COPY } from '../lang'
import './LanguageSwitcher.css'

export function FlagIcon({ code }) {
  if (code === 'az') {
    return (
      <svg className="lang-flag" viewBox="0 0 20 20" aria-hidden="true">
        <rect width="20" height="6.67" y="0" fill="#00B5E2" />
        <rect width="20" height="6.67" y="6.66" fill="#EF3340" />
        <rect width="20" height="6.67" y="13.33" fill="#509E2F" />
        <circle cx="9.3" cy="10" r="2.2" fill="#FFFFFF" />
        <circle cx="10.05" cy="10" r="1.75" fill="#EF3340" />
        <path
          d="M12.2 8.75L12.5 9.52L13.32 9.52L12.66 10L12.91 10.78L12.2 10.3L11.49 10.78L11.74 10L11.08 9.52L11.9 9.52Z"
          fill="#FFFFFF"
        />
      </svg>
    )
  }

  return (
    <svg className="lang-flag" viewBox="0 0 20 20" aria-hidden="true">
      <rect width="20" height="20" fill="#FFFFFF" />
      <rect x="8.5" y="0" width="3" height="20" fill="#FF0000" />
      <rect x="0" y="8.5" width="20" height="3" fill="#FF0000" />
      <path d="M3.7 2.4H4.9V3.6H6.1V4.8H4.9V6H3.7V4.8H2.5V3.6H3.7V2.4Z" fill="#FF0000" />
      <path d="M15.1 2.4H16.3V3.6H17.5V4.8H16.3V6H15.1V4.8H13.9V3.6H15.1V2.4Z" fill="#FF0000" />
      <path d="M3.7 14H4.9V15.2H6.1V16.4H4.9V17.6H3.7V16.4H2.5V15.2H3.7V14Z" fill="#FF0000" />
      <path d="M15.1 14H16.3V15.2H17.5V16.4H16.3V17.6H15.1V16.4H13.9V15.2H15.1V14Z" fill="#FF0000" />
    </svg>
  )
}

function LanguageSwitcher({ lang = 'az', onLangChange, variant = 'dark', compact = false }) {
  const [isOpen, setIsOpen] = useState(false)
  const containerRef = useRef(null)

  const t = LOGIN_COPY[lang] || LOGIN_COPY.az
  const currentLang = LANGUAGES.find((item) => item.code === lang) || LANGUAGES[0]

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (containerRef.current && !containerRef.current.contains(event.target)) {
        setIsOpen(false)
      }
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  const handleSelect = (code) => {
    setIsOpen(false)
    if (onLangChange) {
      onLangChange(code)
    }
  }

  return (
    <div className="lang" ref={containerRef}>
      <button
        type="button"
        className={`lang-trigger ${
          variant === 'light' ? 'lang-trigger--light' : ''
        } ${compact ? 'lang-trigger--compact' : ''}`}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-haspopup="listbox"
        aria-expanded={isOpen}
        aria-label={t.langSelectAria}
      >
        <FlagIcon code={currentLang.code} />
        {!compact && <span className="lang-trigger-label">{currentLang.label}</span>}
        <span
          className={`material-symbols-outlined lang-chevron ${
            isOpen ? 'lang-chevron--open' : ''
          }`}
          aria-hidden="true"
        >
          expand_more
        </span>
      </button>

      {isOpen && (
        <ul className="lang-menu" role="listbox" aria-label={t.langSelectAria}>
          {LANGUAGES.map((item) => {
            const isSelected = item.code === lang
            return (
              <li key={item.code} role="option" aria-selected={isSelected}>
                <button
                  type="button"
                  onClick={() => handleSelect(item.code)}
                  className={`lang-option ${isSelected ? 'lang-option--active' : ''}`}
                >
                  <FlagIcon code={item.code} />
                  <span className="lang-option-label">{item.label}</span>
                  {isSelected && (
                    <span className="material-symbols-outlined lang-check" aria-hidden="true">
                      check
                    </span>
                  )}
                </button>
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}

export default LanguageSwitcher
