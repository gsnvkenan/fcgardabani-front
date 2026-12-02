import { useState } from 'react'
import EventDetailModal from '../components/EventDetailModal'
import { JerseyIcon, KitBadges, ShortsIcon } from '../components/KitBadges'
import './PlayerHome.css'
import './PlayerSchedule.css'
import './TrainerSchedule.css'

const KIT_COLORS = [
  { name: 'Qırmızı', hex: '#A61B1B' },
  { name: 'Ağ', hex: '#FFFFFF' },
  { name: 'Qara', hex: '#1B1F24' },
  { name: 'Göy', hex: '#1D4ED8' },
  { name: 'Yaşıl', hex: '#1E7E48' },
  { name: 'Sarı', hex: '#EAB308' },
]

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

function TrainerSchedule({
  trainings,
  matches,
  teamName,
  onAddTraining,
  onUpdateTraining,
  onDeleteTraining,
  onAddMatch,
  onUpdateMatch,
  onDeleteMatch,
  t,
}) {
  const [filter, setFilter] = useState('all')
  const [selectedEvent, setSelectedEvent] = useState(null)
  const [editingEvent, setEditingEvent] = useState(null) // { kind, id } | null
  const [formType, setFormType] = useState(null) // 'training' | 'match' | null
  const [date, setDate] = useState('2026-12-10')
  const [time, setTime] = useState('17:30')
  const [location, setLocation] = useState('Gardabani Stadionu, Gardabani')
  const [opponent, setOpponent] = useState('')
  const [matchType, setMatchType] = useState('league')
  const [jerseyColor, setJerseyColor] = useState(KIT_COLORS[0])
  const [shortsColor, setShortsColor] = useState(KIT_COLORS[1])
  const [trainerNote, setTrainerNote] = useState('')

  const rawItems = [
    ...(filter === 'matches'
      ? []
      : trainings.map((item) => ({
          id: `t-${item.id}`,
          rawId: item.id,
          rawIso: item.start_time,
          kind: 'training',
          sortTime: new Date(item.start_time).getTime(),
          date: formatDate(item.start_time),
          time: formatTimeRange(item.start_time, item.end_time),
          location: item.location,
          status: item.status,
          title: t.schedule.trainingTitle,
          jersey_color: item.jersey_color,
          jersey_hex: item.jersey_hex,
          shorts_color: item.shorts_color,
          shorts_hex: item.shorts_hex,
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
          rawId: item.id,
          rawIso: item.match_time,
          opponentName: item.opponent,
          kind: 'match',
          sortTime: new Date(item.match_time).getTime(),
          date: formatDate(item.match_time),
          time: formatTimeRange(item.match_time),
          location: item.location,
          status: item.status,
          type: item.type,
          badge: item.type === 'league' ? t.schedule.league : t.schedule.friendly,
          title: `${teamName} vs ${item.opponent}`,
          jersey_color: item.jersey_color,
          jersey_hex: item.jersey_hex,
          shorts_color: item.shorts_color,
          shorts_hex: item.shorts_hex,
          jerseyColor: item.jersey_color,
          jerseyHex: item.jersey_hex,
          shortsColor: item.shorts_color,
          shortsHex: item.shorts_hex,
          trainerNote: item.trainer_note,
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

  const handleStartEdit = (item) => {
    setSelectedEvent(null)
    setEditingEvent({ kind: item.kind, id: item.rawId })
    setFormType(item.kind)
    setDate(item.rawIso ? item.rawIso.slice(0, 10) : '2026-12-10')
    setTime(
      item.rawIso
        ? new Date(item.rawIso).toLocaleTimeString('az-AZ', {
            hour: '2-digit',
            minute: '2-digit',
            hour12: false,
          })
        : '17:30'
    )
    setLocation(item.location || '')
    setOpponent(item.opponentName || '')
    setMatchType(item.type || 'league')
    setJerseyColor(
      KIT_COLORS.find((c) => c.hex === item.jersey_hex) || {
        name: item.jersey_color || KIT_COLORS[0].name,
        hex: item.jersey_hex || KIT_COLORS[0].hex,
      }
    )
    setShortsColor(
      KIT_COLORS.find((c) => c.hex === item.shorts_hex) || {
        name: item.shorts_color || KIT_COLORS[1].name,
        hex: item.shorts_hex || KIT_COLORS[1].hex,
      }
    )
    setTrainerNote(item.trainerNote || '')
  }

  const handleDeleteEvent = (item) => {
    if (item.kind === 'match') {
      onDeleteMatch?.(item.rawId)
    } else {
      onDeleteTraining?.(item.rawId)
    }
    setSelectedEvent(null)
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!date || !time || !location.trim()) return

    if (formType === 'match') {
      if (!opponent.trim()) return
      const payload = {
        date,
        time,
        location: location.trim(),
        opponent: opponent.trim(),
        type: matchType,
        jersey_color: jerseyColor.name,
        jersey_hex: jerseyColor.hex,
        shorts_color: shortsColor.name,
        shorts_hex: shortsColor.hex,
        trainer_note: trainerNote.trim(),
      }
      if (editingEvent?.kind === 'match') {
        onUpdateMatch?.(editingEvent.id, payload)
      } else {
        onAddMatch?.(payload)
      }
      setOpponent('')
    } else if (formType === 'training') {
      const payload = {
        date,
        time,
        location: location.trim(),
        jersey_color: jerseyColor.name,
        jersey_hex: jerseyColor.hex,
        shorts_color: shortsColor.name,
        shorts_hex: shortsColor.hex,
        trainer_note: trainerNote.trim(),
      }
      if (editingEvent?.kind === 'training') {
        onUpdateTraining?.(editingEvent.id, payload)
      } else {
        onAddTraining?.(payload)
      }
    }
    setTrainerNote('')
    setEditingEvent(null)
    setFormType(null)
  }

  return (
    <div className="tsched">
      <div className="tsched-header">
        <h2 className="tpage-title">{t.schedule.title}</h2>
        <div className="tsched-controls">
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

          <div className="tsched-add-btns">
            <button
              type="button"
              className="tbtn tbtn--primary"
              onClick={() => {
                if (formType && !editingEvent) {
                  setFormType(null)
                } else {
                  setEditingEvent(null)
                  setOpponent('')
                  setTrainerNote('')
                  setFormType('training')
                }
              }}
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                {formType && !editingEvent ? 'close' : 'add'}
              </span>
              <span>{t.schedule.addEvent}</span>
            </button>
          </div>
        </div>
      </div>

      {formType && (
        <form className="tsched-form" onSubmit={handleSubmit}>
          {!editingEvent && (
            <div className="tsched-type-switch" role="tablist">
              <button
                type="button"
                role="tab"
                aria-selected={formType === 'training'}
                onClick={() => setFormType('training')}
                className={`tsched-type-btn ${
                  formType === 'training' ? 'tsched-type-btn--active tsched-type-btn--training' : ''
                }`}
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  fitness_center
                </span>
                <span>{t.schedule.trainingType}</span>
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={formType === 'match'}
                onClick={() => setFormType('match')}
                className={`tsched-type-btn ${
                  formType === 'match' ? 'tsched-type-btn--active tsched-type-btn--match' : ''
                }`}
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  sports_soccer
                </span>
                <span>{t.schedule.matchType}</span>
              </button>
            </div>
          )}
          <div className="tsched-form-grid">
            {formType === 'match' && (
              <label className="tsched-field">
                <span>{t.schedule.opponentLabel}</span>
                <input
                  type="text"
                  value={opponent}
                  onChange={(e) => setOpponent(e.target.value)}
                  required
                />
              </label>
            )}
            <label className="tsched-field">
              <span>{t.schedule.dateLabel}</span>
              <input
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
                required
              />
            </label>
            <label className="tsched-field">
              <span>{t.schedule.timeLabel}</span>
              <input
                type="time"
                value={time}
                onChange={(e) => setTime(e.target.value)}
                required
              />
            </label>
            <label className="tsched-field">
              <span>{t.schedule.locationLabel}</span>
              <input
                type="text"
                value={location}
                onChange={(e) => setLocation(e.target.value)}
                required
              />
            </label>
            {formType === 'match' && (
              <label className="tsched-field">
                <span>{t.schedule.typeLabel}</span>
                <select value={matchType} onChange={(e) => setMatchType(e.target.value)}>
                  <option value="league">{t.schedule.league}</option>
                  <option value="friendly">{t.schedule.friendly}</option>
                </select>
              </label>
            )}

            <div className="tsched-field">
              <span>{t.schedule.jerseyLabel}</span>
              <div className="tsched-color-picker">
                <JerseyIcon color={jerseyColor.hex} />
                <div className="tsched-swatches">
                  {KIT_COLORS.map((c) => (
                    <button
                      key={`j-${c.name}`}
                      type="button"
                      title={c.name}
                      aria-label={`${t.schedule.jerseyLabel}: ${c.name}`}
                      onClick={() => setJerseyColor(c)}
                      className={`tsched-swatch ${
                        jerseyColor.hex === c.hex ? 'tsched-swatch--active' : ''
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="tsched-field">
              <span>{t.schedule.shortsLabel}</span>
              <div className="tsched-color-picker">
                <ShortsIcon color={shortsColor.hex} />
                <div className="tsched-swatches">
                  {KIT_COLORS.map((c) => (
                    <button
                      key={`s-${c.name}`}
                      type="button"
                      title={c.name}
                      aria-label={`${t.schedule.shortsLabel}: ${c.name}`}
                      onClick={() => setShortsColor(c)}
                      className={`tsched-swatch ${
                        shortsColor.hex === c.hex ? 'tsched-swatch--active' : ''
                      }`}
                      style={{ backgroundColor: c.hex }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <label className="tsched-field">
              <span>{t.schedule.noteLabel}</span>
              <input
                type="text"
                value={trainerNote}
                placeholder={t.schedule.notePlaceholder}
                onChange={(e) => setTrainerNote(e.target.value)}
              />
            </label>
          </div>
          <div className="tsched-form-actions">
            <button
              type="button"
              className="tbtn tbtn--secondary"
              onClick={() => {
                setEditingEvent(null)
                setFormType(null)
              }}
            >
              {t.schedule.cancel}
            </button>
            <button type="submit" className="tbtn tbtn--primary">
              {t.schedule.save}
            </button>
          </div>
        </form>
      )}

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
                    <span className="player-chip player-chip--primary">
                      {item.type === 'league' ? t.schedule.league : t.schedule.friendly}
                    </span>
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
                      {t.schedule.statusMap[item.status] || item.status}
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
                  jerseyColor={item.jersey_color}
                  jerseyHex={item.jersey_hex}
                  shortsColor={item.shorts_color}
                  shortsHex={item.shorts_hex}
                  jerseyLabel={t.schedule.jerseyLabel}
                  shortsLabel={t.schedule.shortsLabel}
                />
              </div>
            </article>
          </div>
        ))}
        </div>
      )}

      <EventDetailModal
        item={selectedEvent}
        t={{
          nextMatch: t.schedule.matches,
          nextTraining: t.schedule.trainings,
          statusMap: t.schedule.statusMap,
          jerseyLabel: t.schedule.jerseyLabel,
          shortsLabel: t.schedule.shortsLabel,
          eventDetail: t.schedule.eventDetail,
        }}
        onEdit={handleStartEdit}
        onDelete={handleDeleteEvent}
        onClose={() => setSelectedEvent(null)}
      />
    </div>
  )
}

export default TrainerSchedule
