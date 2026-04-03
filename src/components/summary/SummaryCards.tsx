import type { Transaction } from '../../types/finance'

type Props = {
  transactions: Transaction[]
}

const currency = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
})

export function SummaryCards({ transactions }: Props) {
  const totals = transactions.reduce(
    (acc, transaction) => {
      if (transaction.type === 'income') {
        acc.income += transaction.amount
      } else {
        acc.expense += transaction.amount
      }
      return acc
    },
    { income: 0, expense: 0 },
  )

  const balance = totals.income - totals.expense

  const cards = [
    {
      title: 'Total Balance',
      value: currency.format(balance),
      hint: balance >= 0 ? 'Healthy cash flow' : 'Watch spending',
      accent: 'from-sky-500/15 to-mint/10',
      valueColor: balance >= 0 ? 'text-mint' : 'text-coral',
    },
    {
      title: 'Total Income',
      value: currency.format(totals.income),
      hint: 'All recorded income',
      accent: 'from-mint/20 to-emerald-200/50',
      valueColor: 'text-mint',
    },
    {
      title: 'Total Expenses',
      value: currency.format(totals.expense),
      hint: 'All recorded spending',
      accent: 'from-coral/20 to-amber-200/50',
      valueColor: 'text-coral',
    },
  ]

  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
      {cards.map((card) => (
        <article
          key={card.title}
          className="animate-floatIn rounded-2xl border border-white/70 bg-gradient-to-br p-5 shadow-card dark:border-slate-700 dark:from-slate-900 dark:to-slate-800"
        >
          <p className="text-sm font-semibold text-ink/70 dark:text-slate-300">{card.title}</p>
          <p className={`mt-2 font-heading text-3xl ${card.valueColor}`}>{card.value}</p>
          <p className="mt-1 text-sm text-ink/60 dark:text-slate-400">{card.hint}</p>
          <div className={`mt-4 h-2 rounded-full bg-gradient-to-r ${card.accent}`} />
        </article>
      ))}
    </section>
  )
}
