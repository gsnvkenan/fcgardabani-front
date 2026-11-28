import LanguageSwitcher from '../components/LanguageSwitcher'
import { LOGIN_COPY } from '../lang'
import './RoleView.css'

function RoleView({ role, lang = 'az', onLangChange, onLogout }) {
  const t = LOGIN_COPY[lang] || LOGIN_COPY.az
  const roleLabel = t.roles[role] || role

  return (
    <div className="role-view">
      <div className="role-view-top">
        <LanguageSwitcher lang={lang} onLangChange={onLangChange} variant="light" />
      </div>

      <div className="role-view-card">
        <span className="role-view-badge">{roleLabel}</span>
        <button type="button" className="role-view-logout" onClick={onLogout}>
          <span className="material-symbols-outlined" aria-hidden="true">
            logout
          </span>
          <span>{t.logout}</span>
        </button>
      </div>
    </div>
  )
}

export default RoleView
