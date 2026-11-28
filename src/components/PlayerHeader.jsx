import LanguageSwitcher from './LanguageSwitcher'
import './PlayerHeader.css'
import pp from '../assets/pp.jpg'

function getInitials(fullName) {
  return fullName
    .split(' ')
    .slice(0, 2)
    .map((part) => part[0])
    .join('')
    .toUpperCase()
}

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
      <div className="player-header-left">
        <div className="player-avatar">
          <img src={pp} className='w-20 h-20 rounded-full object-cover' alt=""
            style={{ width: "45px", height: "45px" }}
          />
          {/*getInitials(fullName)*/}</div>
        <div>
          <h1 className="player-name">{fullName}</h1>
          <p className="player-meta">{subtitle}</p>
        </div>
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
    </header>
  )
}

export default PlayerHeader
