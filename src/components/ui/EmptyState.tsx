type Props = {
  title: string
  description: string
}

export function EmptyState({ title, description }: Props) {
  return (
    <div className="rounded-2xl border border-dashed border-ink/20 bg-white/70 p-8 text-center dark:border-slate-700 dark:bg-slate-900/70">
      <h3 className="font-heading text-xl text-ink dark:text-slate-100">{title}</h3>
      <p className="mt-2 text-sm text-ink/60 dark:text-slate-300">{description}</p>
    </div>
  )
}
