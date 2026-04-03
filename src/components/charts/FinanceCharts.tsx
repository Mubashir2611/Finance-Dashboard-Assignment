import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import type { Transaction } from '../../types/finance'
import { EmptyState } from '../ui/EmptyState'

type Props = {
  transactions: Transaction[]
}

const palette = ['#18a572', '#d9503f', '#f3b13f', '#2f80ed', '#ef7a4b', '#7bbf9f']

export function FinanceCharts({ transactions }: Props) {
  if (transactions.length === 0) {
    return (
      <EmptyState
        title="No chart data"
        description="Add transactions to visualize monthly trends and spending categories."
      />
    )
  }

  const monthlyMap = new Map<string, { label: string; income: number; expense: number }>()

  for (const transaction of transactions) {
    const monthKey = transaction.date.slice(0, 7)
    const monthLabel = new Date(`${monthKey}-01`).toLocaleString('en-US', {
      month: 'short',
      year: '2-digit',
    })

    if (!monthlyMap.has(monthKey)) {
      monthlyMap.set(monthKey, { label: monthLabel, income: 0, expense: 0 })
    }

    const current = monthlyMap.get(monthKey)!
    if (transaction.type === 'income') {
      current.income += transaction.amount
    } else {
      current.expense += transaction.amount
    }
  }

  const monthlyTrend = [...monthlyMap.entries()]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, totals]) => ({
      month: totals.label,
      income: totals.income,
      expense: totals.expense,
      balance: totals.income - totals.expense,
    }))

  const categoryExpenses = transactions
    .filter((item) => item.type === 'expense')
    .reduce<Record<string, number>>((acc, item) => {
      acc[item.category] = (acc[item.category] ?? 0) + item.amount
      return acc
    }, {})

  const categoryData = Object.entries(categoryExpenses).map(([name, value]) => ({
    name,
    value,
  }))

  return (
    <section className="grid grid-cols-1 gap-4 xl:grid-cols-2">
      <article className="rounded-2xl border border-white/80 bg-white/80 p-4 shadow-card dark:border-slate-700 dark:bg-slate-900/80">
        <h2 className="font-heading text-lg text-ink dark:text-slate-100">Monthly Trend</h2>
        <p className="mb-3 text-sm text-ink/60 dark:text-slate-300">Income vs Expense over time</p>
        <div className="h-72">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={monthlyTrend}>
              <CartesianGrid strokeDasharray="3 3" stroke="#dde6ee" />
              <XAxis dataKey="month" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="income" fill="#18a572" radius={[6, 6, 0, 0]} />
              <Bar dataKey="expense" fill="#d9503f" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </article>

      <article className="rounded-2xl border border-white/80 bg-white/80 p-4 shadow-card dark:border-slate-700 dark:bg-slate-900/80">
        <h2 className="font-heading text-lg text-ink dark:text-slate-100">Spending by Category</h2>
        <p className="mb-3 text-sm text-ink/60 dark:text-slate-300">Where your expenses are concentrated</p>
        <div className="h-72">
          {categoryData.length === 0 ? (
            <EmptyState
              title="No expenses yet"
              description="Expense categories will appear here once spending is recorded."
            />
          ) : (
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie
                  data={categoryData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={52}
                  outerRadius={96}
                  paddingAngle={2}
                >
                  {categoryData.map((entry, index) => (
                    <Cell key={entry.name} fill={palette[index % palette.length]} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          )}
        </div>
      </article>
    </section>
  )
}
