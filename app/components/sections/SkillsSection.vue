<script setup lang="ts">
import { skillCategories, skills } from '../../../data/skills'
import { works } from '../../../data/works'
import type { Skill } from '../../../types/skill'
import SectionHeading from '~/components/ui/SectionHeading.vue'

const skillGroups = computed(() =>
  skillCategories
    .map((category) => ({
      category,
      skills: skills.filter((skill) => skill.category === category),
    }))
    .filter((group) => group.skills.length > 0),
)

const relatedWorks = (skill: Skill) =>
  works.filter((work) => skill.relatedWorkIds?.includes(work.id) && work.isPublic)
</script>

<template>
  <section id="skills" class="scroll-mt-20 bg-slate-50 px-5 py-16 sm:px-8 sm:py-20" aria-labelledby="skills-heading">
    <div class="mx-auto max-w-7xl">
      <SectionHeading
        id="skills-heading"
        eyebrow="Skills"
        title="使用技術と実装経験"
        description="制作物で取り組んだ実装内容と、経験の区分をまとめています。"
      />

      <div class="mt-10 space-y-10">
        <section v-for="group in skillGroups" :key="group.category" :aria-labelledby="`skill-category-${group.category}`">
          <h3 :id="`skill-category-${group.category}`" class="text-lg font-bold text-slate-950">{{ group.category }}</h3>
          <div class="mt-4 grid gap-5 lg:grid-cols-2">
            <article v-for="skill in group.skills" :key="skill.id" class="rounded-2xl bg-white p-6 shadow-sm sm:p-7">
              <div class="flex flex-wrap items-start justify-between gap-3">
                <h4 class="text-xl font-bold text-slate-950">{{ skill.name }}</h4>
                <span class="rounded-full bg-sky-50 px-3 py-1 text-xs font-semibold text-sky-800">{{ skill.experienceType }}</span>
              </div>
              <p v-if="skill.summary" class="mt-4 text-sm leading-7 text-slate-600">{{ skill.summary }}</p>

              <div v-if="relatedWorks(skill).length" class="mt-5 border-t border-slate-100 pt-4">
                <p class="text-xs font-semibold tracking-[0.12em] text-slate-500 uppercase">関連する制作物</p>
                <ul class="mt-2 flex flex-wrap gap-x-4 gap-y-2">
                  <li v-for="work in relatedWorks(skill)" :key="work.id">
                    <NuxtLink
                      :to="`/works/${work.slug}`"
                      class="text-sm font-semibold text-sky-800 underline decoration-sky-300 underline-offset-4 hover:text-sky-950 focus-visible:ring-2 focus-visible:ring-sky-700 focus-visible:ring-offset-2 focus-visible:outline-none"
                    >
                      {{ work.title }}
                    </NuxtLink>
                  </li>
                </ul>
              </div>
            </article>
          </div>
        </section>
      </div>
    </div>
  </section>
</template>
