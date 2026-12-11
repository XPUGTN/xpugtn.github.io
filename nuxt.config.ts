import { execSync } from 'node:child_process'

// Copied from another project (nuxt.config.ts): commit hash and date come from git at build time, "" without git
function gitLog(format: string): string {
  try {
    return execSync(`git log -1 --format=${format}`).toString().trim()
  } catch {
    return ''
  }
}

// The version number is the commit count: deepen a shallow clone first, "" if still incomplete
function gitCommitCount(): string {
  try {
    const isShallow = () =>
      execSync('git rev-parse --is-shallow-repository').toString().trim() === 'true'
    if (isShallow()) {
      execSync('git fetch --unshallow --quiet', { stdio: 'ignore' })
    }
    return isShallow() ? '' : execSync('git rev-list --count HEAD').toString().trim()
  } catch {
    return ''
  }
}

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

  runtimeConfig: {
    public: {
      gitCommitSha: gitLog('%H'),
      gitCommitDate: gitLog('%cI'),
      gitCommitCount: gitCommitCount()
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
      crawlLinks: true,
      // eventi.html, not eventi/index.html: GitHub Pages serves /eventi from it, without the
      // redirect to /eventi/ that a folder triggers
      autoSubfolderIndex: false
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

  // Brand marks no icon set has, as i-brand-<file name>
  icon: {
    customCollections: [
      {
        prefix: 'brand',
        dir: './app/assets/icons'
      }
    ]
  },

  // Generated OG images need @nuxt/fonts 1.0, while Nuxt UI 4.12 brings 0.14: off until it does
  ogImage: false,

  // A static site has no older deployment to serve
  skewProtection: false
})
