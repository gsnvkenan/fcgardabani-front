import { useMemo, useState } from 'react'
import {
  equipment,
  equipment_assignments,
  getTrainerName,
  invoices as initialInvoices,
  matches,
  match_squad,
  payments as initialPayments,
  players,
  teams,
  trainings,
  training_attendance,
} from '../demodb/demoData'
import BottomNav from '../components/BottomNav'
import EventDetailModal from '../components/EventDetailModal'
import { KitBadges } from '../components/KitBadges'
import PlayerHeader from '../components/PlayerHeader'
import { PLAYER_HOME_COPY } from '../lang'
import PlayerAttendance from './PlayerAttendance'
import './PlayerHome.css'
import PlayerPayments from './PlayerPayments'
import PlayerProfile from './PlayerProfile'
import PlayerSchedule from './PlayerSchedule'

const TABS = [
  { id: 'home', icon: 'home' },
  { id: 'schedule', icon: 'calendar_month' },
  { id: 'payments', icon: 'payments' },
  { id: 'attendance', icon: 'fact_check' },
  { id: 'profile', icon: 'person' },
]

function formatShortDate(iso) {
  const d = new Date(iso)
  const day = String(d.getDate()).padStart(2, '0')
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const year = d.getFullYear()
  return `${day}/${month}/${year}`
}

function formatTimeRange(startIso, endIso) {
  const start = new Date(startIso).toLocaleTimeString('az-AZ', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })
  if (!endIso) return start
  const end = new Date(endIso).toLocaleTimeString('az-AZ', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: false,
  })
  return `${start} – ${end}`
}

