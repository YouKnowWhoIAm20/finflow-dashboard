import { ChevronUp, ChevronDown, ChevronsUpDown, Pencil, Trash2 } from 'lucide-react'
import CategoryBadge from '../ui/CategoryBadge'
import EmptyState from '../ui/EmptyState'
import { fmtINR, fmtDate } from '../../utils/finance'

function SortIcon({ column, sort }) {
  if (sort.column !== column) return <ChevronsUpDown size={11} style={{ opacity: 0.25 }} />
  return sort.direction === 'asc'
    ? <ChevronUp   size={11} style={{ color: 'var(--accent)' }} />
    : <ChevronDown size={11} style={{ color: 'var(--accent)' }} />
}

function TypeBadge({ type }) {
  return (
    <span className={`badge badge-${type}`}>
      {type === 'income' ? '↑' : '↓'} {type.charAt(0).toUpperCase() + type.slice(1)}
    </span>
  )
}

const COLS = [
  { key: 'date',   label: 'Date',        sortable: true,  width: '130px' },
  { key: 'name',   label: 'Description', sortable: true,  width: 'auto'  },
  { key: null,     label: 'Category',    sortable: false, width: '130px' },
  { key: null,     label: 'Type',        sortable: false, width: '100px' },
  { key: 'amount', label: 'Amount',      sortable: true,  width: '120px' },
]

export default function TransactionTable({ transactions, sort, toggleSort, role, onEdit, onDelete, onAdd }) {
  const thBase = {
    padding: '11px 16px',
    textAlign: 'left',
    fontSize: 11,
    fontWeight: 700,
    textTransform: 'uppercase',
    letterSpacing: '0.65px',
    whiteSpace: 'nowrap',
    userSelect: 'none',
    background: 'var(--surface-2)',
    borderBottom: '1px solid var(--border)',
  }

  return (
    <div style={{
      overflowX: 'auto',
      borderRadius: 12,
      border: '1px solid var(--border)',
      background: 'var(--surface)',
    }}>
      <table
        className="table-sticky-head"
        style={{ width: '100%', borderCollapse: 'collapse', tableLayout: 'fixed' }}
      >
        <colgroup>
          {COLS.map(({ key, width }) => <col key={key ?? Math.random()} style={{ width }} />)}
          {role === 'admin' && <col style={{ width: '90px' }} />}
        </colgroup>

        <thead>
          <tr>
            {COLS.map(({ key, label, sortable }) => (
              <th
                key={label}
                style={{
                  ...thBase,
                  color: sort.column === key ? 'var(--accent-text)' : 'var(--text-3)',
                  cursor: sortable ? 'pointer' : 'default',
                  transition: 'color 0.15s',
                }}
                onClick={() => sortable && key && toggleSort(key)}
              >
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                  {label}
                  {sortable && key && <SortIcon column={key} sort={sort} />}
                </span>
              </th>
            ))}
            {role === 'admin' && (
              <th style={{ ...thBase, color: 'var(--text-3)', cursor: 'default', textAlign: 'right' }}>
                Actions
              </th>
            )}
          </tr>
        </thead>

        <tbody>
          {transactions.length === 0 ? (
            <tr>
              <td colSpan={role === 'admin' ? 6 : 5}>
                <EmptyState
                  icon="🔍"
                  title="No transactions match"
                  description="Try adjusting your search or filter to find what you're looking for."
                />
              </td>
            </tr>
          ) : (
            transactions.map((txn, i) => (
              <TxnRow
                key={txn.id}
                txn={txn}
                role={role}
                onEdit={onEdit}
                onDelete={onDelete}
                index={i}
              />
            ))
          )}
        </tbody>
      </table>
    </div>
  )
}

function TxnRow({ txn, role, onEdit, onDelete, index }) {
  const td = {
    padding: '12px 16px',
    fontSize: 13.5,
    borderTop: '1px solid var(--border)',
    verticalAlign: 'middle',
  }

  return (
    <tr
      style={{
        transition: 'background 0.1s',
        animation: `fadeUp 0.3s cubic-bezier(0.22,1,0.36,1) both`,
        animationDelay: `${Math.min(index * 0.03, 0.25)}s`,
      }}
      onMouseEnter={e => e.currentTarget.querySelectorAll('td').forEach(t => t.style.background = 'var(--surface-2)')}
      onMouseLeave={e => e.currentTarget.querySelectorAll('td').forEach(t => t.style.background = '')}
    >
      {/* Date */}
      <td style={td}>
        <span style={{ fontFamily: 'DM Mono, monospace', fontSize: 12, color: 'var(--text-2)', letterSpacing: '0.01em' }}>
          {fmtDate(txn.date)}
        </span>
      </td>

      {/* Name */}
      <td style={{ ...td, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', maxWidth: 0 }}>
        <span style={{ fontWeight: 500, color: 'var(--text)' }} title={txn.name}>{txn.name}</span>
      </td>

      {/* Category */}
      <td style={td}>
        <CategoryBadge category={txn.category} />
      </td>

      {/* Type */}
      <td style={td}>
        <TypeBadge type={txn.type} />
      </td>

      {/* Amount */}
      <td style={td}>
        <span style={{
          fontFamily: 'DM Mono, monospace',
          fontSize: 13,
          fontWeight: 700,
          color: txn.type === 'income' ? 'var(--green)' : 'var(--red)',
          letterSpacing: '-0.2px',
        }}>
          {txn.type === 'income' ? '+' : '−'}{fmtINR(txn.amount)}
        </span>
      </td>

      {/* Actions */}
      {role === 'admin' && (
        <td style={{ ...td, textAlign: 'right' }}>
          <ActionButton
            title="Edit"
            hoverBg="var(--accent-soft)"
            hoverColor="var(--accent-text)"
            hoverBorder="var(--accent)"
            onClick={() => onEdit(txn)}
          >
            <Pencil size={12} />
          </ActionButton>
          <ActionButton
            title="Delete"
            hoverBg="var(--red-soft)"
            hoverColor="var(--red-text)"
            hoverBorder="var(--red)"
            onClick={() => onDelete(txn.id)}
          >
            <Trash2 size={12} />
          </ActionButton>
        </td>
      )}
    </tr>
  )
}

function ActionButton({ children, title, hoverBg, hoverColor, hoverBorder, onClick }) {
  return (
    <button
      title={title}
      onClick={onClick}
      style={{
        width: 28, height: 28,
        borderRadius: 7,
        border: '1px solid var(--border)',
        background: 'transparent',
        cursor: 'pointer',
        display: 'inline-flex', alignItems: 'center', justifyContent: 'center',
        color: 'var(--text-3)',
        transition: 'all 0.15s',
        marginLeft: 4,
      }}
      onMouseEnter={e => {
        e.currentTarget.style.background    = hoverBg
        e.currentTarget.style.color         = hoverColor
        e.currentTarget.style.borderColor   = hoverBorder
        e.currentTarget.style.transform     = 'scale(1.08)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.background    = 'transparent'
        e.currentTarget.style.color         = 'var(--text-3)'
        e.currentTarget.style.borderColor   = 'var(--border)'
        e.currentTarget.style.transform     = ''
      }}
    >
      {children}
    </button>
  )
}
