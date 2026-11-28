import './BottomNav.css'

function BottomNav({ tabs, activeTab, onTabChange, labels, ariaLabel = 'Mobil naviqasiya' }) {
  return (
    <nav className="player-bottom-nav" aria-label={ariaLabel}>
      <div className="player-sidebar-brand">

        <div className="player-sidebar-brand-text">
          <p className="player-sidebar-title">FK Gardabani</p>
          <p className="player-sidebar-sub">Futbol Akademiyası</p>
        </div>
      </div>

      <div className="player-nav-items">
        {tabs.map((tab) => {
          const isActive = activeTab === tab.id
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => onTabChange(tab.id)}
              className={`player-nav-item ${isActive ? 'player-nav-item--active' : ''}`}
            >
              <span
                className={`material-symbols-outlined player-nav-icon ${isActive ? 'player-nav-icon--filled' : ''
                  }`}
                aria-hidden="true"
              >
                {tab.icon}
              </span>
              <span className="player-nav-label">{labels[tab.id]}</span>
            </button>
          )
        })}
      </div>

      <div className="player-sidebar-footer">
        <span className="player-sidebar-season-dot" aria-hidden="true" />
        <span className="player-sidebar-season">2026 – 2027</span>
      </div>
    </nav>
  )
}

export default BottomNav
