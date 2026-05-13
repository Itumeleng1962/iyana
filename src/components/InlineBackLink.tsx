import { ArrowLeft } from 'lucide-react'
import { Link } from 'react-router-dom'

export default function InlineBackLink({ className = '' }: { className?: string }) {
  return (
    <Link
      to="/"
      className={`inline-flex items-center gap-2 font-sans text-[11px] font-semibold uppercase tracking-[0.32em] text-gold/80 transition-colors hover:text-gold ${className}`}
    >
      <ArrowLeft className="h-3.5 w-3.5" />
      Back to Home
    </Link>
  )
}
