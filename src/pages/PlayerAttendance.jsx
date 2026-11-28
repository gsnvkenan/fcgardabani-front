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
