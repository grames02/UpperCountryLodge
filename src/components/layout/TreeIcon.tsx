interface TreeIconProps {
  className?: string
}

/** Three-pine mark used in the wordmark divider. */
export function TreeIcon({ className }: TreeIconProps) {
  return (
    <svg viewBox="0 0 48 40" className={className} aria-hidden="true" fill="currentColor">
      <path d="M10 8 3 24h4l-5 10h7v6h2v-6h7l-5-10h4z" opacity="0.55" />
      <path d="M38 8l-7 16h4l-5 10h7v6h2v-6h7l-5-10h4z" opacity="0.55" />
      <path d="M24 0l-8 18h4.5L15 30h8v10h2V30h8l-5.5-12H32z" />
    </svg>
  )
}
