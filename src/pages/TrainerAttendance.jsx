import { useState } from 'react'
import './TrainerAttendance.css'

function formatDate(iso) {
  const d = new Date(iso)
  const day = String(d.getDate()).padStart(2, '0')
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const year = d.getFullYear()
  return `${day}/${month}/${year}`
}

function TrainerAttendance({ trainings, players, attendanceRecords, onToggleAttendance, t }) {
  const [selectedTrainingId, setSelectedTrainingId] = useState(trainings[0]?.id || null)

  const currentRecords = attendanceRecords.filter(
    (rec) => rec.training_id === Number(selectedTrainingId)
  )

  return (
    <div className="tatt">
      <div className="tatt-header">
        <h2 className="tpage-title">{t.attendance.title}</h2>

        <label className="tatt-select-wrap">
          <span>{t.attendance.selectTraining}</span>
          <select
            value={selectedTrainingId || ''}
            onChange={(e) => setSelectedTrainingId(Number(e.target.value))}
          >
            {trainings.map((tr) => (
              <option key={tr.id} value={tr.id}>
                {formatDate(tr.start_time)} · {tr.location}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="tatt-list">
        {players.map((player) => {
          const record = currentRecords.find((r) => r.player_id === player.id)
          const isPresent = record ? record.present : true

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
                onClick={() => onToggleAttendance(Number(selectedTrainingId), player.id)}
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
    </div>
  )
}

export default TrainerAttendance
