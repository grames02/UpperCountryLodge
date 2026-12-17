import { Link } from 'react-router'
import { PageSection } from '../components/PageSection'
import { faqGroups } from '../data/faq'

export function FaqPage() {
  return (
    <PageSection title="Common Questions">
      <p>
        Here are answers to the questions we hear most. Don&rsquo;t see yours?{' '}
        <Link to="/contact" className="text-pine font-medium underline underline-offset-4">
          Contact us
        </Link>
        .
      </p>

      {faqGroups.map((group) => (
        <section key={group.title} className="pt-2">
          <h2 className="text-pine mb-3 text-2xl font-semibold">{group.title}</h2>
          <div className="divide-cream-dark border-cream-dark divide-y rounded-xl border">
            {group.items.map((item) => (
              <details key={item.question} className="group px-4 py-3">
                <summary className="text-ink flex cursor-pointer list-none items-center justify-between gap-4 font-semibold">
                  {item.question}
                  <span
                    aria-hidden="true"
                    className="text-pine text-2xl leading-none transition-transform duration-300 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-2">{item.answer}</p>
              </details>
            ))}
          </div>
        </section>
      ))}
    </PageSection>
  )
}