function PlayerHome({ userId = 6, lang = 'az', onLangChange, onLogout }) {
  const [activeTab, setActiveTab] = useState('home')
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [invoiceList, setInvoiceList] = useState(initialInvoices)
  const [paymentList, setPaymentList] = useState(initialPayments)

  const t = PLAYER_HOME_COPY[lang] || PLAYER_HOME_COPY.az

  // Demo futbolçu (demoData.js: giriş yapan userId-yə uyğun oyunçu)
  const player = useMemo(
    () => players.find((p) => p.user_id === userId) || players.find((p) => p.user_id === 6) || players[0],
    [userId]
  )
  const team = useMemo(
    () => teams.find((tm) => tm.id === player.team_id),
    [player.team_id]
  )
  const trainerName = useMemo(
    () => (team ? getTrainerName(team.trainer_id) : ''),
    [team]
  )

  const teamTrainings = useMemo(
    () => trainings.filter((tr) => tr.team_id === player.team_id),
    [player.team_id]
  )
  const teamMatches = useMemo(
    () => matches.filter((m) => m.team_id === player.team_id),
    [player.team_id]
  )

  const nextTraining = useMemo(() => {
    const scheduled = teamTrainings
      .filter((tr) => tr.status === 'scheduled')
      .sort((a, b) => new Date(a.start_time) - new Date(b.start_time))
    return scheduled[0] || teamTrainings[0] || null
  }, [teamTrainings])

  const nextMatch = useMemo(() => {
    const scheduled = teamMatches
      .filter((m) => m.status === 'scheduled')
      .sort((a, b) => new Date(a.match_time) - new Date(b.match_time))
    return scheduled[0] || teamMatches[teamMatches.length - 1] || null
  }, [teamMatches])

  const playerInvoices = useMemo(
    () =>
      invoiceList
        .filter((inv) => inv.player_id === player.id)
        .sort((a, b) => new Date(b.period) - new Date(a.period)),
    [invoiceList, player.id]
  )

  const playerPayments = useMemo(
    () =>
      paymentList
        .filter((pay) => pay.player_id === player.id)
        .sort((a, b) => new Date(b.paid_at) - new Date(a.paid_at)),
    [paymentList, player.id]
  )

  const overdueInvoices = playerInvoices.filter((inv) => inv.status !== 'paid')
  const currentDebt = overdueInvoices.reduce((sum, inv) => sum + inv.amount, 0)

  const trainingRecords = useMemo(
    () =>
      training_attendance
        .filter((a) => a.player_id === player.id)
        .map((a) => ({
          ...a,
          training: trainings.find((tr) => tr.id === a.training_id),
        }))
        .filter((a) => Boolean(a.training)),
    [player.id]
  )

  const matchRecords = useMemo(
    () =>
      match_squad
        .filter((ms) => ms.player_id === player.id)
        .map((ms) => ({
          ...ms,
          match: matches.find((m) => m.id === ms.match_id),
        }))
        .filter((ms) => Boolean(ms.match)),
    [player.id]
  )

  const equipmentItems = useMemo(
    () =>
      equipment_assignments
        .filter((ea) => ea.player_id === player.id)
        .map((ea) => ({
          ...ea,
          equipment: equipment.find((eq) => eq.id === ea.equipment_id),
        })),
    [player.id]
  )

  const handlePayInvoice = (invoiceId) => {
    const target = invoiceList.find((inv) => inv.id === invoiceId)
    if (!target || target.status === 'paid') return

    setInvoiceList((prev) =>
      prev.map((inv) => (inv.id === invoiceId ? { ...inv, status: 'paid' } : inv))
    )
    setPaymentList((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        player_id: player.id,
        invoice_id: invoiceId,
        recorded_by: player.user_id,
        handover_id: null,
        method: 'online',
        status: 'confirmed',
        amount: target.amount,
        receipt_no: `R-2026-00${prev.length + 1}`,
        paid_at: new Date().toISOString(),
      },
    ])
  }

  const homeTimelineItems = useMemo(() => {
    const items = []
    if (nextTraining) {
      items.push({
        id: `home-t-${nextTraining.id}`,
        kind: 'training',
        sortTime: new Date(nextTraining.start_time).getTime(),
        title: t.trainingTitle,
        date: formatShortDate(nextTraining.start_time),
        time: formatTimeRange(nextTraining.start_time, nextTraining.end_time),
        location: nextTraining.location,
        status: nextTraining.status,
        badge: t.statusMap[nextTraining.status] || nextTraining.status,
        jerseyColor: nextTraining.jersey_color,
        jerseyHex: nextTraining.jersey_hex,
        shortsColor: nextTraining.shorts_color,
        shortsHex: nextTraining.shorts_hex,
        trainerNote: nextTraining.trainer_note,
      })
    }
    if (nextMatch) {
      items.push({
        id: `home-m-${nextMatch.id}`,
        kind: 'match',
        sortTime: new Date(nextMatch.match_time).getTime(),
        title: `${team?.name} vs ${nextMatch.opponent}`,
        date: formatShortDate(nextMatch.match_time),
        time: formatTimeRange(nextMatch.match_time),
        location: nextMatch.location,
        status: nextMatch.status,
        badge: t.matchTypeMap[nextMatch.type] || nextMatch.type,
        jerseyColor: nextMatch.jersey_color,
        jerseyHex: nextMatch.jersey_hex,
        shortsColor: nextMatch.shorts_color,
        shortsHex: nextMatch.shorts_hex,
        trainerNote: nextMatch.trainer_note,
      })
    }

    const upcoming = items
      .filter((i) => i.status === 'scheduled')
      .sort((a, b) => a.sortTime - b.sortTime)
    const past = items
      .filter((i) => i.status !== 'scheduled')
      .sort((a, b) => b.sortTime - a.sortTime)

    const nearestId = upcoming[0]?.id

    return [...upcoming, ...past].map((item, idx) => ({
      ...item,
      isNearest: item.id === nearestId,
      isLastUpcoming: item.status === 'scheduled' && idx === upcoming.length - 1,
    }))
  }, [nextTraining, nextMatch, team?.name, t])

  return (
    <div className="player-home">
      <PlayerHeader
        fullName={player.full_name}
        subtitle={team?.name || ''}
        phone={player.phone || player.parent_phone}
        lang={lang}
        onLangChange={onLangChange}
        onOpenProfile={() => setActiveTab('profile')}
        onLogout={onLogout}
        profileLabel={t.profileMenu.settings}
        logoutLabel={t.profileMenu.logout}
      />

      {/* Main Content */}
      <main className="player-main">
        <div key={activeTab} className="view-tab-anim">
        {activeTab === 'home' && (
          <>
            {/* Debt / Subscription Card */}
            <section
              className={`player-debt-card ${currentDebt === 0 ? 'player-debt-card--paid' : ''
                }`}
            >
              <div className="player-debt-top">
                <div>
                  <p className="player-debt-period">{t.debtPeriod}</p>
                  <h2 className="player-debt-amount">
                    {currentDebt > 0 ? t.debtAmount(currentDebt) : t.noDebtTitle}
                  </h2>
                </div>
                <span className="player-debt-badge">
                  {currentDebt > 0 ? t.unpaidBadge : t.paidBadge}
                </span>
              </div>

              {currentDebt > 0 && overdueInvoices[0] && (
                <button
                  type="button"
                  className="player-pay-btn"
                  onClick={() => handlePayInvoice(overdueInvoices[0].id)}
                >
                  <span className="material-symbols-outlined" aria-hidden="true">
                    credit_card
                  </span>
                  <span>{t.payOnline}</span>
                </button>
              )}
            </section>

            {/* Növbəti məşq & Növbəti oyun timeline */}
            <div className="psched-timeline">
              {homeTimelineItems.map((item) => (
                <div
                  key={item.id}
                  className={`psched-timeline-row ${
                    item.status !== 'scheduled' ? 'psched-timeline-row--past' : ''
                  } ${item.isLastUpcoming ? 'psched-timeline-row--last-upcoming' : ''}`}
                >
                  <div className="psched-timeline-rail" aria-hidden="true">
                    <span className="psched-timeline-date">{item.date}</span>
                    <span
                      className={`psched-timeline-dot ${
                        item.kind === 'match'
                          ? 'psched-timeline-dot--match'
                          : 'psched-timeline-dot--training'
                      } ${item.isNearest ? 'psched-timeline-dot--nearest' : ''}`}
                    />
                  </div>

                  <section
                    role="button"
                    tabIndex={0}
                    onClick={() => setSelectedEvent(item)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setSelectedEvent(item)
                      }
                    }}
                    className={`player-info-card player-info-card--clickable psched-timeline-card ${
                      item.status !== 'scheduled'
                        ? 'psched-card--past'
                        : item.kind === 'match'
                        ? 'player-info-card--match'
                        : 'player-info-card--training'
                    } ${item.isNearest ? 'psched-card--nearest' : ''}`}
                  >
                    <div className="player-info-header">
                      <span className="player-info-type">
                        <span
                          className={`material-symbols-outlined ${
                            item.kind === 'match' ? 'player-icon-primary' : 'player-icon-success'
                          }`}
                          aria-hidden="true"
                        >
                          {item.kind === 'match' ? 'sports_soccer' : 'fitness_center'}
                        </span>
                        <span>{item.kind === 'match' ? t.nextMatch : t.nextTraining}</span>
                      </span>
                      <div className="player-info-chips">
                        {item.isNearest && (
                          <span
                            className={`player-chip ${
                              item.kind === 'match'
                                ? 'psched-nearest--match'
                                : 'psched-nearest--training'
                            }`}
                          >
                            {t.schedule.nearest}
                          </span>
                        )}
                        {item.kind === 'match' && (
                          <span className="player-chip player-chip--primary">{item.badge}</span>
                        )}
                        {!item.isNearest && (
                          <span
                            className={`player-chip ${
                              item.status === 'cancelled'
                                ? 'psched-chip--cancelled'
                                : item.status === 'scheduled'
                                ? 'player-chip--scheduled'
                                : 'player-chip--neutral'
                            }`}
                          >
                            {t.statusMap[item.status] || item.status}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="player-info-content">
                      <div className="player-info-body">
                        <h3 className="player-info-title">{item.title}</h3>
                        <div className="player-info-meta">
                          <span className="player-meta-item">
                            <span className="material-symbols-outlined" aria-hidden="true">
                              calendar_today
                            </span>
                            <span>{item.date}</span>
                          </span>
                          <span className="player-meta-item">
                            <span className="material-symbols-outlined" aria-hidden="true">
                              schedule
                            </span>
                            <span>{item.time}</span>
                          </span>
                          <span className="player-meta-item">
                            <span className="material-symbols-outlined" aria-hidden="true">
                              {item.kind === 'match' ? 'stadium' : 'location_on'}
                            </span>
                            <span>{item.location}</span>
                          </span>
                        </div>
                      </div>
                      <KitBadges
                        jerseyColor={item.jerseyColor}
                        jerseyHex={item.jerseyHex}
                        shortsColor={item.shortsColor}
                        shortsHex={item.shortsHex}
                        jerseyLabel={t.jerseyLabel}
                        shortsLabel={t.shortsLabel}
                      />
                    </div>
                  </section>
                </div>
              ))}
            </div>
          </>
        )}

        {activeTab === 'schedule' && (
          <PlayerSchedule
            trainings={teamTrainings}
            matches={teamMatches}
            teamName={team?.name || ''}
            t={t}
          />
        )}

        {activeTab === 'payments' && (
          <PlayerPayments
            invoices={playerInvoices}
            payments={playerPayments}
            onPayInvoice={handlePayInvoice}
            t={t}
          />
        )}

        {activeTab === 'attendance' && (
          <PlayerAttendance
            trainingRecords={trainingRecords}
            matchRecords={matchRecords}
            teamName={team?.name || ''}
            t={t}
          />
        )}

        {activeTab === 'profile' && (
          <PlayerProfile
            player={player}
            team={team}
            trainerName={trainerName}
            equipmentItems={equipmentItems}
            onLogout={onLogout}
            t={t}
          />
        )}
        </div>
      </main>

      <BottomNav
        tabs={TABS}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        labels={t.tabs}
      />

      <EventDetailModal
        item={selectedEvent}
        t={t}
        onClose={() => setSelectedEvent(null)}
      />
    </div>
  )
}

export default PlayerHome
