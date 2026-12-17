import { Link } from 'react-router'
import lodgeExterior from '../assets/photos/lodge-exterior.webp'
import { site } from '../config/site'

export function HomePage() {
  return (
    <>
      <section className="relative flex min-h-[70vh] items-end overflow-hidden">
        <img
          src={lodgeExterior}
          alt="Upper Country Lodge exterior: stone and timber lodge under a blue sky with a green lawn"
          className="absolute inset-0 h-full w-full object-cover object-[center_40%]"
          fetchPriority="high"
        />
        {/* Soft fade at the bottom so the glass cards stay readable */}
        <div
          className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/35 to-transparent"
          aria-hidden="true"
        />
        <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-4 px-4 pb-10 md:flex-row md:items-end md:justify-between">
          <figure className="glass-dark max-w-xl rounded-2xl p-5 text-center">
            <figcaption className="text-cream mb-2 text-sm font-semibold tracking-[0.2em] uppercase [text-shadow:0_1px_2px_rgb(0_0_0/0.4)]">
              What Our Guests Are Saying
              <span
                aria-hidden="true"
                className="bg-sage mx-auto mt-2 block h-0.5 w-12 rounded-full"
              />
            </figcaption>
            <blockquote className="text-base text-white/95 italic md:text-lg">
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
