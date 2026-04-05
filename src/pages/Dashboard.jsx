import { useMemo } from 'react'
import { Flame, TrendingUp, TrendingDown, PiggyBank, ArrowRight, Clock } from 'lucide-react'
import StatCard from '../components/ui/StatCard'
import BalanceTrendChart from '../components/charts/BalanceTrendChart'
import SpendingDonutChart from '../components/charts/SpendingDonutChart'
import InsightCard from '../components/insights/InsightCard'
import {
  getBalance,
  getTotalIncome,
  getTotalExpenses,
  getMonthlyData,
  getCategoryBreakdown,
  getInsights,
  fmtINR,
  fmtDate,
} from '../utils/finance'

export default function Dashboard({ transactions }) {
  const balance   = useMemo(() => getBalance(transactions),           [transactions])
  const income    = useMemo(() => getTotalIncome(transactions),       [transactions])
  const expenses  = useMemo(() => getTotalExpenses(transactions),     [transactions])
  const monthly   = useMemo(() => getMonthlyData(transactions),       [transactions])
  const breakdown = useMemo(() => getCategoryBreakdown(transactions), [transactions])
  const insights  = useMemo(() => getInsights(transactions),          [transactions])

  const { topCategory, monthlyTrend, savingsRate, biggestTxn, monthCount } = insights

  const savingsColor =
    savingsRate >= 20 ? 'var(--green)' :
    savingsRate >= 0  ? 'var(--amber)' :
    'var(--red)'

  // Smart insight copy
  const topCatDescription = topCategory.percentage >= 40
    ? `${topCategory.category} alone consumes ${topCategory.percentage}% of your budget (${fmtINR(topCategory.amount)}). This is a concentration risk worth reviewing.`
    : `You've spent ${fmtINR(topCategory.amount)} on ${topCategory.category} — ${topCategory.percentage}% of all expenses. Within a healthy range.`

  const trendDescription = monthlyTrend
    ? monthlyTrend.direction === 'up'
      ? `Spending rose ${fmtINR(Math.abs(monthlyTrend.diff))} vs ${monthlyTrend.prevMonth}. If this trend continues, consider reviewing discretionary spend.`
      : `Great progress — you cut ${fmtINR(Math.abs(monthlyTrend.diff))} in expenses vs ${monthlyTrend.prevMonth}. Keep it up.`
    : 'Add transactions across two months to unlock month-over-month comparisons.'

  const savingsDescription =
    savingsRate >= 30 ? `Exceptional — you're saving ${savingsRate}% of income, well above the 20% benchmark. Consider investing the surplus.` :
    savingsRate >= 20 ? `Solid savings discipline at ${savingsRate}%. You're meeting the 20% rule. Look for chances to push toward 30%.` :
    savingsRate >= 10 ? `Your ${savingsRate}% savings rate leaves room to grow. Trimming your top expense category could close the gap.` :
    savingsRate >= 0  ? `At ${savingsRate}%, your savings rate is below recommended levels. Start by targeting one category to reduce.` :
    `Expenses exceed income right now. Review your largest categories and set a spending cap for next month.`

  const recentTxns = [...transactions].sort((a, b) => new Date(b.date) - new Date(a.date)).slice(0, 5)

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>

      {/* ── Page heading ──────────────────────────────────────────────── */}
      <div>
        <h1 className="page-title">Overview</h1>
        <p style={{ fontSize: 13, color: 'var(--text-3)', marginTop: 4 }}>
          {monthCount} month{monthCount !== 1 ? 's' : ''} of data · last updated today
        </p>
      </div>

      {/* ── Stat Cards ─────────────────────────────────────────────────── */}
      <div className="grid-stats">
        <StatCard
          index={0} type="balance"
          label="Net Balance"
          value={fmtINR(balance)}
          change={1}
          changeLabel={`${monthCount} months tracked`}
          accentColor="var(--accent)"
        />
        <StatCard
          index={1} type="income"
          label="Total Income"
          value={fmtINR(income)}
          change={1}
          changeLabel="All time earnings"
          accentColor="var(--green)"
        />
        <StatCard
          index={2} type="expenses"
          label="Total Expenses"
          value={fmtINR(expenses)}
          change={monthlyTrend ? (monthlyTrend.direction === 'up' ? 1 : -1) : 0}
          changeLabel={
            monthlyTrend
              ? `${monthlyTrend.pct > 0 ? '+' : ''}${monthlyTrend.pct}% vs ${monthlyTrend.prevMonth}`
              : 'All time spending'
          }
          accentColor="var(--red)"
        />
      </div>

      {/* ── Charts ────────────────────────────────────────────────────── */}
      <div className="grid-charts">

        <div className="card animate-fade-up stagger-2" style={{ padding: '20px 22px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 18 }}>
            <div>
              <div className="section-title">Balance Trend</div>
              <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 3 }}>Monthly income, expenses & net balance</div>
            </div>
            <div style={{ display: 'flex', gap: 14, fontSize: 11.5, color: 'var(--text-3)', flexWrap: 'wrap', justifyContent: 'flex-end' }}>
              {[['#4d6eff','Balance'],['#22c27a','Income'],['#e85555','Expenses']].map(([c,l]) => (
                <span key={l} style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
                  <span style={{ width: 10, height: 3, background: c, borderRadius: 2, display: 'inline-block' }} />
                  {l}
                </span>
              ))}
            </div>
          </div>
          <BalanceTrendChart data={monthly} />
        </div>

        <div className="card animate-fade-up stagger-3" style={{ padding: '20px 22px' }}>
          <div style={{ marginBottom: 18 }}>
            <div className="section-title">Spending Breakdown</div>
            <div style={{ fontSize: 12, color: 'var(--text-3)', marginTop: 3 }}>By category, all time</div>
          </div>
          <SpendingDonutChart data={breakdown} />
        </div>
      </div>

      {/* ── Insights ──────────────────────────────────────────────────── */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 14 }}>
          <h2 className="section-title" style={{ fontSize: 14 }}>Key Insights</h2>
          <span style={{ fontSize: 12, color: 'var(--text-3)' }}>Based on all transactions</span>
        </div>
        <div className="grid-insights">
          <InsightCard
            index={0}
            Icon={Flame}
            iconBg="var(--red-soft)"
            iconColor="var(--red-text)"
            title="Top Expense"
            value={topCategory.category}
            description={topCatDescription}
            hint={topCategory.percentage >= 40 ? 'Review this category' : undefined}
          />
          <InsightCard
            index={1}
            Icon={monthlyTrend?.direction === 'down' ? TrendingDown : TrendingUp}
            iconBg={monthlyTrend?.direction === 'down' ? 'var(--green-soft)' : 'var(--amber-soft)'}
            iconColor={monthlyTrend?.direction === 'down' ? 'var(--green-text)' : 'var(--amber-text)'}
            title="Monthly Trend"
            value={monthlyTrend ? `${monthlyTrend.pct > 0 ? '+' : ''}${monthlyTrend.pct}%` : '—'}
            valueColor={monthlyTrend ? (monthlyTrend.direction === 'up' ? 'var(--red)' : 'var(--green)') : 'var(--text)'}
            description={trendDescription}
          />
          <InsightCard
            index={2}
            Icon={PiggyBank}
            iconBg="var(--green-soft)"
            iconColor="var(--green-text)"
            title="Savings Rate"
            value={`${savingsRate}%`}
            valueColor={savingsColor}
            description={savingsDescription}
          />
        </div>
      </div>

      {/* ── Recent Transactions ───────────────────────────────────────── */}
      <div className="card animate-fade-up" style={{ padding: '20px 22px' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 16 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Clock size={15} style={{ color: 'var(--text-3)' }} />
            <span className="section-title">Recent Activity</span>
          </div>
          <span style={{ fontSize: 12, color: 'var(--text-3)' }}>Latest {recentTxns.length} entries</span>
        </div>

        {recentTxns.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '28px 0', color: 'var(--text-3)', fontSize: 13 }}>
            No transactions yet. Add some to get started.
          </div>
        ) : (
          <div>
            {recentTxns.map((txn, i) => (
              <div
                key={txn.id}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  padding: '11px 10px',
                  borderRadius: 8,
                  margin: '0 -10px',
                  transition: 'background 0.12s',
                  borderBottom: i < recentTxns.length - 1 ? '1px solid var(--border)' : 'none',
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--surface-2)'}
                onMouseLeave={e => e.currentTarget.style.background = ''}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  {/* Type indicator dot */}
                  <div style={{
                    width: 8,
                    height: 8,
                    borderRadius: '50%',
                    background: txn.type === 'income' ? 'var(--green)' : 'var(--red)',
                    flexShrink: 0,
                  }} />
                  <div>
                    <div style={{ fontSize: 13.5, fontWeight: 500, color: 'var(--text)' }}>{txn.name}</div>
                    <div style={{ fontSize: 11.5, color: 'var(--text-3)', marginTop: 1 }}>
                      {txn.category} · {fmtDate(txn.date)}
                    </div>
                  </div>
                </div>
                <span style={{
                  fontFamily: 'DM Mono, monospace',
                  fontSize: 13.5,
                  fontWeight: 600,
                  color: txn.type === 'income' ? 'var(--green)' : 'var(--red)',
                  flexShrink: 0,
                }}>
                  {txn.type === 'income' ? '+' : '−'}{fmtINR(txn.amount)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

    </div>
  )
}
