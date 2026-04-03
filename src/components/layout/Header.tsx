import { useFinanceStore } from '../../store/useFinanceStore'

export function Header() {
  const role = useFinanceStore((state) => state.role)
  const setRole = useFinanceStore((state) => state.setRole)
  const theme = useFinanceStore((state) => state.theme)
  const toggleTheme = useFinanceStore((state) => state.toggleTheme)
  const filters = useFinanceStore((state) => state.filters)
  const setFilters = useFinanceStore((state) => state.setFilters)

  return (
    <header className="rounded-2xl border border-ink/10 bg-white/80 px-4 py-3 text-ink shadow-card dark:border-white/10 dark:bg-[#0f1122] dark:text-slate-100 dark:shadow-2xl dark:shadow-black/25">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-300">
          <span className="rounded-lg border border-ink/10 bg-white px-3 py-1.5 dark:border-white/10 dark:bg-white/[0.03]">
            Personal plan
          </span>
        </div>

        <div className="flex w-full items-center gap-2 md:w-auto">
          <input
            value={filters.search}
            onChange={(e) => setFilters({ search: e.target.value })}
            placeholder="Search keyword here..."
            className="w-full rounded-xl border border-ink/10 bg-white px-3 py-2 text-sm text-ink placeholder:text-slate-400 outline-none md:w-72 dark:border-white/10 dark:bg-[#16182c] dark:text-slate-100 dark:placeholder:text-slate-500"
          />

          <button
            type="button"
            onClick={toggleTheme}
            className="rounded-xl border border-ink/10 bg-white px-3 py-2 text-xs font-semibold text-slate-700 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-200"
          >
            {theme === 'light' ? 'Dark' : 'Light'}
          </button>

          <select
            aria-label="Select user role"
            value={role}
            onChange={(e) => setRole(e.target.value as 'viewer' | 'admin')}
            className="rounded-xl border border-ink/10 bg-white px-3 py-2 text-xs text-ink outline-none dark:border-white/10 dark:bg-[#16182c] dark:text-slate-100"
          >
            <option value="viewer">Viewer</option>
            <option value="admin">Admin</option>
          </select>

          <div className="hidden rounded-xl border border-ink/10 bg-white px-3 py-2 text-xs text-slate-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 sm:block">
            Muberser Hossain
          </div>
        </div>
      </div>
    </header>
  )
}
