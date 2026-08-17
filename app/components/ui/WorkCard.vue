<script setup lang="ts">
import type { WorkDraft } from '../../../types/work'

defineProps<{
  work: WorkDraft
}>()
</script>

<template>
  <article class="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-shadow hover:shadow-md">
    <figure v-if="work.image" class="relative aspect-[16/10] w-full overflow-hidden">
      <img
        :src="work.image"
        :alt="work.imageAlt ?? ''"
        class="size-full object-cover"
      >
      <figcaption
        v-if="work.imageNote"
        class="absolute inset-x-0 bottom-0 bg-slate-950/80 px-4 py-2.5 text-xs font-semibold text-white backdrop-blur-sm"
      >
        {{ work.imageNote }}
      </figcaption>
    </figure>
    <div
      v-else
      class="flex aspect-[16/10] items-end bg-linear-to-br from-slate-900 via-slate-800 to-sky-900 p-6 text-white"
    >
      <p class="text-sm font-semibold tracking-[0.12em] uppercase">{{ work.category }}</p>
    </div>

    <div class="flex flex-1 flex-col p-6 pb-5">
      <div class="flex flex-wrap gap-2">
        <span class="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-800">
          {{ work.classification }}
        </span>
        <span class="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
          {{ work.status ?? '掲載準備中' }}
        </span>
      </div>

      <p class="mt-4 text-sm font-medium text-slate-500">{{ work.category }}</p>
      <h3 class="mt-1 text-xl font-bold text-slate-950">{{ work.title }}</h3>
      <p v-if="work.summary" class="mt-3 text-sm leading-7 text-slate-600">
        {{ work.summary }}
      </p>

      <ul v-if="work.technologies?.length" class="mt-5 flex flex-wrap gap-2" aria-label="主な使用技術">
        <li
          v-for="technology in work.technologies.slice(0, 4)"
          :key="technology"
          class="rounded-md bg-slate-100 px-2.5 py-1 text-xs font-medium text-slate-700"
        >
          {{ technology }}
        </li>
      </ul>

      <NuxtLink
        :to="`/works/${work.slug}`"
        class="mt-auto inline-flex w-fit items-center rounded-lg bg-slate-900 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-sky-800 focus-visible:ring-2 focus-visible:ring-sky-700 focus-visible:ring-offset-2 focus-visible:outline-none"
      >
        詳細を見る<span class="ml-2" aria-hidden="true">→</span>
      </NuxtLink>
    </div>
  </article>
</template>
