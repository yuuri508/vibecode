import { useState } from 'react'
import { Watch } from 'lucide-react'
import { cn } from '../../lib/utils'

interface SmartImageProps {
  src: string
  alt: string
  className?: string
  wrapperClassName?: string
  loading?: 'lazy' | 'eager'
  sizes?: string
  fetchPriority?: 'high' | 'auto' | 'low'
}

export function SmartImage({
  src,
  alt,
  className,
  wrapperClassName,
  loading = 'eager',
  sizes,
  fetchPriority = 'auto',
}: SmartImageProps) {
  const [status, setStatus] = useState({
    src,
    loaded: false,
    failed: false,
  })
  const current = status.src === src
  const loaded = current && status.loaded
  const failed = current && status.failed

  return (
    <span
      className={cn(
        'relative block h-full w-full overflow-hidden bg-stone',
        wrapperClassName,
      )}
    >
      {!loaded && !failed && (
        <span className="skeleton absolute inset-0 block" aria-hidden="true" />
      )}
      {failed ? (
        <span className="absolute inset-0 flex flex-col items-center justify-center gap-2 bg-stone text-muted">
          <Watch size={28} strokeWidth={1} aria-hidden="true" />
          <span className="text-[0.55rem] uppercase tracking-[0.2em]">
            Image unavailable
          </span>
        </span>
      ) : (
        <img
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          sizes={sizes}
          fetchPriority={fetchPriority}
          onLoad={() => setStatus({ src, loaded: true, failed: false })}
          onError={() => setStatus({ src, loaded: false, failed: true })}
          className={cn(
            'h-full w-full object-cover transition-opacity duration-700 ease-out',
            loaded ? 'opacity-100' : 'opacity-0',
            className,
          )}
        />
      )}
    </span>
  )
}
