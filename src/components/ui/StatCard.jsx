import { TrendingUp, TrendingDown, Minus, Wallet, ArrowDownLeft, ArrowUpRight } from 'lucide-react'

const CARD_ICONS = {
  balance:  { Icon: Wallet,        bg: 'var(--accent-soft)',  color: 'var(--accent-text)' },
  income:   { Icon: ArrowDownLeft, bg: 'var(--green-soft)',   color: 'var(--green-text)'  },
  expenses: { Icon: ArrowUpRight,  bg: 'var(--red-soft)',     color: 'var(--red-text)'    },
}

export default function StatCard({ label, value, change, changeLabel, accentColor, index = 0, type = 'balance' }) {
  const trend = change > 0 ? 'up' : change < 0 ? 'down' : 'neutral'
  const cfg   = CARD_ICONS[type] ?? CARD_ICONS.balance

  const TrendIcon =
    trend === 'up'   ? TrendingUp   :
    trend === 'down' ? TrendingDown :
    Minus

  const trendColor =
    type === 'expenses'
      ? (trend === 'up' ? 'var(--red)' : trend === 'down' ? 'var(--green)' : 'var(--text-3)')
      : (trend === 'up' ? 'var(--green)' : trend === 'down' ? 'var(--red)' : 'var(--text-3)')

  return (
    <div
      className="card card-stat animate-fade-up"
      style={{
        padding: '20px 22px',
        borderTop: `3px solid ${accentColor}`,
        animationDelay: `${index * 0.07}s`,
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      {/* Faint watermark icon top-right */}
      <cfg.Icon
        size={52}
        style={{
          position: 'absolute',
          top: 12,
          right: 14,
          color: accentColor,
          opacity: 0.06,
          pointerEvents: 'none',
        }}
      />

      {/* Icon pill */}
      <div style={{
        display: 'inline-flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: 34,
        height: 34,
        borderRadius: 10,
        background: cfg.bg,
        marginBottom: 14,
      }}>
        <cfg.Icon size={16} style={{ color: cfg.color }} />
      </div>

      {/* Label */}
      <div style={{
        fontSize: 11,
        fontWeight: 600,
        color: 'var(--text-3)',
        textTransform: 'uppercase',
        letterSpacing: '0.7px',
        marginBottom: 6,
      }}>
        {label}
      </div>

      {/* Value */}
      <div style={{
        fontSize: 28,
        fontWeight: 600,
        letterSpacing: '-1px',
        color: 'var(--text)',
        lineHeight: 1.1,
        marginBottom: 10,
        fontFamily: 'DM Sans, sans-serif',
      }}>
        {value}
      </div>

      {/* Change indicator */}
      {changeLabel && (
        <div style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 4,
          fontSize: 12,
          fontWeight: 500,
          color: trendColor,
          background: trend === 'neutral'
            ? 'var(--surface-2)'
            : trend === 'up' && type !== 'expenses'
              ? 'var(--green-soft)'
              : trend === 'down' && type !== 'expenses'
                ? 'var(--red-soft)'
                : trend === 'up' && type === 'expenses'
                  ? 'var(--red-soft)'
                  : 'var(--green-soft)',
          padding: '3px 8px',
          borderRadius: 20,
        }}>
          <TrendIcon size={11} />
          {changeLabel}
        </div>
      )}
    </div>
  )
}
