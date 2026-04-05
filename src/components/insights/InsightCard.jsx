export default function InsightCard({ Icon, iconBg, iconColor, title, value, valueColor, description, hint, index = 0 }) {
  return (
    <div
      className="card animate-fade-up"
      style={{
        padding: '20px 22px',
        display: 'flex',
        flexDirection: 'column',
        gap: 0,
        animationDelay: `${index * 0.07}s`,
        transition: 'box-shadow 0.2s, transform 0.2s',
        cursor: 'default',
      }}
      onMouseEnter={e => { e.currentTarget.style.transform = 'translateY(-2px)'; e.currentTarget.style.boxShadow = 'var(--shadow-md)' }}
      onMouseLeave={e => { e.currentTarget.style.transform = ''; e.currentTarget.style.boxShadow = '' }}
    >
      {/* Icon */}
      <div style={{
        width: 36,
        height: 36,
        borderRadius: 10,
        background: iconBg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 16,
        flexShrink: 0,
      }}>
        {Icon && <Icon size={17} style={{ color: iconColor }} />}
      </div>

      {/* Title */}
      <div style={{
        fontSize: 11,
        fontWeight: 600,
        color: 'var(--text-3)',
        textTransform: 'uppercase',
        letterSpacing: '0.65px',
        marginBottom: 6,
      }}>
        {title}
      </div>

      {/* Value */}
      <div style={{
        fontSize: 22,
        fontWeight: 600,
        color: valueColor || 'var(--text)',
        letterSpacing: '-0.4px',
        lineHeight: 1.15,
        marginBottom: 10,
      }}>
        {value}
      </div>

      {/* Description */}
      <div style={{
        fontSize: 12.5,
        color: 'var(--text-2)',
        lineHeight: 1.55,
        flex: 1,
      }}>
        {description}
      </div>

      {/* Optional action hint */}
      {hint && (
        <div style={{
          marginTop: 12,
          paddingTop: 12,
          borderTop: '1px solid var(--border)',
          fontSize: 11.5,
          color: 'var(--accent-text)',
          fontWeight: 500,
          display: 'flex',
          alignItems: 'center',
          gap: 4,
        }}>
          → {hint}
        </div>
      )}
    </div>
  )
}
