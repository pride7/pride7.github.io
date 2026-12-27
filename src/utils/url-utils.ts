import i18nKey from '@i18n/i18nKey'
import { i18n } from '@i18n/translation'

export function pathsEqual(path1: string, path2: string) {
  const normalizedPath1 = path1.replace(/^\/|\/$/g, '').toLowerCase()
  const normalizedPath2 = path2.replace(/^\/|\/$/g, '').toLowerCase()
  return normalizedPath1 === normalizedPath2
}

function joinUrl(...parts: string[]): string {
  const joined = parts.join('/')
  return joined.replace(/\/+/g, '/')
}

export function getPostUrlBySlug(slug: string): string {
  return url(`/posts/${slug}/`)
}

export function getCategoryUrl(category: string): string {
  if (category === i18n(i18nKey.uncategorized))
    return url('/archive/category/uncategorized/')
  return url(`/archive/category/${category}/`)
}

export function getDir(path: string): string {
  const lastSlashIndex = path.lastIndexOf('/')
  if (lastSlashIndex < 0) {
    return '/'
  }
  return path.substring(0, lastSlashIndex + 1)
}

// Whether a navbar link points to the page being viewed. Home also covers its numbered pages, but not /404.
export function isCurrentNavLink(link: string, current: string): boolean {
  if (pathsEqual(link, url('/'))) {
    return /^\/((?!404)\d+\/?)?$/.test(current.slice(url('/').length - 1))
  }
  return current.startsWith(link)
}

export function url(path: string) {
  return joinUrl('', import.meta.env.BASE_URL, path)
}
