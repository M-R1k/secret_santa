/** URL de production, utilisée pour le script generate-qr */
export const PRODUCTION_URL =
  import.meta.env.VITE_SITE_URL ?? 'https://secret-santa-delta-smoky.vercel.app/'

export const STORAGE_KEY = 'malick-side-quest-v1'

export const GAME_VERSION = 1 as const