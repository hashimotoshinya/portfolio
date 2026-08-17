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
      ],
      link: [{ rel: 'icon', type: 'image/svg+xml', href: '/favicon.svg' }],
    },
  },
})
