import pp from '../assets/pp.jpg'
import LanguageSwitcher from './LanguageSwitcher'
import './PlayerHeader.css'

function PlayerHeader({
  fullName,
  subtitle,
  hasNotification,
  notificationsAria,
  logoutAria,
  lang,
  onLangChange,
  onLogout,
}) {
  return (
    <header className="player-header">
      <div className="player-header-top">
        <div className="player-header-club">

          <span className="player-header-club-name">FC GARDABANI</span>
        </div>

        <div className="player-header-actions">
          <LanguageSwitcher
            lang={lang}
            onLangChange={onLangChange}
            variant="light"
            compact
          />

          <button
            type="button"
            aria-label={notificationsAria}
            className="player-icon-btn"
          >
            <span className="material-symbols-outlined">notifications</span>
            {hasNotification && <span className="player-notify-dot" aria-hidden="true" />}
          </button>

          <button
            type="button"
            aria-label={logoutAria}
            onClick={onLogout}
            className="player-icon-btn"
          >
            <span className="material-symbols-outlined">logout</span>
          </button>
        </div>
      </div>

      <div className="player-header-left">
        <div className="player-avatar">
          <img src={pp} alt={fullName} />
        </div>
        <div className="player-header-info">
          <h1 className="player-name">{fullName}</h1>
          <p className="player-meta">{subtitle}</p>
        </div>
      </div>
    </header>
  )
}

export default PlayerHeader
