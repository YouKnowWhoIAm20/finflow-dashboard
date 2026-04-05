import { LayoutDashboard, ArrowLeftRight, Lightbulb } from 'lucide-react'

const NAV_ITEMS = [
  { id: 'dashboard',    label: 'Dashboard',    Icon: LayoutDashboard },
  { id: 'transactions', label: 'Transactions', Icon: ArrowLeftRight  },
  { id: 'insights',     label: 'Insights',     Icon: Lightbulb       },
]

export default function Sidebar({ currentPage, onNavigate }) {
  return (
    <aside style={{
      width: 228,
      background: 'var(--surface)',
      borderRight: '1px solid var(--border)',
      display: 'flex',
      flexDirection: 'column',
      flexShrink: 0,
      position: 'sticky',
      top: 0,
      height: '100vh',
      overflow: 'hidden',
    }}>

      {/* ── Logo ──────────────────────────────────────────────────── */}
      <div style={{ padding: '22px 22px 20px', borderBottom: '1px solid var(--border)' }}>
        <div style={{
          fontSize: 19,
          fontWeight: 700,
          color: 'var(--text)',
          letterSpacing: '-0.6px',
          lineHeight: 1,
        }}>
          Fin<span style={{ color: 'var(--accent)' }}>Flow</span>
        </div>
        <div style={{ fontSize: 11, color: 'var(--text-3)', marginTop: 4, letterSpacing: '0.1px' }}>
          Personal Finance
        </div>
      </div>

      {/* ── Nav ───────────────────────────────────────────────────── */}
      <nav style={{ flex: 1, padding: '10px 10px 0' }}>
        <div style={{ fontSize: 10, fontWeight: 700, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.8px', padding: '6px 12px 8px' }}>
          Menu
        </div>

        {NAV_ITEMS.map(({ id, label, Icon }) => {
          const active = currentPage === id
          return (
            <button
              key={id}
              onClick={() => onNavigate(id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 10,
                width: '100%',
                padding: '9px 12px',
                border: 'none',
                borderRadius: 8,
                background: active ? 'var(--accent-soft)' : 'transparent',
                color: active ? 'var(--accent-text)' : 'var(--text-2)',
                fontSize: 13.5,
                fontWeight: active ? 500 : 400,
                fontFamily: 'DM Sans, sans-serif',
                cursor: 'pointer',
                textAlign: 'left',
                transition: 'all 0.15s',
                marginBottom: 2,
                position: 'relative',
              }}
              onMouseEnter={e => { if (!active) e.currentTarget.style.background = 'var(--surface-2)'; if (!active) e.currentTarget.style.color = 'var(--text)' }}
              onMouseLeave={e => { if (!active) e.currentTarget.style.background = 'transparent'; if (!active) e.currentTarget.style.color = 'var(--text-2)' }}
            >
              {/* Active indicator pill */}
              {active && (
                <span style={{
                  position: 'absolute',
                  left: 0,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  width: 3,
                  height: 18,
                  background: 'var(--accent)',
                  borderRadius: '0 3px 3px 0',
                }} />
              )}
              <Icon size={15} style={{ opacity: active ? 1 : 0.55, flexShrink: 0 }} />
              {label}
            </button>
          )
        })}
      </nav>

      {/* ── Footer ────────────────────────────────────────────────── */}
      <div style={{
        padding: '14px 22px 18px',
        borderTop: '1px solid var(--border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <span style={{ fontSize: 11, color: 'var(--text-3)' }}>FinFlow</span>
        <span style={{
          fontSize: 10,
          fontWeight: 600,
          color: 'var(--accent-text)',
          background: 'var(--accent-soft)',
          padding: '2px 7px',
          borderRadius: 20,
          letterSpacing: '0.3px',
        }}>
          v1.0
        </span>
      </div>
    </aside>
  )
}
