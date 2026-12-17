import { Link } from 'react-router'
import livingRoom from '../assets/photos/living-room.webp'
import { PageSection } from '../components/PageSection'

// TODO: placeholder story. Replace with the family's real history.
const milestones = [
  {
    title: 'Where it started',
    body: 'Upper Country Lodge began as a family home in the Uinta Basin, a place for holidays, fishing trips, and long summer evenings on the lawn.',
  },
  {
    title: 'Growing for bigger gatherings',
    body: 'As the family grew, so did the house. A new wing added more bedrooms, more bathrooms, and room for everyone to be together under one roof.',
  },
  {
    title: 'Opening our doors',
    body: 'Now we are finishing the last of the construction so other families can make memories here too. We cannot wait to welcome you.',
  },
]

export function OurStoryPage() {
  return (
    <PageSection title="Our Story">
      <p>
        Some of our favorite memories were made in Altamont: early mornings on the water, big
        dinners around a crowded table, and nights under more stars than you can count. Upper
        Country Lodge is our way of sharing that with you.
      </p>

      <img
        src={livingRoom}
        alt="The lodge's living room with leather sofas, exposed beams, and a stone fireplace"
        className="my-6 aspect-[4/3] w-full rounded-xl object-cover shadow-md"
        loading="lazy"
        decoding="async"
        width={800}
        height={600}
      />

      <ol className="border-sage space-y-6 border-l-2 pl-6">
        {milestones.map((m) => (
          <li key={m.title} className="relative">
            <span
              aria-hidden="true"
              className="bg-pine absolute top-2 -left-[1.95rem] h-3 w-3 rounded-full ring-4 ring-white"
            />
            <h2 className="text-pine text-xl font-semibold">{m.title}</h2>
            <p>{m.body}</p>
          </li>
        ))}
      </ol>

      <p>
        Whether you are planning a weekend fishing trip or a family reunion, we would love to hear
        from you.{' '}
        <Link to="/contact" className="text-pine font-medium underline underline-offset-4">
          Get in touch
        </Link>
        .
      </p>
    </PageSection>
  )
}
