import { useState } from 'react'
import { ImageOff } from 'lucide-react'

/** Image that shows a tidy placeholder instead of a broken icon. */
export default function SafeImage({ src, alt, className = '', ...props }) {
  const [failedSrc, setFailedSrc] = useState(null)

  if (!src || failedSrc === src) {
    return (
      <div
        role="img"
        aria-label={alt || 'Image unavailable'}
        className={`flex items-center justify-center bg-slate-100 text-slate-400 ${className}`}
      >
        <ImageOff className="size-8 max-h-1/2 max-w-1/2" />
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailedSrc(src)}
      className={`object-contain ${className}`}
      {...props}
    />
  )
}
