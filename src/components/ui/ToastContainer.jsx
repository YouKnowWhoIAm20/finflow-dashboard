import { useEffect, useState } from 'react'
import { CheckCircle2, XCircle, Info, X } from 'lucide-react'

const DURATION = 3000

const TYPE_CONFIG = {
  success: { Icon: CheckCircle2, color: 'var(--green)',  bg: 'var(--green-soft)',  text: 'var(--green-text)'  },
  error:   { Icon: XCircle,      color: 'var(--red)',    bg: 'var(--red-soft)',    text: 'var(--red-text)'    },
  info:    { Icon: Info,         color: 'var(--accent)', bg: 'var(--accent-soft)', text: 'var(--accent-text)' },
}

function Toast({ id, message, type, onRemove }) {
  const [phase, setPhase] = useState('enter') // enter | idle | exit
  const cfg = TYPE_CONFIG[type] || TYPE_CONFIG.info

  useEffect(() => {
    // Frame 1: trigger entrance
    const raf = requestAnimationFrame(() => setPhase('idle'))

    // Auto-dismiss
    const timer = setTimeout(() => {
      setPhase('exit')
      setTimeout(() => onRemove(id), 320)
    }, DURATION)

    return () => { cancelAnimationFrame(raf); clearTimeout(timer) }
  }, [id, onRemove])

  function dismiss() {
    setPhase('exit')
    setTimeout(() => onRemove(id), 320)
  }

  const visible = phase !== 'enter'
  const exiting = phase === 'exit'

  return (
    <div
      onClick={dismiss}
      style={{
        background: 'var(--surface)',
        border: '1px solid var(--border)',
        borderRadius: 10,
        overflow: 'hidden',
        display: 'flex',
        flexDirection: 'column',
        boxShadow: 'var(--shadow-lg)',
        cursor: 'pointer',
        maxWidth: 310,
        minWidth: 240,
        transform: visible && !exiting
          ? 'translateX(0) scale(1)'
          : exiting
            ? 'translateX(8px) scale(0.97)'
            : 'translateX(110%) scale(0.95)',
        opacity: visible && !exiting ? 1 : 0,
        transition: exiting
          ? 'transform 0.28s ease-in, opacity 0.22s ease-in'
          : 'transform 0.35s cubic-bezier(0.22,1,0.36,1), opacity 0.25s ease',
      }}
    >
      {/* Main content */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, padding: '11px 12px 11px 14px' }}>
        {/* Icon */}
        <div style={{
          width: 28, height: 28, borderRadius: 8,
          background: cfg.bg,
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          flexShrink: 0,
        }}>
          <cfg.Icon size={14} style={{ color: cfg.text }} />
        </div>

        {/* Message */}
        <span style={{ flex: 1, fontSize: 13, color: 'var(--text)', fontWeight: 500, lineHeight: 1.4 }}>
          {message}
        </span>

        {/* Close */}
        <button
          onClick={e => { e.stopPropagation(); dismiss() }}
          style={{
            width: 22, height: 22, borderRadius: 6,
            border: 'none', background: 'transparent',
            cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            color: 'var(--text-3)',
            flexShrink: 0,
            transition: 'background 0.15s, color 0.15s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'var(--surface-2)'; e.currentTarget.style.color = 'var(--text)' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent'; e.currentTarget.style.color = 'var(--text-3)' }}
        >
          <X size={11} />
        </button>
      </div>

      {/* Timer progress bar */}
      <div style={{ height: 2, background: 'var(--surface-2)' }}>
        <div
          style={{
            height: '100%',
            background: cfg.color,
            opacity: 0.6,
            width: '100%',
            transformOrigin: 'left',
            animation: `toastProgress ${DURATION}ms linear forwards`,
          }}
        />
      </div>

      <style>{`
        @keyframes toastProgress {
          from { transform: scaleX(1); }
          to   { transform: scaleX(0); }
        }
      `}</style>
    </div>
  )
}

export default function ToastContainer({ toasts, onRemove }) {
  return (
    <div style={{
      position: 'fixed',
      bottom: 24,
      right: 24,
      zIndex: 300,
      display: 'flex',
      flexDirection: 'column-reverse',
      gap: 8,
      pointerEvents: 'none',
    }}>
      {toasts.map(t => (
        <div key={t.id} style={{ pointerEvents: 'all' }}>
          <Toast {...t} onRemove={onRemove} />
        </div>
      ))}
    </div>
  )
}
