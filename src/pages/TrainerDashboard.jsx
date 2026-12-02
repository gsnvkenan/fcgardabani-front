import { useMemo, useState } from 'react'
import PlayerHeader from '../components/PlayerHeader'
import TrainerNav from '../components/TrainerNav'
import {
  cash_handovers,
  equipment as initialEquipment,
  equipment_assignments as initialAssignments,
  invoices as initialInvoices,
  matches as initialMatches,
  match_squad,
  players as allPlayers,
  teams,
  trainers,
  trainings as initialTrainings,
  training_attendance as initialAttendance,
} from '../demodb/demoData'
import { TRAINER_COPY } from '../lang'
import TrainerAttendance from './TrainerAttendance'
import './TrainerDashboard.css'
import TrainerEquipment from './TrainerEquipment'
import TrainerPayments from './TrainerPayments'
import TrainerSchedule from './TrainerSchedule'
import TrainerTeam from './TrainerTeam'

const NAV_ITEMS = [
  { id: 'dashboard', icon: 'dashboard' },
  { id: 'team', icon: 'groups' },
  { id: 'schedule', icon: 'calendar_month' },
  { id: 'attendance', icon: 'fact_check' },
  { id: 'payments', icon: 'payments' },
  { id: 'equipment', icon: 'inventory_2' },
]

function getInitials(name) {
  return name
    .split(' ')
    .slice(0, 2)
    .map((p) => p[0])
    .join('')
    .toUpperCase()
}

