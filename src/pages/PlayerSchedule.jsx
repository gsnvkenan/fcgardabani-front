import { useState } from 'react'
import EventDetailModal from '../components/EventDetailModal'
import { KitBadges } from '../components/KitBadges'
import './PlayerSchedule.css'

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

function PlayerSchedule({ trainings, matches, teamName, t }) {
  const [filter, setFilter] = useState('all')
  const [selectedEvent, setSelectedEvent] = useState(null)

  const rawItems = [
    ...(filter === 'matches'
      ? []
      : trainings.map((item) => ({
          id: `t-${item.id}`,
          kind: 'training',
          sortTime: new Date(item.start_time).getTime(),
          title: t.schedule.trainingItem,
          date: formatDate(item.start_time),
          time: formatTimeRange(item.start_time, item.end_time),
          location: item.location,
          status: item.status,
          badge: t.statusMap[item.status] || item.status,
          jerseyColor: item.jersey_color,
          jerseyHex: item.jersey_hex,
          shortsColor: item.shorts_color,
          shortsHex: item.shorts_hex,
          trainerNote: item.trainer_note,
        }))),
    ...(filter === 'trainings'
      ? []
      : matches.map((item) => ({
          id: `m-${item.id}`,
          kind: 'match',
          sortTime: new Date(item.match_time).getTime(),
          title: `${teamName} vs ${item.opponent}`,
          date: formatDate(item.match_time),
          time: formatTimeRange(item.match_time),
          location: item.location,
          status: item.status,
          badge: t.matchTypeMap[item.type] || item.type,
          jerseyColor: item.jersey_color,
          jerseyHex: item.jersey_hex,
          shortsColor: item.shorts_color,
          shortsHex: item.shorts_hex,
          trainerNote: item.trainer_note,
        }))),
  ]

  // Yaxınlaşan (scheduled) tədbirlər ən yaxından uzağa, keçmiş tədbirlər sonra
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

  return (
    <div className="psched">
      <div className="psched-header">
        <h2 className="psched-title">{t.schedule.title}</h2>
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
              className={`psched-filter-btn ${filter === tab.id ? 'psched-filter-btn--active' : ''}`}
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
                    jerseyLabel={t.jerseyLabel}
                    shortsLabel={t.shortsLabel}
                  />
                </div>
              </article>
            </div>
          ))}
        </div>
      )}

      <EventDetailModal
        item={selectedEvent}
        t={t}
        onClose={() => setSelectedEvent(null)}
      />
    </div>
  )
}

export default PlayerSchedule
