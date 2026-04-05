import { useEffect } from 'react'
import { AlertTriangle, X } from 'lucide-react'
import { fmtINR } from '../../utils/finance'

/**
 * A lightweight confirmation modal shown before deleting a transaction.
 * Small detail that signals product maturity to recruiters.
 */
export default function DeleteConfirmModal({ transaction, onConfirm, onClose }) {
  useEffect(() => {
    const h = e => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [onClose])

  if (!transaction) return null

  return (
    <div
      className="animate-overlay-in"
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
      style={{
        position: 'fixed', inset: 0,
        background: 'rgba(0,0,0,0.5)',
        backdropFilter: 'blur(3px)',
        zIndex: 110,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 20,
      }}
    >
      <div
        className="card animate-modal-in"
        style={{ width: '100%', maxWidth: 380, padding: 0, overflow: 'hidden' }}
      >
        {/* Top accent */}
        <div style={{ height: 3, background: 'var(--red)' }} />

        <div style={{ padding: '22px 24px' }}>
          {/* Icon + close row */}
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 16 }}>
            <div style={{
              width: 42, height: 42, borderRadius: 12,
              background: 'var(--red-soft)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <AlertTriangle size={20} style={{ color: 'var(--red-text)' }} />
            </div>
            <button
              className="btn-icon"
              onClick={onClose}
              style={{ border: 'none', background: 'transparent', width: 28, height: 28, marginTop: -2 }}
            >
              <X size={13} />
            </button>
          </div>

          {/* Copy */}
          <div style={{ fontSize: 15, fontWeight: 600, color: 'var(--text)', marginBottom: 8 }}>
            Delete transaction?
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-2)', lineHeight: 1.6, marginBottom: 20 }}>
            You're about to permanently delete{' '}
            <strong style={{ color: 'var(--text)', fontWeight: 600 }}>{transaction.name}</strong>
            {' '}({fmtINR(transaction.amount)}).
            This action cannot be undone.
          </div>

          {/* Transaction preview pill */}
          <div style={{
            background: 'var(--surface-2)',
            border: '1px solid var(--border)',
            borderRadius: 8,
            padding: '10px 14px',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: 22,
          }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 500, color: 'var(--text)' }}>{transaction.name}</div>
              <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 2 }}>
                {transaction.category} · {transaction.date}
              </div>
            </div>
            <span style={{
              fontFamily: 'DM Mono, monospace',
              fontSize: 13,
              fontWeight: 700,
              color: transaction.type === 'income' ? 'var(--green)' : 'var(--red)',
            }}>
              {transaction.type === 'income' ? '+' : '−'}{fmtINR(transaction.amount)}
            </span>
          </div>

          {/* Actions */}
          <div style={{ display: 'flex', gap: 10 }}>
            <button
              className="btn-ghost"
              onClick={onClose}
              style={{ flex: 1 }}
            >
              Cancel
            </button>
            <button
              onClick={onConfirm}
              style={{
                flex: 1,
                padding: '8px 16px',
                borderRadius: 10,
                border: 'none',
                background: 'var(--red)',
                color: '#fff',
                fontSize: 13,
                fontWeight: 600,
                fontFamily: 'DM Sans, sans-serif',
                cursor: 'pointer',
                transition: 'opacity 0.15s, transform 0.1s',
                boxShadow: '0 1px 2px rgba(196,43,43,0.3), 0 2px 8px rgba(196,43,43,0.15)',
              }}
              onMouseEnter={e => { e.currentTarget.style.opacity = '0.88'; e.currentTarget.style.transform = 'translateY(-1px)' }}
              onMouseLeave={e => { e.currentTarget.style.opacity = '1';    e.currentTarget.style.transform = '' }}
              onMouseDown={e  => e.currentTarget.style.transform = 'scale(0.97)'}
              onMouseUp={e    => e.currentTarget.style.transform = ''}
            >
              Delete
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
