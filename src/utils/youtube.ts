/** Extrait l’identifiant vidéo d’une URL YouTube (watch ou youtu.be). */
export function youtubeVideoId(url: string): string | null {
  try {
    const u = new URL(url)
    if (u.hostname.includes('youtu.be')) {
      const id = u.pathname.replace(/^\//, '').split('/')[0]
      return id && id.length === 11 ? id : null
    }
    const v = u.searchParams.get('v')
    return v && v.length === 11 ? v : null
  } catch {
    return null
  }
}

export type YoutubeThumbQuality = 'maxres' | 'hq' | 'mq' | 'default'

const THUMB_FILES: Record<YoutubeThumbQuality, string> = {
  maxres: 'maxresdefault.jpg',
  hq: 'hqdefault.jpg',
  mq: 'mqdefault.jpg',
  default: 'default.jpg',
}

/** Miniature officielle YouTube (cache CDN Google). */
export function youtubeThumbnailUrl(
  url: string,
  quality: YoutubeThumbQuality = 'hq',
): string | null {
  const id = youtubeVideoId(url)
  if (!id) return null
  return `https://i.ytimg.com/vi/${id}/${THUMB_FILES[quality]}`
}

/** Ordre de repli si une résolution n’existe pas pour la vidéo. */
export const youtubeThumbFallbackOrder: YoutubeThumbQuality[] = ['hq', 'mq', 'default']