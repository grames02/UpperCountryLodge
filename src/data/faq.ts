export interface FaqItem {
  question: string
  answer: string
}

export interface FaqGroup {
  title: string
  items: FaqItem[]
}

// TODO: placeholder answers. Replace with real policies before launch.
export const faqGroups: FaqGroup[] = [
  {
    title: 'Booking',
    items: [
      {
        question: 'When can I make a reservation?',
        answer:
          'The lodge is still under construction. Sign up on the Contact page and we will let you know as soon as reservations open.',
      },
      {
        question: 'Can I rent just part of the lodge?',
        answer:
          'Yes. You can rent the entire lodge, the Original House, the New Part, or The Studio. See the Lodge Packages page for what each one includes.',
      },
      {
        question: 'Is there a minimum stay?',
        answer:
          'We expect a two-night minimum for most stays, with longer minimums on holidays. Final details will be posted when booking opens.',
      },
      {
        question: 'How do deposits and cancellations work?',
        answer:
          'Our deposit and cancellation policy will be shared before reservations open, so you know exactly what to expect.',
      },
    ],
  },
  {
    title: 'Your Stay',
    items: [
      {
        question: 'What time are check-in and check-out?',
        answer:
          'Check-in is planned for 4:00 PM and check-out for 11:00 AM. Let us know if you need flexibility and we will do our best.',
      },
      {
        question: 'Are linens and towels provided?',
        answer: 'Yes. Beds are made before you arrive, and towels are provided for every guest.',
      },
      {
        question: 'Is there Wi-Fi?',
        answer:
          'Yes, the lodge has Wi-Fi. Cell coverage in the area can be spotty, so it is a great place to unplug.',
      },
      {
        question: 'Are the kitchens stocked?',
        answer:
          'Each kitchen has cookware, dishes, and basic appliances. Bring your own groceries; the nearest stores are a short drive away.',
      },
      {
        question: 'Is there parking for trailers or large vehicles?',
        answer:
          'There is plenty of room for cars and trucks, including space for boat or ATV trailers.',
      },
    ],
  },
  {
    title: 'Policies',
    items: [
      {
        question: 'Are pets allowed?',
        answer: 'Our pet policy is still being finalized. Please ask us before booking.',
      },
      {
        question: 'Is smoking allowed?',
        answer: 'The lodge is non-smoking indoors. Smoking is allowed outside, away from doors.',
      },
      {
        question: 'Can we host a family reunion or event?',
        answer:
          'Absolutely. The lodge was built with big gatherings in mind. Reach out with your group size and dates and we will help you plan.',
      },
    ],
  },
  {
    title: 'The Area',
    items: [
      {
        question: 'Where is the lodge?',
        answer:
          'Altamont, Utah, in the Uinta Basin. The exact address is shared with guests after booking.',
      },
      {
        question: 'What is there to do nearby?',
        answer:
          'Fishing, hiking, ATV trails, and scenic drives into the Uinta Mountains, plus wide-open skies for stargazing at night.',
      },
    ],
  },
]
