import { CATEGORY_CONFIG } from '../../data/mockData'

export default function CategoryBadge({ category }) {
  const cfg = CATEGORY_CONFIG[category] ?? { color: '#888', bg: 'var(--surface-2)', text: 'var(--text-2)', icon: '•' }

  return (
    <span
      className="badge"
      style={{ background: cfg.bg, color: cfg.text }}
    >
      {cfg.icon} {category}
    </span>
  )
}
