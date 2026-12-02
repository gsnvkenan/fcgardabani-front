import { useMemo, useState } from 'react'
import clubLogo from '../assets/clublogo.png'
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
  users,
} from '../demodb/demoData'
import { TRAINER_COPY } from '../lang'
import TrainerAttendance from './TrainerAttendance'
import './TrainerDashboard.css'
import TrainerEquipment from './TrainerEquipment'
import TrainerPayments from './TrainerPayments'
import TrainerProfile from './TrainerProfile'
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
  const [playerList, setPlayerList] = useState(allPlayers)
  const [trainingList, setTrainingList] = useState(initialTrainings)
  const [matchList, setMatchList] = useState(initialMatches)
  const [attendanceList, setAttendanceList] = useState(initialAttendance)
  const [matchSquadList, setMatchSquadList] = useState(match_squad)
  const [invoiceList, setInvoiceList] = useState(initialInvoices)
  const [handoverList, setHandoverList] = useState(cash_handovers)
  const [cashInHand, setCashInHand] = useState(0)
  const [equipmentList, setEquipmentList] = useState(initialEquipment)
  const [assignmentList, setAssignmentList] = useState(initialAssignments)
  const [trainerOverrides, setTrainerOverrides] = useState({})

  const t = TRAINER_COPY[lang] || TRAINER_COPY.az

  const baseTrainer = useMemo(
    () => trainers.find((tr) => tr.user_id === userId) || trainers[0],
    [userId]
  )

  const trainer = useMemo(
    () => ({ ...baseTrainer, ...(trainerOverrides[baseTrainer.id] || {}) }),
    [baseTrainer, trainerOverrides]
  )

  const baseEmail = useMemo(
    () => users.find((u) => u.id === baseTrainer.user_id)?.email || '',
    [baseTrainer.user_id]
  )

  const trainerEmail = trainerOverrides[baseTrainer.id]?.email ?? baseEmail

  const team = useMemo(
    () => teams.find((tm) => tm.trainer_id === trainer.id) || teams[0],
    [trainer.id]
  )

  const teamPlayers = useMemo(
    () => playerList.filter((p) => p.team_id === team.id),
    [playerList, team.id]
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
    trainer_note,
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
        trainer_note: trainer_note || '',
        created_at: new Date().toISOString(),
      },
    ])
  }

  const handleUpdateTraining = (id, {
    date,
    time,
    location,
    jersey_color,
    jersey_hex,
    shorts_color,
    shorts_hex,
    trainer_note,
  }) => {
    const startIso = `${date}T${time}:00Z`
    const startDate = new Date(startIso)
    const endIso = new Date(startDate.getTime() + 90 * 60000).toISOString()
    setTrainingList((prev) =>
      prev.map((tr) =>
        tr.id === id
          ? {
              ...tr,
              start_time: startIso,
              end_time: endIso,
              location,
              jersey_color: jersey_color || tr.jersey_color,
              jersey_hex: jersey_hex || tr.jersey_hex,
              shorts_color: shorts_color || tr.shorts_color,
              shorts_hex: shorts_hex || tr.shorts_hex,
              trainer_note: trainer_note ?? tr.trainer_note,
            }
          : tr
      )
    )
  }

  const handleDeleteTraining = (id) => {
    setTrainingList((prev) => prev.filter((tr) => tr.id !== id))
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
    trainer_note,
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
        trainer_note: trainer_note || '',
        created_at: new Date().toISOString(),
      },
    ])
  }

  const handleUpdateMatch = (id, {
    date,
    time,
    location,
    opponent,
    type,
    jersey_color,
    jersey_hex,
    shorts_color,
    shorts_hex,
    trainer_note,
  }) => {
    setMatchList((prev) =>
      prev.map((m) =>
        m.id === id
          ? {
              ...m,
              opponent,
              match_time: `${date}T${time}:00Z`,
              location,
              type,
              jersey_color: jersey_color || m.jersey_color,
              jersey_hex: jersey_hex || m.jersey_hex,
              shorts_color: shorts_color || m.shorts_color,
              shorts_hex: shorts_hex || m.shorts_hex,
              trainer_note: trainer_note ?? m.trainer_note,
            }
          : m
      )
    )
  }

  const handleDeleteMatch = (id) => {
    setMatchList((prev) => prev.filter((m) => m.id !== id))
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

  const handleToggleMatchAttendance = (matchId, playerId) => {
    setMatchSquadList((prev) => {
      const exists = prev.find(
        (r) => r.match_id === matchId && r.player_id === playerId
      )
      if (exists) {
        return prev.map((r) =>
          r.id === exists.id ? { ...r, attended: !r.attended } : r
        )
      }
      return [
        ...prev,
        {
          id: prev.length + 1,
          match_id: matchId,
          player_id: playerId,
          source_team_id: team.id,
          added_by: trainer.user_id,
          role: 'starter',
          attended: true,
          goals: 0,
          assists: 0,
          added_at: new Date().toISOString(),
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

  const handleTogglePlayerStatus = (playerId) => {
    setPlayerList((prev) =>
      prev.map((p) =>
        p.id === playerId
          ? { ...p, status: p.status === 'active' ? 'paused' : 'active' }
          : p
      )
    )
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

  const handleReturnEquipment = (assignmentId) => {
    const target = assignmentList.find((a) => a.id === assignmentId)
    if (!target || target.status === 'returned') return

    setAssignmentList((prev) =>
      prev.map((a) =>
        a.id === assignmentId
          ? {
              ...a,
              status: 'returned',
              returned_at: new Date().toISOString().slice(0, 10),
            }
          : a
      )
    )
    setEquipmentList((prev) =>
      prev.map((eq) =>
        eq.id === target.equipment_id
          ? { ...eq, stock_quantity: eq.stock_quantity + (target.quantity || 1) }
          : eq
      )
    )
  }

  const handleSaveProfile = ({ full_name, phone, email }) => {
    setTrainerOverrides((prev) => ({
      ...prev,
      [baseTrainer.id]: {
        ...(prev[baseTrainer.id] || {}),
        full_name,
        phone,
        email,
      },
    }))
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
          email={trainerEmail}
          lang={lang}
          onLangChange={onLangChange}
          onOpenProfile={() => setActiveTab('profile')}
          onLogout={onLogout}
          profileLabel={t.profileSettings}
          logoutLabel={t.logout}
        />

        <main className="trainer-content">
          <div key={activeTab} className="view-tab-anim">
          {activeTab === 'dashboard' && (
            <section className="trainer-club-hub">
              <div className="trainer-club-card">
                <div className="trainer-club-logo-wrap">
                  <img src={clubLogo} alt="FK Gardabani" className="trainer-club-logo" />
                </div>

                <div className="trainer-club-badges">
                  <span className="tbadge tbadge--primary">{team.age_group}</span>
                  <span className="trainer-club-season">
                    <span className="trainer-club-season-dot" aria-hidden="true" />
                    <span>2026 – 2027</span>
                  </span>
                </div>

                <h1 className="trainer-club-title">FK Gardabani</h1>
                <p className="trainer-club-team">{team.name}</p>
                <p className="trainer-club-coach">
                  {trainer.full_name} · {t.coachBadge}
                </p>

                <div className="trainer-club-details">
                  <button
                    type="button"
                    className="trainer-club-detail-item"
                    onClick={() => setActiveTab('team')}
                  >
                    <span className="trainer-club-detail-label">{t.dashboard.statTeam}</span>
                    <strong className="trainer-club-detail-val">
                      {teamPlayers.length} {t.dashboard.statPlayersUnit}
                    </strong>
                  </button>

                  <button
                    type="button"
                    className="trainer-club-detail-item"
                    onClick={() => setActiveTab('schedule')}
                  >
                    <span className="trainer-club-detail-label">{t.dashboard.statNextTraining}</span>
                    <strong className="trainer-club-detail-val">
                      {nextTraining ? formatDate(nextTraining.start_time) : t.dashboard.noUpcoming}
                    </strong>
                  </button>

                  <button
                    type="button"
                    className="trainer-club-detail-item"
                    onClick={() => setActiveTab('schedule')}
                  >
                    <span className="trainer-club-detail-label">{t.dashboard.statNextMatch}</span>
                    <strong className="trainer-club-detail-val">
                      {nextMatch ? `vs ${nextMatch.opponent}` : t.dashboard.noUpcoming}
                    </strong>
                  </button>
                </div>
              </div>
            </section>
          )}

          {activeTab === 'team' && (
            <TrainerTeam
              players={filteredPlayers}
              attendanceRecords={attendanceList}
              matchSquad={matchSquadList}
              matches={matchList}
              invoices={teamInvoices}
              equipment={equipmentList}
              assignments={assignmentList}
              onTogglePlayerStatus={handleTogglePlayerStatus}
              t={t}
            />
          )}

          {activeTab === 'schedule' && (
            <TrainerSchedule
              trainings={teamTrainings}
              matches={teamMatches}
              teamName={team.name}
              onAddTraining={handleAddTraining}
              onUpdateTraining={handleUpdateTraining}
              onDeleteTraining={handleDeleteTraining}
              onAddMatch={handleAddMatch}
              onUpdateMatch={handleUpdateMatch}
              onDeleteMatch={handleDeleteMatch}
              t={t}
            />
          )}

          {activeTab === 'attendance' && (
            <TrainerAttendance
              trainings={teamTrainings}
              matches={teamMatches}
              teamName={team.name}
              players={filteredPlayers}
              attendanceRecords={attendanceList}
              matchSquad={matchSquadList}
              onToggleAttendance={handleToggleAttendance}
              onToggleMatchAttendance={handleToggleMatchAttendance}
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
              onReturnEquipment={handleReturnEquipment}
              t={t}
            />
          )}

          {activeTab === 'profile' && (
            <TrainerProfile
              trainer={trainer}
              email={trainerEmail}
              team={team}
              onSaveProfile={handleSaveProfile}
              onBack={() => setActiveTab('dashboard')}
              onLogout={onLogout}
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
