import DefaultTheme from 'vitepress/theme'
import DownloadRedirect from './components/DownloadRedirect.vue'
import LatestReleaseCard from './components/LatestReleaseCard.vue'
import './custom.css'

function normalizePath(pathname) {
  return pathname.replace(/\/$/, '') || '/'
}

function localeEntries(siteData) {
  return Object.entries(siteData.locales || {})
    .map(([key, locale]) => {
      const link = locale.link || (key === 'root' ? '/' : `/${key}/`)
      return normalizePath(new URL(link, 'https://example.com').pathname)
    })
    .sort((a, b) => b.length - a.length)
}

function stripLocalePrefix(pathname, locales) {
  const normalized = normalizePath(pathname)

  for (const locale of locales) {
    if (locale === '/') continue
    if (normalized === locale) return '/'
    if (normalized.startsWith(`${locale}/`)) {
      return normalizePath(normalized.slice(locale.length))
    }
  }

  return normalized
}

function withCurrentQueryForLocaleSwitch(to, siteData) {
  if (typeof window === 'undefined' || !window.location.search) return ''

  const current = new URL(window.location.href)
  const target = new URL(to, current.origin)
  if (target.origin !== current.origin || target.search) return ''

  const locales = localeEntries(siteData)
  if (stripLocalePrefix(current.pathname, locales) !== stripLocalePrefix(target.pathname, locales)) {
    return ''
  }

  target.search = current.search
  return `${target.pathname}${target.search}${target.hash}`
}

export default {
  extends: DefaultTheme,
  enhanceApp({ app, router, siteData }) {
    app.component('DownloadRedirect', DownloadRedirect)
    app.component('LatestReleaseCard', LatestReleaseCard)

    const previousBeforeRouteChange = router.onBeforeRouteChange
    router.onBeforeRouteChange = async (to) => {
      if ((await previousBeforeRouteChange?.(to)) === false) return false

      const target = withCurrentQueryForLocaleSwitch(to, siteData.value)
      if (!target) return

      router.go(target)
      return false
    }
  },
}
