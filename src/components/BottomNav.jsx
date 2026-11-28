import './BottomNav.css'

function BottomNav({ tabs, activeTab, onTabChange, labels, ariaLabel = 'Mobil naviqasiya' }) {
  return (
    <nav className="player-bottom-nav" aria-label={ariaLabel}>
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
              className={`material-symbols-outlined player-nav-icon ${
                isActive ? 'player-nav-icon--filled' : ''
              }`}
              aria-hidden="true"
            >
              {tab.icon}
            </span>
            <span className="player-nav-label">{labels[tab.id]}</span>
          </button>
        )
      })}
    </nav>
  )
}

export default BottomNav
