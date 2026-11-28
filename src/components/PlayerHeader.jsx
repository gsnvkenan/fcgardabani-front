import pp from '../assets/pp.jpg'
import LanguageSwitcher from './LanguageSwitcher'
import './PlayerHeader.css'

function PlayerHeader({ fullName, subtitle, lang, onLangChange }) {
  return (
    <header className="player-header">
      <div className="player-header-left">
        <div className="player-avatar">
          <img src={pp} alt={fullName} />
        </div>
        <div className="player-header-info">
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
      </div>
    </header>
  )
}

export default PlayerHeader
