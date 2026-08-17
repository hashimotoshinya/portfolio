<script setup lang="ts">
import { profile } from '../../../data/profile'

const isMenuOpen = ref(false)

const closeMenu = () => {
  isMenuOpen.value = false
}
</script>

<template>
  <header class="sticky top-0 z-20 border-b border-slate-200 bg-white/95 backdrop-blur">
    <div class="mx-auto flex min-h-16 max-w-7xl items-center justify-between px-5 sm:px-8">
      <NuxtLink
        to="/"
        class="text-sm font-bold tracking-[0.12em] text-slate-950 transition-colors hover:text-sky-800 focus-visible:ring-2 focus-visible:ring-sky-700 focus-visible:ring-offset-2 focus-visible:outline-none"
        @click="closeMenu"
      >
        {{ profile.englishName }}
      </NuxtLink>

      <button
        type="button"
        class="inline-flex items-center rounded-md px-3 py-2 text-sm font-semibold text-slate-800 hover:bg-slate-100 focus-visible:ring-2 focus-visible:ring-sky-700 focus-visible:ring-offset-2 focus-visible:outline-none sm:hidden"
        :aria-expanded="isMenuOpen"
        aria-controls="global-navigation"
        @click="isMenuOpen = !isMenuOpen"
      >
        <span aria-hidden="true">{{ isMenuOpen ? '閉じる' : 'メニュー' }}</span>
        <span class="sr-only">{{ isMenuOpen ? 'メニューを閉じる' : 'メニューを開く' }}</span>
      </button>

      <nav
        id="global-navigation"
        class="absolute top-full right-0 left-0 border-b border-slate-200 bg-white px-5 py-4 sm:static sm:block sm:border-0 sm:bg-transparent sm:p-0"
        :class="isMenuOpen ? 'block' : 'hidden sm:block'"
        aria-label="主要ナビゲーション"
      >
        <ul class="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-6">
          <li>
            <a
              href="#about"
              class="block rounded-md px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-sky-50 hover:text-sky-900 focus-visible:ring-2 focus-visible:ring-sky-700 focus-visible:ring-offset-2 focus-visible:outline-none"
              @click="closeMenu"
            >
              About
            </a>
          </li>
          <li>
            <a
              href="#strengths"
              class="block rounded-md px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-sky-50 hover:text-sky-900 focus-visible:ring-2 focus-visible:ring-sky-700 focus-visible:ring-offset-2 focus-visible:ring-offset-white focus-visible:outline-none"
              @click="closeMenu"
            >
              Strengths
            </a>
          </li>
          <li>
            <a
              href="#skills"
              class="block rounded-md px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-sky-50 hover:text-sky-900 focus-visible:ring-2 focus-visible:ring-sky-700 focus-visible:ring-offset-2 focus-visible:outline-none"
              @click="closeMenu"
            >
              Skills
            </a>
          </li>
          <li>
            <a
              href="#works"
              class="block rounded-md px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-sky-50 hover:text-sky-900 focus-visible:ring-2 focus-visible:ring-sky-700 focus-visible:ring-offset-2 focus-visible:outline-none"
              @click="closeMenu"
            >
              Works
            </a>
          </li>
          <li>
            <a
              href="#career"
              class="block rounded-md px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-sky-50 hover:text-sky-900 focus-visible:ring-2 focus-visible:ring-sky-700 focus-visible:ring-offset-2 focus-visible:outline-none"
              @click="closeMenu"
            >
              Career
            </a>
          </li>
          <li>
            <a
              :href="profile.githubUrl"
              target="_blank"
              rel="noopener noreferrer"
              class="block rounded-md px-3 py-2 text-sm font-semibold text-slate-700 transition-colors hover:bg-sky-50 hover:text-sky-900 focus-visible:ring-2 focus-visible:ring-sky-700 focus-visible:ring-offset-2 focus-visible:outline-none"
            >
              GitHub<span class="ml-1" aria-hidden="true">↗</span><span class="sr-only">（新しいタブ）</span>
            </a>
          </li>
        </ul>
      </nav>
    </div>
  </header>
</template>
