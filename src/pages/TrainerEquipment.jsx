import { useState } from 'react'
import './TrainerEquipment.css'

function formatDate(dateStr) {
  const d = new Date(dateStr)
  const day = String(d.getDate()).padStart(2, '0')
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const year = d.getFullYear()
  return `${day}/${month}/${year}`
}

function TrainerEquipment({ players, equipment, assignments, onAssignEquipment, t }) {
  const [selectedPlayerId, setSelectedPlayerId] = useState(players[0]?.id || '')
  const [selectedEqId, setSelectedEqId] = useState(equipment[0]?.id || '')

  const playerMap = new Map(players.map((p) => [p.id, p]))
  const eqMap = new Map(equipment.map((e) => [e.id, e]))
  const selectedEquipment = eqMap.get(Number(selectedEqId))
  const isOutOfStock = !selectedEquipment || selectedEquipment.stock_quantity <= 0

  const handleAssign = (e) => {
    e.preventDefault()
    if (!selectedPlayerId || !selectedEqId) return
    onAssignEquipment(Number(selectedPlayerId), Number(selectedEqId))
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
            return (
              <div key={item.id} className="teq-card">
                <div>
                  <p className="teq-card-title">{player?.full_name}</p>
                  <p className="teq-card-sub">
                    {eq?.name} ({t.equipment.size}: {eq?.size} · {t.equipment.color}: {eq?.color}) ·{' '}
                    {formatDate(item.issued_at)}
                  </p>
                </div>
                <span
                  className={`tbadge ${
                    item.status === 'issued' ? 'tbadge--success' : 'tbadge--neutral'
                  }`}
                >
                  {item.status === 'issued' ? t.equipment.issued : t.equipment.returned}
                </span>
              </div>
            )
          })}
        </div>
      </div>
    </div>
  )
}

export default TrainerEquipment
