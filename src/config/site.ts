export const site = {
  name: 'Upper Country Lodge',
  location: 'Altamont, Utah',
  tagline: 'Get a fresh taste of mountain air',
} as const

export interface NavLink {
  label: string
  to: string
}

export const navLinks: NavLink[] = [
  { label: 'Home', to: '/' },
  { label: 'Lodge Packages', to: '/packages' },
  { label: 'Our Story', to: '/our-story' },
  { label: 'Common Questions', to: '/faq' },
  { label: 'Contact Us', to: '/contact' },
]
