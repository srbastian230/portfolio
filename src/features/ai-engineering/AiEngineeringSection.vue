<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import SectionHeading from '@/shared/ui/SectionHeading.vue'
import AppIcon from '@/shared/ui/AppIcon.vue'
import type { IconName } from '@/shared/ui/icons'
import { useTm } from '@/shared/i18n/useTm'
import type { es as messages } from '@/features/ai-engineering/ai-engineering.i18n'

const { t } = useI18n()
const highlights = useTm<typeof messages.highlights>('ai.highlights')
const flow = useTm<typeof messages.flow>('ai.flow')

const highlightIcons: IconName[] = ['bot', 'plug', 'shield', 'sparkles']
const flowIcons: IconName[] = ['ticket', 'pen', 'bot', 'pullRequest', 'shield', 'user']
</script>

<template>
  <section id="ai" class="relative py-24">
    <div class="pointer-events-none absolute inset-0 -z-10 bg-gradient-to-b from-transparent via-indigo-950/30 to-transparent" aria-hidden="true" />
    <div class="mx-auto max-w-6xl px-6">
      <SectionHeading index="02" :title="t('ai.title')" :subtitle="t('ai.subtitle')" />

      <div class="grid gap-5 md:grid-cols-2">
        <article
          v-for="(item, i) in highlights"
          :key="item.title"
          v-reveal="i * 80"
          class="card group relative overflow-hidden p-7 transition hover:-translate-y-1 hover:border-indigo-400/40"
        >
          <div class="absolute -top-16 -right-16 h-40 w-40 rounded-full bg-indigo-500/10 blur-2xl transition group-hover:bg-cyan-500/20" aria-hidden="true" />
          <span class="mb-5 grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-indigo-500/25 to-cyan-500/20 text-cyan-300">
            <AppIcon :name="highlightIcons[i] ?? 'sparkles'" class="h-6 w-6" />
          </span>
          <h3 class="text-xl font-semibold text-white">{{ item.title }}</h3>
          <p class="mt-3 leading-relaxed text-slate-400">{{ item.text }}</p>
        </article>
      </div>

      <!-- Flujo de trabajo con agentes -->
      <div v-reveal class="card mt-10 p-7 sm:p-9">
        <h3 class="mb-8 flex items-center gap-2 text-lg font-semibold text-white">
          <AppIcon name="layers" class="h-5 w-5 text-cyan-300" />
          {{ t('ai.flowTitle') }}
        </h3>
        <ol class="grid gap-6 sm:grid-cols-2 lg:grid-cols-6 lg:gap-3">
          <li v-for="(step, i) in flow" :key="step.title" v-reveal="i * 90" class="relative flex gap-4 lg:flex-col lg:gap-3">
            <div class="relative flex lg:w-full lg:items-center">
              <span class="relative z-10 grid h-11 w-11 shrink-0 place-items-center rounded-full border border-indigo-400/40 bg-ink-800 text-indigo-200">
                <AppIcon :name="flowIcons[i] ?? 'sparkles'" class="h-5 w-5" />
              </span>
              <span
                v-if="i < flow.length - 1"
                class="absolute top-1/2 left-11 hidden h-px w-[calc(100%-2.75rem)] bg-gradient-to-r from-indigo-400/60 to-cyan-400/20 lg:block"
                aria-hidden="true"
              />
            </div>
            <div>
              <p class="font-mono text-xs text-slate-500">0{{ i + 1 }}</p>
              <p class="font-semibold text-white">{{ step.title }}</p>
              <p class="mt-1 text-sm text-slate-400">{{ step.text }}</p>
            </div>
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>
