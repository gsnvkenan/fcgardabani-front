import { useEffect, useRef, useState } from 'react'
import { DEMO_ACCOUNTS, LANGUAGES, LOGIN_COPY } from '../lang'
import Register from './Register'
import './Login.css'

function FlagIcon({ code }) {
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

function Login({ lang: controlledLang, onLangChange, onLoginSuccess }) {
  const [mode, setMode] = useState('login')
  const [internalLang, setInternalLang] = useState('az')
  const lang = controlledLang ?? internalLang
  const [isLangOpen, setIsLangOpen] = useState(false)
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [status, setStatus] = useState(null)
  const langRef = useRef(null)

  const t = LOGIN_COPY[lang]
  const currentLang = LANGUAGES.find((item) => item.code === lang) || LANGUAGES[0]

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (langRef.current && !langRef.current.contains(event.target)) {
        setIsLangOpen(false)
      }
    }

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsLangOpen(false)
      }
    }

    document.addEventListener('mousedown', handleClickOutside)
    document.addEventListener('keydown', handleKeyDown)
    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
      document.removeEventListener('keydown', handleKeyDown)
    }
  }, [])

  const handleLangChange = (nextLang) => {
    if (onLangChange) {
      onLangChange(nextLang)
    } else {
      setInternalLang(nextLang)
    }
    setIsLangOpen(false)
    setStatus(null)
  }


  const handleSubmit = (event) => {
    event.preventDefault()

    if (!email.trim() || !password.trim()) {
      setStatus({
        type: 'error',
        message: t.errorEmpty,
      })
      return
    }

    const matched = DEMO_ACCOUNTS.find(
      (acc) =>
        acc.email.toLowerCase() === email.trim().toLowerCase() &&
        acc.password === password
    )

    if (!matched) {
      setStatus({
        type: 'error',
        message: t.errorInvalidDemo,
      })
      return
    }

    setStatus(null)
    if (onLoginSuccess) {
      onLoginSuccess(matched)
    }
  }

  return (
    <div className={`login ${mode === 'register' ? 'login--register' : ''}`}>
      <div className="login-header">
        <div className="lang" ref={langRef}>
          <button
            type="button"
            className="lang-trigger"
            onClick={() => setIsLangOpen((prev) => !prev)}
            aria-haspopup="listbox"
            aria-expanded={isLangOpen}
            aria-label={t.langSelectAria}
          >
            <FlagIcon code={currentLang.code} />
            <span className="lang-trigger-label">{currentLang.label}</span>
            <span
              className={`material-symbols-outlined lang-chevron ${isLangOpen ? 'lang-chevron--open' : ''
                }`}
              aria-hidden="true"
            >
              expand_more
            </span>
          </button>

          {isLangOpen && (
            <ul className="lang-menu" role="listbox" aria-label={t.langSelectAria}>
              {LANGUAGES.map((item) => {
                const isSelected = item.code === lang
                return (
                  <li key={item.code} role="option" aria-selected={isSelected}>
                    <button
                      type="button"
                      onClick={() => handleLangChange(item.code)}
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
      </div>

      <div className="login-body">
        <div className="login-card">
          {mode === 'register' ? (
            <Register lang={lang} onSwitchToLogin={() => setMode('login')} />
          ) : (
            <>
              <div className="login-card-header">
                <h1 className="login-card-title">{t.title}</h1>
              </div>



              <form className="login-form" onSubmit={handleSubmit} noValidate>
                <label className="login-field">
                  <span className="login-label">{t.emailLabel}</span>
                  <div className="login-input-wrapper">
                    <span aria-hidden="true" className="material-symbols-outlined login-input-icon">
                      mail
                    </span>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder={t.emailPlaceholder}
                      inputMode="email"
                      autoComplete="email"
                      className="login-input"
                    />
                  </div>
                </label>

                <label className="login-field">
                  <div className="login-field-header">
                    <span className="login-label">{t.passwordLabel}</span>
                    <a href="#forgot" className="login-forgot-link">
                      {t.forgotPassword}
                    </a>
                  </div>
                  <div className="login-input-wrapper">
                    <span aria-hidden="true" className="material-symbols-outlined login-input-icon">
                      lock
                    </span>
                    <input
                      type={showPassword ? 'text' : 'password'}
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder="••••••••••"
                      autoComplete="current-password"
                      className="login-input login-input--password"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? t.hidePasswordAria : t.showPasswordAria}
                      className="login-password-toggle"
                    >
                      <span className="material-symbols-outlined" aria-hidden="true">
                        {showPassword ? 'visibility_off' : 'visibility'}
                      </span>
                    </button>
                  </div>
                </label>

                {status && (
                  <div
                    role="alert"
                    className={`login-alert ${status.type === 'error' ? 'login-alert--error' : 'login-alert--success'
                      }`}
                  >
                    <span className="material-symbols-outlined" aria-hidden="true">
                      {status.type === 'error' ? 'error' : 'check_circle'}
                    </span>
                    <span>{status.message}</span>
                  </div>
                )}

                <button type="submit" className="login-submit-btn">
                  <span>{t.submit}</span>
                  <span className="material-symbols-outlined login-submit-icon" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </form>

              <div className="login-card-footer">
                <button
                  type="button"
                  onClick={() => {
                    setStatus(null)
                    setMode('register')
                  }}
                  className="login-register-link login-register-btn"
                >
                  {t.register}
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default Login
