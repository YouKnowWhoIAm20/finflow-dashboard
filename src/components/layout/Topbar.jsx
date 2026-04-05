import { Sun, Moon, ChevronDown, Shield, Eye } from 'lucide-react'

export default function Topbar({ role, onRoleChange, theme, onThemeToggle, pageTitle }) {
  const isAdmin = role === 'admin'

  return (
    <header style={{
      background: 'var(--surface)',
      borderBottom: '1px solid var(--border)',
      padding: '0 24px',
      height: 54,
      display: 'flex',
      alignItems: 'center',
      gap: 12,
      flexShrink: 0,
      position: 'sticky',
      top: 0,
      zIndex: 10,
    }}>
      {/* Page context breadcrumb */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ fontSize: 11, color: 'var(--text-3)', fontWeight: 500 }}>FinFlow</span>
        <span style={{ fontSize: 11, color: 'var(--border-strong)' }}>/</span>
        <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--text)' }}>{pageTitle}</span>
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>

        {/* Role switcher — styled as a control group */}
        <div style={{
          display: 'flex',
          alignItems: 'center',
          gap: 0,
          background: 'var(--surface-2)',
          border: '1px solid var(--border)',
          borderRadius: 8,
          padding: '4px 4px 4px 10px',
          height: 34,
        }}>
          {/* Status dot + label */}
          <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginRight: 8 }}>
            <span style={{
              width: 6,
              height: 6,
              borderRadius: '50%',
              background: isAdmin ? 'var(--green)' : 'var(--text-3)',
              boxShadow: isAdmin ? '0 0 0 2px var(--green-soft)' : 'none',
              transition: 'all 0.2s',
            }} />
            <span style={{
              fontSize: 12,
              fontWeight: 500,
              color: isAdmin ? 'var(--accent-text)' : 'var(--text-2)',
            }}>
              {isAdmin ? 'Admin' : 'Viewer'}
            </span>
          </div>

          {/* Dropdown select */}
          <div style={{ position: 'relative', display: 'flex', alignItems: 'center' }}>
            <select
              value={role}
              onChange={e => onRoleChange(e.target.value)}
              style={{
                background: 'var(--surface)',
                border: '1px solid var(--border)',
                borderRadius: 6,
                padding: '3px 22px 3px 8px',
                fontSize: 11.5,
                color: 'var(--text-2)',
                cursor: 'pointer',
                appearance: 'none',
                fontFamily: 'DM Sans, sans-serif',
                height: 26,
                lineHeight: 1,
              }}
            >
              <option value="admin">Switch to Admin</option>
              <option value="viewer">Switch to Viewer</option>
            </select>
            <ChevronDown size={10} style={{
              position: 'absolute',
              right: 6,
              pointerEvents: 'none',
              color: 'var(--text-3)',
            }} />
          </div>
        </div>

        {/* Divider */}
        <div style={{ width: 1, height: 20, background: 'var(--border)' }} />

        {/* Theme toggle */}
        <button
          className="btn-icon"
          onClick={onThemeToggle}
          title={theme === 'dark' ? 'Light mode' : 'Dark mode'}
          style={{ width: 34, height: 34 }}
        >
          {theme === 'dark'
            ? <Sun size={14} />
            : <Moon size={14} />}
        </button>
      </div>
    </header>
  )
}
