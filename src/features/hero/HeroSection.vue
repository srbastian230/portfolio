<script setup lang="ts">
import { computed } from 'vue'
import { useI18n } from 'vue-i18n'
import AppIcon from '@/shared/ui/AppIcon.vue'
import { profile } from '@/shared/profile'
import { headlineStack, stats } from '@/features/hero/hero.data'
import type { AppLocale } from '@/shared/i18n/locale'

const { t, locale } = useI18n()
const cvUrl = computed(() => profile.cv[locale.value as AppLocale])
const [role, specialty] = profile.title.split(' | ')
</script>

<template>
  <section id="top" class="relative overflow-hidden pt-32 pb-20 sm:pt-40">
    <!-- Fondo decorativo -->
    <div class="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
      <div class="absolute -top-40 left-1/2 h-[36rem] w-[36rem] -translate-x-1/2 rounded-full bg-indigo-600/25 blur-3xl" />
      <div class="absolute top-40 -right-20 h-80 w-80 rounded-full bg-cyan-500/15 blur-3xl" />
      <div
        class="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.04)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.04)_1px,transparent_1px)] bg-[size:56px_56px] [mask-image:radial-gradient(ellipse_at_top,black_30%,transparent_75%)]"
      />
    </div>

    <div class="mx-auto grid max-w-6xl items-center gap-14 px-6 grid-cols-[minmax(0,1fr)] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
      <div>
        <p
          v-reveal
          class="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3 py-1 text-xs font-medium text-emerald-300"
        >
          <span class="relative flex h-2 w-2">
            <span class="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
            <span class="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          {{ t('hero.available') }}
        </p>

        <p v-reveal="50" class="font-mono text-cyan-300">{{ t('hero.greeting') }}</p>
        <h1 v-reveal="100" class="mt-2 text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
          {{ profile.shortName }}<span class="text-gradient">.</span>
        </h1>
        <p v-reveal="150" class="mt-4 text-xl font-semibold sm:text-2xl">
          <span class="text-white">{{ role }}</span>
          <span class="mx-2 text-slate-600">/</span>
          <span class="text-gradient whitespace-nowrap">{{ specialty }}</span>
        </p>
        <p v-reveal="200" class="mt-6 max-w-xl text-lg leading-relaxed text-slate-400">
          {{ t('hero.tagline') }}
        </p>

        <ul v-reveal="250" class="mt-6 flex flex-wrap gap-2">
          <li v-for="tech in headlineStack" :key="tech" class="chip">{{ tech }}</li>
        </ul>

        <div v-reveal="300" class="mt-9 flex flex-wrap items-center gap-3">
          <a
            href="#experience"
            class="group inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:shadow-indigo-500/50"
          >
            {{ t('hero.ctaExperience') }}
            <AppIcon name="arrowRight" class="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </a>
          <a
            :href="cvUrl"
            download
            class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white transition hover:bg-white/10"
          >
            <AppIcon name="download" class="h-4 w-4" />
            {{ t('common.downloadCv') }} ({{ locale.toUpperCase() }})
          </a>
          <a :href="profile.linkedin" target="_blank" rel="noopener" class="grid h-12 w-12 place-items-center rounded-full border border-white/15 text-slate-300 transition hover:bg-white/10 hover:text-white" aria-label="LinkedIn">
            <AppIcon name="linkedin" class="h-5 w-5" />
          </a>
          <a :href="`mailto:${profile.email}`" class="grid h-12 w-12 place-items-center rounded-full border border-white/15 text-slate-300 transition hover:bg-white/10 hover:text-white" aria-label="Email">
            <AppIcon name="mail" class="h-5 w-5" />
          </a>
        </div>
      </div>

      <!-- Ventana de código -->
      <div v-reveal="200" class="relative">
        <div class="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-br from-indigo-500/20 to-cyan-500/10 blur-2xl" aria-hidden="true" />
        <div class="card overflow-hidden shadow-2xl shadow-black/40">
          <div class="flex items-center gap-2 border-b border-white/10 px-4 py-3">
            <span class="h-3 w-3 rounded-full bg-red-400/80" />
            <span class="h-3 w-3 rounded-full bg-amber-400/80" />
            <span class="h-3 w-3 rounded-full bg-emerald-400/80" />
            <span class="ml-3 font-mono text-xs text-slate-500">sebastian.ts</span>
          </div>
          <pre class="overflow-x-auto p-5 font-mono text-[13px] leading-6"><code><span class="text-fuchsia-400">const</span> <span class="text-sky-300">engineer</span> <span class="text-slate-500">=</span> {
  <span class="text-slate-200">role</span>: <span class="text-emerald-300">'Senior Software Engineer'</span>,
  <span class="text-slate-200">experience</span>: <span class="text-amber-300">6</span> <span class="text-slate-500">+</span> <span class="text-emerald-300">' years'</span>,
  <span class="text-slate-200">frontend</span>: [<span class="text-emerald-300">'Vue 3'</span>, <span class="text-emerald-300">'React'</span>, <span class="text-emerald-300">'TypeScript'</span>],
  <span class="text-slate-200">architecture</span>: [<span class="text-emerald-300">'Microfrontends'</span>, <span class="text-emerald-300">'Design Systems'</span>],
  <span class="text-slate-200">ai</span>: {
    <span class="text-slate-200">agents</span>: [<span class="text-emerald-300">'Claude'</span>, <span class="text-emerald-300">'Agent skills'</span>],
    <span class="text-slate-200">mcp</span>: [<span class="text-emerald-300">'Jira'</span>, <span class="text-emerald-300">'Figma'</span>],
    <span class="text-slate-200">ci</span>: <span class="text-emerald-300">'AI code review on every PR'</span>,
  },
  <span class="text-slate-200">humanOwnsQuality</span>: <span class="text-fuchsia-400">true</span>,
}</code></pre>
        </div>
      </div>
    </div>

    <!-- Estadísticas -->
    <dl class="mx-auto mt-20 grid max-w-6xl grid-cols-2 gap-4 px-6 md:grid-cols-4">
      <div v-for="(stat, i) in stats" :key="stat.key" v-reveal="i * 80" class="card flex flex-col-reverse justify-center p-5 text-center">
        <dt class="mt-1 text-sm text-slate-400">{{ t(`hero.stats.${stat.key}`) }}</dt>
        <dd class="text-gradient text-4xl font-extrabold">{{ stat.value }}</dd>
      </div>
    </dl>
  </section>
</template>
