import './TrainerNav.css'

function getInitials(name) {
  return name
    .split(' ')
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase()
}

function TrainerNav({
  navItems,
  activeTab,
  onTabChange,
  trainerName,
  teamAgeGroup,
  t,
  onLogout,
}) {
  return (
    <aside className="trainer-sidebar">
      <div className="trainer-sidebar-brand">

        <div>
          <p className="trainer-sidebar-title">FK Gardabani</p>
          <p className="trainer-sidebar-sub">{t.panelSubtitle}</p>
        </div>
      </div>

      <nav className="trainer-nav" aria-label="Trainer naviqasiyası">
        {navItems.map((item) => {
          const isActive = activeTab === item.id
          const label =
            item.id === 'team' ? `${t.nav.team} (${teamAgeGroup})` : t.nav[item.id]
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onTabChange(item.id)}
              className={`trainer-nav-item ${isActive ? 'trainer-nav-item--active' : ''}`}
            >
              <span className="material-symbols-outlined trainer-nav-icon" aria-hidden="true">
                {item.icon}
              </span>
              <span className="trainer-nav-label">{label}</span>
            </button>
          )
        })}
      </nav>


    </aside>
  )
}

export default TrainerNav
