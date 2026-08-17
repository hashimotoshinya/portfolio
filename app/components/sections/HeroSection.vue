<script setup lang="ts">
import { profile } from '../../../data/profile'
</script>

<template>
  <section class="overflow-hidden bg-slate-950 px-5 py-16 text-white sm:px-8 sm:py-24" aria-labelledby="hero-heading">
    <div class="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[minmax(0,1fr)_19rem] lg:items-end">
      <div class="max-w-3xl">
        <p class="text-sm font-semibold tracking-[0.18em] text-sky-300 uppercase">{{ profile.englishName }}</p>
        <p class="mt-4 text-lg font-medium text-sky-100">{{ profile.title }} / Laravel・TypeScript</p>
        <h1 id="hero-heading" class="mt-5 text-3xl font-bold tracking-tight sm:text-5xl">
          要件を整理し、<br class="hidden sm:block">
          設計から実装・テストまで丁寧に取り組むWebエンジニア
        </h1>
        <p class="mt-6 max-w-2xl text-base leading-8 text-slate-300 sm:text-lg">
          Laravelを中心としたWebアプリケーション開発と、TypeScriptによるChrome拡張機能の開発に取り組んでいます。要件整理から設計、実装、テストまで一貫して進めます。
        </p>
        <div class="mt-8 flex flex-wrap gap-3">
          <a
            href="#works"
            class="inline-flex rounded-lg bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-sky-100 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 focus-visible:outline-none"
          >
            制作実績を見る
          </a>
          <a
            :href="profile.githubUrl"
            target="_blank"
            rel="noopener noreferrer"
            class="inline-flex rounded-lg border border-slate-500 px-5 py-3 text-sm font-semibold text-white transition-colors hover:border-sky-300 hover:bg-slate-800 focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-slate-950 focus-visible:outline-none"
          >
            GitHubを見る<span class="ml-2" aria-hidden="true">↗</span><span class="sr-only">（新しいタブ）</span>
          </a>
        </div>
      </div>

      <aside class="rounded-2xl border border-slate-700 bg-slate-900/80 p-6" aria-label="主な技術">
        <p class="text-sm font-semibold tracking-[0.14em] text-sky-300">主な技術</p>
        <ul class="mt-4 flex flex-wrap gap-2">
          <li v-for="technology in profile.coreTechnologies" :key="technology" class="rounded-md bg-slate-800 px-3 py-1.5 text-sm font-medium text-slate-100">
            {{ technology }}
          </li>
        </ul>
        <p class="mt-6 border-t border-slate-700 pt-4 text-sm leading-7 text-slate-300">
          {{ profile.location }}在住。受託開発、スクール模擬案件、個人開発を区別して掲載しています。
        </p>
      </aside>
    </div>
  </section>
</template>
