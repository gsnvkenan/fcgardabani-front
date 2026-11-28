import { useState } from 'react'
import './Login.css'

export default function Login() {
  const [email, setEmail] = useState('resad.memmedov@fkqartal.az')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [status, setStatus] = useState(null)

  const handleSubmit = (event) => {
    event.preventDefault()

    if (!email.trim() || !password.trim()) {
      setStatus({
        type: 'error',
        message: 'Zəhmət olmasa e-poçt ünvanınızı və şifrənizi daxil edin.',
      })
      return
    }

    setStatus({
      type: 'success',
      message: `${email.trim()} hesabı ilə giriş məlumatları yoxlanılır.`,
    })
  }

  return (
    <div className="login-page">
      {/* Left Split (Desktop) / Top Header (Mobile): Red Gradient with White Club Crest & Slogan */}
      <section className="login-brand-panel">
        <div className="login-brand-top">
          <div className="login-brand-logo-box">
            <svg className="login-brand-logo-svg" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <path
                d="M16 3L5 7.5V15.5C5 22.3 9.7 27.9 16 29.5C22.3 27.9 27 22.3 27 15.5V7.5L16 3Z"
                fill="#D62828"
              />
              <path
                d="M16 6.5L8.5 9.6V15.4C8.5 20.5 11.7 24.8 16 26.2C20.3 24.8 23.5 20.5 23.5 15.4V9.6L16 6.5Z"
                fill="#FFFFFF"
              />
              <path
                d="M16 9.5L18.2 13.8L22.8 14.5L19.4 17.8L20.2 22.4L16 20.2L11.8 22.4L12.6 17.8L9.2 14.5L13.8 13.8L16 9.5Z"
                fill="#D62828"
              />
            </svg>
          </div>
          <div>
            <p className="login-brand-title">FC Gardabani</p>
            <p className="login-brand-subtitle">Panel</p>
          </div>
        </div>

        <div className="login-hero">
          <div className="login-hero-crest">
            <svg className="login-hero-crest-svg" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <path
                d="M16 2.5L4.5 7.2V15.5C4.5 22.6 9.4 28.4 16 30C22.6 28.4 27.5 22.6 27.5 15.5V7.2L16 2.5Z"
                fill="#FFFFFF"
              />
              <path
                d="M16 6L8 9.3V15.4C8 20.8 11.4 25.3 16 26.8C20.6 25.3 24 20.8 24 15.4V9.3L16 6Z"
                fill="#D62828"
              />
              <circle cx="16" cy="15.5" r="4" fill="#FFFFFF" />
            </svg>
          </div>

          <div className="login-hero-mobile-text">
            <h1 className="login-hero-heading-mobile">FK Qartal Akademiya</h1>
            <p className="login-hero-tagline-mobile">
              Gələcəyin çempionlarını birlikdə yetişdirək
            </p>
          </div>

          <h1 className="login-hero-heading-desktop">
            Gələcəyin çempionlarını birlikdə yetişdirək
          </h1>
          <p className="login-hero-description-desktop">
            Məşq cədvəlləri, davamiyyət, oyun heyətləri və aylıq ödənişlər — Direktor, Trainer və
            Valideynlər üçün vahid sistemdə.
          </p>
        </div>

        <div className="login-brand-footer">
          <div className="login-trust-item">
            <span className="material-symbols-outlined" aria-hidden="true">
              verified_user
            </span>
            <span>Təhlükəsiz giriş</span>
          </div>
          <div className="login-trust-item">
            <span className="material-symbols-outlined" aria-hidden="true">
              sports_soccer
            </span>
            <span>148 futbolçu</span>
          </div>
        </div>
      </section>

      {/* Right Split (Desktop) / Stacked Card (Mobile): White Login Card */}
      <main className="login-form-panel">
        <div className="login-card">
          <div className="login-card-header">
            <h2 className="login-card-title">Hesaba daxil ol</h2>
            <p className="login-card-subtitle">
              Direktor, Trainer və ya Valideyn hesabınızla davam edin.
            </p>
          </div>

          <form className="login-form" onSubmit={handleSubmit} noValidate>
            <label className="login-field">
              <span className="login-label">E-poçt ünvanı</span>
              <div className="login-input-wrapper">
                <span aria-hidden="true" className="material-symbols-outlined login-input-icon">
                  mail
                </span>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ad.soyad@fkqartal.az"
                  inputMode="email"
                  autoComplete="email"
                  className="login-input"
                />
              </div>
            </label>

            <label className="login-field">
              <div className="login-field-header">
                <span className="login-label">Şifrə</span>
                <a href="#forgot" className="login-forgot-link">
                  Şifrəni unutmusan?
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
                  aria-label={showPassword ? 'Şifrəni gizlət' : 'Şifrəni göstər'}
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
              <span>Daxil ol</span>
            </button>
          </form>

          <div className="login-card-footer">
            <span className="login-new-member-text">Yeni üzvsünüz?</span>
            <a href="#register" className="login-register-link">
              Futbolçu qeydiyyatı
            </a>
          </div>
        </div>
      </main>
    </div>
  )
}
