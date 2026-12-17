export interface Testimonial {
  quote: string
  /** Shown as "— Name, detail". Keep it to first name + last initial. */
  name: string
  detail: string
}

// TODO: placeholder quotes. Replace with real, approved guest reviews before launch.
export const testimonials: Testimonial[] = [
  {
    quote:
      'The Upper Country Lodge was a perfect fit for our family reunion! Super easy to book, and great communication throughout. We’ll be back for sure!',
    name: 'The Jensen Family',
    detail: 'Family reunion',
  },
  {
    quote:
      'We came for a weekend of fishing and didn’t want to leave. Plenty of room for gear, and nothing beats coffee on the lawn at sunrise.',
    name: 'Mark T.',
    detail: 'Fishing trip',
  },
  {
    quote:
      'Having two kitchens made feeding thirty people so much easier. The kids loved the loft, and the adults loved the quiet.',
    name: 'Sarah L.',
    detail: 'Family reunion',
  },
  {
    quote:
      'Spotless, cozy, and beautifully decorated. The stone fireplace and wood ceilings make it feel like a true mountain lodge.',
    name: 'Emily R.',
    detail: 'Weekend getaway',
  },
  {
    quote:
      'Our church youth group stayed here for a retreat. There was space for everyone, and the hosts made us feel right at home.',
    name: 'Pastor Dan W.',
    detail: 'Group retreat',
  },
  {
    quote:
      'Being able to rent just the Studio was perfect for the two of us. Quiet nights, incredible stars, and an easy drive to the trails.',
    name: 'Chris & Ana M.',
    detail: 'Couple’s trip',
  },
]
