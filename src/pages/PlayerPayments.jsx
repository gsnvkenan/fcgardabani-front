import './PlayerPayments.css'

function formatPeriodLabel(periodStr, months) {
  const d = new Date(periodStr)
  const monthName = months?.[d.getMonth()] || String(d.getMonth() + 1).padStart(2, '0')
  return `${monthName} ${d.getFullYear()}`
}

function formatDate(dateStr) {
  const d = new Date(dateStr)
  const day = String(d.getDate()).padStart(2, '0')
  const month = String(d.getMonth() + 1).padStart(2, '0')
  const year = d.getFullYear()
  return `${day}/${month}/${year}`
}

function getMethodIcon(method) {
  if (method === 'online') return 'credit_card'
  if (method === 'bank_transfer') return 'account_balance'
  return 'payments'
}

function PlayerPayments({ invoices, payments, onPayInvoice, t }) {
  const totalPaid = payments.reduce((sum, p) => sum + p.amount, 0)
  const totalDebt = invoices
    .filter((inv) => inv.status !== 'paid')
    .reduce((sum, inv) => sum + inv.amount, 0)

  const invoiceById = new Map(invoices.map((inv) => [inv.id, inv]))

  return (
    <div className="ppay">
      <h2 className="ppay-title">{t.payments.title}</h2>

      <div className="ppay-summary-grid">
        <div className="ppay-stat-card ppay-stat-card--paid">
          <div className="ppay-stat-head">
            <span className="material-symbols-outlined ppay-stat-icon ppay-stat-icon--success" aria-hidden="true">
              check_circle
            </span>
            <span className="ppay-stat-label">{t.payments.totalPaid}</span>
          </div>
          <strong className="ppay-stat-value ppay-stat-value--success">{totalPaid} ₾</strong>
        </div>

        <div className={`ppay-stat-card ${totalDebt > 0 ? 'ppay-stat-card--debt' : ''}`}>
          <div className="ppay-stat-head">
            <span
              className={`material-symbols-outlined ppay-stat-icon ${totalDebt > 0 ? 'ppay-stat-icon--error' : 'ppay-stat-icon--neutral'
                }`}
              aria-hidden="true"
            >
              {totalDebt > 0 ? 'error' : 'verified'}
            </span>
            <span className="ppay-stat-label">{t.payments.currentDebt}</span>
          </div>
          <strong
            className={`ppay-stat-value ${totalDebt > 0 ? 'ppay-stat-value--error' : 'ppay-stat-value--neutral'
              }`}
          >
            {totalDebt} ₾
          </strong>
        </div>
      </div>

      <div className="ppay-sections-grid">
        <section className="ppay-section">
          <div className="ppay-section-header">
            <h3 className="ppay-section-title">{t.payments.invoicesTitle}</h3>
            <span className="ppay-section-count">{invoices.length}</span>
          </div>

          <div className="ppay-list">
            {invoices.map((inv) => {
              const isPaid = inv.status === 'paid'
              return (
                <div
                  key={inv.id}
                  className={`ppay-item-card ${isPaid ? 'ppay-item-card--paid' : 'ppay-item-card--overdue'
                    }`}
                >
                  <div className="ppay-item-main">
                    <div className="ppay-item-left">
                      <span
                        className={`material-symbols-outlined ppay-item-icon ${isPaid ? 'ppay-item-icon--paid' : 'ppay-item-icon--overdue'
                          }`}
                        aria-hidden="true"
                      >
                        {isPaid ? 'receipt_long' : 'warning'}
                      </span>
                      <div>
                        <p className="ppay-item-title">
                          {formatPeriodLabel(inv.period, t.payments.months)}
                        </p>
                        <p className="ppay-item-sub">
                          {t.payments.monthlyFeeLabel} · {t.payments.dueDate}:{' '}
                          {formatDate(inv.due_date)}
                        </p>
                      </div>
                    </div>

                    <div className="ppay-item-right">
                      <span className="ppay-amount">{inv.amount} ₾</span>
                      <span
                        className={`ppay-status-chip ${isPaid ? 'ppay-status-chip--paid' : 'ppay-status-chip--overdue'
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
          <div className="ppay-section-header">
            <h3 className="ppay-section-title">{t.payments.historyTitle}</h3>
            <span className="ppay-section-count">{payments.length}</span>
          </div>

          {payments.length === 0 ? (
            <div className="ppay-empty">{t.payments.empty}</div>
          ) : (
            <div className="ppay-list">
              {payments.map((pay) => {
                const linkedInvoice = invoiceById.get(pay.invoice_id)
                return (
                  <div key={pay.id} className="ppay-item-card">
                    <div className="ppay-item-main">
                      <div className="ppay-item-left">
                        <span
                          className="material-symbols-outlined ppay-item-icon ppay-item-icon--method"
                          aria-hidden="true"
                        >
                          {getMethodIcon(pay.method)}
                        </span>
                        <div>
                          <p className="ppay-item-title">
                            {linkedInvoice
                              ? formatPeriodLabel(linkedInvoice.period, t.payments.months)
                              : t.methodMap[pay.method] || pay.method}
                          </p>
                          <p className="ppay-item-sub">
                            {t.methodMap[pay.method] || pay.method} · {formatDate(pay.paid_at)}
                          </p>
                          <span className="ppay-receipt-pill">
                            {t.payments.receipt}: {pay.receipt_no}
                          </span>
                        </div>
                      </div>

                      <div className="ppay-item-right">
                        <span className="ppay-amount">{pay.amount} ₾</span>
                        <span className="ppay-status-chip ppay-status-chip--paid">
                          {t.statusMap.paid}
                        </span>
                      </div>
                    </div>
                  </div>
                )
              })}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

export default PlayerPayments
