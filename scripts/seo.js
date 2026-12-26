import { profile } from '../src/data/profile.js'

export const escapeHtml = value => String(value).replace(/[&<>"']/g, character => ({
  '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
})[character])

export function siteUrl(base) {
  const url = process.env.SITE_URL
    ? new URL(process.env.SITE_URL)
    : new URL(base, 'https://amirhosseinlab.github.io')
  if (!['https:', 'http:'].includes(url.protocol) || url.search || url.hash || url.username || url.password) {
    throw new Error('SITE_URL must be an absolute HTTP(S) URL without credentials, query, or fragment.')
  }
  if (!url.pathname.endsWith('/')) url.pathname += '/'
  if (url.pathname !== base) throw new Error('SITE_URL pathname must match VITE_BASE_PATH.')
  return url.href
}

export function seoPlugin() {
  let base
  return {
    name: 'personal-site-seo',
    configResolved(config) { base = config.base },
    transformIndexHtml: {
      order: 'post',
      handler(html, context) {
        const url = siteUrl(base)
        const portrait = Object.values(context.bundle || {}).find(asset =>
          asset.type === 'asset' && asset.names?.includes('amirhossein.webp'))
        if (context.bundle && !portrait) throw new Error('SEO portrait asset was not emitted.')
        const image = new URL(portrait?.fileName || 'src/assets/images/amirhossein.webp', url).href
        const title = `${profile.name} | توسعه‌دهنده بک‌اند`
        const meta = (name, content, property = false) => ({
          tag: 'meta', attrs: { [property ? 'property' : 'name']: name, content },
        })
        return {
          html,
          tags: [
            { tag: 'title', children: title },
            meta('description', profile.description),
            meta('author', profile.name),
            { tag: 'link', attrs: { rel: 'canonical', href: url } },
            meta('og:type', 'profile', true),
            meta('og:locale', 'fa_IR', true),
            meta('og:site_name', profile.name, true),
            meta('og:title', title, true),
            meta('og:description', profile.description, true),
            meta('og:url', url, true),
            meta('og:image', image, true),
            meta('og:image:alt', profile.name, true),
            meta('og:image:width', '1254', true),
            meta('og:image:height', '1254', true),
            meta('twitter:card', 'summary'),
            meta('twitter:title', title),
            meta('twitter:description', profile.description),
            meta('twitter:image', image),
            meta('twitter:image:alt', profile.name),
            {
              tag: 'script', attrs: { type: 'application/ld+json' },
              children: JSON.stringify({
                '@context': 'https://schema.org',
                '@type': 'ProfilePage',
                '@id': `${url}#profile`,
                url, name: title, inLanguage: 'fa-IR',
                mainEntity: {
                  '@type': 'Person', '@id': `${url}#person`,
                  name: profile.name, alternateName: profile.username,
                  jobTitle: 'توسعه‌دهنده بک‌اند', description: profile.biography,
                  url, image, knowsAbout: profile.skills,
                  sameAs: [profile.links.github, profile.links.telegram],
                },
              }).replace(/</g, '\\u003c'),
            },
          ],
        }
      },
    },
  }
}