function formatDate(iso) {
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

function TrainerDashboard({ userId = 2, lang = 'az', onLangChange, onLogout }) {
  const [activeTab, setActiveTab] = useState('dashboard')
  const [trainingList, setTrainingList] = useState(initialTrainings)
  const [matchList, setMatchList] = useState(initialMatches)
  const [attendanceList, setAttendanceList] = useState(initialAttendance)
  const [invoiceList, setInvoiceList] = useState(initialInvoices)
  const [handoverList, setHandoverList] = useState(cash_handovers)
  const [cashInHand, setCashInHand] = useState(0)
  const [equipmentList, setEquipmentList] = useState(initialEquipment)
  const [assignmentList, setAssignmentList] = useState(initialAssignments)

  const t = TRAINER_COPY[lang] || TRAINER_COPY.az

  const trainer = useMemo(
    () => trainers.find((tr) => tr.user_id === userId) || trainers[0],
    [userId]
  )

  const team = useMemo(
    () => teams.find((tm) => tm.trainer_id === trainer.id) || teams[0],
    [trainer.id]
  )

  const teamPlayers = useMemo(
    () => allPlayers.filter((p) => p.team_id === team.id),
    [team.id]
  )

  const filteredPlayers = teamPlayers

  const teamTrainings = useMemo(
    () => trainingList.filter((tr) => tr.team_id === team.id),
    [trainingList, team.id]
  )

  const teamMatches = useMemo(
    () => matchList.filter((m) => m.team_id === team.id),
    [matchList, team.id]
  )

  const teamInvoices = useMemo(
    () => invoiceList.filter((inv) => inv.team_id === team.id),
    [invoiceList, team.id]
  )

  const teamHandovers = useMemo(
    () =>
      handoverList
        .filter((h) => h.trainer_id === trainer.id)
        .sort((a, b) => new Date(b.handed_at) - new Date(a.handed_at)),
    [handoverList, trainer.id]
  )

  const teamAssignments = useMemo(() => {
    const ids = new Set(teamPlayers.map((p) => p.id))
    return assignmentList.filter((a) => ids.has(a.player_id))
  }, [assignmentList, teamPlayers])

  const nextTraining = useMemo(() => {
    const upcoming = teamTrainings
      .filter((tr) => tr.status === 'scheduled')
      .sort((a, b) => new Date(a.start_time) - new Date(b.start_time))
    return upcoming[0] || teamTrainings[0] || null
  }, [teamTrainings])

  const nextMatch = useMemo(() => {
    const upcoming = teamMatches
      .filter((m) => m.status === 'scheduled')
      .sort((a, b) => new Date(a.match_time) - new Date(b.match_time))
    return upcoming[0] || teamMatches[0] || null
  }, [teamMatches])

  const overdueInvoices = useMemo(
    () => teamInvoices.filter((inv) => inv.status !== 'paid'),
    [teamInvoices]
  )

  const overdueTotal = useMemo(
    () => overdueInvoices.reduce((sum, inv) => sum + inv.amount, 0),
    [overdueInvoices]
  )

  const overduePlayerCount = useMemo(
    () => new Set(overdueInvoices.map((inv) => inv.player_id)).size,
    [overdueInvoices]
  )

  // Latest invoice per player for Dashboard payment table
  const latestPlayerInvoices = useMemo(() => {
    return filteredPlayers.map((player) => {
      const playerInvs = teamInvoices
        .filter((inv) => inv.player_id === player.id)
        .sort((a, b) => new Date(b.period) - new Date(a.period))
      const hasOverdue = playerInvs.some((inv) => inv.status !== 'paid')
      const latest = playerInvs[0]
      return {
        player,
        amount: latest ? latest.amount : team.monthly_fee,
        isPaid: !hasOverdue,
      }
    })
  }, [filteredPlayers, teamInvoices, team.monthly_fee])

  const handleAddTraining = ({
    date,
    time,
    location,
    jersey_color,
    jersey_hex,
    shorts_color,
    shorts_hex,
  }) => {
    const startIso = `${date}T${time}:00Z`
    const startDate = new Date(startIso)
    const endIso = new Date(startDate.getTime() + 90 * 60000).toISOString()
    setTrainingList((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        team_id: team.id,
        created_by: trainer.user_id,
        start_time: startIso,
        end_time: endIso,
        location,
        status: 'scheduled',
        jersey_color: jersey_color || 'Qırmızı',
        jersey_hex: jersey_hex || '#A61B1B',
        shorts_color: shorts_color || 'Ağ',
        shorts_hex: shorts_hex || '#FFFFFF',
        created_at: new Date().toISOString(),
      },
    ])
  }

  const handleAddMatch = ({
    date,
    time,
    location,
    opponent,
    type,
    jersey_color,
    jersey_hex,
    shorts_color,
    shorts_hex,
  }) => {
    setMatchList((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        team_id: team.id,
        created_by: trainer.user_id,
        opponent,
        match_time: `${date}T${time}:00Z`,
        location,
        type,
        status: 'scheduled',
        jersey_color: jersey_color || 'Qırmızı',
        jersey_hex: jersey_hex || '#A61B1B',
        shorts_color: shorts_color || 'Ağ',
        shorts_hex: shorts_hex || '#FFFFFF',
        created_at: new Date().toISOString(),
      },
    ])
  }

  const handleToggleAttendance = (trainingId, playerId) => {
    setAttendanceList((prev) => {
      const exists = prev.find(
        (r) => r.training_id === trainingId && r.player_id === playerId
      )
      if (exists) {
        return prev.map((r) =>
          r.id === exists.id ? { ...r, present: !r.present } : r
        )
      }
      return [
        ...prev,
        {
          id: prev.length + 1,
          training_id: trainingId,
          player_id: playerId,
          marked_by: trainer.user_id,
          present: false,
          marked_at: new Date().toISOString(),
        },
      ]
    })
  }

  const handleRecordCash = (invoiceId) => {
    const target = invoiceList.find((inv) => inv.id === invoiceId)
    if (!target || target.status === 'paid') return

    setInvoiceList((prev) =>
      prev.map((inv) => (inv.id === invoiceId ? { ...inv, status: 'paid' } : inv))
    )
    setCashInHand((prev) => prev + target.amount)
  }

  const handleHandoverToClub = () => {
    if (cashInHand <= 0) return
    setHandoverList((prev) => [
      {
        id: prev.length + 1,
        trainer_id: trainer.id,
        confirmed_by: null,
        amount: cashInHand,
        handed_at: new Date().toISOString(),
        note: `${t.payments.handoverNotePrefix} - ${team.age_group}`,
      },
      ...prev,
    ])
    setCashInHand(0)
  }

  const handleAssignEquipment = (playerId, equipmentId) => {
    setEquipmentList((prev) =>
      prev.map((eq) =>
        eq.id === equipmentId && eq.stock_quantity > 0
          ? { ...eq, stock_quantity: eq.stock_quantity - 1 }
          : eq
      )
    )
    setAssignmentList((prev) => [
      {
        id: prev.length + 1,
        player_id: playerId,
        equipment_id: equipmentId,
        issued_by: trainer.user_id,
        quantity: 1,
        status: 'issued',
        issued_at: new Date().toISOString().slice(0, 10),
        returned_at: null,
      },
      ...prev,
    ])
  }

  return (
    <div className="trainer-shell">
      <TrainerNav
        navItems={NAV_ITEMS}
        activeTab={activeTab}
        onTabChange={setActiveTab}
        trainerName={trainer.full_name}
        teamAgeGroup={team.age_group}
        t={t}
        onLogout={onLogout}
      />

      {/* Main Column */}
      <div className="trainer-main-col">
        <PlayerHeader
          fullName={trainer.full_name}
          subtitle={team.name}
          phone={trainer.phone}
          lang={lang}
          onLangChange={onLangChange}
          onOpenProfile={() => setActiveTab('team')}
          onLogout={onLogout}
          profileLabel={t.profileSettings}
          logoutLabel={t.logout}
        />

        <main className="trainer-content">
          <div key={activeTab} className="view-tab-anim">
          {activeTab === 'dashboard' && (
            <>
              <div className="trainer-page-header">
                <div>
                  <h1 className="trainer-page-title">{t.dashboard.title(team.name)}</h1>
                  <p className="trainer-page-sub">{t.dashboard.subtitle}</p>
                </div>

                <div className="trainer-quick-actions">
                  <button
                    type="button"
                    className="tbtn tbtn--primary"
                    onClick={() => setActiveTab('payments')}
                  >
                    <span className="material-symbols-outlined" aria-hidden="true">
                      payments
                    </span>
                    <span>{t.dashboard.quickPay}</span>
                  </button>
                  <button
                    type="button"
                    className="tbtn tbtn--secondary"
                    onClick={() => setActiveTab('schedule')}
                  >
                    <span className="material-symbols-outlined" aria-hidden="true">
                      sports_soccer
                    </span>
                    <span>{t.dashboard.quickMatch}</span>
                  </button>
                  <button
                    type="button"
                    className="tbtn tbtn--secondary"
                    onClick={() => setActiveTab('equipment')}
                  >
                    <span className="material-symbols-outlined" aria-hidden="true">
                      inventory_2
                    </span>
                    <span>{t.dashboard.quickEquipment}</span>
                  </button>
                </div>
              </div>

              {/* 4 Stat Cards */}
              <section className="trainer-stats-grid">
                <article className="trainer-stat-card">
                  <header className="trainer-stat-head">
                    <span>{t.dashboard.statTeam}</span>
                    <span className="material-symbols-outlined" aria-hidden="true">
                      groups
                    </span>
                  </header>
                  <div className="trainer-stat-val-row">
                    <strong className="trainer-stat-big">{teamPlayers.length}</strong>
                    <span className="trainer-stat-unit">{t.dashboard.statPlayersUnit}</span>
                  </div>
                </article>

                <article className="trainer-stat-card">
                  <header className="trainer-stat-head">
                    <span>{t.dashboard.statNextTraining}</span>
                    <span className="material-symbols-outlined trainer-icon-primary" aria-hidden="true">
                      schedule
                    </span>
                  </header>
                  <div>
                    <p className="trainer-stat-med">
                      {nextTraining
                        ? formatTimeRange(nextTraining.start_time, nextTraining.end_time)
                        : t.dashboard.noUpcoming}
                    </p>
                    {nextTraining && (
                      <span className="trainer-stat-sub">
                        {formatDate(nextTraining.start_time)} · {nextTraining.location}
                      </span>
                    )}
                  </div>
                </article>

                <article className="trainer-stat-card trainer-stat-card--debt">
                  <header className="trainer-stat-head">
                    <span>{t.dashboard.statOverdue}</span>
                    <span className="material-symbols-outlined trainer-icon-primary" aria-hidden="true">
                      error
                    </span>
                  </header>
                  <div className="trainer-stat-val-row">
                    <strong className="trainer-stat-big trainer-stat-big--error">
                      {overdueTotal} ₾
                    </strong>
                    <span className="trainer-stat-unit trainer-stat-unit--error">
                      {overduePlayerCount} {t.dashboard.statPeopleUnit}
                    </span>
                  </div>
                </article>

                <article className="trainer-stat-card">
                  <header className="trainer-stat-head">
                    <span>{t.dashboard.statNextMatch}</span>
                    <span className="material-symbols-outlined" aria-hidden="true">
                      sports_soccer
                    </span>
                  </header>
                  <div>
                    <p className="trainer-stat-med">
                      {nextMatch ? `vs ${nextMatch.opponent}` : t.dashboard.noUpcoming}
                    </p>
                    {nextMatch && (
                      <span className="trainer-stat-sub">
                        {formatDate(nextMatch.match_time)} · {nextMatch.location}
                      </span>
                    )}
                  </div>
                </article>
              </section>

              {/* Training Banner + Players Payment Table */}
              <section className="trainer-bottom-grid">
                <div className="trainer-banner-card">
                  <div className="trainer-banner-top">
                    <span className="tbadge tbadge--primary">{t.dashboard.trainingBannerTag}</span>
                    {nextTraining && (
                      <span className="trainer-banner-date">
                        {formatDate(nextTraining.start_time)}
                      </span>
                    )}
                  </div>
                  <div>
                    <h2 className="trainer-banner-title">{team.name}</h2>
                    {nextTraining && (
                      <p className="trainer-banner-sub">
                        {formatTimeRange(nextTraining.start_time, nextTraining.end_time)} ·{' '}
                        {nextTraining.location} · {t.dashboard.playersExpected(teamPlayers.length)}
                      </p>
                    )}
                  </div>
                  <button
                    type="button"
                    className="tbtn tbtn--primary trainer-banner-btn"
                    onClick={() => setActiveTab('attendance')}
                  >
                    <span className="material-symbols-outlined" aria-hidden="true">
                      fact_check
                    </span>
                    <span>{t.dashboard.markAttendanceBtn}</span>
                  </button>
                </div>

                <div className="trainer-table-card">
                  <div className="trainer-table-header">
                    <h2 className="trainer-table-title">{t.dashboard.paymentsTableTitle}</h2>
                    <span className="trainer-table-period">{team.age_group}</span>
                  </div>
                  <table className="trainer-table">
                    <thead>
                      <tr>
                        <th scope="col">{t.dashboard.colPlayer}</th>
                        <th scope="col" className="trainer-th-right">
                          {t.dashboard.colAmount}
                        </th>
                        <th scope="col">{t.dashboard.colStatus}</th>
                      </tr>
                    </thead>
                    <tbody>
                      {latestPlayerInvoices.map(({ player, amount, isPaid }) => (
                        <tr key={player.id}>
                          <td className="trainer-td-name">{player.full_name}</td>
                          <td className="trainer-td-amount">{amount} ₾</td>
                          <td>
                            <span
                              className={`tbadge ${
                                isPaid ? 'tbadge--success' : 'tbadge--danger'
                              }`}
                            >
                              {isPaid ? t.dashboard.statusPaid : t.dashboard.statusDebt}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </>
          )}

          {activeTab === 'team' && (
            <TrainerTeam
              players={filteredPlayers}
              attendanceRecords={attendanceList}
              matchSquad={match_squad}
              invoices={teamInvoices}
              equipment={equipmentList}
              assignments={assignmentList}
              t={t}
            />
          )}

          {activeTab === 'schedule' && (
            <TrainerSchedule
              trainings={teamTrainings}
              matches={teamMatches}
              teamName={team.name}
              onAddTraining={handleAddTraining}
              onAddMatch={handleAddMatch}
              t={t}
            />
          )}

          {activeTab === 'attendance' && (
            <TrainerAttendance
              trainings={teamTrainings}
              players={filteredPlayers}
              attendanceRecords={attendanceList}
              onToggleAttendance={handleToggleAttendance}
              t={t}
            />
          )}

          {activeTab === 'payments' && (
            <TrainerPayments
              invoices={teamInvoices}
              players={teamPlayers}
              handovers={teamHandovers}
              cashInHand={cashInHand}
              onRecordCash={handleRecordCash}
              onHandoverToClub={handleHandoverToClub}
              t={t}
            />
          )}

          {activeTab === 'equipment' && (
            <TrainerEquipment
              players={teamPlayers}
              equipment={equipmentList}
              assignments={teamAssignments}
              onAssignEquipment={handleAssignEquipment}
              t={t}
            />
          )}
          </div>
        </main>
      </div>
    </div>
  )
}

export default TrainerDashboard
