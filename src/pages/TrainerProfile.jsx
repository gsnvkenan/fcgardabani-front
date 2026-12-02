import { useEffect, useState } from 'react'
import pp from '../assets/pp.jpg'
import './TrainerProfile.css'

function formatDate(iso) {
  if (!iso) return '—'
  const d = new Date(iso)
  const day = String(d.getDate()).padStart(2, '0')
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const year = d.getFullYear()
  return `${day}/${month}/${year}`
}

function TrainerProfile({ trainer, email, team, onSaveProfile, onBack, onLogout, t }) {
  const [fullName, setFullName] = useState(trainer.full_name || '')
  const [phone, setPhone] = useState(trainer.phone || '')
  const [userEmail, setUserEmail] = useState(email || '')
  const [savedNotice, setSavedNotice] = useState(false)

  useEffect(() => {
    setFullName(trainer.full_name || '')
    setPhone(trainer.phone || '')
    setUserEmail(email || '')
  }, [trainer.full_name, trainer.phone, email])

  const isDirty =
    fullName.trim() !== (trainer.full_name || '') ||
    phone.trim() !== (trainer.phone || '') ||
    userEmail.trim() !== (email || '')

  const isValid = Boolean(fullName.trim() && phone.trim() && userEmail.trim())

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!isValid) return
    onSaveProfile({
      full_name: fullName.trim(),
      phone: phone.trim(),
      email: userEmail.trim(),
    })
    setSavedNotice(true)
    setTimeout(() => setSavedNotice(false), 3000)
  }

  return (
    <div className="tprof">
      <div className="tprof-header">
        <div className="tprof-header-left">
          {onBack && (
            <button
              type="button"
              className="tprof-back-btn"
              onClick={onBack}
              aria-label={t.nav?.dashboard || 'Ana panel'}
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                arrow_back
              </span>
            </button>
          )}
          <div>
            <h2 className="tpage-title">{t.profile.title}</h2>
            <p className="tprof-subtitle">{t.profile.subtitle}</p>
          </div>
        </div>
      </div>

      <div className="tprof-grid">
        <section className="tprof-card tprof-hero-card">
          <div className="tprof-hero">
            <div className="tprof-avatar">
              <img src={pp} alt={trainer.full_name} />
            </div>
            <div className="tprof-hero-info">
              <h3 className="tprof-hero-name">{trainer.full_name}</h3>
              <p className="tprof-hero-role">
                {t.coachBadge} · {team?.name}
              </p>
              <span className="tbadge tbadge--success">{t.team.statusActive}</span>
            </div>
          </div>

          <div className="tprof-meta-rows">
            <div className="tprof-meta-row">
              <span className="tprof-meta-label">{t.profile.team}</span>
              <span className="tprof-meta-val">
                {team?.name} ({team?.age_group})
              </span>
            </div>
            <div className="tprof-meta-row">
              <span className="tprof-meta-label">{t.profile.role}</span>
              <span className="tprof-meta-val">{t.coachBadge}</span>
            </div>
            <div className="tprof-meta-row">
              <span className="tprof-meta-label">{t.profile.joinedAt}</span>
              <span className="tprof-meta-val">{formatDate(trainer.created_at)}</span>
            </div>
          </div>
        </section>

        <form className="tprof-card tprof-form-card" onSubmit={handleSubmit}>
          <div className="tprof-card-head">
            <h3 className="tprof-section-title">{t.profile.personalInfo}</h3>
          </div>

          <div className="tprof-fields">
            <label className="tprof-field">
              <span>{t.profile.fullName}</span>
              <input
                type="text"
                value={fullName}
                onChange={(e) => {
                  setFullName(e.target.value)
                  if (savedNotice) setSavedNotice(false)
                }}
                required
              />
            </label>

            <label className="tprof-field">
              <span>{t.profile.phone}</span>
              <input
                type="tel"
                value={phone}
                onChange={(e) => {
                  setPhone(e.target.value)
                  if (savedNotice) setSavedNotice(false)
                }}
                required
              />
            </label>

            <label className="tprof-field">
              <span>{t.profile.email}</span>
              <input
                type="email"
                value={userEmail}
                onChange={(e) => {
                  setUserEmail(e.target.value)
                  if (savedNotice) setSavedNotice(false)
                }}
                required
              />
            </label>
          </div>

          {savedNotice && (
            <div className="tprof-saved-banner" role="status">
              <span className="material-symbols-outlined" aria-hidden="true">
                check_circle
              </span>
              <span>{t.profile.savedMsg}</span>
            </div>
          )}

          <div className="tprof-form-actions">
            <button
              type="submit"
              className="tbtn tbtn--primary"
              disabled={!isDirty || !isValid}
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                save
              </span>
              <span>{t.profile.saveBtn}</span>
            </button>
          </div>
        </form>
      </div>

      {onLogout && (
        <button type="button" className="tprof-logout-btn" onClick={onLogout}>
          <span className="material-symbols-outlined" aria-hidden="true">
            logout
          </span>
          <span>{t.profile.logout}</span>
        </button>
      )}
    </div>
  )
}

export default TrainerProfile
