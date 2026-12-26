const LEGACY_REDIRECTS: Record<string, string> = {
  '/index.html': '/',
  '/gallery.html': '/gallery',
  '/locale.html': '/locale'
}

export default defineNuxtRouteMiddleware((to) => {
  const target = LEGACY_REDIRECTS[to.path]
  if (target) {
    return navigateTo({ path: target, query: to.query }, { replace: true })
  }
})
