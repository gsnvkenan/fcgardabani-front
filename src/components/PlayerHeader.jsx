import { useEffect, useRef, useState } from 'react'
import pp from '../assets/pp.jpg'
import LanguageSwitcher from './LanguageSwitcher'
import './PlayerHeader.css'

  function PlayerHeader({
    fullName,
    subtitle,
    phone,
    email,
    lang,
    onLangChange,
    onOpenProfile,
    onLogout,
    profileLabel = 'Profil ayarları',
    logoutLabel = 'Çıxış et',
  }) {
    const [isMenuOpen, setIsMenuOpen] = useState(false)
    const menuRef = useRef(null)

    useEffect(() => {
      const handleClickOutside = (event) => {
        if (menuRef.current && !menuRef.current.contains(event.target)) {
          setIsMenuOpen(false)
        }
      }

      const handleKeyDown = (event) => {
        if (event.key === 'Escape') {
          setIsMenuOpen(false)
        }
      }

      document.addEventListener('mousedown', handleClickOutside)
      document.addEventListener('keydown', handleKeyDown)
      return () => {
        document.removeEventListener('mousedown', handleClickOutside)
        document.removeEventListener('keydown', handleKeyDown)
      }
    }, [])

    return (
      <header className="player-header">
            <div className="player-header-left" ref={menuRef}>
              <button
                type="button"
                className="player-avatar"
                onClick={() => setIsMenuOpen((prev) => !prev)}
                aria-haspopup="menu"
                aria-expanded={isMenuOpen}
                aria-label={fullName}
              >
                <img src={pp} alt={fullName} />
          </button>

          <div className="player-header-info">
            <h1 className="player-name">{fullName}</h1>
            <p className="player-meta">{subtitle}</p>
          </div>

          {isMenuOpen && (
            <div className="player-profile-menu" role="menu">
              <div className="player-profile-menu-head">
                <p className="player-profile-menu-name">{fullName}</p>
                <p className="player-profile-menu-sub">{subtitle}</p>
                {(email || phone) && (
                  <div className="player-profile-menu-details">
                    {email && <span>{email}</span>}
                    {phone && <span>{phone}</span>}
                  </div>
                )}
              </div>

              {onOpenProfile && (
                <button
                  type="button"
                  role="menuitem"
                  className="player-profile-menu-item"
                  onClick={() => {
                    setIsMenuOpen(false)
                    onOpenProfile()
                  }}
                >
                  <span className="material-symbols-outlined" aria-hidden="true">
                    manage_accounts
                  </span>
                  <span>{profileLabel}</span>
                </button>
              )}

              {onLogout && (
                <button
                  type="button"
                  role="menuitem"
                  className="player-profile-menu-item player-profile-menu-item--danger"
                  onClick={() => {
                    setIsMenuOpen(false)
                    onLogout()
                  }}
                >
                  <span className="material-symbols-outlined" aria-hidden="true">
                    logout
                  </span>
                  <span>{logoutLabel}</span>
                </button>
              )}
            </div>
          )}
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
