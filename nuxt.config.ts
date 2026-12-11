// https://nuxt.com/docs/api/configuration/nuxt-config
export default defineNuxtConfig({
  modules: [
    '@nuxt/eslint',
    '@nuxt/ui',
    '@nuxt/content',
    '@nuxtjs/i18n',
    '@nuxtjs/seo',
    '@nuxt/a11y',
    '@vueuse/nuxt'
  ],

  devtools: {
    enabled: true
  },

  css: ['~/assets/css/main.css'],

  // Read by the Nuxt SEO modules: sitemap, robots, canonical links, absolute OG URLs
  site: {
    url: 'https://xpugtn.github.io',
    name: 'XPUG Trento'
  },

  colorMode: {
    preference: 'dark'
  },

  content: {
    experimental: {
      // Node 22.5+ ships node:sqlite: no better-sqlite3 to compile
      sqliteConnector: 'native'
    }
  },

  // Event covers grow from their card into the detail page
  experimental: {
    viewTransition: true
  },

  compatibilityDate: '2026-11-01',

  // Every page is prerendered by `nuxt generate`, following the links from the home page
  nitro: {
    prerender: {
      routes: ['/'],
      crawlLinks: true
    }
  },

  eslint: {
    config: {
      stylistic: {
        commaDangle: 'never',
        braceStyle: '1tbs'
      }
    }
  },

  // Italian only: every UI string still lives in it.json
  i18n: {
    baseUrl: 'https://xpugtn.github.io',
    defaultLocale: 'it',
    strategy: 'no_prefix',
    detectBrowserLanguage: false,
    locales: [
      {
        code: 'it',
        language: 'it-IT',
        name: 'Italiano',
        file: 'it.json'
      }
    ]
  },

  // Generated OG images need @nuxt/fonts 1.0, while Nuxt UI 4.12 brings 0.14: off until it does
  ogImage: false,

  // A static site has no older deployment to serve
  skewProtection: false
})
