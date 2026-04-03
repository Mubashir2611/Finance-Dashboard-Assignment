import { useFinanceStore } from '../../store/useFinanceStore'

const categories = [
  'all',
  'Salary',
  'Freelance',
  'Food',
  'Rent',
  'Utilities',
  'Shopping',
  'Transport',
  'Healthcare',
] as const

export function TransactionFilters() {
  const filters = useFinanceStore((state) => state.filters)
  const setFilters = useFinanceStore((state) => state.setFilters)
  const resetFilters = useFinanceStore((state) => state.resetFilters)

  return (
    <section className="rounded-2xl border border-white/80 bg-white/80 p-4 shadow-card dark:border-slate-700 dark:bg-slate-900/80">
      <div className="grid grid-cols-1 gap-3 md:grid-cols-3 xl:grid-cols-6">
        <input
          value={filters.search}
          onChange={(e) => setFilters({ search: e.target.value })}
          placeholder="Search by title or category"
          className="rounded-lg border border-ink/20 bg-white px-3 py-2 text-ink placeholder:text-ink/45 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
        />

        <select
          aria-label="Filter by transaction type"
          value={filters.type}
          onChange={(e) =>
            setFilters({
              type: e.target.value as 'all' | 'income' | 'expense',
            })
          }
          className="rounded-lg border border-ink/20 bg-white px-3 py-2 text-ink dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
        >
          <option value="all">All Types</option>
          <option value="income">Income</option>
          <option value="expense">Expense</option>
        </select>

        <select
          aria-label="Filter by category"
          value={filters.category}
          onChange={(e) =>
            setFilters({
              category: e.target.value as (typeof categories)[number],
            })
          }
          className="rounded-lg border border-ink/20 bg-white px-3 py-2 text-ink dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
        >
          {categories.map((cat) => (
            <option key={cat} value={cat}>
              {cat === 'all' ? 'All Categories' : cat}
            </option>
          ))}
        </select>

        <input
          aria-label="Filter from date"
          type="date"
          value={filters.dateFrom}
          onChange={(e) => setFilters({ dateFrom: e.target.value })}
          className="rounded-lg border border-ink/20 bg-white px-3 py-2 text-ink dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
        />

        <input
          aria-label="Filter to date"
          type="date"
          value={filters.dateTo}
          onChange={(e) => setFilters({ dateTo: e.target.value })}
          className="rounded-lg border border-ink/20 bg-white px-3 py-2 text-ink dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
        />

        <div className="flex gap-2 md:col-span-3 xl:col-span-1">
          <select
            aria-label="Sort transactions"
            value={filters.sortBy}
            onChange={(e) =>
              setFilters({
                sortBy: e.target.value as
                  | 'date-desc'
                  | 'date-asc'
                  | 'amount-desc'
                  | 'amount-asc',
              })
            }
            className="w-full rounded-lg border border-ink/20 bg-white px-3 py-2 text-ink dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100"
          >
            <option value="date-desc">Date (Newest)</option>
            <option value="date-asc">Date (Oldest)</option>
            <option value="amount-desc">Amount (High to Low)</option>
            <option value="amount-asc">Amount (Low to High)</option>
          </select>

          <button
            onClick={resetFilters}
            className="rounded-lg border border-ink/20 px-3 py-2 text-sm font-semibold text-ink dark:border-slate-600 dark:text-slate-100"
          >
            Reset
          </button>
        </div>
      </div>
    </section>
  )
}
