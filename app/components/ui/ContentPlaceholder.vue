<script setup lang="ts">
defineProps<{
  label: string
  guidance: string
}>()
</script>

<template>
  <article class="rounded-lg border border-slate-200 bg-slate-50 p-4">
    <h3 class="font-medium text-slate-900">{{ label }}</h3>
    <p class="mt-2 text-sm leading-6 text-slate-600">{{ guidance }}</p>
  </article>
</template>
