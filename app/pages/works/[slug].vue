<script setup lang="ts">
import { works } from '../../../data/works'

const route = useRoute()
const routeSlug = Array.isArray(route.params.slug) ? route.params.slug[0] : route.params.slug
const work = works.find((candidate) => candidate.isPublic && candidate.slug === routeSlug)
const siteUrl = 'https://shinya-hashimoto-portfolio.netlify.app'

if (!work) {
  throw createError({
    statusCode: 404,
    statusMessage: '指定された制作実績は見つかりませんでした。',
  })
}

const workTitle = `${work.title} | 制作実績 | 橋本伸也`
const workUrl = `${siteUrl}/works/${work.slug}`

useHead({
  title: workTitle,
  meta: [
    { name: 'description', content: work.summary },
    { property: 'og:type', content: 'website' },
    { property: 'og:title', content: workTitle },
    { property: 'og:description', content: work.summary },
    { property: 'og:url', content: workUrl },
    { property: 'og:image', content: `${siteUrl}/og-image.png` },
    { name: 'twitter:title', content: workTitle },
    { name: 'twitter:description', content: work.summary },
    { name: 'twitter:image', content: `${siteUrl}/og-image.png` },
  ],
  link: [{ rel: 'canonical', href: workUrl }],
})
</script>

<template>
  <main class="bg-slate-50 px-5 py-10 sm:px-8 sm:py-16">
    <article class="mx-auto max-w-5xl">
      <NuxtLink
        to="/"
        class="inline-flex items-center text-sm font-semibold text-sky-800 hover:text-sky-950 focus-visible:ring-2 focus-visible:ring-sky-700 focus-visible:ring-offset-2 focus-visible:outline-none"
      >
        <span class="mr-2" aria-hidden="true">←</span>制作実績一覧に戻る
      </NuxtLink>

      <header class="mt-8 rounded-2xl bg-white p-6 shadow-sm sm:p-10">
        <div class="flex flex-wrap gap-2">
          <span class="rounded-full bg-sky-50 px-3 py-1 text-sm font-semibold text-sky-800">{{ work.classification }}</span>
          <span class="rounded-full bg-slate-100 px-3 py-1 text-sm font-semibold text-slate-700">{{ work.status }}</span>
        </div>
        <p class="mt-6 text-sm font-semibold text-slate-500">{{ work.category }}</p>
        <h1 class="mt-2 text-3xl font-bold tracking-tight text-slate-950 sm:text-5xl">{{ work.title }}</h1>
        <p class="mt-6 max-w-3xl text-base leading-8 text-slate-700">{{ work.summary }}</p>

        <figure v-if="work.image" class="relative mt-8 overflow-hidden rounded-xl border border-slate-200">
          <img
            :src="work.image"
            :alt="work.imageAlt ?? ''"
            class="aspect-video w-full object-cover"
          >
          <figcaption
            v-if="work.imageNote"
            class="absolute inset-x-0 bottom-0 bg-slate-950/85 px-5 py-3 text-sm font-semibold text-white backdrop-blur-sm sm:px-6"
          >
            {{ work.imageNote }}
          </figcaption>
        </figure>
        <div v-else class="mt-8 rounded-xl bg-slate-900 p-8 text-white sm:p-12">
          <p class="text-sm font-semibold tracking-[0.14em] text-sky-300">受託開発</p>
          <p class="mt-3 text-lg font-semibold">公開可能な画面画像は掲載していません。</p>
          <p class="mt-2 max-w-2xl text-sm leading-7 text-slate-300">
            受託開発のため、クライアント情報や検証対象を含む画面・リポジトリは公開せず、担当内容と設計上の判断を紹介しています。
          </p>
        </div>
      </header>

      <div class="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_18rem]">
        <div class="space-y-6">
          <section v-if="work.background" class="rounded-2xl bg-white p-6 shadow-sm sm:p-8" aria-labelledby="background-heading">
            <h2 id="background-heading" class="text-xl font-bold text-slate-950">制作の背景</h2>
            <p class="mt-4 leading-8 text-slate-700">{{ work.background }}</p>
          </section>

          <section class="rounded-2xl bg-white p-6 shadow-sm sm:p-8" aria-labelledby="features-heading">
            <h2 id="features-heading" class="text-xl font-bold text-slate-950">主な実装内容</h2>
            <ul class="mt-4 space-y-3 text-slate-700">
              <li v-for="feature in work.features" :key="feature" class="flex gap-3 leading-7">
                <span class="mt-2 size-1.5 shrink-0 rounded-full bg-sky-600" aria-hidden="true" />
                <span>{{ feature }}</span>
              </li>
            </ul>
          </section>

          <section v-if="work.challenges?.length" class="rounded-2xl bg-white p-6 shadow-sm sm:p-8" aria-labelledby="challenges-heading">
            <h2 id="challenges-heading" class="text-xl font-bold text-slate-950">設計上の課題と対応</h2>
            <div class="mt-5 space-y-6">
              <div>
                <h3 class="font-semibold text-slate-900">課題</h3>
                <ul class="mt-3 space-y-2 text-slate-700">
                  <li v-for="challenge in work.challenges" :key="challenge" class="leading-7">{{ challenge }}</li>
                </ul>
              </div>
              <div v-if="work.solutions?.length">
                <h3 class="font-semibold text-slate-900">対応</h3>
                <ul class="mt-3 space-y-2 text-slate-700">
                  <li v-for="solution in work.solutions" :key="solution" class="leading-7">{{ solution }}</li>
                </ul>
              </div>
            </div>
          </section>

          <section class="rounded-2xl bg-white p-6 shadow-sm sm:p-8" aria-labelledby="tests-heading">
            <h2 id="tests-heading" class="text-xl font-bold text-slate-950">品質確認</h2>
            <ul class="mt-4 space-y-3 text-slate-700">
              <li v-for="test in work.tests" :key="test" class="flex gap-3 leading-7">
                <span class="mt-2 size-1.5 shrink-0 rounded-full bg-sky-600" aria-hidden="true" />
                <span>{{ test }}</span>
              </li>
            </ul>
          </section>
        </div>

        <aside class="space-y-6 lg:sticky lg:top-6 lg:self-start">
          <section class="rounded-2xl bg-white p-6 shadow-sm" aria-labelledby="role-heading">
            <h2 id="role-heading" class="text-lg font-bold text-slate-950">担当</h2>
            <p class="mt-3 text-sm leading-7 text-slate-700">{{ work.role?.join(' / ') ?? '要件整理・設計・実装' }}</p>
            <p class="mt-4 text-sm text-slate-500">チーム規模：{{ work.teamSize }}名</p>
          </section>

          <section class="rounded-2xl bg-white p-6 shadow-sm" aria-labelledby="technologies-heading">
            <h2 id="technologies-heading" class="text-lg font-bold text-slate-950">使用技術</h2>
            <ul class="mt-4 flex flex-wrap gap-2">
              <li v-for="technology in work.technologies" :key="technology" class="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700">
                {{ technology }}
              </li>
            </ul>
          </section>

          <a
            v-if="work.githubUrl"
            :href="work.githubUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex w-full items-center justify-center rounded-lg bg-slate-900 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-sky-800 focus-visible:ring-2 focus-visible:ring-sky-700 focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            GitHubを開く<span class="ml-2" aria-hidden="true">↗</span><span class="sr-only">（新しいタブ）</span>
          </a>
          <a
            v-if="work.demoUrl"
            :href="work.demoUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex w-full items-center justify-center rounded-lg border border-slate-300 bg-white px-4 py-3 text-sm font-semibold text-slate-800 transition-colors hover:border-sky-700 hover:text-sky-900 focus-visible:ring-2 focus-visible:ring-sky-700 focus-visible:ring-offset-2 focus-visible:outline-none"
          >
            デモを開く<span class="ml-2" aria-hidden="true">↗</span><span class="sr-only">（新しいタブ）</span>
          </a>
        </aside>
      </div>
    </article>
  </main>
</template>
