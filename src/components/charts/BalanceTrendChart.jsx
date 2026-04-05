import {
  ResponsiveContainer,
  ComposedChart,
  Line,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
} from 'recharts'
import { fmtINR } from '../../utils/finance'

const LINE_CONFIG = [
  { key: 'balance',  color: '#4d6eff', label: 'Balance',  dashed: false, width: 2.5 },
  { key: 'income',   color: '#22c27a', label: 'Income',   dashed: true,  width: 1.5 },
  { key: 'expenses', color: '#e85555', label: 'Expenses', dashed: true,  width: 1.5 },
]

function CustomTooltip({ active, payload, label }) {
  if (!active || !payload?.length) return null

  return (
    <div style={{
      background: 'var(--surface)',
      border: '1px solid var(--border)',
      borderRadius: 10,
      padding: '12px 16px',
      fontSize: 12.5,
      boxShadow: 'var(--shadow-lg)',
      minWidth: 160,
    }}>
      <div style={{
        fontWeight: 600,
        color: 'var(--text)',
        marginBottom: 10,
        fontSize: 13,
        paddingBottom: 8,
        borderBottom: '1px solid var(--border)',
      }}>
        {label}
      </div>
      {payload.map(p => (
        <div key={p.dataKey} style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          gap: 24,
          marginBottom: 5,
        }}>
          <span style={{ display: 'flex', alignItems: 'center', gap: 6, color: 'var(--text-2)', fontSize: 12 }}>
            <span style={{ width: 8, height: 8, borderRadius: 2, background: p.color, display: 'inline-block', flexShrink: 0 }} />
            {p.name}
          </span>
          <span style={{
            fontFamily: 'DM Mono, monospace',
            color: 'var(--text)',
            fontWeight: 600,
            fontSize: 12.5,
          }}>
            {fmtINR(p.value, true)}
          </span>
        </div>
      ))}
    </div>
  )
}

export default function BalanceTrendChart({ data }) {
  if (!data || data.length === 0) {
    return (
      <div style={{
        height: 220,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        color: 'var(--text-3)',
        fontSize: 13,
        flexDirection: 'column',
        gap: 8,
      }}>
        <span style={{ fontSize: 28, opacity: 0.4 }}>📊</span>
        <span>Not enough data to display chart</span>
      </div>
    )
  }

  return (
    <div style={{ width: '100%', height: 220 }}>
      <ResponsiveContainer>
        <ComposedChart data={data} margin={{ top: 8, right: 4, left: -4, bottom: 0 }}>
          <defs>
            <linearGradient id="balanceGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%"   stopColor="#4d6eff" stopOpacity={0.15} />
              <stop offset="100%" stopColor="#4d6eff" stopOpacity={0.01} />
            </linearGradient>
          </defs>

          <CartesianGrid
            strokeDasharray="3 3"
            stroke="var(--border)"
            vertical={false}
            strokeOpacity={0.8}
          />

          <XAxis
            dataKey="month"
            tick={{ fontSize: 11, fill: 'var(--text-3)', fontFamily: 'DM Sans' }}
            axisLine={false}
            tickLine={false}
            dy={4}
          />
          <YAxis
            tick={{ fontSize: 11, fill: 'var(--text-3)', fontFamily: 'DM Sans' }}
            axisLine={false}
            tickLine={false}
            tickFormatter={v => fmtINR(v, true)}
            width={52}
          />

          <Tooltip content={<CustomTooltip />} cursor={{ stroke: 'var(--border)', strokeWidth: 1.5, strokeDasharray: '4 2' }} />

          {/* Gradient fill under balance line */}
          <Area
            type="monotone"
            dataKey="balance"
            stroke="none"
            fill="url(#balanceGradient)"
            animationDuration={900}
          />

          {/* Lines */}
          {LINE_CONFIG.map(({ key, color, label, dashed, width }) => (
            <Line
              key={key}
              type="monotone"
              dataKey={key}
              name={label}
              stroke={color}
              strokeWidth={width}
              strokeDasharray={dashed ? '5 4' : undefined}
              dot={key === 'balance'
                ? { r: 4, fill: color, stroke: 'var(--surface)', strokeWidth: 2 }
                : { r: 3, fill: color, strokeWidth: 0 }
              }
              activeDot={{
                r: key === 'balance' ? 6 : 4,
                fill: color,
                stroke: 'var(--surface)',
                strokeWidth: 2,
              }}
              animationDuration={900}
              animationEasing="ease-out"
            />
          ))}
        </ComposedChart>
      </ResponsiveContainer>
    </div>
  )
}
