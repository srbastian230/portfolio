<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import SectionHeading from '@/shared/ui/SectionHeading.vue'
import AppIcon from '@/shared/ui/AppIcon.vue'
import type { IconName } from '@/shared/ui/icons'
import { useTm } from '@/shared/i18n/useTm'
import type { es as messages } from '@/features/about/about.i18n'

const { t } = useI18n()
const paragraphs = useTm<typeof messages.paragraphs>('about.paragraphs')

const facts: { key: 'role' | 'focus' | 'base' | 'languages'; icon: IconName }[] = [
  { key: 'role', icon: 'briefcase' },
  { key: 'focus', icon: 'sparkles' },
  { key: 'base', icon: 'mapPin' },
  { key: 'languages', icon: 'globe' },
]
</script>

<template>
  <section id="about" class="mx-auto max-w-6xl px-6 py-24">
    <SectionHeading index="01" :title="t('about.title')" :subtitle="t('about.subtitle')" />

    <div class="grid gap-10 lg:grid-cols-[minmax(0,1.4fr)_minmax(0,1fr)]">
      <div class="space-y-5 text-lg leading-relaxed text-slate-400">
        <p v-for="(p, i) in paragraphs" :key="i" v-reveal="i * 60">{{ p }}</p>
      </div>

      <ul v-reveal="150" class="card divide-y divide-white/5 self-start">
        <li v-for="fact in facts" :key="fact.key" class="flex items-start gap-4 p-5">
          <span class="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-indigo-500/15 text-indigo-300">
            <AppIcon :name="fact.icon" class="h-5 w-5" />
          </span>
          <div>
            <p class="text-xs font-medium tracking-wider text-slate-500 uppercase">{{ t(`about.facts.${fact.key}`) }}</p>
            <p class="font-medium text-white">{{ t(`about.facts.${fact.key}Value`) }}</p>
          </div>
        </li>
      </ul>
    </div>
  </section>
</template>
