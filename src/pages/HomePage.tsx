import { Link } from 'react-router'
import { site } from '../config/site'

export function HomePage() {
  return (
    <>
      {/*
        Hero. The gradient is a stand-in until real photos are added;
        the glass cards need an image behind them to really shine.
      */}
      <section className="relative -mt-px flex min-h-[70vh] items-end overflow-hidden bg-gradient-to-b from-sky-500 via-sky-300 to-emerald-700">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 pb-10 md:flex-row md:items-end md:justify-between">
          <figure className="glass max-w-xl rounded-2xl p-5 text-center">
            <figcaption className="text-pine mb-2 text-lg font-semibold">
              What Our Guests Are Saying
            </figcaption>
            <blockquote className="text-ink text-base italic md:text-lg">
              &ldquo;The Upper Country Lodge was a perfect fit for our family reunion! Super easy to
              book, and great communication throughout. We&rsquo;ll be back for sure!&rdquo;
            </blockquote>
          </figure>
          <Link
            to="/contact"
            className="glass text-ink self-center rounded-2xl px-6 py-3 text-xl font-medium transition-transform hover:scale-[1.03] md:self-end"
          >
            Get Notified When We Open
          </Link>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <div className="grid gap-6 sm:grid-cols-3">
          {['Bedroom', 'Suite', 'Great room'].map((label) => (
            <div
              key={label}
              className="bg-bark-dark text-cream/60 flex aspect-[4/3] items-center justify-center border-2 border-white/80"
            >
              {label} photo
            </div>
          ))}
        </div>

        <div className="mt-6 rounded-2xl bg-white p-6 text-center shadow-lg md:p-8">
          <h2 className="text-pine mb-2 text-2xl font-semibold">{site.tagline}</h2>
          <p className="text-ink/75 mx-auto max-w-4xl text-lg">
            We at Upper Country Lodge are committed to helping you enjoy the beauty of the Uinta
            Basin. Located in Altamont, Utah, our property has all the essential amenities for the
            perfect mountain getaway. From weekend fishing trips to large family reunions,
            we&rsquo;re here to help.
          </p>
        </div>
      </section>
    </>
  )
}
