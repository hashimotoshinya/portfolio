<script setup lang="ts">
import { works } from '../../../data/works'
import SectionHeading from '~/components/ui/SectionHeading.vue'
import WorkCard from '~/components/ui/WorkCard.vue'

const publicWorks = computed(() => works.filter((work) => work.isPublic))
</script>

<template>
  <section id="works" class="scroll-mt-20 px-5 py-16 sm:px-8 sm:py-20" aria-labelledby="works-heading">
    <div class="mx-auto max-w-7xl">
      <SectionHeading
        id="works-heading"
        eyebrow="Works"
        title="制作実績"
        description="要件整理から設計、実装、テストまで担当した制作物です。実務・模擬案件・個人開発の区分を明記しています。"
      />

      <div class="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        <WorkCard v-for="work in publicWorks" :key="work.id" :work="work" />
      </div>
    </div>
  </section>
</template>
