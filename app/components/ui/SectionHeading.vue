<script setup lang="ts">
withDefaults(
  defineProps<{
    id?: string
    eyebrow?: string
    title: string
    description?: string
  }>(),
  {
    id: undefined,
    eyebrow: undefined,
    description: undefined,
  },
)
</script>

<template>
  <div class="max-w-3xl">
    <p v-if="eyebrow" class="text-sm font-semibold tracking-[0.16em] text-sky-700 uppercase">
      {{ eyebrow }}
    </p>
    <h2 :id="id" class="mt-3 text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
      {{ title }}
    </h2>
    <p v-if="description" class="mt-4 text-base leading-8 text-slate-600">
      {{ description }}
    </p>
  </div>
</template>
