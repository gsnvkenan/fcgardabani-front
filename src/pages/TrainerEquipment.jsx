import { useEffect, useState } from 'react'
import './TrainerEquipment.css'

function formatDate(dateStr) {
  const d = new Date(dateStr)
  const day = String(d.getDate()).padStart(2, '0')
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const year = d.getFullYear()
  return `${day}/${month}/${year}`
}

function TrainerEquipment({
  players,
  equipment,
  assignments,
  onAssignEquipment,
  onReturnEquipment,
  t,
}) {
  const [selectedPlayerId, setSelectedPlayerId] = useState(players[0]?.id || '')
  const [selectedEqId, setSelectedEqId] = useState(equipment[0]?.id || '')
  const [confirmModal, setConfirmModal] = useState(null)

  const playerMap = new Map(players.map((p) => [p.id, p]))
  const eqMap = new Map(equipment.map((e) => [e.id, e]))
  const selectedEquipment = eqMap.get(Number(selectedEqId))
  const isOutOfStock = !selectedEquipment || selectedEquipment.stock_quantity <= 0

  useEffect(() => {
    if (!confirmModal) return
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setConfirmModal(null)
      }
    }
    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [confirmModal])

  const handleAssign = (e) => {
    e.preventDefault()
    if (!selectedPlayerId || !selectedEqId || isOutOfStock) return
    const player = playerMap.get(Number(selectedPlayerId))
    const eq = eqMap.get(Number(selectedEqId))
    setConfirmModal({
      type: 'assign',
      playerId: Number(selectedPlayerId),
      equipmentId: Number(selectedEqId),
      playerName: player?.full_name || '',
      eqLabel: `${eq?.name} (${eq?.size} · ${eq?.color})`,
    })
  }

  return (
    <div className="teq">
      <h2 className="tpage-title">{t.equipment.title}</h2>

      <form className="teq-assign-form" onSubmit={handleAssign}>
        <h3 className="teq-sub-title">{t.equipment.assignTitle}</h3>
        <div className="teq-form-row">
          <label className="teq-field">
            <span>{t.equipment.selectPlayer}</span>
            <select
              value={selectedPlayerId}
              onChange={(e) => setSelectedPlayerId(e.target.value)}
            >
              {players.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.full_name}
                </option>
              ))}
            </select>
          </label>

          <label className="teq-field">
            <span>{t.equipment.selectItem}</span>
            <select value={selectedEqId} onChange={(e) => setSelectedEqId(e.target.value)}>
              {equipment.map((eq) => (
                <option key={eq.id} value={eq.id}>
                  {eq.name} ({eq.size} · {eq.color}) — {t.equipment.stockLeft}: {eq.stock_quantity}
                </option>
              ))}
            </select>
          </label>

          <button type="submit" className="tbtn tbtn--primary teq-submit" disabled={isOutOfStock}>
            <span className="material-symbols-outlined" aria-hidden="true">
              inventory_2
            </span>
            <span>{t.equipment.assignBtn}</span>
          </button>
        </div>
      </form>

      <div className="teq-list-section">
        <h3 className="teq-sub-title">{t.equipment.issuedListTitle}</h3>
        <div className="teq-list">
          {assignments.map((item) => {
            const player = playerMap.get(item.player_id)
            const eq = eqMap.get(item.equipment_id)
            const isIssued = item.status === 'issued'
            return (
              <div key={item.id} className="teq-card">
                <div>
                  <p className="teq-card-title">{player?.full_name}</p>
                  <p className="teq-card-sub">
                    {eq?.name} ({t.equipment.size}: {eq?.size} · {t.equipment.color}: {eq?.color}) ·{' '}
                    {formatDate(item.issued_at)}
                  </p>
                </div>
                <div className="teq-card-right">
                  <span
                    className={`tbadge ${
                      isIssued ? 'tbadge--success' : 'tbadge--neutral'
                    }`}
                  >
                    {isIssued ? t.equipment.issued : t.equipment.returned}
                  </span>

                  {isIssued && onReturnEquipment && (
                    <button
                      type="button"
                      className="teq-return-btn"
                      onClick={() =>
                        setConfirmModal({
                          type: 'return',
                          assignmentId: item.id,
                          playerName: player?.full_name || '',
                          eqLabel: `${eq?.name} (${eq?.size} · ${eq?.color})`,
                        })
                      }
                    >
                      <span className="material-symbols-outlined" aria-hidden="true">
                        assignment_return
                      </span>
                      <span>{t.equipment.returnBtn}</span>
                    </button>
                  )}
                </div>
              </div>
            )
          })}
        </div>
      </div>

      {confirmModal && (
        <div
          className="teq-confirm-backdrop"
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="teq-confirm-title"
          onClick={() => setConfirmModal(null)}
        >
          <div className="teq-confirm-box" onClick={(e) => e.stopPropagation()}>
            <div
              className={`teq-confirm-icon ${
                confirmModal.type === 'assign'
                  ? 'teq-confirm-icon--assign'
                  : 'teq-confirm-icon--return'
              }`}
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                {confirmModal.type === 'assign' ? 'inventory_2' : 'assignment_return'}
              </span>
            </div>

            <h4 id="teq-confirm-title" className="teq-confirm-title">
              {confirmModal.type === 'assign'
                ? t.equipment.confirmAssignTitle
                : t.equipment.confirmReturnTitle}
            </h4>

            <p className="teq-confirm-sub">{confirmModal.playerName}</p>
            <p className="teq-confirm-item">{confirmModal.eqLabel}</p>

            <div className="teq-confirm-actions">
              <button
                type="button"
                className="tbtn tbtn--secondary"
                onClick={() => setConfirmModal(null)}
              >
                {t.equipment.confirmCancel}
              </button>
              <button
                type="button"
                className={`tbtn ${
                  confirmModal.type === 'assign'
                    ? 'teq-confirm-yes--assign'
                    : 'tbtn--primary'
                }`}
                onClick={() => {
                  if (confirmModal.type === 'assign') {
                    onAssignEquipment(confirmModal.playerId, confirmModal.equipmentId)
                  } else {
                    onReturnEquipment?.(confirmModal.assignmentId)
                  }
                  setConfirmModal(null)
                }}
              >
                {t.equipment.confirmYes}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default TrainerEquipment
