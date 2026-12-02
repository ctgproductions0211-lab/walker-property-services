import Reveal from '@/components/Reveal'
import { REVIEWS } from '@/lib/work'

function Stars({ base = 0 }: { base?: number }) {
  return (
    <div className="flex gap-0.5" role="img" aria-label="5 out of 5 stars">
      {[0, 1, 2, 3, 4].map((i) => (
        <svg key={i} width="18" height="18" viewBox="0 0 24 24" className="star-pop" style={{ animationDelay: `${base + i * 90}ms` }} aria-hidden="true">
          <path d="M12 2.5l2.9 6.1 6.6.8-4.9 4.6 1.3 6.6L12 17.3l-5.9 3.3 1.3-6.6-4.9-4.6 6.6-.8z" fill="#f5c542" />
        </svg>
      ))}
    </div>
  )
}

const fmt = (iso: string) => new Date(`${iso}T12:00:00`).toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' })

export default function Reviews({ limit }: { limit?: number }) {
  const reviews = limit ? REVIEWS.slice(0, limit) : REVIEWS
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
      {reviews.map((r, i) => (
        <Reveal key={r.name} delay={(i % 3) * 100} className={r.text.length > 300 ? 'md:col-span-2 lg:col-span-2' : ''}>
          <figure className="h-full rounded-2xl p-6 flex flex-col gap-3" style={{ background: '#161616', border: '1px solid #2a2a2a' }}>
            <Stars base={200} />
            <blockquote className="text-sm leading-relaxed flex-1" style={{ color: '#d8d8d8' }}>
              {`“${r.text}”`}
            </blockquote>
            <figcaption className="flex items-center justify-between text-xs" style={{ color: '#8a8a8a' }}>
              <span>
                <span className="font-semibold" style={{ color: '#f0f0f0' }}>{r.name}</span>
                <span className="ml-2" style={{ color: '#9cc23a' }}>✓ Verified review</span>
              </span>
              <span>{fmt(r.date)}</span>
            </figcaption>
          </figure>
        </Reveal>
      ))}
    </div>
  )
}
