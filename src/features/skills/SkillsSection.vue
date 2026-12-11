<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import SectionHeading from '@/shared/ui/SectionHeading.vue'
import AppIcon from '@/shared/ui/AppIcon.vue'
import type { IconName } from '@/shared/ui/icons'
import { skillGroups } from '@/features/skills/skills.data'
import { useTm } from '@/shared/i18n/useTm'
import type { es as messages } from '@/features/skills/skills.i18n'

const { t } = useI18n()
const pillars = useTm<typeof messages.pillars>('skills.pillars')

const groupIcons: Record<(typeof skillGroups)[number]['key'], IconName> = {
  ai: 'bot',
  frontend: 'code',
  devops: 'shield',
  design: 'palette',
  backend: 'server',
}
const pillarIcons: IconName[] = ['layers', 'palette', 'shield', 'sparkles']
</script>

<template>
  <section id="skills" class="mx-auto max-w-6xl px-6 py-24">
    <SectionHeading index="04" :title="t('skills.title')" :subtitle="t('skills.subtitle')" />

    <div class="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      <div v-for="(pillar, i) in pillars" :key="pillar.title" v-reveal="i * 70" class="card p-5">
        <AppIcon :name="pillarIcons[i] ?? 'sparkles'" class="mb-3 h-6 w-6 text-cyan-300" />
        <h3 class="font-semibold text-white">{{ pillar.title }}</h3>
        <p class="mt-1 text-sm text-slate-400">{{ pillar.text }}</p>
      </div>
    </div>

    <div class="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
      <article
        v-for="(group, i) in skillGroups"
        :key="group.key"
        v-reveal="i * 70"
        class="card p-6 transition hover:border-indigo-400/30"
        :class="{ 'lg:row-span-2 border-indigo-400/30 bg-gradient-to-br from-indigo-500/10 to-cyan-500/5': group.key === 'ai' }"
      >
        <h3 class="mb-4 flex items-center gap-3 font-semibold text-white">
          <span class="grid h-9 w-9 place-items-center rounded-lg bg-white/5 text-indigo-300">
            <AppIcon :name="groupIcons[group.key]" class="h-5 w-5" />
          </span>
          {{ t(`skills.groups.${group.key}`) }}
        </h3>
        <ul class="flex flex-wrap gap-2">
          <li v-for="item in group.items" :key="item" class="chip transition hover:border-cyan-300/40 hover:text-white">{{ item }}</li>
        </ul>
      </article>
    </div>
  </section>
</template>
