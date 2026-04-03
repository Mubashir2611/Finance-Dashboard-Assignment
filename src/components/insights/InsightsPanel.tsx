import type { Transaction } from '../../types/finance'
import { EmptyState } from '../ui/EmptyState'

type Props = {
  transactions: Transaction[]
}

export function InsightsPanel({ transactions }: Props) {
  if (transactions.length === 0) {
    return (
      <EmptyState
        title="No insights yet"
        description="Insights will appear when there are enough transactions to analyze."
      />
    )
  }

  const expenses = transactions.filter((t) => t.type === 'expense')
  const byCategory = expenses.reduce<Record<string, number>>((acc, t) => {
    acc[t.category] = (acc[t.category] ?? 0) + t.amount
    return acc
  }, {})

  const highestCategory = Object.entries(byCategory).sort((a, b) => b[1] - a[1])[0]

  const monthlyExpenses = expenses.reduce<Record<string, number>>((acc, t) => {
    const monthKey = t.date.slice(0, 7)
    acc[monthKey] = (acc[monthKey] ?? 0) + t.amount
    return acc
  }, {})

  const months = Object.keys(monthlyExpenses).sort()
  const currentMonth = months.length > 0 ? months[months.length - 1] : undefined
  const previousMonth = months.length > 1 ? months[months.length - 2] : undefined

  const currentExpense = currentMonth ? monthlyExpenses[currentMonth] : 0
  const previousExpense = previousMonth ? monthlyExpenses[previousMonth] : 0
  const delta = currentExpense - previousExpense

  const thisMonthLabel = currentMonth
    ? new Date(`${currentMonth}-01`).toLocaleString('en-US', {
        month: 'long',
        year: 'numeric',
      })
    : 'Current month'

  return (
    <section className="rounded-2xl border border-white/80 bg-white/80 p-5 shadow-card dark:border-slate-700 dark:bg-slate-900/80">
      <h2 className="font-heading text-xl text-ink dark:text-slate-100">Insights</h2>
      <div className="mt-4 grid gap-3 md:grid-cols-3">
        <article className="rounded-xl border border-ink/10 bg-cloud p-4 dark:border-slate-700 dark:bg-slate-800">
          <p className="text-xs uppercase tracking-[0.14em] text-ink/60 dark:text-slate-300">Highest Spending Category</p>
          <p className="mt-2 font-heading text-xl text-coral">
            {highestCategory ? highestCategory[0] : 'N/A'}
          </p>
          <p className="text-sm text-ink/70 dark:text-slate-300">
            {highestCategory ? `$${highestCategory[1].toFixed(0)} total` : 'No expense data'}
          </p>
        </article>

        <article className="rounded-xl border border-ink/10 bg-cloud p-4 dark:border-slate-700 dark:bg-slate-800">
          <p className="text-xs uppercase tracking-[0.14em] text-ink/60 dark:text-slate-300">Month-over-Month Expenses</p>
          <p className={`mt-2 font-heading text-xl ${delta > 0 ? 'text-coral' : 'text-mint'}`}>
            {delta > 0 ? '+' : ''}${delta.toFixed(0)}
          </p>
          <p className="text-sm text-ink/70 dark:text-slate-300">
            {thisMonthLabel} vs previous month
          </p>
        </article>

        <article className="rounded-xl border border-ink/10 bg-cloud p-4 dark:border-slate-700 dark:bg-slate-800">
          <p className="text-xs uppercase tracking-[0.14em] text-ink/60 dark:text-slate-300">Pattern</p>
          <p className="mt-2 text-sm text-ink/80 dark:text-slate-200">
            {delta > 0
              ? 'Spending has increased. Consider reviewing discretionary categories like Shopping and Food.'
              : 'Spending is stable or lower than last month. Current budget control looks solid.'}
          </p>
        </article>
      </div>
    </section>
  )
}
