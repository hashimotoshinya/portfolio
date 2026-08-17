<script setup lang="ts">
import { career } from '../../../data/career'
import SectionHeading from '~/components/ui/SectionHeading.vue'
</script>

<template>
  <section id="career" class="scroll-mt-20 bg-slate-50 px-5 py-16 sm:px-8 sm:py-20" aria-labelledby="career-heading">
    <div class="mx-auto max-w-7xl">
      <SectionHeading
        id="career-heading"
        eyebrow="Career"
        title="これまでの経験"
        description="多様な業界で培った視点を、開発に活かしています。"
      />

      <ol class="mt-10 grid gap-4 lg:grid-cols-5">
        <li v-for="(item, index) in career" :key="item.id" class="relative rounded-2xl bg-white p-6 shadow-sm">
          <p class="text-sm font-bold tracking-[0.12em] text-sky-700">{{ String(index + 1).padStart(2, '0') }}</p>
          <h3 class="mt-4 text-xl font-bold text-slate-950">{{ item.title }}</h3>
          <p v-if="item.summary" class="mt-4 text-sm leading-7 text-slate-600">{{ item.summary }}</p>
        </li>
      </ol>
    </div>
  </section>
</template>
