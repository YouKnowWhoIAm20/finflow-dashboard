import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip } from 'recharts'
import { CATEGORY_CONFIG } from '../../data/mockData'
import { fmtINR } from '../../utils/finance'

function CustomTooltip({ active, payload }) {
  if (!active || !payload?.length) return null
  const d = payload[0].payload
  return (
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 10,
      padding: '10px 14px',
      fontSize: 12.5,
      boxShadow: 'var(--shadow-lg)',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginBottom: 4 }}>
        <span style={{ width: 8, height: 8, borderRadius: 2, background: d.color, display: 'inline-block' }} />
        <span style={{ fontWeight: 600, color: 'var(--text)' }}>{d.name}</span>
      </div>
      <div style={{ color: 'var(--text-2)', fontFamily: 'DM Mono, monospace', fontSize: 13 }}>
        {fmtINR(d.value)}
        <span style={{ color: 'var(--text-3)', marginLeft: 6, fontFamily: 'DM Sans, sans-serif', fontSize: 12 }}>
          {d.percentage}%
        </span>
      </div>
    </div>
  )
}

// Custom label in the donut center
function CenterLabel({ viewBox, total }) {
  const { cx, cy } = viewBox
  return (
    <g>
      <text x={cx} y={cy - 6} textAnchor="middle" fill="var(--text)" style={{ fontSize: 15, fontWeight: 600, fontFamily: 'DM Sans, sans-serif' }}>
        {fmtINR(total, true)}
      </text>
      <text x={cx} y={cy + 12} textAnchor="middle" fill="var(--text-3)" style={{ fontSize: 10, fontFamily: 'DM Sans, sans-serif', textTransform: 'uppercase', letterSpacing: '0.5px' }}>
        total spend
      </text>
    </g>
  )
}

export default function SpendingDonutChart({ data }) {
  if (!data || data.length === 0) {
    return (
      <div style={{
        height: 180,
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--text-3)',
        fontSize: 13,
        gap: 8,
      }}>
        <span style={{ fontSize: 28, opacity: 0.4 }}>🍩</span>
        <span>No expense data yet</span>
      </div>
    )
  }

  const chartData = data.slice(0, 6).map(d => ({
    name: d.category,
    value: d.amount,
    percentage: d.percentage,
    color: CATEGORY_CONFIG[d.category]?.color ?? '#888',
  }))

  const total = chartData.reduce((sum, d) => sum + d.value, 0)

  return (
    <div>
      {/* Donut */}
      <div style={{ width: '100%', height: 168, position: 'relative' }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={chartData}
              cx="50%"
              cy="50%"
              innerRadius={54}
              outerRadius={74}
              paddingAngle={2}
              dataKey="value"
              animationBegin={150}
              animationDuration={750}
              animationEasing="ease-out"
            >
              {chartData.map((entry, i) => (
                <Cell
                  key={i}
                  fill={entry.color}
                  stroke="var(--surface)"
                  strokeWidth={2}
                />
              ))}
            </Pie>
            <Tooltip content={<CustomTooltip />} />
          </PieChart>
        </ResponsiveContainer>

        {/* SVG center label overlay */}
        <div style={{
          position: 'absolute',
          inset: 0,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          pointerEvents: 'none',
        }}>
          <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--text)', letterSpacing: '-0.4px', lineHeight: 1.1 }}>
            {fmtINR(total, true)}
          </div>
          <div style={{ fontSize: 10, fontWeight: 600, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.6px', marginTop: 2 }}>
            total spend
          </div>
        </div>
      </div>

      {/* Legend */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 5, marginTop: 10 }}>
        {chartData.map(item => (
          <div
            key={item.name}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 8,
              padding: '4px 6px',
              borderRadius: 6,
              transition: 'background 0.12s',
              cursor: 'default',
            }}
            onMouseEnter={e => e.currentTarget.style.background = 'var(--surface-2)'}
            onMouseLeave={e => e.currentTarget.style.background = ''}
          >
            <span style={{ width: 8, height: 8, borderRadius: 2, background: item.color, flexShrink: 0, display: 'inline-block' }} />
            <span style={{ flex: 1, fontSize: 12.5, color: 'var(--text-2)' }}>{item.name}</span>
            <span style={{ fontFamily: 'DM Mono, monospace', fontSize: 11.5, color: 'var(--text)', fontWeight: 600 }}>
              {item.percentage}%
            </span>
          </div>
        ))}
      </div>
    </div>
  )
}
