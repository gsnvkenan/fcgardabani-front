import { useState } from 'react'
import './PlayerSchedule.css'

function formatDate(iso) {
  const date = new Date(iso)
  return date.toLocaleDateString('az-AZ', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  })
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

  const combined = [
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
        }))),
  ].sort((a, b) => b.sortTime - a.sortTime)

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
        <div className="psched-list">
          {combined.map((item) => (
            <article key={item.id} className="player-info-card">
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
                <span
                  className={`player-chip ${
                    item.status === 'cancelled'
                      ? 'psched-chip--cancelled'
                      : item.kind === 'match'
                      ? 'player-chip--primary'
                      : 'player-chip--neutral'
                  }`}
                >
                  {item.badge}
                </span>
              </div>

              <div>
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
            </article>
          ))}
        </div>
      )}
    </div>
  )
}

export default PlayerSchedule
