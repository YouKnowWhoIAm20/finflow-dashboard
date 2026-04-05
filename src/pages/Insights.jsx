import { useMemo } from 'react'
import { Flame, TrendingUp, TrendingDown, PiggyBank, Zap } from 'lucide-react'
import BalanceTrendChart from '../components/charts/BalanceTrendChart'
import SpendingDonutChart from '../components/charts/SpendingDonutChart'
import InsightCard from '../components/insights/InsightCard'
import {
  getMonthlyData,
  getCategoryBreakdown,
  getInsights,
  fmtINR,
} from '../utils/finance'
import { CATEGORY_CONFIG } from '../data/mockData'

export default function Insights({ transactions }) {
  const monthly   = useMemo(() => getMonthlyData(transactions),       [transactions])
  const breakdown = useMemo(() => getCategoryBreakdown(transactions), [transactions])
  const insights  = useMemo(() => getInsights(transactions),          [transactions])

  const { topCategory, monthlyTrend, savingsRate, biggestTxn } = insights

  const savingsColor =
    savingsRate >= 20 ? 'var(--green)' :
    savingsRate >= 0  ? 'var(--amber)' :
    'var(--red)'

  const topCatDesc = topCategory.percentage >= 40
    ? `${topCategory.category} accounts for ${topCategory.percentage}% of your expenses (${fmtINR(topCategory.amount)}). Consider optimizing or capping this category.`
    : `You've allocated ${topCategory.percentage}% of spending to ${topCategory.category} — ${fmtINR(topCategory.amount)} total. This is within normal range.`

  const trendDesc = monthlyTrend
    ? monthlyTrend.direction === 'up'
      ? `Spending climbed ${fmtINR(Math.abs(monthlyTrend.diff))} (${monthlyTrend.pct}%) compared to ${monthlyTrend.prevMonth}. Identify what drove the increase to prevent it recurring.`
      : `You reduced expenses by ${fmtINR(Math.abs(monthlyTrend.diff))} (${Math.abs(monthlyTrend.pct)}%) vs ${monthlyTrend.prevMonth}. That's meaningful progress — sustain it.`
    : 'Compare spending across months once you have at least 2 months of transaction history.'

  const savingsDesc =
    savingsRate >= 30 ? `At ${savingsRate}%, you're in the top tier of savers. Consider putting excess capital to work in investments.` :
    savingsRate >= 20 ? `${savingsRate}% savings rate meets the 50/30/20 rule benchmark. Pushing toward 25–30% would accelerate wealth building.` :
    savingsRate >= 10 ? `Your ${savingsRate}% rate is a start, but below the 20% benchmark. Targeting your highest expense category is the fastest lever.` :
    savingsRate >= 0  ? `A ${savingsRate}% savings rate leaves little buffer. Set a hard monthly spending limit and review subscriptions.` :
    `You're spending more than you earn this period. Immediate action needed — review all recurring expenses.`

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

      {/* ── Heading ──────────────────────────────────────────────────── */}
      <div>
        <h1 className="page-title">Insights</h1>
        <p style={{ fontSize: 13, color: 'var(--text-3)', marginTop: 4 }}>
          Patterns and observations derived from your transaction history
        </p>
      </div>

      {/* ── Insight Cards ─────────────────────────────────────────────── */}
      <div className="grid-insights">
        <InsightCard
          index={0}
          Icon={Flame}
          iconBg="var(--red-soft)"
          iconColor="var(--red-text)"
          title="Top Expense Category"
          value={topCategory.category}
          description={topCatDesc}
          hint={topCategory.percentage >= 40 ? 'Consider a spending cap' : undefined}
        />
        <InsightCard
          index={1}
          Icon={monthlyTrend?.direction === 'down' ? TrendingDown : TrendingUp}
          iconBg={monthlyTrend?.direction === 'down' ? 'var(--green-soft)' : 'var(--amber-soft)'}
          iconColor={monthlyTrend?.direction === 'down' ? 'var(--green-text)' : 'var(--amber-text)'}
          title="Monthly Spending Trend"
          value={monthlyTrend ? `${monthlyTrend.pct > 0 ? '+' : ''}${monthlyTrend.pct}%` : '—'}
          valueColor={monthlyTrend ? (monthlyTrend.direction === 'up' ? 'var(--red)' : 'var(--green)') : 'var(--text)'}
          description={trendDesc}
        />
        <InsightCard
          index={2}
          Icon={PiggyBank}
          iconBg="var(--green-soft)"
          iconColor="var(--green-text)"
          title="Avg. Savings Rate"
          value={`${savingsRate}%`}
          valueColor={savingsColor}
          description={savingsDesc}
          hint={savingsRate < 20 ? 'Target 20% savings rate' : undefined}
        />
      </div>

      {/* ── Charts row ────────────────────────────────────────────────── */}
      <div className="grid-charts">
        <div className="card" style={{ padding: '20px 22px' }}>
          <div className="section-title" style={{ marginBottom: 4 }}>Monthly Income vs Expenses</div>
          <div style={{ fontSize: 12, color: 'var(--text-3)', marginBottom: 18 }}>Net balance trend over time</div>
          <BalanceTrendChart data={monthly} />
        </div>

        <div className="card" style={{ padding: '20px 22px' }}>
          <div className="section-title" style={{ marginBottom: 4 }}>Spending by Category</div>
          <div style={{ fontSize: 12, color: 'var(--text-3)', marginBottom: 18 }}>Share of total expenses</div>
          <SpendingDonutChart data={breakdown} />
        </div>
      </div>

      {/* ── Category Distribution ─────────────────────────────────────── */}
      <div className="card" style={{ padding: '20px 22px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 20 }}>
          <div>
            <div className="section-title">Expense Breakdown</div>
            <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 3 }}>All categories ranked by spend</div>
          </div>
          {breakdown.length > 0 && (
            <span style={{
              fontSize: 11.5,
              background: 'var(--surface-2)',
              color: 'var(--text-2)',
              padding: '3px 9px',
              borderRadius: 20,
              border: '1px solid var(--border)',
            }}>
              {breakdown.length} categories
            </span>
          )}
        </div>

        {breakdown.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '28px 0', color: 'var(--text-3)', fontSize: 13 }}>
            No expense data yet. Add some transactions to see the breakdown.
          </div>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 18 }}>
            {breakdown.map(({ category, amount, percentage }, i) => {
              const cfg = CATEGORY_CONFIG[category] ?? { color: '#888' }
              return (
                <div key={category} style={{ animationDelay: `${i * 0.05}s` }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 7 }}>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: 13.5 }}>
                      <span style={{
                        width: 10, height: 10, borderRadius: 3,
                        background: cfg.color,
                        display: 'inline-block', flexShrink: 0,
                      }} />
                      <span style={{ fontWeight: 500, color: 'var(--text)' }}>{category}</span>
                    </span>
                    <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <span style={{ fontFamily: 'DM Mono, monospace', fontSize: 13, color: 'var(--text)', fontWeight: 600 }}>
                        {fmtINR(amount)}
                      </span>
                      <span style={{
                        fontSize: 11.5,
                        color: 'var(--text-3)',
                        background: 'var(--surface-2)',
                        padding: '2px 7px',
                        borderRadius: 20,
                        minWidth: 36,
                        textAlign: 'right',
                        fontFamily: 'DM Mono, monospace',
                      }}>
                        {percentage}%
                      </span>
                    </span>
                  </div>
                  <div className="progress-track">
                    <div
                      className="progress-fill"
                      style={{
                        width: `${percentage}%`,
                        background: cfg.color,
                        animationDelay: `${i * 0.07}s`,
                      }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        )}
      </div>

      {/* ── Biggest expense callout ───────────────────────────────────── */}
      {biggestTxn && (
        <div className="card" style={{
          padding: '16px 22px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
          flexWrap: 'wrap',
          borderLeft: '3px solid var(--red)',
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <div style={{
              width: 36, height: 36, borderRadius: 10,
              background: 'var(--red-soft)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <Zap size={16} style={{ color: 'var(--red-text)' }} />
            </div>
            <div>
              <div style={{ fontSize: 11, fontWeight: 600, color: 'var(--text-3)', textTransform: 'uppercase', letterSpacing: '0.6px', marginBottom: 3 }}>
                Single Largest Expense
              </div>
              <div style={{ fontSize: 14, fontWeight: 500, color: 'var(--text)' }}>{biggestTxn.name}</div>
            </div>
          </div>
          <div style={{ fontFamily: 'DM Mono, monospace', fontSize: 20, fontWeight: 700, color: 'var(--red)' }}>
            {fmtINR(biggestTxn.amount)}
          </div>
        </div>
      )}

    </div>
  )
}
