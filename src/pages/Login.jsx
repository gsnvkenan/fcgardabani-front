import { useState } from 'react'
import LanguageSwitcher from '../components/LanguageSwitcher'
import { users as demoUsers } from '../demodb/demoData'
import { DEMO_ACCOUNTS, LOGIN_COPY } from '../lang'
import Register from './Register'
import './Login.css'

function Login({ lang: controlledLang, onLangChange, onLoginSuccess }) {
  const [mode, setMode] = useState('login')
  const [internalLang, setInternalLang] = useState('az')
  const lang = controlledLang ?? internalLang
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [status, setStatus] = useState(null)

  const t = LOGIN_COPY[lang]

  const handleLangChange = (nextLang) => {
    if (onLangChange) {
      onLangChange(nextLang)
    } else {
      setInternalLang(nextLang)
    }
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

    const normalizedEmail = email.trim().toLowerCase()
    const isValidDemoPassword = password === 'Demo1234!' || password === '123456'

    const dbUser = isValidDemoPassword
      ? demoUsers.find((u) => u.is_active && u.email.toLowerCase() === normalizedEmail)
      : null

    const fallbackDemo = DEMO_ACCOUNTS.find(
      (acc) => acc.email.toLowerCase() === normalizedEmail && acc.password === password
    )

    const matched = dbUser || fallbackDemo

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
        <LanguageSwitcher lang={lang} onLangChange={handleLangChange} variant="dark" />
      </div>

      <div className="login-body">
        <div className="login-card">
          {mode === 'register' ? (
            <Register lang={lang} onSwitchToLogin={() => setMode('login')} />
          ) : (
            <div key="login-view" className="login-view-anim">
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
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default Login
