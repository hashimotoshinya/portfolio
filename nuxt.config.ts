export default defineNuxtConfig({
  compatibilityDate: '2026-08-06',
  devtools: { enabled: true },
  modules: ['@nuxtjs/tailwindcss', '@nuxt/eslint'],
  css: ['~/assets/css/tailwind.css'],
  app: {
    head: {
      title: '橋本伸也 | Webエンジニア ポートフォリオ',
      meta: [
        {
          name: 'description',
          content: '橋本伸也のWebエンジニアポートフォリオ。Laravelを中心としたWebアプリケーション開発、TypeScriptを用いたChrome拡張機能の受託開発などの制作実績を紹介します。',
        },
        { property: 'og:site_name', content: '橋本伸也 | Webエンジニア ポートフォリオ' },
        { property: 'og:type', content: 'website' },
        { property: 'og:title', content: '橋本伸也 | Webエンジニア ポートフォリオ' },
        {
          property: 'og:description',
          content: '橋本伸也のWebエンジニアポートフォリオ。Laravelを中心としたWebアプリケーション開発、TypeScriptを用いたChrome拡張機能の受託開発などの制作実績を紹介します。',
        },
        { property: 'og:url', content: 'https://shinya-hashimoto-portfolio.netlify.app/' },
        { property: 'og:image', content: 'https://shinya-hashimoto-portfolio.netlify.app/og-image.png' },
        { property: 'og:image:width', content: '1200' },
        { property: 'og:image:height', content: '630' },
        { name: 'twitter:card', content: 'summary_large_image' },
        { name: 'twitter:title', content: '橋本伸也 | Webエンジニア ポートフォリオ' },
        {
          name: 'twitter:description',
          content: '橋本伸也のWebエンジニアポートフォリオ。Laravelを中心としたWebアプリケーション開発、TypeScriptを用いたChrome拡張機能の受託開発などの制作実績を紹介します。',
        },
        { name: 'twitter:image', content: 'https://shinya-hashimoto-portfolio.netlify.app/og-image.png' },
      ],
      link: [
        { rel: 'canonical', href: 'https://shinya-hashimoto-portfolio.netlify.app/' },
        { rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' },
      ],
    },
  },
})
