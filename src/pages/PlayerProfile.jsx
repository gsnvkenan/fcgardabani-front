import { JerseyIcon, ShortsIcon } from '../components/KitBadges'
import './PlayerProfile.css'

function formatDate(dateStr) {
  const d = new Date(dateStr)
  const day = String(d.getDate()).padStart(2, '0')
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const year = d.getFullYear()
  return `${day}/${month}/${year}`
}

function PlayerProfile({ player, team, trainerName, equipmentItems, onLogout, t }) {
  return (
    <div className="pprof">
      <h2 className="pprof-title">{t.profile.title}</h2>

      <div className="pprof-grid">
        <section className="pprof-card">
        <div className="pprof-card-header">
          <h3 className="pprof-section-title">{t.profile.personalInfo}</h3>
          <span
            className={`pprof-status-chip ${
              player.status === 'active' ? 'pprof-status-chip--active' : 'pprof-status-chip--injured'
            }`}
          >
            {t.statusMap[player.status] || player.status}
          </span>
        </div>

        <div className="pprof-rows">
          <div className="pprof-row">
            <span className="pprof-row-label">{t.profile.team}</span>
            <span className="pprof-row-val">{team?.name}</span>
          </div>
          <div className="pprof-row">
            <span className="pprof-row-label">{t.profile.trainer}</span>
            <span className="pprof-row-val">{trainerName}</span>
          </div>
          <div className="pprof-row">
            <span className="pprof-row-label">{t.profile.birthDate}</span>
            <span className="pprof-row-val">{formatDate(player.birth_date)}</span>
          </div>
          <div className="pprof-row">
            <span className="pprof-row-label">{t.profile.phone}</span>
            <span className="pprof-row-val">{player.phone || '—'}</span>
          </div>
          <div className="pprof-row">
            <span className="pprof-row-label">{t.profile.parent}</span>
            <span className="pprof-row-val">{player.parent_name}</span>
          </div>
          <div className="pprof-row">
            <span className="pprof-row-label">{t.profile.parentPhone}</span>
            <span className="pprof-row-val">{player.parent_phone}</span>
          </div>
          <div className="pprof-row">
            <span className="pprof-row-label">{t.profile.registeredAt}</span>
            <span className="pprof-row-val">{formatDate(player.registered_at)}</span>
          </div>
        </div>
      </section>

        <section className="pprof-card">
        <h3 className="pprof-section-title">{t.profile.equipmentTitle}</h3>
        {equipmentItems.length === 0 ? (
          <p className="pprof-empty">{t.profile.noEquipment}</p>
        ) : (
          <div className="pprof-eq-list">
            {equipmentItems.map((item) => {
              const eq = item.equipment
              const isShorts = eq?.name?.toLowerCase().includes('şort')
              const isJersey = eq?.category === 'forma' && !isShorts
              return (
                <div key={item.id} className="pprof-eq-item">
                  <div className="pprof-eq-left">
                    {isJersey && <JerseyIcon color={eq?.color_hex || '#D62828'} />}
                    {isShorts && <ShortsIcon color={eq?.color_hex || '#1B1F24'} />}
                    <div>
                      <p className="pprof-eq-name">
                        {eq?.name} ({t.profile.size}: {eq?.size}
                        {eq?.color ? ` · ${t.profile.color}: ${eq.color}` : ''})
                      </p>
                      <p className="pprof-eq-sub">
                        {t.profile.qty}: {item.quantity} · {t.profile.issuedAt}:{' '}
                        {formatDate(item.issued_at)}
                      </p>
                    </div>
                  </div>
                  <span className="pprof-eq-badge">
                    {t.statusMap[item.status] || item.status}
                  </span>
                </div>
              )
            })}
          </div>
        )}
        </section>
      </div>

      <button type="button" className="pprof-logout-btn" onClick={onLogout}>
        <span className="material-symbols-outlined" aria-hidden="true">
          logout
        </span>
        <span>{t.profile.logout}</span>
      </button>
    </div>
  )
}

export default PlayerProfile
