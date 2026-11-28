import './PlayerPayments.css'

function formatPeriod(periodStr) {
  const date = new Date(periodStr)
  return date.toLocaleDateString('az-AZ', {
    month: 'long',
    year: 'numeric',
  })
}

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('az-AZ', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
  })
}

function PlayerPayments({ invoices, payments, onPayInvoice, t }) {
  const totalPaid = payments.reduce((sum, p) => sum + p.amount, 0)
  const totalDebt = invoices
    .filter((inv) => inv.status !== 'paid')
    .reduce((sum, inv) => sum + inv.amount, 0)

  return (
    <div className="ppay">
      <h2 className="ppay-title">{t.payments.title}</h2>

      <div className="ppay-summary-grid">
        <div className="ppay-stat-card">
          <span className="ppay-stat-label">{t.payments.totalPaid}</span>
          <strong className="ppay-stat-value ppay-stat-value--success">{totalPaid} ₼</strong>
        </div>
        <div className="ppay-stat-card">
          <span className="ppay-stat-label">{t.payments.currentDebt}</span>
          <strong
            className={`ppay-stat-value ${
              totalDebt > 0 ? 'ppay-stat-value--error' : 'ppay-stat-value--neutral'
            }`}
          >
            {totalDebt} ₼
          </strong>
        </div>
      </div>

      <section className="ppay-section">
        <h3 className="ppay-section-title">{t.payments.invoicesTitle}</h3>
        <div className="ppay-list">
          {invoices.map((inv) => {
            const isPaid = inv.status === 'paid'
            return (
              <div key={inv.id} className="ppay-item-card">
                <div className="ppay-item-main">
                  <div>
                    <p className="ppay-item-title">{formatPeriod(inv.period)}</p>
                    <p className="ppay-item-sub">
                      {t.payments.dueDate}: {formatDate(inv.due_date)}
                    </p>
                  </div>
                  <div className="ppay-item-right">
                    <span className="ppay-amount">{inv.amount} ₼</span>
                    <span
                      className={`ppay-status-chip ${
                        isPaid ? 'ppay-status-chip--paid' : 'ppay-status-chip--overdue'
                      }`}
                    >
                      {t.statusMap[inv.status] || inv.status}
                    </span>
                  </div>
                </div>
                {!isPaid && (
                  <button
                    type="button"
                    className="ppay-pay-btn"
                    onClick={() => onPayInvoice(inv.id)}
                  >
                    <span className="material-symbols-outlined" aria-hidden="true">
                      credit_card
                    </span>
                    <span>{t.payments.payNow}</span>
                  </button>
                )}
              </div>
            )
          })}
        </div>
      </section>

      <section className="ppay-section">
        <h3 className="ppay-section-title">{t.payments.historyTitle}</h3>
        {payments.length === 0 ? (
          <div className="ppay-empty">{t.payments.empty}</div>
        ) : (
          <div className="ppay-list">
            {payments.map((pay) => (
              <div key={pay.id} className="ppay-item-card">
                <div className="ppay-item-main">
                  <div>
                    <p className="ppay-item-title">{t.methodMap[pay.method] || pay.method}</p>
                    <p className="ppay-item-sub">
                      {formatDate(pay.paid_at)} ·{' '}
                      <span className="ppay-receipt">{pay.receipt_no}</span>
                    </p>
                  </div>
                  <div className="ppay-item-right">
                    <span className="ppay-amount">{pay.amount} ₼</span>
                    <span className="ppay-status-chip ppay-status-chip--paid">
                      {t.statusMap.paid}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  )
}

export default PlayerPayments
