import { SITE_NAME } from '@/lib/constants'

/** The personal wordmark: the name, set in the display face. */
export function Wordmark({ className = '' }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-flex items-baseline font-display font-semibold leading-none tracking-[-0.03em] whitespace-nowrap ${className}`}
    >
      {SITE_NAME}
      <span className="text-accent-soft">.</span>
    </span>
  )
}
