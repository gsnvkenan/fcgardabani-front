import { useEffect, useState } from 'react'
import { JerseyIcon, ShortsIcon } from '../components/KitBadges'
import './TrainerTeam.css'

function formatDate(dateStr) {
  const d = new Date(dateStr)
  const day = String(d.getDate()).padStart(2, '0')
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const year = d.getFullYear()
  return `${day}/${month}/${year}`
}

function getInitials(fullName) {
  return fullName
    .split(' ')
    .slice(0, 2)
    .map((w) => w[0])
    .join('')
    .toUpperCase()
}

function TrainerTeam({
  players,
  attendanceRecords = [],
  matchSquad = [],
  invoices = [],
  equipment = [],
  assignments = [],
  t,
}) {
  const [selectedPlayer, setSelectedPlayer] = useState(null)

  useEffect(() => {
    if (!selectedPlayer) return
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setSelectedPlayer(null)
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [selectedPlayer])

  const eqMap = new Map(equipment.map((e) => [e.id, e]))

  const getPlayerStats = (playerId) => {
    const tr = attendanceRecords.filter((a) => a.player_id === playerId)
    const ms = matchSquad.filter((m) => m.player_id === playerId)
    const totalEvents = tr.length + ms.length
    const presentEvents =
      tr.filter((a) => a.present).length + ms.filter((m) => m.attended).length
    const attendanceRate =
      totalEvents > 0 ? Math.round((presentEvents / totalEvents) * 100) : 100
    const goals = ms.reduce((sum, m) => sum + (m.goals || 0), 0)
    const assists = ms.reduce((sum, m) => sum + (m.assists || 0), 0)

    return { attendanceRate, goals, assists }
  }

  const selectedEquipment = selectedPlayer
    ? assignments
        .filter((a) => a.player_id === selectedPlayer.id)
        .map((a) => ({ ...a, equipment: eqMap.get(a.equipment_id) }))
    : []

  const selectedInvoices = selectedPlayer
    ? invoices
        .filter((inv) => inv.player_id === selectedPlayer.id)
        .sort((a, b) => new Date(b.period) - new Date(a.period))
    : []

  return (
    <div className="tteam">
      <div className="tteam-header">
        <h2 className="tpage-title">{t.team.title}</h2>
        <span className="tpage-count">{players.length}</span>
      </div>

      {players.length === 0 ? (
        <div className="tpage-empty">{t.team.empty}</div>
      ) : (
        <div className="tteam-grid">
          {players.map((p) => {
            const stats = getPlayerStats(p.id)
            return (
              <article
                key={p.id}
                role="button"
                tabIndex={0}
                className="tteam-card tteam-card--clickable"
                onClick={() => setSelectedPlayer(p)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    setSelectedPlayer(p)
                  }
                }}
              >
                <div className="tteam-card-top">
                  <div className="tteam-avatar">{getInitials(p.full_name)}</div>
                  <div className="tteam-name-wrap">
                    <h3 className="tteam-name">{p.full_name}</h3>
                    <span
                      className={`tbadge ${
                        p.status === 'active' ? 'tbadge--success' : 'tbadge--warning'
                      }`}
                    >
                      {p.status === 'active' ? t.team.statusActive : t.team.statusInjured}
                    </span>
                  </div>
                </div>

                <div className="tteam-stats-grid">
                  <div className="tteam-stat-box">
                    <span className="tteam-stat-val">{stats.attendanceRate}%</span>
                    <span className="tteam-stat-label">{t.team.attendanceRate}</span>
                  </div>
                  <div className="tteam-stat-box">
                    <span className="tteam-stat-val tteam-stat-val--goal">
                      {stats.goals}
                    </span>
                    <span className="tteam-stat-label">{t.team.goals}</span>
                  </div>
                  <div className="tteam-stat-box">
                    <span className="tteam-stat-val tteam-stat-val--assist">
                      {stats.assists}
                    </span>
                    <span className="tteam-stat-label">{t.team.assists}</span>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      )}

      {selectedPlayer && (
        <div
          className="tteam-modal-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby="tteam-modal-title"
          onClick={() => setSelectedPlayer(null)}
        >
          <div className="tteam-modal" onClick={(e) => e.stopPropagation()}>
            <div className="tteam-modal-header">
              <div className="tteam-card-top">
                <div className="tteam-avatar">{getInitials(selectedPlayer.full_name)}</div>
                <div>
                  <h3 id="tteam-modal-title" className="tteam-name">
                    {selectedPlayer.full_name}
                  </h3>
                  <p className="tteam-modal-sub">{t.team.personalDetails}</p>
                </div>
              </div>
              <button
                type="button"
                className="tteam-modal-close"
                onClick={() => setSelectedPlayer(null)}
                aria-label={t.team.close}
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <div className="tteam-meta">
              <div className="tteam-meta-row">
                <span className="tteam-meta-label">{t.team.birthDate}</span>
                <span className="tteam-meta-val">
                  {formatDate(selectedPlayer.birth_date)}
                </span>
              </div>
              <div className="tteam-meta-row">
                <span className="tteam-meta-label">{t.team.phone}</span>
                <span className="tteam-meta-val">{selectedPlayer.phone || '—'}</span>
              </div>
              <div className="tteam-meta-row">
                <span className="tteam-meta-label">{t.team.parent}</span>
                <span className="tteam-meta-val">{selectedPlayer.parent_name}</span>
              </div>
              <div className="tteam-meta-row">
                <span className="tteam-meta-label">{t.team.parentPhone}</span>
                <span className="tteam-meta-val">{selectedPlayer.parent_phone}</span>
              </div>
              <div className="tteam-meta-row">
                <span className="tteam-meta-label">{t.team.registeredAt}</span>
                <span className="tteam-meta-val">
                  {formatDate(selectedPlayer.registered_at)}
                </span>
              </div>
            </div>

            <div className="tteam-modal-section">
              <h4 className="tteam-modal-section-title">{t.team.equipmentTitle}</h4>
              {selectedEquipment.length === 0 ? (
                <p className="tteam-modal-empty">{t.team.noEquipment}</p>
              ) : (
                <div className="tteam-modal-list">
                  {selectedEquipment.map((item) => {
                    const eq = item.equipment
                    const isShorts = eq?.name?.toLowerCase().includes('şort')
                    const isJersey = eq?.category === 'forma' && !isShorts
                    return (
                      <div key={item.id} className="tteam-modal-item">
                        <div className="tteam-modal-item-left">
                          {isJersey && <JerseyIcon color={eq?.color_hex || '#A61B1B'} />}
                          {isShorts && <ShortsIcon color={eq?.color_hex || '#1B1F24'} />}
                          <div>
                            <p className="tteam-modal-item-title">
                              {eq?.name} ({eq?.size}
                              {eq?.color ? ` · ${eq.color}` : ''})
                            </p>
                            <p className="tteam-modal-item-sub">
                              {formatDate(item.issued_at)}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`tbadge ${
                            item.status === 'issued' ? 'tbadge--success' : 'tbadge--neutral'
                          }`}
                        >
                          {item.status === 'issued' ? t.equipment.issued : t.equipment.returned}
                        </span>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>

            <div className="tteam-modal-section">
              <h4 className="tteam-modal-section-title">{t.team.paymentsTitle}</h4>
              {selectedInvoices.length === 0 ? (
                <p className="tteam-modal-empty">{t.team.noPayments}</p>
              ) : (
                <div className="tteam-modal-list">
                  {selectedInvoices.map((inv) => {
                    const isPaid = inv.status === 'paid'
                    return (
                      <div key={inv.id} className="tteam-modal-item">
                        <div>
                          <p className="tteam-modal-item-title">{formatDate(inv.period)}</p>
                          <p className="tteam-modal-item-sub">
                            {t.payments.dueDate}: {formatDate(inv.due_date)}
                          </p>
                        </div>
                        <div className="tteam-modal-pay-right">
                          <span className="tteam-modal-amount">{inv.amount} ₾</span>
                          <span
                            className={`tbadge ${
                              isPaid ? 'tbadge--success' : 'tbadge--danger'
                            }`}
                          >
                            {isPaid ? t.payments.paid : t.payments.overdue}
                          </span>
                        </div>
                      </div>
                    )
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default TrainerTeam
