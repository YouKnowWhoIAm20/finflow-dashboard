import { useState, useEffect, useRef } from 'react'
import { X, Plus, Pencil } from 'lucide-react'
import { EXPENSE_CATEGORIES, INCOME_CATEGORIES, CATEGORY_CONFIG } from '../../data/mockData'

const DEFAULT_FORM = {
  name: '',
  amount: '',
  date: new Date().toISOString().split('T')[0],
  type: 'expense',
  category: 'Food',
}

export default function TransactionModal({ transaction, onSave, onClose }) {
  const [form, setForm]     = useState(DEFAULT_FORM)
  const [errors, setErrors] = useState({})
  const nameRef = useRef(null)
  const isEditing = !!transaction

  useEffect(() => {
    setForm(transaction
      ? { name: transaction.name, amount: String(transaction.amount), date: transaction.date, type: transaction.type, category: transaction.category }
      : DEFAULT_FORM
    )
    setErrors({})
    setTimeout(() => nameRef.current?.focus(), 100)
  }, [transaction])

  const categories = form.type === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES

  function set(field, value) {
    setForm(prev => {
      const next = { ...prev, [field]: value }
      if (field === 'type') {
        const cats = value === 'expense' ? EXPENSE_CATEGORIES : INCOME_CATEGORIES
        if (!cats.includes(prev.category)) next.category = cats[0]
      }
      return next
    })
    if (errors[field]) setErrors(prev => ({ ...prev, [field]: null }))
  }

  function validate() {
    const e = {}
    if (!form.name.trim())                        e.name   = 'Description is required'
    if (!form.amount || Number(form.amount) <= 0) e.amount = 'Enter a valid positive amount'
    if (!form.date)                               e.date   = 'Date is required'
    return e
  }

  function handleSubmit() {
    const e = validate()
    if (Object.keys(e).length) { setErrors(e); return }
    onSave({ name: form.name.trim(), amount: Number(form.amount), date: form.date, type: form.type, category: form.category })
  }

  useEffect(() => {
    const h = e => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', h)
    return () => window.removeEventListener('keydown', h)
  }, [onClose])

  const catCfg = CATEGORY_CONFIG[form.category]

  return (
    <div
      className="animate-overlay-in"
      onClick={e => { if (e.target === e.currentTarget) onClose() }}
      style={{
        position: 'fixed', inset: 0,
        background: 'rgba(0,0,0,0.5)',
        backdropFilter: 'blur(3px)',
        zIndex: 100,
        display: 'flex', alignItems: 'center', justifyContent: 'center',
        padding: 20,
      }}
    >
      <div
        className="card animate-modal-in"
        style={{ width: '100%', maxWidth: 440, padding: 0, overflow: 'hidden' }}
      >
        {/* ── Header ──────────────────────────────── */}
        <div style={{
          padding: '20px 22px 16px',
          borderBottom: '1px solid var(--border)',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <div style={{
              width: 30, height: 30, borderRadius: 8,
              background: isEditing ? 'var(--accent-soft)' : 'var(--green-soft)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              {isEditing
                ? <Pencil size={14} style={{ color: 'var(--accent-text)' }} />
                : <Plus   size={14} style={{ color: 'var(--green-text)' }} />
              }
            </div>
            <span style={{ fontSize: 15, fontWeight: 600, color: 'var(--text)' }}>
              {isEditing ? 'Edit Transaction' : 'New Transaction'}
            </span>
          </div>
          <button
            className="btn-icon"
            onClick={onClose}
            style={{ border: 'none', background: 'transparent', width: 28, height: 28 }}
          >
            <X size={14} />
          </button>
        </div>

        {/* ── Type toggle ─────────────────────────── */}
        <div style={{ padding: '16px 22px 0' }}>
          <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: 8 }}>
            Type
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8 }}>
            {['expense', 'income'].map(t => (
              <button
                key={t}
                onClick={() => set('type', t)}
                style={{
                  padding: '9px 12px',
                  border: `1.5px solid ${form.type === t ? (t === 'income' ? 'var(--green)' : 'var(--red)') : 'var(--border)'}`,
                  borderRadius: 8,
                  background: form.type === t ? (t === 'income' ? 'var(--green-soft)' : 'var(--red-soft)') : 'var(--surface-2)',
                  color: form.type === t ? (t === 'income' ? 'var(--green-text)' : 'var(--red-text)') : 'var(--text-2)',
                  fontSize: 13,
                  fontWeight: form.type === t ? 600 : 400,
                  fontFamily: 'DM Sans, sans-serif',
                  cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                  transition: 'all 0.15s',
                }}
              >
                <span style={{ fontSize: 14 }}>{t === 'income' ? '↑' : '↓'}</span>
                {t.charAt(0).toUpperCase() + t.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* ── Form fields ─────────────────────────── */}
        <div style={{ padding: '16px 22px', display: 'flex', flexDirection: 'column', gap: 14 }}>
          {/* Description */}
          <Field label="Description" error={errors.name}>
            <input
              ref={nameRef}
              className="form-input"
              value={form.name}
              onChange={e => set('name', e.target.value)}
              onKeyDown={e => e.key === 'Enter' && handleSubmit()}
              placeholder="e.g. Netflix subscription, Salary…"
              style={errors.name ? { borderColor: 'var(--red)', boxShadow: '0 0 0 3px var(--red-soft)' } : {}}
            />
          </Field>

          {/* Amount + Date row */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}>
            <Field label="Amount (₹)" error={errors.amount}>
              <div style={{ position: 'relative' }}>
                <span style={{
                  position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)',
                  fontSize: 13.5, color: 'var(--text-3)', pointerEvents: 'none', fontFamily: 'DM Mono, monospace',
                }}>₹</span>
                <input
                  className="form-input"
                  type="number" min="1" step="any"
                  value={form.amount}
                  onChange={e => set('amount', e.target.value)}
                  placeholder="0"
                  style={{
                    paddingLeft: 24,
                    fontFamily: 'DM Mono, monospace',
                    ...(errors.amount ? { borderColor: 'var(--red)', boxShadow: '0 0 0 3px var(--red-soft)' } : {}),
                  }}
                />
              </div>
            </Field>

            <Field label="Date" error={errors.date}>
              <input
                className="form-input"
                type="date"
                value={form.date}
                onChange={e => set('date', e.target.value)}
              />
            </Field>
          </div>

          {/* Category */}
          <Field label="Category">
            <div style={{ position: 'relative' }}>
              {catCfg && (
                <span style={{
                  position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)',
                  fontSize: 14, pointerEvents: 'none', lineHeight: 1,
                }}>
                  {catCfg.icon}
                </span>
              )}
              <select
                className="form-input"
                value={form.category}
                onChange={e => set('category', e.target.value)}
                style={{ cursor: 'pointer', paddingLeft: catCfg ? 30 : 12 }}
              >
                {categories.map(c => (
                  <option key={c} value={c}>{c}</option>
                ))}
              </select>
            </div>
          </Field>
        </div>

        {/* ── Actions ─────────────────────────────── */}
        <div style={{
          padding: '14px 22px 20px',
          borderTop: '1px solid var(--border)',
          display: 'flex', gap: 10, justifyContent: 'flex-end',
        }}>
          <button className="btn-ghost" onClick={onClose}>Cancel</button>
          <button className="btn-primary" onClick={handleSubmit} style={{ minWidth: 140 }}>
            {isEditing ? 'Save Changes' : '+ Add Transaction'}
          </button>
        </div>
      </div>
    </div>
  )
}

function Field({ label, error, children }) {
  return (
    <div>
      <label style={{
        display: 'block',
        fontSize: 11,
        fontWeight: 700,
        color: error ? 'var(--red-text)' : 'var(--text-3)',
        textTransform: 'uppercase',
        letterSpacing: '0.6px',
        marginBottom: 6,
      }}>
        {label}
      </label>
      {children}
      {error && (
        <div style={{ fontSize: 11.5, color: 'var(--red)', marginTop: 5, display: 'flex', alignItems: 'center', gap: 4 }}>
          ⚠ {error}
        </div>
      )}
    </div>
  )
}
