import { Plus, Search, SlidersHorizontal } from 'lucide-react'
import TransactionTable from '../components/transactions/TransactionTable'
import { getTotalIncome, getTotalExpenses, fmtINR } from '../utils/finance'
import { useMemo } from 'react'

export default function Transactions({
  transactions,
  filteredTransactions,
  filter,
  setFilter,
  sort,
  toggleSort,
  role,
  onAdd,
  onEdit,
  onDelete,
}) {
  const income   = useMemo(() => getTotalIncome(filteredTransactions),   [filteredTransactions])
  const expenses = useMemo(() => getTotalExpenses(filteredTransactions), [filteredTransactions])

  const hasActiveFilter = filter.type !== 'all' || filter.search.trim() !== ''

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 20 }}>

      {/* ── Page Header ─────────────────────────────────────────────── */}
      <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12 }}>
        <div>
          <h1 className="page-title">Transactions</h1>
          <p style={{ fontSize: 13, color: 'var(--text-3)', marginTop: 4 }}>
            {transactions.length} total entries
          </p>
        </div>

        {role === 'admin' && (
          <button className="btn-primary" onClick={onAdd}>
            <Plus size={14} /> New Transaction
          </button>
        )}
      </div>

      {/* ── Filter Bar ──────────────────────────────────────────────── */}
      <div className="card" style={{ padding: '14px 18px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          {/* Search */}
          <div style={{ position: 'relative', flex: '1 1 180px', minWidth: 160 }}>
            <Search
              size={13}
              style={{ position: 'absolute', left: 10, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-3)', pointerEvents: 'none' }}
            />
            <input
              className="form-input"
              style={{ paddingLeft: 30, height: 36 }}
              placeholder="Search by name or category…"
              value={filter.search}
              onChange={e => setFilter(f => ({ ...f, search: e.target.value }))}
            />
          </div>

          {/* Divider */}
          <div style={{ width: 1, height: 24, background: 'var(--border)', flexShrink: 0 }} />

          {/* Type filters */}
          <div style={{ display: 'flex', gap: 6 }}>
            {[
              { key: 'all',     label: 'All' },
              { key: 'income',  label: 'Income' },
              { key: 'expense', label: 'Expense' },
            ].map(({ key, label }) => (
              <button
                key={key}
                className={`filter-btn ${filter.type === key ? 'active' : ''}`}
                style={{ height: 34 }}
                onClick={() => setFilter(f => ({ ...f, type: key }))}
              >
                {label}
              </button>
            ))}
          </div>

          {/* Clear filters */}
          {hasActiveFilter && (
            <button
              onClick={() => setFilter({ type: 'all', search: '' })}
              style={{
                fontSize: 12,
                color: 'var(--text-3)',
                background: 'none',
                border: 'none',
                cursor: 'pointer',
                padding: '4px 6px',
                borderRadius: 6,
                transition: 'color 0.15s',
                fontFamily: 'DM Sans, sans-serif',
              }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--text)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--text-3)'}
            >
              ✕ Clear
            </button>
          )}
        </div>
      </div>

      {/* ── Viewer notice ────────────────────────────────────────────── */}
      {role === 'viewer' && (
        <div style={{
          background: 'var(--amber-soft)',
          border: '1px solid var(--amber)',
          borderRadius: 10,
          padding: '11px 16px',
          fontSize: 13,
          color: 'var(--amber-text)',
          display: 'flex',
          alignItems: 'center',
          gap: 8,
        }}>
          <SlidersHorizontal size={14} />
          Viewer mode — switch to Admin in the top bar to add, edit, or delete transactions.
        </div>
      )}

      {/* ── Table ────────────────────────────────────────────────────── */}
      <TransactionTable
        transactions={filteredTransactions}
        sort={sort}
        toggleSort={toggleSort}
        role={role}
        onEdit={onEdit}
        onDelete={onDelete}
      />

      {/* ── Footer summary ───────────────────────────────────────────── */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'wrap',
        gap: 8,
      }}>
        <span style={{ fontSize: 12, color: 'var(--text-3)' }}>
          Showing {filteredTransactions.length} of {transactions.length} transaction{transactions.length !== 1 ? 's' : ''}
          {hasActiveFilter ? ' (filtered)' : ''}
        </span>
        {filteredTransactions.length > 0 && (
          <div style={{ display: 'flex', gap: 16, fontSize: 12 }}>
            <span style={{ color: 'var(--green)', fontFamily: 'DM Mono, monospace', fontWeight: 500 }}>
              +{fmtINR(income, true)} in
            </span>
            <span style={{ color: 'var(--red)', fontFamily: 'DM Mono, monospace', fontWeight: 500 }}>
              −{fmtINR(expenses, true)} out
            </span>
          </div>
        )}
      </div>
    </div>
  )
}
