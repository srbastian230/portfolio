<script setup lang="ts">
defineProps<{ index: string; title: string; subtitle?: string }>()
</script>

<template>
  <header v-reveal class="mb-12 max-w-2xl">
    <p class="mb-3 font-mono text-sm text-cyan-300">
      <span class="text-slate-500">{{ index }}.</span> {{ title }}
    </p>
    <h2 class="text-3xl font-bold tracking-tight text-white sm:text-4xl">{{ subtitle ?? title }}</h2>
  </header>
</template>
