import { useEffect, useState } from 'react'

export const CAR_IMAGE_FALLBACK = 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?auto=format&fit=crop&w=800&q=80'

interface CarImageProps {
  src: string
  alt: string
  className?: string
}

export function CarImage({ src, alt, className }: CarImageProps) {
  const [currentSrc, setCurrentSrc] = useState(src)

  useEffect(() => setCurrentSrc(src), [src])

  return (
    <img
      src={currentSrc}
      alt={alt}
      className={className}
      loading="lazy"
      onError={(event) => {
        if (event.currentTarget.src !== CAR_IMAGE_FALLBACK) {
          setCurrentSrc(CAR_IMAGE_FALLBACK)
          event.currentTarget.src = CAR_IMAGE_FALLBACK
        }
      }}
    />
  )
}
