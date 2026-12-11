<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import SectionHeading from '@/shared/ui/SectionHeading.vue'
import { jobs } from '@/features/experience/experience.data'
import { useTm } from '@/shared/i18n/useTm'
import { useFormatDate } from '@/shared/i18n/useFormatDate'
import type { AppLocale } from '@/shared/i18n/locale'
import type { es as messages } from '@/features/experience/experience.i18n'

const { t, locale } = useI18n()
const texts = useTm<typeof messages.jobs>('experience.jobs')
const formatDate = useFormatDate()

const items = computed(() =>
  jobs.map((job, i) => ({
    ...job,
    ...texts.value[i]!,
    country: job.country[locale.value as AppLocale],
    period: `${formatDate(job.start)} – ${formatDate(job.end)}`,
  })),
)

const selected = ref(0)
const current = computed(() => items.value[selected.value]!)
</script>

<template>
  <section id="experience" class="mx-auto max-w-6xl px-6 py-24">
    <SectionHeading index="03" :title="t('experience.title')" :subtitle="t('experience.subtitle')" />

    <div v-reveal class="grid grid-cols-[minmax(0,1fr)] gap-8 md:grid-cols-[230px_minmax(0,1fr)]">
      <!-- Pestañas de empresas -->
      <div role="tablist" aria-orientation="vertical" class="flex gap-2 overflow-x-auto pb-2 md:flex-col md:overflow-visible md:pb-0">
        <button
          v-for="(job, i) in items"
          :id="`tab-${job.company}`"
          :key="job.company"
          type="button"
          role="tab"
          :aria-selected="selected === i"
          :aria-controls="`panel-${job.company}`"
          class="shrink-0 cursor-pointer rounded-xl border px-4 py-3 text-left transition"
          :class="
            selected === i
              ? 'border-indigo-400/50 bg-gradient-to-r from-indigo-500/20 to-cyan-500/10 text-white'
              : 'border-white/5 text-slate-400 hover:border-white/15 hover:bg-white/5 hover:text-white'
          "
          @click="selected = i"
        >
          <span class="block font-semibold">{{ job.company }}</span>
          <span class="block text-xs text-slate-500">{{ job.country }}</span>
        </button>
      </div>

      <!-- Detalle -->
      <Transition mode="out-in" enter-active-class="transition duration-300 ease-out" enter-from-class="translate-y-2 opacity-0" leave-active-class="transition duration-150" leave-to-class="opacity-0">
        <article
          :id="`panel-${current.company}`"
          :key="current.company"
          role="tabpanel"
          :aria-labelledby="`tab-${current.company}`"
          class="card p-7 sm:p-9"
        >
          <div class="flex flex-wrap items-start justify-between gap-3">
            <div>
              <h3 class="text-xl font-bold text-white sm:text-2xl">
                {{ current.role }} <span class="text-gradient">· {{ current.company }}</span>
              </h3>
              <p class="mt-1 text-slate-400 italic">{{ current.product }} — {{ current.country }}</p>
            </div>
            <span class="rounded-full border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-cyan-300">{{ current.period }}</span>
          </div>

          <ul class="mt-6 space-y-3">
            <li v-for="(bullet, i) in current.bullets" :key="i" class="flex gap-3 leading-relaxed text-slate-300">
              <span class="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-indigo-400 to-cyan-300" aria-hidden="true" />
              {{ bullet }}
            </li>
          </ul>

          <ul class="mt-7 flex flex-wrap gap-2 border-t border-white/5 pt-6">
            <li v-for="tech in current.stack" :key="tech" class="chip border-indigo-400/20 bg-indigo-500/10 text-indigo-200">{{ tech }}</li>
          </ul>
        </article>
      </Transition>
    </div>
  </section>
</template>
