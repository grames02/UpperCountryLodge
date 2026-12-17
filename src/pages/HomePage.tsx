import { Link } from 'react-router'
import bedroom from '../assets/photos/bedroom.webp'
import livingRoom from '../assets/photos/living-room.webp'
import lodgeExterior from '../assets/photos/lodge-exterior.webp'
import loft from '../assets/photos/loft.webp'
import { site } from '../config/site'

const roomPhotos = [
  {
    src: bedroom,
    label: 'Bedroom',
    alt: 'Bedroom with a queen bed, a twin bed, a wood plank ceiling, and a white dresser',
  },
  {
    src: livingRoom,
    label: 'Living Room',
    alt: 'Living room with leather sofas, exposed beams, and a stone fireplace with a wood stove',
  },
  {
    src: loft,
    label: 'Loft',
    alt: 'Loft with a vaulted wood ceiling, a plaid-covered bed, leather seating, and a kitchenette',
  },
]

export function HomePage() {
  return (
    <>
      <section className="relative">
        {/*
          Height follows the photo's ~2:1 shape (49vw) so desktop shows the whole
          house, capped to the space under the header, with a floor for phones.
          On phones the crop keeps the lodge's front in frame.
        */}
        <div className="relative h-[clamp(22rem,49vw,calc(100svh-10.5rem))] overflow-hidden">
          <img
            src={lodgeExterior}
            alt="Upper Country Lodge: a stone and timber lodge with a green lawn, Adirondack chairs, and flower beds under a blue sky"
            className="absolute inset-0 h-full w-full object-cover object-[40%_center] md:object-[center_60%]"
            fetchPriority="high"
          />
          {/* Soft fade at the bottom so the glass cards stay readable */}
          <div
            className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/40 to-transparent"
            aria-hidden="true"
          />
        </div>

        {/* Phones: cards overlap the photo's bottom edge. Desktop: they sit on the photo */}
        <div className="relative -mt-20 px-4 md:absolute md:inset-x-0 md:bottom-0 md:mt-0">
          <div className="mx-auto flex max-w-6xl flex-col gap-4 md:flex-row md:items-end md:justify-between md:pb-10">
            <figure className="glass-dark max-w-xl rounded-2xl p-5 text-center">
              <figcaption className="text-cream mb-2 text-sm font-semibold tracking-[0.2em] uppercase [text-shadow:0_1px_2px_rgb(0_0_0/0.4)]">
                What Our Guests Are Saying
                <span
                  aria-hidden="true"
                  className="bg-sage mx-auto mt-2 block h-0.5 w-12 rounded-full"
                />
              </figcaption>
              <blockquote className="text-base text-white/95 italic md:text-lg">
                &ldquo;The Upper Country Lodge was a perfect fit for our family reunion! Super easy
                to book, and great communication throughout. We&rsquo;ll be back for sure!&rdquo;
              </blockquote>
            </figure>
            <Link
              to="/contact"
              className="bg-sage text-ink md:glass self-center rounded-2xl px-6 py-3 text-xl font-medium shadow-lg transition-transform hover:scale-[1.03] md:self-end"
            >
              Get Notified When We Open
            </Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 py-12">
        <ul className="grid gap-6 sm:grid-cols-3">
          {roomPhotos.map((photo) => (
            <li key={photo.label}>
              <figure className="relative aspect-[4/3] overflow-hidden border-2 border-white/80 shadow-lg">
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="ease-smooth h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                  loading="lazy"
                  decoding="async"
                  width={800}
                  height={600}
                />
                <figcaption className="glass-dark text-cream pointer-events-none absolute bottom-3 left-3 rounded-full px-3 py-1 text-sm font-medium">
                  {photo.label}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>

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
