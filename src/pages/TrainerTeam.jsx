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
  matches = [],
  invoices = [],
  equipment = [],
  assignments = [],
  onTogglePlayerStatus,
  t,
}) {
  const [selectedPlayerId, setSelectedPlayerId] = useState(null)
  const [activeStatTab, setActiveStatTab] = useState(null)
  const [confirmAction, setConfirmAction] = useState(null) // 'pause' | 'activate' | null

  const selectedPlayer = players.find((p) => p.id === selectedPlayerId) || null

  useEffect(() => {
    if (!selectedPlayerId) return
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        if (confirmAction) {
          setConfirmAction(null)
        } else {
          setSelectedPlayerId(null)
        }
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [selectedPlayerId, confirmAction])

  const eqMap = new Map(equipment.map((e) => [e.id, e]))
  const matchMap = new Map(matches.map((m) => [m.id, m]))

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

  const selectedStats = selectedPlayer ? getPlayerStats(selectedPlayer.id) : null

  const selectedGoalMatches = selectedPlayer
    ? matchSquad
        .filter((ms) => ms.player_id === selectedPlayer.id && (ms.goals || 0) > 0)
        .map((ms) => ({ ...ms, match: matchMap.get(ms.match_id) }))
        .filter((ms) => Boolean(ms.match))
        .sort((a, b) => new Date(b.match.match_time) - new Date(a.match.match_time))
    : []

  const selectedAssistMatches = selectedPlayer
    ? matchSquad
        .filter((ms) => ms.player_id === selectedPlayer.id && (ms.assists || 0) > 0)
        .map((ms) => ({ ...ms, match: matchMap.get(ms.match_id) }))
        .filter((ms) => Boolean(ms.match))
        .sort((a, b) => new Date(b.match.match_time) - new Date(a.match.match_time))
    : []

  const openPlayerModal = (player) => {
    setSelectedPlayerId(player.id)
    setActiveStatTab(null)
    setConfirmAction(null)
  }

  const getStatusMeta = (status) => {
    if (status === 'active') {
      return { cls: 'tbadge--success', label: t.team.statusActive }
    }
    if (status === 'paused') {
      return { cls: 'tbadge--neutral', label: t.team.statusPaused }
    }
    return { cls: 'tbadge--warning', label: t.team.statusInjured }
  }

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
                onClick={() => openPlayerModal(p)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    openPlayerModal(p)
                  }
                }}
              >
                <div className="tteam-card-top">
                  <div className="tteam-avatar">{getInitials(p.full_name)}</div>
                  <div className="tteam-name-wrap">
                    <h3 className="tteam-name">{p.full_name}</h3>
                    <span className={`tbadge ${getStatusMeta(p.status).cls}`}>
                      {getStatusMeta(p.status).label}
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
          onClick={() => setSelectedPlayerId(null)}
        >
          <div className="tteam-modal" onClick={(e) => e.stopPropagation()}>
            {activeStatTab ? (
              <div key={activeStatTab} className="tteam-modal-subview">
                <div className="tteam-modal-header">
                  <div className="tteam-modal-header-left">
                    <button
                      type="button"
                      className="tteam-modal-back"
                      onClick={() => setActiveStatTab(null)}
                      aria-label={t.schedule?.cancel || 'Geri'}
                    >
                      <span className="material-symbols-outlined" aria-hidden="true">
                        arrow_back
                      </span>
                    </button>
                    <div>
                      <h3 id="tteam-modal-title" className="tteam-name">
                        {activeStatTab === 'goals'
                          ? t.team.goalMatchesTitle
                          : t.team.assistMatchesTitle}
                      </h3>
                      <p className="tteam-modal-sub">{selectedPlayer.full_name}</p>
                    </div>
                  </div>
                  <button
                    type="button"
                    className="tteam-modal-close"
                    onClick={() => setSelectedPlayerId(null)}
                    aria-label={t.team.close}
                  >
                    <span className="material-symbols-outlined" aria-hidden="true">
                      close
                    </span>
                  </button>
                </div>

                {activeStatTab === 'goals' ? (
                  selectedGoalMatches.length === 0 ? (
                    <p className="tteam-modal-empty">{t.team.noGoalMatches}</p>
                  ) : (
                    <div className="tteam-modal-list">
                      {selectedGoalMatches.map((item) => (
                        <div key={`g-${item.id}`} className="tteam-modal-item">
                          <div>
                            <p className="tteam-modal-item-title">vs {item.match.opponent}</p>
                            <p className="tteam-modal-item-sub">
                              {formatDate(item.match.match_time)} · {item.match.location}
                            </p>
                          </div>
                          <span className="tbadge tbadge--danger">
                            +{item.goals} {t.team.goals}
                          </span>
                        </div>
                      ))}
                    </div>
                  )
                ) : selectedAssistMatches.length === 0 ? (
                  <p className="tteam-modal-empty">{t.team.noAssistMatches}</p>
                ) : (
                  <div className="tteam-modal-list">
                    {selectedAssistMatches.map((item) => (
                      <div key={`a-${item.id}`} className="tteam-modal-item">
                        <div>
                          <p className="tteam-modal-item-title">vs {item.match.opponent}</p>
                          <p className="tteam-modal-item-sub">
                            {formatDate(item.match.match_time)} · {item.match.location}
                          </p>
                        </div>
                        <span className="tbadge tteam-badge--assist">
                          +{item.assists} {t.team.assists}
                        </span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <>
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
                    onClick={() => setSelectedPlayerId(null)}
                    aria-label={t.team.close}
                  >
                    <span className="material-symbols-outlined" aria-hidden="true">
                      close
                    </span>
                  </button>
                </div>

                <div className="tteam-modal-status-bar">
                  <span className={`tbadge ${getStatusMeta(selectedPlayer.status).cls}`}>
                    {getStatusMeta(selectedPlayer.status).label}
                  </span>

                  {onTogglePlayerStatus && (
                    <button
                      type="button"
                      onClick={() =>
                        setConfirmAction(
                          selectedPlayer.status === 'active' ? 'pause' : 'activate'
                        )
                      }
                      className={`tteam-status-toggle-btn ${
                        selectedPlayer.status === 'active'
                          ? 'tteam-status-toggle-btn--pause'
                          : 'tteam-status-toggle-btn--activate'
                      }`}
                    >
                      <span className="material-symbols-outlined" aria-hidden="true">
                        {selectedPlayer.status === 'active' ? 'pause_circle' : 'play_circle'}
                      </span>
                      <span>
                        {selectedPlayer.status === 'active'
                          ? t.team.pausePlayer
                          : t.team.activatePlayer}
                      </span>
                    </button>
                  )}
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

                {selectedStats && (
                  <div className="tteam-modal-stats-row">
                    <button
                      type="button"
                      onClick={() => setActiveStatTab('goals')}
                      className="tteam-modal-stat-btn tteam-modal-stat-btn--goal"
                    >
                      <div className="tteam-modal-stat-head">
                        <span className="material-symbols-outlined" aria-hidden="true">
                          sports_soccer
                        </span>
                        <span>{t.team.goals}</span>
                      </div>
                      <div className="tteam-modal-stat-bottom">
                        <strong className="tteam-modal-stat-val">{selectedStats.goals}</strong>
                        <span className="material-symbols-outlined tteam-modal-stat-chevron" aria-hidden="true">
                          chevron_right
                        </span>
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveStatTab('assists')}
                      className="tteam-modal-stat-btn tteam-modal-stat-btn--assist"
                    >
                      <div className="tteam-modal-stat-head">
                        <span className="material-symbols-outlined" aria-hidden="true">
                          bolt
                        </span>
                        <span>{t.team.assists}</span>
                      </div>
                      <div className="tteam-modal-stat-bottom">
                        <strong className="tteam-modal-stat-val">{selectedStats.assists}</strong>
                        <span className="material-symbols-outlined tteam-modal-stat-chevron" aria-hidden="true">
                          chevron_right
                        </span>
                      </div>
                    </button>
                  </div>
                )}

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
              </>
            )}

            {confirmAction && (
              <div
                className="tteam-confirm-backdrop"
                role="alertdialog"
                aria-modal="true"
                aria-labelledby="tteam-confirm-title"
                onClick={() => setConfirmAction(null)}
              >
                <div className="tteam-confirm-box" onClick={(e) => e.stopPropagation()}>
                  <div
                    className={`tteam-confirm-icon ${
                      confirmAction === 'pause'
                        ? 'tteam-confirm-icon--pause'
                        : 'tteam-confirm-icon--activate'
                    }`}
                  >
                    <span className="material-symbols-outlined" aria-hidden="true">
                      {confirmAction === 'pause' ? 'pause_circle' : 'play_circle'}
                    </span>
                  </div>
                  <h4 id="tteam-confirm-title" className="tteam-confirm-title">
                    {confirmAction === 'pause'
                      ? t.team.confirmPauseTitle
                      : t.team.confirmActivateTitle}
                  </h4>
                  <p className="tteam-confirm-sub">{selectedPlayer.full_name}</p>
                  <div className="tteam-confirm-actions">
                    <button
                      type="button"
                      className="tbtn tbtn--secondary"
                      onClick={() => setConfirmAction(null)}
                    >
                      {t.team.confirmCancel}
                    </button>
                    <button
                      type="button"
                      className={`tbtn ${
                        confirmAction === 'pause' ? 'tbtn--primary' : 'tteam-confirm-yes--activate'
                      }`}
                      onClick={() => {
                        onTogglePlayerStatus?.(selectedPlayer.id)
                        setConfirmAction(null)
                      }}
                    >
                      {t.team.confirmYes}
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

export default TrainerTeam
