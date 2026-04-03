import { useMemo, useState } from 'react'
import { FinanceCharts } from './components/charts/FinanceCharts'
import { Header } from './components/layout/Header'
import { Sidebar } from './components/layout/Sidebar'
import { InsightsPanel } from './components/insights/InsightsPanel'
import { SummaryCards } from './components/summary/SummaryCards'
import { TransactionFilters } from './components/transactions/TransactionFilters'
import { TransactionForm } from './components/transactions/TransactionForm'
import { TransactionsTable } from './components/transactions/TransactionsTable'
import { useFinanceStore } from './store/useFinanceStore'

function App() {
  const transactions = useFinanceStore((state) => state.transactions)
  const filters = useFinanceStore((state) => state.filters)
  const theme = useFinanceStore((state) => state.theme)
  const role = useFinanceStore((state) => state.role)
  const setFilters = useFinanceStore((state) => state.setFilters)
  const [showQuickAdd, setShowQuickAdd] = useState(false)

  const filteredTransactions = useMemo(() => {
    const q = filters.search.toLowerCase().trim()

    const list = transactions.filter((transaction) => {
      const byType = filters.type === 'all' || transaction.type === filters.type
      const byCategory =
        filters.category === 'all' || transaction.category === filters.category
      const bySearch =
        q.length === 0 ||
        transaction.title.toLowerCase().includes(q) ||
        transaction.category.toLowerCase().includes(q)
      const byFromDate =
        filters.dateFrom.length === 0 || transaction.date >= filters.dateFrom
      const byToDate = filters.dateTo.length === 0 || transaction.date <= filters.dateTo

      return byType && byCategory && bySearch && byFromDate && byToDate
    })

    const sorted = [...list]
    sorted.sort((a, b) => {
      if (filters.sortBy === 'date-desc') return b.date.localeCompare(a.date)
      if (filters.sortBy === 'date-asc') return a.date.localeCompare(b.date)
      if (filters.sortBy === 'amount-desc') return b.amount - a.amount
      return a.amount - b.amount
    })

    return sorted
  }, [transactions, filters])

  const totals = useMemo(() => {
    const values = filteredTransactions.reduce(
      (acc, item) => {
        if (item.type === 'income') {
          acc.income += item.amount
        } else {
          acc.expense += item.amount
        }
        return acc
      },
      { income: 0, expense: 0 },
    )

    return {
      income: values.income,
      expense: values.expense,
      balance: values.income - values.expense,
    }
  }, [filteredTransactions])

  return (
    <div
      className={`min-h-screen font-body transition-colors ${
        theme === 'dark'
          ? 'dark bg-[#070813] text-slate-100'
          : 'bg-[#edf4f8] text-ink'
      }`}
    >
      <div className="pointer-events-none fixed inset-0 -z-0 bg-[radial-gradient(circle_at_top_left,_rgba(109,93,252,0.26),_transparent_30%),radial-gradient(circle_at_bottom_right,_rgba(49,130,246,0.2),_transparent_32%)]" />

      <div className="mx-auto flex min-h-screen w-full max-w-[1400px]">
        <Sidebar />

        <main className="flex-1 px-4 py-4 md:px-6 md:py-5">
          <Header />

          <section id="overview" className="mt-5 rounded-2xl border border-ink/10 bg-white/80 p-5 shadow-card dark:border-white/10 dark:bg-[#0c0e1d] dark:shadow-2xl dark:shadow-black/20">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <h1 className="font-heading text-3xl text-ink dark:text-slate-100 md:text-4xl">
                  ${totals.balance.toFixed(2)}
                </h1>
                <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                  Last transaction and live account balance overview
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs">
                <button
                  type="button"
                  onClick={() => setFilters({ type: 'expense' })}
                  className="rounded-lg border border-ink/10 bg-white px-3 py-2 text-slate-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300"
                >
                  Move Money
                </button>
                <button
                  type="button"
                  onClick={() => setFilters({ type: 'income' })}
                  className="rounded-lg border border-ink/10 bg-white px-3 py-2 text-slate-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300"
                >
                  Request
                </button>
                {role === 'admin' && (
                  <button
                    type="button"
                    onClick={() => setShowQuickAdd(true)}
                    className="rounded-lg bg-violet-500/90 px-3 py-2 font-semibold text-white"
                  >
                    Transfer
                  </button>
                )}
              </div>
            </div>
          </section>

          <section className="mt-5 flex flex-col gap-5">
            <div id="summary">
            <SummaryCards transactions={filteredTransactions} />
            </div>
            <div id="charts">
            <FinanceCharts transactions={filteredTransactions} />
            </div>
            <div id="insights">
            <InsightsPanel transactions={filteredTransactions} />
            </div>
            <div id="filters">
            <TransactionFilters />
            </div>
            <div id="transactions">
            <TransactionsTable rows={filteredTransactions} />
            </div>
          </section>
        </main>
      </div>

      {showQuickAdd && <TransactionForm onClose={() => setShowQuickAdd(false)} />}
    </div>
  )
}

export default App
