<script setup lang="ts">
import { strengths } from '../../../data/strengths'
import SectionHeading from '~/components/ui/SectionHeading.vue'
</script>

<template>
  <section id="strengths" class="scroll-mt-20 px-5 py-16 sm:px-8 sm:py-20" aria-labelledby="strengths-heading">
    <div class="mx-auto max-w-7xl">
      <SectionHeading
        id="strengths-heading"
        eyebrow="Strengths"
        title="開発で大切にしていること"
        description="これまでの経験を、要件整理、品質確認、問題解決という開発の基礎へつなげています。"
      />

      <div class="mt-10 grid gap-5 md:grid-cols-3">
        <article v-for="(strength, index) in strengths" :key="strength.id" class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
          <p class="text-sm font-bold tracking-[0.12em] text-sky-700">0{{ index + 1 }}</p>
          <h3 class="mt-5 text-xl font-bold text-slate-950">{{ strength.title }}</h3>
          <p class="mt-4 text-sm leading-7 text-slate-600">{{ strength.description }}</p>
        </article>
      </div>
    </div>
  </section>
</template>
