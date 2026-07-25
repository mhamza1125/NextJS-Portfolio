const FALLBACK_SITE_URL = 'http://localhost:3000'

/**
 * Resolves the canonical site URL for metadata (OpenGraph, sitemap, robots).
 * Falls back to Vercel's auto-injected deployment URL, then localhost, so
 * builds/dev never crash if NEXT_PUBLIC_SITE_URL hasn't been configured yet.
 */
export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL
  if (configured) return configured.replace(/\/+$/, '')

  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`

  return FALLBACK_SITE_URL
}

export const siteUrl = getSiteUrl()
