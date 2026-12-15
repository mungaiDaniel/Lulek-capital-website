export type UnsplashPhoto = {
  id: string
  alt: string
  src: string
  author: string
  authorUrl: string
  link: string
}

const KEY = import.meta.env.VITE_UNSPLASH_ACCESS_KEY as string | undefined
const UTM = 'utm_source=lulek_capital&utm_medium=referral'
const cache = new Map<string, Promise<UnsplashPhoto[]>>()

export function searchPhotos(query: string, orientation: 'landscape' | 'portrait' | 'squarish' = 'landscape'): Promise<UnsplashPhoto[]> {
  const k = `${query}|${orientation}`
  const hit = cache.get(k)
  if (hit) return hit
  const p = (async () => {
    if (!KEY) return []
    const url = `https://api.unsplash.com/search/photos?query=${encodeURIComponent(query)}&orientation=${orientation}&per_page=12&content_filter=high`
    const res = await fetch(url, { headers: { Authorization: `Client-ID ${KEY}` } })
    if (!res.ok) throw new Error(`Unsplash ${res.status}`)
    const data = await res.json()
    return (data.results as any[]).map((r) => ({
      id: r.id,
      alt: r.alt_description ?? query,
      src: r.urls.regular,
      author: r.user.name,
      authorUrl: `${r.user.links.html}?${UTM}`,
      link: `${r.links.html}?${UTM}`,
    }))
  })().catch(() => { cache.delete(k); return [] as UnsplashPhoto[] })
  cache.set(k, p)
  return p
}
