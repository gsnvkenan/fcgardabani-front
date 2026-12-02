import { useEffect, useState } from 'react'
import { REGISTER_COPY } from '../lang'
import './Register.css'

const PHOTO_KEYS = [
  { key: 'self', icon: 'person' },
  { key: 'passport', icon: 'badge' },
  { key: 'health', icon: 'medical_information' },
]

function Register({ lang = 'az', onSwitchToLogin }) {
  const [step, setStep] = useState(1)
  const [error, setError] = useState('')
  const [isCompleted, setIsCompleted] = useState(false)

  const [photos, setPhotos] = useState({
    self: null,
    passport: null,
    health: null,
  })

  const [form, setForm] = useState({
    idNumber: '',
    firstName: '',
    lastName: '',
    fatherName: '',
    birthDate: '',
    citizenship: '',
    birthPlace: '',
    height: '',
    weight: '',
    phone: '',
    secondaryPhone: '',
    email: '',
    district: '',
    address: '',
    password: '',
    passwordConfirm: '',
    acceptTerms: false,
  })

  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

  const t = REGISTER_COPY[lang] || REGISTER_COPY.az

  useEffect(() => {
    return () => {
      Object.values(photos).forEach((item) => {
        if (item?.previewUrl) {
          URL.revokeObjectURL(item.previewUrl)
        }
      })
    }
  }, [photos])

  const updateField = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }))
    if (error) setError('')
  }

  const handlePhotoChange = (key, event) => {
    const file = event.target.files?.[0]
    if (!file) return

    setPhotos((prev) => {
      if (prev[key]?.previewUrl) {
        URL.revokeObjectURL(prev[key].previewUrl)
      }
      return {
        ...prev,
        [key]: {
          file,
          previewUrl: URL.createObjectURL(file),
        },
      }
    })
    if (error) setError('')
  }

  const handleNextStep = (event) => {
    event.preventDefault()

    if (step === 1) {
      const hasAllPhotos = photos.self && photos.passport && photos.health
      const hasStep1Fields =
        form.idNumber.trim() &&
        form.firstName.trim() &&
        form.lastName.trim() &&
        form.fatherName.trim() &&
        form.birthDate &&
        form.citizenship.trim() &&
        form.birthPlace.trim() &&
        form.height.trim() &&
        form.weight.trim()

      if (!hasAllPhotos || !hasStep1Fields) {
        setError(t.errors.step1Required)
        return
      }
      setError('')
      setStep(2)
      return
    }

    if (step === 2) {
      const hasStep2Fields =
        form.phone.trim() &&
        form.email.trim() &&
        form.district.trim() &&
        form.address.trim()

      if (!hasStep2Fields) {
        setError(t.errors.step2Required)
        return
      }
      setError('')
      setStep(3)
    }
  }

  const handleComplete = (event) => {
    event.preventDefault()

    if (!form.password.trim() || !form.passwordConfirm.trim()) {
      setError(t.errors.passwordEmpty)
      return
    }

    if (form.password !== form.passwordConfirm) {
      setError(t.errors.passwordMismatch)
      return
    }

    if (!form.acceptTerms) {
      setError(t.errors.termsRequired)
      return
    }

    setError('')
    setIsCompleted(true)
  }

  if (isCompleted) {
    return (
      <div className="register-success">
        <div className="register-success-icon">
          <span className="material-symbols-outlined" aria-hidden="true">
            check_circle
          </span>
        </div>
        <h2 className="register-success-title">{t.successTitle}</h2>
        <p className="register-success-text">{t.successMessage}</p>
        <button type="button" className="login-submit-btn" onClick={onSwitchToLogin}>
          <span>{t.buttons.backToLogin}</span>
          <span className="material-symbols-outlined login-submit-icon" aria-hidden="true">
            login
          </span>
        </button>
      </div>
    )
  }

  return (
    <div className="register">
      <div className="register-header">
        <div className="register-title-row">
          <h1 className="login-card-title">{t.title}</h1>
          <span className="register-step-badge">{t.stepLabel(step, 3)}</span>
        </div>
        <p className="register-step-subtitle">{t.stepTitles[step - 1]}</p>

        <div className="register-progress" aria-hidden="true">
          {[1, 2, 3].map((idx) => (
            <span
              key={idx}
              className={`register-progress-bar ${
                idx <= step ? 'register-progress-bar--active' : ''
              }`}
            />
          ))}
        </div>
      </div>

      {step === 1 && (
        <form className="login-form register-step-anim" key={`step-${step}`} onSubmit={handleNextStep} noValidate>
          <div className="register-photos-section">
            <span className="login-label">{t.photosTitle}</span>
            <div className="register-photos-grid">
              {PHOTO_KEYS.map(({ key, icon }) => {
                const uploaded = photos[key]
                return (
                  <label key={key} className="register-photo-box">
                    <input
                      type="file"
                      accept="image/*"
                      className="register-photo-input"
                      onChange={(e) => handlePhotoChange(key, e)}
                    />
                    {uploaded ? (
                      <div className="register-photo-preview-wrap">
                        <img
                          src={uploaded.previewUrl}
                          alt={t.photos[key]}
                          className="register-photo-preview"
                        />
                        <span className="register-photo-change">{t.photos.changeHint}</span>
                      </div>
                    ) : (
                      <div className="register-photo-placeholder">
                        <span className="material-symbols-outlined register-photo-icon" aria-hidden="true">
                          {icon}
                        </span>
                        <span className="register-photo-hint">{t.photos.uploadHint}</span>
                      </div>
                    )}
                    <span className="register-photo-label">{t.photos[key]}</span>
                  </label>
                )
              })}
            </div>
          </div>

          <label className="login-field">
            <span className="login-label">{t.fields.idNumber}</span>
            <div className="login-input-wrapper">
              <span aria-hidden="true" className="material-symbols-outlined login-input-icon">
                id_card
              </span>
              <input
                type="text"
                value={form.idNumber}
                onChange={(e) => updateField('idNumber', e.target.value)}
                placeholder={t.fields.idNumberPlaceholder}
                className="login-input"
              />
            </div>
          </label>

          <div className="register-row-2">
            <label className="login-field">
              <span className="login-label">{t.fields.firstName}</span>
              <input
                type="text"
                value={form.firstName}
                onChange={(e) => updateField('firstName', e.target.value)}
                placeholder={t.fields.firstNamePlaceholder}
                className="login-input register-input-plain"
              />
            </label>

            <label className="login-field">
              <span className="login-label">{t.fields.lastName}</span>
              <input
                type="text"
                value={form.lastName}
                onChange={(e) => updateField('lastName', e.target.value)}
                placeholder={t.fields.lastNamePlaceholder}
                className="login-input register-input-plain"
              />
            </label>
          </div>

          <label className="login-field">
            <span className="login-label">{t.fields.fatherName}</span>
            <input
              type="text"
              value={form.fatherName}
              onChange={(e) => updateField('fatherName', e.target.value)}
              placeholder={t.fields.fatherNamePlaceholder}
              className="login-input register-input-plain"
            />
          </label>

          <div className="register-row-2">
            <label className="login-field">
              <span className="login-label">{t.fields.birthDate}</span>
              <input
                type="date"
                value={form.birthDate}
                onChange={(e) => updateField('birthDate', e.target.value)}
                className="login-input register-input-plain"
              />
            </label>

            <label className="login-field">
              <span className="login-label">{t.fields.citizenship}</span>
              <input
                type="text"
                value={form.citizenship}
                onChange={(e) => updateField('citizenship', e.target.value)}
                placeholder={t.fields.citizenshipPlaceholder}
                className="login-input register-input-plain"
              />
            </label>
          </div>

          <label className="login-field">
            <span className="login-label">{t.fields.birthPlace}</span>
            <div className="login-input-wrapper">
              <span aria-hidden="true" className="material-symbols-outlined login-input-icon">
                location_city
              </span>
              <input
                type="text"
                value={form.birthPlace}
                onChange={(e) => updateField('birthPlace', e.target.value)}
                placeholder={t.fields.birthPlacePlaceholder}
                className="login-input"
              />
            </div>
          </label>

          <div className="register-row-2 register-row-2--always">
            <label className="login-field">
              <span className="login-label">{t.fields.height}</span>
              <input
                type="number"
                inputMode="numeric"
                min="50"
                max="250"
                value={form.height}
                onChange={(e) => updateField('height', e.target.value)}
                placeholder={t.fields.heightPlaceholder}
                className="login-input register-input-plain"
              />
            </label>

            <label className="login-field">
              <span className="login-label">{t.fields.weight}</span>
              <input
                type="number"
                inputMode="numeric"
                min="15"
                max="200"
                value={form.weight}
                onChange={(e) => updateField('weight', e.target.value)}
                placeholder={t.fields.weightPlaceholder}
                className="login-input register-input-plain"
              />
            </label>
          </div>

          {error && (
            <div role="alert" className="login-alert login-alert--error">
              <span className="material-symbols-outlined" aria-hidden="true">
                error
              </span>
              <span>{error}</span>
            </div>
          )}

          <button type="submit" className="login-submit-btn">
            <span>{t.buttons.continue}</span>
            <span className="material-symbols-outlined login-submit-icon" aria-hidden="true">
              arrow_forward
            </span>
          </button>
        </form>
      )}

      {step === 2 && (
        <form className="login-form register-step-anim" key={`step-${step}`} onSubmit={handleNextStep} noValidate>
          <label className="login-field">
            <span className="login-label">{t.fields.phone}</span>
            <div className="register-phone-wrapper">
              <span className="register-phone-prefix">+995</span>
              <input
                type="tel"
                inputMode="tel"
                value={form.phone}
                onChange={(e) => updateField('phone', e.target.value)}
                placeholder={t.fields.phonePlaceholder}
                className="login-input register-phone-input"
              />
            </div>
          </label>

          <label className="login-field">
            <span className="login-label">{t.fields.secondaryPhone}</span>
            <div className="register-phone-wrapper">
              <span className="register-phone-prefix">+995</span>
              <input
                type="tel"
                inputMode="tel"
                value={form.secondaryPhone}
                onChange={(e) => updateField('secondaryPhone', e.target.value)}
                placeholder={t.fields.secondaryPhonePlaceholder}
                className="login-input register-phone-input"
              />
            </div>
          </label>

          <label className="login-field">
            <span className="login-label">{t.fields.email}</span>
            <div className="login-input-wrapper">
              <span aria-hidden="true" className="material-symbols-outlined login-input-icon">
                mail
              </span>
              <input
                type="email"
                inputMode="email"
                autoComplete="email"
                value={form.email}
                onChange={(e) => updateField('email', e.target.value)}
                placeholder={t.fields.emailPlaceholder}
                className="login-input"
              />
            </div>
          </label>

          <label className="login-field">
            <span className="login-label">{t.fields.district}</span>
            <div className="login-input-wrapper">
              <span aria-hidden="true" className="material-symbols-outlined login-input-icon">
                map
              </span>
              <input
                type="text"
                value={form.district}
                onChange={(e) => updateField('district', e.target.value)}
                placeholder={t.fields.districtPlaceholder}
                className="login-input"
              />
            </div>
          </label>

          <label className="login-field">
            <span className="login-label">{t.fields.address}</span>
            <div className="login-input-wrapper">
              <span aria-hidden="true" className="material-symbols-outlined login-input-icon">
                home
              </span>
              <input
                type="text"
                value={form.address}
                onChange={(e) => updateField('address', e.target.value)}
                placeholder={t.fields.addressPlaceholder}
                className="login-input"
              />
            </div>
          </label>

          {error && (
            <div role="alert" className="login-alert login-alert--error">
              <span className="material-symbols-outlined" aria-hidden="true">
                error
              </span>
              <span>{error}</span>
            </div>
          )}

          <div className="register-actions">
            <button
              type="button"
              className="register-back-btn"
              onClick={() => {
                setError('')
                setStep(1)
              }}
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                arrow_back
              </span>
              <span>{t.buttons.back}</span>
            </button>
            <button type="submit" className="login-submit-btn register-next-btn">
              <span>{t.buttons.continue}</span>
              <span className="material-symbols-outlined login-submit-icon" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>
        </form>
      )}

      {step === 3 && (
        <form className="login-form register-step-anim" key="step-3" onSubmit={handleComplete} noValidate>
          <label className="login-field">
            <span className="login-label">{t.fields.password}</span>
            <div className="login-input-wrapper">
              <span aria-hidden="true" className="material-symbols-outlined login-input-icon">
                lock
              </span>
              <input
                type={showPassword ? 'text' : 'password'}
                value={form.password}
                onChange={(e) => updateField('password', e.target.value)}
                placeholder="••••••••••"
                autoComplete="new-password"
                className="login-input login-input--password"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="login-password-toggle"
                aria-label={showPassword ? 'Hide' : 'Show'}
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  {showPassword ? 'visibility_off' : 'visibility'}
                </span>
              </button>
            </div>
          </label>

          <label className="login-field">
            <span className="login-label">{t.fields.passwordConfirm}</span>
            <div className="login-input-wrapper">
              <span aria-hidden="true" className="material-symbols-outlined login-input-icon">
                lock_reset
              </span>
              <input
                type={showConfirmPassword ? 'text' : 'password'}
                value={form.passwordConfirm}
                onChange={(e) => updateField('passwordConfirm', e.target.value)}
                placeholder="••••••••••"
                autoComplete="new-password"
                className="login-input login-input--password"
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword((prev) => !prev)}
                className="login-password-toggle"
                aria-label={showConfirmPassword ? 'Hide' : 'Show'}
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  {showConfirmPassword ? 'visibility_off' : 'visibility'}
                </span>
              </button>
            </div>
          </label>

          <label className="register-terms">
            <input
              type="checkbox"
              checked={form.acceptTerms}
              onChange={(e) => updateField('acceptTerms', e.target.checked)}
              className="register-checkbox"
            />
            <span className="register-terms-text">{t.fields.acceptTerms}</span>
          </label>

          {error && (
            <div role="alert" className="login-alert login-alert--error">
              <span className="material-symbols-outlined" aria-hidden="true">
                error
              </span>
              <span>{error}</span>
            </div>
          )}

          <div className="register-actions">
            <button
              type="button"
              className="register-back-btn"
              onClick={() => {
                setError('')
                setStep(2)
              }}
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                arrow_back
              </span>
              <span>{t.buttons.back}</span>
            </button>
            <button type="submit" className="login-submit-btn register-next-btn">
              <span>{t.buttons.complete}</span>
              <span className="material-symbols-outlined login-submit-icon" aria-hidden="true">
                check
              </span>
            </button>
          </div>
        </form>
      )}

      <div className="login-card-footer">
        <span className="login-new-member-text">{t.haveAccount}</span>
        <button type="button" onClick={onSwitchToLogin} className="login-register-link register-link-btn">
          {t.buttons.backToLogin}
        </button>
      </div>
    </div>
  )
}

export default Register
