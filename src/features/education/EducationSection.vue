<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import SectionHeading from '@/shared/ui/SectionHeading.vue'
import AppIcon from '@/shared/ui/AppIcon.vue'
import { education } from '@/features/education/education.data'
import { useTm } from '@/shared/i18n/useTm'
import type { es as messages } from '@/features/education/education.i18n'

const { t, te } = useI18n()
const teaching = useTm<typeof messages.teaching>('education.teaching')
const languages = useTm<typeof messages.languages>('education.languages')
</script>

<template>
  <section id="education" class="mx-auto max-w-6xl px-6 py-24">
    <SectionHeading index="05" :title="t('education.title')" :subtitle="t('education.subtitle')" />

    <div class="grid gap-5 md:grid-cols-2">
      <article v-for="(edu, i) in education" :key="edu.key" v-reveal="i * 80" class="card flex gap-5 p-7">
        <span class="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-gradient-to-br from-indigo-500/30 to-cyan-500/20 text-xs font-bold text-white">
          {{ edu.initials }}
        </span>
        <div>
          <p class="font-mono text-sm text-cyan-300">{{ edu.year }}</p>
          <h3 class="mt-1 text-lg font-semibold text-white">{{ t(`education.${edu.key}.degree`) }}</h3>
          <p class="mt-1 text-slate-400">{{ t(`education.${edu.key}.school`) }}</p>
          <p v-if="te(`education.${edu.key}.thesis`)" class="mt-3 inline-flex items-center gap-2 rounded-lg bg-white/5 px-3 py-1.5 text-sm text-slate-300">
            <AppIcon name="cap" class="h-4 w-4 text-indigo-300" />
            {{ t(`education.${edu.key}.thesis`) }}
          </p>
          <a
            :href="edu.diploma"
            target="_blank"
            rel="noopener"
            class="mt-4 flex w-fit items-center gap-1.5 text-sm font-medium text-cyan-300 hover:text-cyan-200"
          >
            <AppIcon name="award" class="h-4 w-4" />
            {{ t('education.viewDiploma') }}
            <AppIcon name="external" class="h-3.5 w-3.5" />
          </a>
        </div>
      </article>
    </div>

    <div class="mt-5 grid gap-5 md:grid-cols-2">
      <article v-reveal class="card p-7">
        <h3 class="mb-4 flex items-center gap-2 font-semibold text-white">
          <AppIcon name="user" class="h-5 w-5 text-cyan-300" />
          {{ t('education.teachingTitle') }}
        </h3>
        <ul class="space-y-2 text-slate-400">
          <li v-for="(item, i) in teaching" :key="i" class="flex gap-3">
            <span class="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" aria-hidden="true" />
            {{ item }}
          </li>
        </ul>
      </article>

      <article v-reveal="80" class="card p-7">
        <h3 class="mb-4 flex items-center gap-2 font-semibold text-white">
          <AppIcon name="globe" class="h-5 w-5 text-cyan-300" />
          {{ t('education.languagesTitle') }}
        </h3>
        <ul class="space-y-4">
          <li v-for="(lang, i) in languages" :key="lang.name">
            <div class="mb-1.5 flex justify-between text-sm">
              <span class="font-medium text-white">{{ lang.name }}</span>
              <span class="text-slate-400">{{ lang.level }}</span>
            </div>
            <div class="h-2 overflow-hidden rounded-full bg-white/5">
              <div class="h-full rounded-full bg-gradient-to-r from-indigo-500 to-cyan-400" :style="{ width: i === 0 ? '100%' : '85%' }" />
            </div>
          </li>
        </ul>
      </article>
    </div>
  </section>
</template>
