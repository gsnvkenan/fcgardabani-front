import { useEffect } from 'react'
import { JerseyIcon, ShortsIcon } from './KitBadges'
import './EventDetailModal.css'

function EventDetailModal({ item, t, onClose, onEdit, onDelete }) {
  useEffect(() => {
    if (!item) return
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        onClose()
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [item, onClose])

  if (!item) return null

  const isMatch = item.kind === 'match'

  return (
    <div
      className="edmodal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="edmodal-title"
      onClick={onClose}
    >
      <div className="edmodal" onClick={(e) => e.stopPropagation()}>
        <div className="edmodal-header">
          <div className="edmodal-badges">
            <span
              className={`edmodal-type-chip ${
                isMatch ? 'edmodal-type-chip--match' : 'edmodal-type-chip--training'
              }`}
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                {isMatch ? 'sports_soccer' : 'fitness_center'}
              </span>
              <span>{isMatch ? t.nextMatch : t.nextTraining}</span>
            </span>

            {isMatch && item.badge && (
              <span className="player-chip player-chip--primary">{item.badge}</span>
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
              {t.statusMap[item.status] || item.status}
            </span>
          </div>

          <button
            type="button"
            className="edmodal-close"
            onClick={onClose}
            aria-label={t.eventDetail.close}
          >
            <span className="material-symbols-outlined" aria-hidden="true">
              close
            </span>
          </button>
        </div>

        <h3 id="edmodal-title" className="edmodal-title">
          {item.title}
        </h3>

        <div className="edmodal-info-rows">
          <div className="edmodal-info-row">
            <span className="edmodal-info-label">
              <span className="material-symbols-outlined" aria-hidden="true">
                calendar_today
              </span>
              <span>{t.eventDetail.date}</span>
            </span>
            <span className="edmodal-info-val">{item.date}</span>
          </div>

          <div className="edmodal-info-row">
            <span className="edmodal-info-label">
              <span className="material-symbols-outlined" aria-hidden="true">
                schedule
              </span>
              <span>{t.eventDetail.time}</span>
            </span>
            <span className="edmodal-info-val">{item.time}</span>
          </div>

          <div className="edmodal-info-row">
            <span className="edmodal-info-label">
              <span className="material-symbols-outlined" aria-hidden="true">
                {isMatch ? 'stadium' : 'location_on'}
              </span>
              <span>{t.eventDetail.location}</span>
            </span>
            <span className="edmodal-info-val">{item.location}</span>
          </div>
        </div>

        {(item.jerseyColor || item.shortsColor) && (
          <div className="edmodal-kit-box">
            <span className="edmodal-section-label">{t.eventDetail.kit}</span>
            <div className="edmodal-kit-items">
              {item.jerseyColor && (
                <div className="edmodal-kit-item">
                  <JerseyIcon color={item.jerseyHex || '#A61B1B'} />
                  <span>
                    {t.jerseyLabel}: <strong>{item.jerseyColor}</strong>
                  </span>
                </div>
              )}
              {item.shortsColor && (
                <div className="edmodal-kit-item">
                  <ShortsIcon color={item.shortsHex || '#FFFFFF'} />
                  <span>
                    {t.shortsLabel}: <strong>{item.shortsColor}</strong>
                  </span>
                </div>
              )}
            </div>
          </div>
        )}

        <div className="edmodal-note-box">
          <div className="edmodal-note-head">
            <span className="material-symbols-outlined" aria-hidden="true">
              sticky_note_2
            </span>
            <span>{t.eventDetail.trainerNote}</span>
          </div>
          <p className="edmodal-note-text">
            {item.trainerNote || t.eventDetail.noNote}
          </p>
        </div>

        {(onEdit || onDelete) && (
          <div className="edmodal-actions">
            {onEdit && (
              <button
                type="button"
                className="edmodal-action-btn edmodal-action-btn--edit"
                onClick={() => onEdit(item)}
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  edit
                </span>
                <span>{t.eventDetail.editBtn || 'Düzəliş et'}</span>
              </button>
            )}
            {onDelete && (
              <button
                type="button"
                className="edmodal-action-btn edmodal-action-btn--delete"
                onClick={() => onDelete(item)}
              >
                <span className="material-symbols-outlined" aria-hidden="true">
                  delete
                </span>
                <span>{t.eventDetail.deleteBtn || 'Sil'}</span>
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}

export default EventDetailModal
