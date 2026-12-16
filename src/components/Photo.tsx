import { useEffect, useState } from 'react'
import { searchPhotos, type UnsplashPhoto } from '../lib/unsplash'

type Props = {
  query: string
  index?: number
  orientation?: 'landscape' | 'portrait' | 'squarish'
  className?: string
  /** 'text' renders the credit as plain text, for places already inside a link (nested links are invalid HTML). */
  credit?: 'link' | 'text'
}

/** Fills its parent (position: relative) with an Unsplash photo; falls back to the placeholder look. */
export default function Photo({ query, index = 0, orientation = 'landscape', className = '', credit = 'link' }: Props) {
  const [photo, setPhoto] = useState<UnsplashPhoto | null>(null)
  const [loaded, setLoaded] = useState(false)

  useEffect(() => {
    let live = true
    searchPhotos(query, orientation).then((list) => {
      if (live && list.length) setPhoto(list[index % list.length])
    })
    return () => { live = false }
  }, [query, index, orientation])

  if (!photo) return null
  return (
    <>
      <img
        src={photo.src}
        alt={photo.alt}
        loading="lazy"
        onLoad={() => setLoaded(true)}
        className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${loaded ? 'opacity-100' : 'opacity-0'} ${className}`}
      />
      {credit === 'link' ? (
        <a
          href={photo.authorUrl}
          target="_blank"
          rel="noreferrer"
          className="absolute bottom-2 right-2 z-10 rounded-full bg-ink/50 px-2 py-0.5 text-[10px] text-cream/80 backdrop-blur hover:text-cream"
        >
          {photo.author} · Unsplash
        </a>
      ) : (
        <span className="absolute bottom-2 right-2 z-10 rounded-full bg-ink/50 px-2 py-0.5 text-[10px] text-cream/80 backdrop-blur">{photo.author} · Unsplash</span>
      )}
    </>
  )
}
