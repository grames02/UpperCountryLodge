import type { ReactNode } from 'react'

interface PageSectionProps {
  title: string
  children: ReactNode
}

/** Standard white content card on the bark background. */
export function PageSection({ title, children }: PageSectionProps) {
  return (
    <section className="mx-auto max-w-4xl px-4 py-10 md:py-16">
      <div className="rounded-2xl bg-white p-6 shadow-lg md:p-10">
        <h1 className="text-pine mb-4 text-3xl font-semibold md:text-4xl">{title}</h1>
        <div className="text-ink/80 space-y-4 text-lg leading-relaxed">{children}</div>
      </div>
    </section>
  )
}
