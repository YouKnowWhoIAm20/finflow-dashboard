export default function EmptyState({ icon = '📭', title = 'Nothing here yet', description = '', action }) {
  return (
    <div style={{
      textAlign: 'center',
      padding: '52px 24px',
    }}>
      {/* Icon circle */}
      <div style={{
        width: 56,
        height: 56,
        borderRadius: '50%',
        background: 'var(--surface-2)',
        border: '1px solid var(--border)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 24,
        margin: '0 auto 16px',
        opacity: 0.7,
      }}>
        {icon}
      </div>

      <div style={{ fontSize: 14, fontWeight: 600, color: 'var(--text-2)', marginBottom: 6 }}>
        {title}
      </div>

      {description && (
        <div style={{ fontSize: 13, color: 'var(--text-3)', maxWidth: 260, margin: '0 auto', lineHeight: 1.6 }}>
          {description}
        </div>
      )}

      {action && (
        <button
          className="btn-primary"
          onClick={action.onClick}
          style={{ marginTop: 18 }}
        >
          {action.label}
        </button>
      )}
    </div>
  )
}
