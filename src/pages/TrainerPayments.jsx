
import { useEffect, useState } from 'react'
import './TrainerPayments.css'

function formatDate(dateStr) {
  const d = new Date(dateStr)
  const day = String(d.getDate()).padStart(2, '0')
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const year = d.getFullYear()
  return `${day}/${month}/${year}`
}

function formatPeriodLabel(periodStr, months) {
  const d = new Date(periodStr)
  const monthName = months?.[d.getMonth()] || String(d.getMonth() + 1).padStart(2, '0')
  return `${monthName} ${d.getFullYear()}`
}

function TrainerPayments({
  invoices,
  players,
  handovers,
  cashInHand = 0,
  onRecordCash,
  onHandoverToClub,
  t,
}) {
  const [filter, setFilter] = useState('overdue')
  const [confirmModal, setConfirmModal] = useState(null)
  const playerMap = new Map(players.map((p) => [p.id, p]))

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

  const overdueTotal = invoices
    .filter((inv) => inv.status !== 'paid')
    .reduce((sum, inv) => sum + inv.amount, 0)

  const handedTotal = handovers.reduce((sum, h) => sum + h.amount, 0)

  const filteredInvoices = [...invoices]
    .filter((inv) => {
      if (filter === 'overdue') return inv.status !== 'paid'
      if (filter === 'paid') return inv.status === 'paid'
      return true
    })
    .sort((a, b) => {
      if (a.status !== 'paid' && b.status === 'paid') return -1
      if (a.status === 'paid' && b.status !== 'paid') return 1
      return new Date(b.period) - new Date(a.period)
    })

  return (
    <div className="tpay">
      <h2 className="tpage-title">{t.payments.title}</h2>

      {/* 3 Clear Cash Summary Cards */}
      <div className="tpay-summary-grid">
        <div className="tpay-stat-card tpay-stat-card--cash">
          <div className="tpay-stat-top">
            <span className="tpay-stat-label">{t.payments.cashInHand}</span>
            <span className="material-symbols-outlined tpay-stat-icon" aria-hidden="true">
              account_balance_wallet
            </span>
          </div>
          <div className="tpay-cash-row">
            <strong className="tpay-stat-val">{cashInHand} ₾</strong>
            {cashInHand > 0 && (
              <button
                type="button"
                className="tbtn tbtn--primary tpay-handover-btn"
                onClick={onHandoverToClub}
                onClick={() =>
                  setConfirmModal({
                    type: 'handover',
                    amount: cashInHand,
                  })
                }
              >
                {t.payments.handoverBtn}
              </button>
            )}
          </div>
        </div>

        <div className="tpay-stat-card tpay-stat-card--debt">
          <div className="tpay-stat-top">
            <span className="tpay-stat-label">{t.payments.totalDebt}</span>
            <span className="material-symbols-outlined tpay-stat-icon tpay-stat-icon--danger" aria-hidden="true">
              warning
            </span>
          </div>
          <strong className="tpay-stat-val tpay-stat-val--danger">{overdueTotal} ₾</strong>
        </div>

        <div className="tpay-stat-card tpay-stat-card--handed">
          <div className="tpay-stat-top">
            <span className="tpay-stat-label">{t.payments.handedTotal}</span>
            <span className="material-symbols-outlined tpay-stat-icon tpay-stat-icon--success" aria-hidden="true">
              verified
            </span>
          </div>
          <strong className="tpay-stat-val tpay-stat-val--success">{handedTotal} ₾</strong>
        </div>
      </div>

      <div className="tpay-grid">
        <section className="tpay-section">
          <div className="tpay-section-header">
            <h3 className="tpay-section-title">{t.payments.invoicesTitle}</h3>
            <div className="tpay-filters" role="tablist">
              {[
                { id: 'overdue', label: t.payments.filterOverdue },
                { id: 'all', label: t.payments.filterAll },
                { id: 'paid', label: t.payments.filterPaid },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={filter === tab.id}
                  onClick={() => setFilter(tab.id)}
                  className={`tpay-filter-btn ${filter === tab.id ? 'tpay-filter-btn--active' : ''
                    }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          {filteredInvoices.length === 0 ? (
            <div className="tpage-empty">{t.payments.emptyInvoices}</div>
          ) : (
            <div className="tpay-list">
              {filteredInvoices.map((inv) => {
                const player = playerMap.get(inv.player_id)
                const isPaid = inv.status === 'paid'
                return (
                  <div
                    key={inv.id}
                    className={`tpay-card ${!isPaid ? 'tpay-card--overdue' : ''}`}
                  >
                    <div className="tpay-card-main">
                      <div>
                        <p className="tpay-name">{player?.full_name}</p>
                        <p className="tpay-sub">
                          {formatPeriodLabel(inv.period, t.payments.months)} ·{' '}
                          {t.payments.dueDate}: {formatDate(inv.due_date)}
                        </p>
                      </div>
                      <div className="tpay-right">
                        <strong className="tpay-amount">{inv.amount} ₾</strong>
                        <span
                          className={`tbadge ${isPaid ? 'tbadge--success' : 'tbadge--danger'
                            }`}
                        >
                          {isPaid ? t.payments.paid : t.payments.overdue}
                        </span>
                      </div>
                    </div>

                    {!isPaid && (
                      <button
                        type="button"
                        className="tbtn tbtn--primary tpay-btn"
                        onClick={() => onRecordCash(inv.id)}
                        onClick={() =>
                          setConfirmModal({
                            type: 'cash',
                            invoiceId: inv.id,
                            playerName: player?.full_name || '',
                            periodLabel: formatPeriodLabel(inv.period, t.payments.months),
                            amount: inv.amount,
                          })
                        }
                      >
                        <span className="material-symbols-outlined" aria-hidden="true">
                          payments
                        </span>
                        <span>{t.payments.recordCash}</span>
                      </button>
                    )}
                  </div>
                )
              })}
            </div>
          )}
        </section>

        <section className="tpay-section">
          <div className="tpay-section-header">
            <h3 className="tpay-section-title">{t.payments.handoversTitle}</h3>
            <span className="tpage-count">{handovers.length}</span>
          </div>
          <div className="tpay-list">
            {handovers.map((h) => {
              const isConfirmed = Boolean(h.confirmed_by)
              return (
                <div key={h.id} className="tpay-card">
                  <div className="tpay-card-main">
                    <div>
                      <p className="tpay-name">{h.note}</p>
                      <p className="tpay-sub">{formatDate(h.handed_at)}</p>
                    </div>
                    <div className="tpay-right">
                      <strong className="tpay-amount">{h.amount} ₾</strong>
                      <span
                        className={`tbadge ${isConfirmed ? 'tbadge--success' : 'tbadge--warning'
                          }`}
                      >
                        {isConfirmed ? t.payments.confirmed : t.payments.pending}
                      </span>
                    </div>
                  </div>
                </div>
              )
            })}
          </div>
        </section>
      </div>

      {confirmModal && (
        <div
          className="tpay-confirm-backdrop"
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="tpay-confirm-title"
          onClick={() => setConfirmModal(null)}
        >
          <div className="tpay-confirm-box" onClick={(e) => e.stopPropagation()}>
            <div
              className={`tpay-confirm-icon ${confirmModal.type === 'cash'
                ? 'tpay-confirm-icon--cash'
                : 'tpay-confirm-icon--handover'
                }`}
            >
              <span className="material-symbols-outlined" aria-hidden="true">
                {confirmModal.type === 'cash' ? 'payments' : 'account_balance_wallet'}
              </span>
            </div>

            <h4 id="tpay-confirm-title" className="tpay-confirm-title">
              {confirmModal.type === 'cash'
                ? t.payments.confirmCashTitle
                : t.payments.confirmHandoverTitle}
            </h4>

            {confirmModal.type === 'cash' ? (
              <p className="tpay-confirm-sub">
                {confirmModal.playerName} · {confirmModal.periodLabel}
              </p>
            ) : (
              <p className="tpay-confirm-sub">{t.payments.cashInHand}</p>
            )}

            <strong className="tpay-confirm-amount">{confirmModal.amount} ₾</strong>

            <div className="tpay-confirm-actions">
              <button
                type="button"
                className="tbtn tbtn--secondary"
                onClick={() => setConfirmModal(null)}
              >
                {t.payments.confirmCancel}
              </button>
              <button
                type="button"
                className={`tbtn ${confirmModal.type === 'cash'
                  ? 'tpay-confirm-yes--cash'
                  : 'tbtn--primary'
                  }`}
                onClick={() => {
                  if (confirmModal.type === 'cash') {
                    onRecordCash(confirmModal.invoiceId)
                  } else {
                    onHandoverToClub()
                  }
                  setConfirmModal(null)
                }}
              >
                {t.payments.confirmYes}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default TrainerPayments
