export default defineNuxtConfig({
  compatibilityDate: '2025-05-15',
  devtools: { enabled: false },
  modules: ['@nuxt/ui'],
  css: ['~/assets/css/main.css'],

  vite: {
    server: {
      allowedHosts: ['.devtunnels.ms']
    }
  },

  ui: {
    experimental: {
      componentDetection: true
    }
  },

  colorMode: {
    preference: 'dark',
    fallback: 'dark',
    classSuffix: ''
  },

  fonts: {
    families: [
      { name: 'Shippori Mincho', provider: 'google', weights: [500, 600, 700] },
      { name: 'Noto Serif TC', provider: 'google', weights: [500, 600, 700] },
      { name: 'Noto Sans TC', provider: 'google', weights: [400, 500, 700] },
      { name: 'JetBrains Mono', provider: 'google', weights: [400, 500] }
    ]
  },

  icon: {
    clientBundle: {
      scan: true
    }
  },

  app: {
    head: {
      title: '不知火 Shiranui',
      meta: [
        { charset: 'utf-8' },
        { name: 'viewport', content: 'width=device-width, initial-scale=1' },
        {
          name: 'description',
          content: '不知火 Shiranui — Systems Architect & Distributed Infrastructure Engineer.'
        }
      ],
      link: [
        { rel: 'shortcut icon', href: '/assets/images/logo.png' },
        { rel: 'apple-touch-icon', href: '/assets/images/logo.png' },
        { rel: 'icon', sizes: '192x192', href: '/assets/images/logo.png' }
      ]
    }
  },

  nitro: {
    preset: 'github-pages',
    prerender: {
      routes: ['/', '/gallery', '/interests', '/locale', '/404.html'],
      crawlLinks: true
    }
  }
})
