const menuItems = [
  { label: 'Home', icon: '⌂', href: '#overview' },
  { label: 'Analytics', icon: '◔', href: '#charts' },
  { label: 'Portfolio', icon: '◈', href: '#insights' },
  { label: 'Transactions', icon: '↕', href: '#transactions' },
  { label: 'Security', icon: '◍', href: '#filters' },
]

export function Sidebar() {
  return (
    <aside className="hidden w-20 shrink-0 flex-col items-center justify-between border-r border-ink/10 bg-white/70 px-3 py-5 md:flex dark:border-white/10 dark:bg-[#070813]/80">
      <div className="flex flex-col items-center gap-6">
        <div className="grid h-10 w-10 place-items-center rounded-xl bg-gradient-to-br from-[#7d7bff] to-[#4f8dff] font-heading text-lg text-white">
          M
        </div>

        <nav className="flex flex-col items-center gap-3">
          {menuItems.map((item, index) => (
            <a
              key={item.label}
              href={item.href}
              aria-label={item.label}
              className={`grid h-10 w-10 place-items-center rounded-xl border text-sm transition ${
                index === 3
                  ? 'border-violet-400/70 bg-violet-500/20 text-violet-200'
                  : 'border-ink/10 bg-white/70 text-slate-600 hover:border-ink/20 hover:text-ink dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:border-white/20 dark:hover:text-white'
              }`}
            >
              {item.icon}
            </a>
          ))}
        </nav>
      </div>

      <button
        type="button"
        aria-label="Settings"
        className="grid h-10 w-10 place-items-center rounded-xl border border-ink/10 bg-white/70 text-slate-600 transition hover:border-ink/20 hover:text-ink dark:border-white/10 dark:bg-white/[0.03] dark:text-slate-300 dark:hover:border-white/20 dark:hover:text-white"
      >
        ⚙
      </button>
    </aside>
  )
}
