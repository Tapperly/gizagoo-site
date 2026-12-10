export const SITE_URL = 'https://gizagoo.xyz'
export const SITE_NAME = 'Gizagoo'
export const CONTACT_EMAIL = 'hello@gizagoo.xyz'

export const SITE_TITLE = 'Gizagoo: multiplayer games licensing for venues'
export const SITE_DESCRIPTION =
  'Gizagoo licenses a catalogue of multiplayer group games to pubs, bars, hotels, clubs, cruise ships and leisure venues. Guests play together; your room gets louder, busier and stickier.'

export const OG_IMAGE = `${SITE_URL}/og.png`

/** Absolute URL for a route. Routes use trailing slashes (next.config.js trailingSlash). */
export function absoluteUrl(path: string) {
  if (path === '/' || path === '') return `${SITE_URL}/`
  const clean = path.replace(/^\/+|\/+$/g, '')
  return `${SITE_URL}/${clean}/`
}
