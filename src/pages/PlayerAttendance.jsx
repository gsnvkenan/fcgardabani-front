import './PlayerAttendance.css'

function formatDate(iso) {
  const d = new Date(iso)
  const day = String(d.getDate()).padStart(2, '0')
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const year = d.getFullYear()
  return `${day}/${month}/${year}`
}

function PlayerAttendance({ trainingRecords, matchRecords, teamName, t }) {
  const totalCount = trainingRecords.length + matchRecords.length
  const presentCount =
    trainingRecords.filter((r) => r.present).length +
    matchRecords.filter((r) => r.attended).length
  const rate = totalCount > 0 ? Math.round((presentCount / totalCount) * 100) : 0
  const totalGoals = matchRecords.reduce((sum, r) => sum + (r.goals || 0), 0)
  const totalAssists = matchRecords.reduce((sum, r) => sum + (r.assists || 0), 0)

  return (
    <div className="patt">
      <h2 className="patt-title">{t.attendance.title}</h2>

      <div className="patt-summary-grid">
        <div className="patt-stat-card">
          <span className="patt-stat-label">{t.attendance.rate}</span>
          <strong className="patt-stat-value patt-stat-value--primary">{rate}%</strong>
        </div>
        <div className="patt-stat-card">
          <span className="patt-stat-label">{t.attendance.trainingsCount}</span>
          <strong className="patt-stat-value">{trainingRecords.length}</strong>
        </div>
        <div className="patt-stat-card">
          <span className="patt-stat-label">{t.attendance.matchesCount}</span>
          <strong className="patt-stat-value">{matchRecords.length}</strong>
        </div>
      </div>

      <div className="patt-stats-row">
        <div className="patt-stat-card patt-stat-card--highlight">
          <div className="patt-stat-head">
            <span className="material-symbols-outlined patt-stat-icon patt-stat-icon--goal" aria-hidden="true">
              sports_soccer
            </span>
            <span className="patt-stat-label">{t.attendance.goals}</span>
          </div>
          <strong className="patt-stat-value">{totalGoals}</strong>
        </div>
        <div className="patt-stat-card patt-stat-card--highlight">
          <div className="patt-stat-head">
            <span className="material-symbols-outlined patt-stat-icon patt-stat-icon--assist" aria-hidden="true">
              bolt
            </span>
            <span className="patt-stat-label">{t.attendance.assists}</span>
          </div>
          <strong className="patt-stat-value">{totalAssists}</strong>
        </div>
      </div>

      {totalCount === 0 ? (
        <div className="patt-empty">{t.attendance.empty}</div>
      ) : (
        <div className="patt-list">
          {trainingRecords.map((rec) => (
            <div key={`tr-${rec.id}`} className="patt-item-card">
              <div className="patt-item-left">
                <span className="material-symbols-outlined patt-icon-training" aria-hidden="true">
                  fitness_center
                </span>
                <div>
                  <p className="patt-item-title">{t.trainingTitle}</p>
                  <p className="patt-item-sub">
                    {formatDate(rec.training.start_time)} · {rec.training.location}
                  </p>
                </div>
              </div>
              <span
                className={`patt-badge ${rec.present ? 'patt-badge--present' : 'patt-badge--absent'
                  }`}
              >
                {rec.present ? t.attendance.present : t.attendance.absent}
              </span>
            </div>
          ))}

          {matchRecords.map((rec) => (
            <div key={`mt-${rec.id}`} className="patt-item-card">
              <div className="patt-item-left">
                <span className="material-symbols-outlined patt-icon-match" aria-hidden="true">
                  sports_soccer
                </span>
                <div>
                  <p className="patt-item-title">
                    {teamName} vs {rec.match.opponent}
                  </p>
                  <p className="patt-item-sub">
                    {formatDate(rec.match.match_time)} ·{' '}
                    {rec.role === 'starter' ? t.attendance.starter : t.attendance.substitute}
                  </p>
                  {rec.attended && ((rec.goals || 0) > 0 || (rec.assists || 0) > 0) && (
                    <div className="patt-match-stats">
                      {(rec.goals || 0) > 0 && (
                        <span className="patt-mini-stat patt-mini-stat--goal">
                          {rec.goals} {t.attendance.goalLabel}
                        </span>
                      )}
                      {(rec.assists || 0) > 0 && (
                        <span className="patt-mini-stat patt-mini-stat--assist">
                          {rec.assists} {t.attendance.assistLabel}
                        </span>
                      )}
                    </div>
                  )}
                </div>
              </div>
              <span
                className={`patt-badge ${rec.attended ? 'patt-badge--present' : 'patt-badge--absent'
                  }`}
              >
                {rec.attended ? t.attendance.present : t.attendance.absent}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}

export default PlayerAttendance
