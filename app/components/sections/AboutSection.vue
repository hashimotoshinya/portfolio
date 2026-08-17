<script setup lang="ts">
import { profile } from '../../../data/profile'
import SectionHeading from '~/components/ui/SectionHeading.vue'
</script>

<template>
  <section id="about" class="scroll-mt-20 bg-slate-50 px-5 py-16 sm:px-8 sm:py-20" aria-labelledby="about-heading">
    <div class="mx-auto max-w-7xl">
      <SectionHeading
        id="about-heading"
        eyebrow="About"
        title="私について"
        description="業務の背景を理解しながら、必要な機能を丁寧に形にすることを大切にしています。"
      />

      <div class="mt-10 grid gap-6 lg:grid-cols-[17rem_minmax(0,1fr)]">
        <aside class="rounded-2xl bg-slate-900 p-6 text-white sm:p-8" aria-label="プロフィール">
          <p class="text-4xl font-bold tracking-tight text-sky-200" aria-hidden="true">SH</p>
          <h3 class="mt-8 text-xl font-bold">{{ profile.name }}</h3>
          <p class="mt-1 text-sm text-slate-300">{{ profile.title }}</p>
          <dl class="mt-8 space-y-4 border-t border-slate-700 pt-6 text-sm">
            <div>
              <dt class="text-slate-400">居住地</dt>
              <dd class="mt-1 font-medium">{{ profile.location }}</dd>
            </div>
            <div>
              <dt class="text-slate-400">主な技術</dt>
              <dd class="mt-2 flex flex-wrap gap-2">
                <span v-for="technology in profile.coreTechnologies" :key="technology" class="rounded bg-slate-800 px-2 py-1 text-xs">
                  {{ technology }}
                </span>
              </dd>
            </div>
          </dl>
        </aside>

        <div class="rounded-2xl bg-white p-6 shadow-sm sm:p-8">
          <div class="max-w-3xl space-y-5 text-base leading-8 text-slate-700">
            <p v-for="paragraph in profile.introduction" :key="paragraph">{{ paragraph }}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
</template>
