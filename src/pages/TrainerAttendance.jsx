import { useState } from 'react'
import { KitBadges } from '../components/KitBadges'
import './PlayerHome.css'
import './PlayerSchedule.css'
import './TrainerAttendance.css'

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

function TrainerAttendance({
  trainings = [],
  matches = [],
  teamName = '',
  players = [],
  attendanceRecords = [],
  matchSquad = [],
  onToggleAttendance,
  onToggleMatchAttendance,
  t,
}) {
  const [filter, setFilter] = useState('all')
  const [selectedEvent, setSelectedEvent] = useState(null) // { kind, rawId, title, date, time, location }

  const getTrainingPresentCount = (trainingId) => {
    const recs = attendanceRecords.filter((r) => r.training_id === trainingId)
    return players.filter((p) => {
      const rec = recs.find((r) => r.player_id === p.id)
      return rec ? rec.present : true
    }).length
  }

  const getMatchPresentCount = (matchId) => {
    const recs = matchSquad.filter((r) => r.match_id === matchId)
    return players.filter((p) => {
      const rec = recs.find((r) => r.player_id === p.id)
      return rec ? rec.attended : false
    }).length
  }

  const rawItems = [
    ...(filter === 'matches'
      ? []
      : trainings.map((item) => ({
          id: `t-${item.id}`,
          rawId: item.id,
          kind: 'training',
          sortTime: new Date(item.start_time).getTime(),
          date: formatDate(item.start_time),
          time: formatTimeRange(item.start_time, item.end_time),
          location: item.location,
          status: item.status,
          title: t.schedule.trainingTitle,
          jerseyColor: item.jersey_color,
          jerseyHex: item.jersey_hex,
          shortsColor: item.shorts_color,
          shortsHex: item.shorts_hex,
          presentCount: getTrainingPresentCount(item.id),
        }))),
    ...(filter === 'trainings'
      ? []
      : matches.map((item) => ({
          id: `m-${item.id}`,
          rawId: item.id,
          kind: 'match',
          sortTime: new Date(item.match_time).getTime(),
          date: formatDate(item.match_time),
          time: formatTimeRange(item.match_time),
          location: item.location,
          status: item.status,
          type: item.type,
          title: `${teamName} vs ${item.opponent}`,
          jerseyColor: item.jersey_color,
          jerseyHex: item.jersey_hex,
          shortsColor: item.shorts_color,
          shortsHex: item.shorts_hex,
          presentCount: getMatchPresentCount(item.id),
        }))),
  ]

  const upcoming = rawItems
    .filter((i) => i.status === 'scheduled')
    .sort((a, b) => a.sortTime - b.sortTime)
  const past = rawItems
    .filter((i) => i.status !== 'scheduled')
    .sort((a, b) => b.sortTime - a.sortTime)

  const nearestId = upcoming[0]?.id

  const combined = [...upcoming, ...past].map((item, idx) => ({
    ...item,
    isNearest: item.id === nearestId,
    isLastUpcoming: item.status === 'scheduled' && idx === upcoming.length - 1,
  }))

  if (selectedEvent) {
    const isMatch = selectedEvent.kind === 'match'
    const presentCount = isMatch
      ? getMatchPresentCount(selectedEvent.rawId)
      : getTrainingPresentCount(selectedEvent.rawId)

    return (
      <div className="tatt tatt-detail-anim" key={selectedEvent.id}>
        <div className="tatt-detail-header">
          <div className="tatt-detail-left">
            <button
              type="button"
              className="tatt-back-btn"
              onClick={() => setSelectedEvent(null)}
              aria-label={t.schedule?.cancel || 'Geri'}
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                arrow_back
              </span>
            </button>
            <div className="tatt-detail-info">
              <h2 className="tpage-title">{selectedEvent.title}</h2>
              <p className="tatt-detail-sub">
                {selectedEvent.date} · {selectedEvent.time} · {selectedEvent.location}
              </p>
            </div>
          </div>

          <span className="tatt-count-pill">
            {presentCount} / {players.length} {t.attendance.present}
          </span>
        </div>

        {players.length === 0 ? (
          <div className="tpage-empty">{t.team.empty}</div>
        ) : (
          <div className="tatt-list">
            {players.map((player) => {
              const isPresent = isMatch
                ? Boolean(
                    matchSquad.find(
                      (r) => r.match_id === selectedEvent.rawId && r.player_id === player.id
                    )?.attended
                  )
                : (() => {
                    const rec = attendanceRecords.find(
                      (r) => r.training_id === selectedEvent.rawId && r.player_id === player.id
                    )
                    return rec ? rec.present : true
                  })()

              return (
                <div key={player.id} className="tatt-row">
                  <div className="tatt-player">
                    <div className="tatt-avatar">
                      {player.full_name
                        .split(' ')
                        .slice(0, 2)
                        .map((w) => w[0])
                        .join('')
                        .toUpperCase()}
                    </div>
                    <div>
                      <p className="tatt-name">{player.full_name}</p>
                      <p className="tatt-sub">{player.parent_phone}</p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      isMatch
                        ? onToggleMatchAttendance?.(selectedEvent.rawId, player.id)
                        : onToggleAttendance?.(selectedEvent.rawId, player.id)
                    }
                    className={`tatt-toggle-btn ${
                      isPresent ? 'tatt-toggle-btn--present' : 'tatt-toggle-btn--absent'
                    }`}
                  >
                    <span className="material-symbols-outlined" aria-hidden="true">
                      {isPresent ? 'check_circle' : 'cancel'}
                    </span>
                    <span>{isPresent ? t.attendance.present : t.attendance.absent}</span>
                  </button>
                </div>
              )
            })}
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="tatt">
      <div className="tatt-header">
        <h2 className="tpage-title">{t.attendance.title}</h2>
        <div className="psched-filters" role="tablist">
          {[
            { id: 'all', label: t.schedule.all },
            { id: 'trainings', label: t.schedule.trainings },
            { id: 'matches', label: t.schedule.matches },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={filter === tab.id}
              onClick={() => setFilter(tab.id)}
              className={`psched-filter-btn ${
                filter === tab.id ? 'psched-filter-btn--active' : ''
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {combined.length === 0 ? (
        <div className="psched-empty">{t.schedule.empty}</div>
      ) : (
        <div className="psched-timeline">
          {combined.map((item) => (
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

              <article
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
                    <span>
                      {item.kind === 'match' ? t.schedule.matches : t.schedule.trainings}
                    </span>
                  </span>

                  <div className="player-info-chips">
                    <span className="tatt-mini-count">
                      {item.presentCount}/{players.length}
                    </span>
                    {item.kind === 'match' && (
                      <span className="player-chip player-chip--primary">
                        {item.type === 'league' ? t.schedule.league : t.schedule.friendly}
                      </span>
                    )}
                    <span
                      className={`player-chip ${
                        item.status === 'cancelled'
                          ? 'psched-chip--cancelled'
                          : item.status === 'scheduled'
                          ? 'player-chip--scheduled'
                          : 'player-chip--neutral'
                      }`}
                    >
                      {t.schedule.statusMap[item.status] || item.status}
                    </span>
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
                          location_on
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
                    jerseyLabel={t.schedule.jerseyLabel}
                    shortsLabel={t.schedule.shortsLabel}
                  />
                </div>
              </article>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default TrainerAttendance
