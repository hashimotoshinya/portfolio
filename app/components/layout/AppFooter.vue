<script setup lang="ts">
import { profile } from '../../../data/profile'
</script>

<template>
  <footer class="border-t border-slate-200 bg-white px-5 py-8 sm:px-8">
    <div class="mx-auto flex max-w-7xl flex-col gap-4 text-sm sm:flex-row sm:items-center sm:justify-between">
      <p class="font-semibold text-slate-900">{{ profile.name }}</p>
      <div class="flex flex-wrap items-center gap-x-5 gap-y-3 text-slate-600">
        <a
          :href="profile.githubUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="font-semibold text-slate-700 underline decoration-slate-300 underline-offset-4 transition-colors hover:text-sky-900 focus-visible:ring-2 focus-visible:ring-sky-700 focus-visible:ring-offset-2 focus-visible:outline-none"
        >
          GitHub<span class="ml-1" aria-hidden="true">↗</span><span class="sr-only">（新しいタブ）</span>
        </a>
        <p>© 2026 {{ profile.englishName }}</p>
      </div>
    </div>
  </footer>
</template>
