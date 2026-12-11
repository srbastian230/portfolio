<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import SectionHeading from '@/shared/ui/SectionHeading.vue'
import AppIcon from '@/shared/ui/AppIcon.vue'
import { courses, type CourseStatus } from '@/features/learning/learning.data'

const { t } = useI18n()

const statusStyles: Record<CourseStatus, string> = {
  planned: 'border-slate-400/30 bg-slate-400/10 text-slate-300',
  inProgress: 'border-amber-400/30 bg-amber-400/10 text-amber-300',
  done: 'border-emerald-400/30 bg-emerald-400/10 text-emerald-300',
}
</script>

<template>
  <section id="learning" class="mx-auto max-w-6xl px-6 py-24">
    <SectionHeading index="06" :title="t('learning.title')" :subtitle="t('learning.subtitle')" />

    <ol class="relative space-y-5 border-l border-white/10 pl-8">
      <li v-for="(course, i) in courses" :key="course.key" v-reveal="i * 70" class="relative">
        <span
          class="absolute top-6 -left-[2.55rem] grid h-5 w-5 place-items-center rounded-full border-2 border-ink-950"
          :class="course.status === 'done' ? 'bg-emerald-400' : course.status === 'inProgress' ? 'bg-amber-400' : 'bg-indigo-400'"
          aria-hidden="true"
        />
        <article class="card flex flex-wrap items-center justify-between gap-4 p-6 transition hover:border-indigo-400/30">
          <div class="flex items-start gap-4">
            <span class="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-white/5 text-indigo-300">
              <AppIcon name="award" class="h-5 w-5" />
            </span>
            <div>
              <p class="text-xs font-medium tracking-wider text-slate-500 uppercase">{{ course.provider }}</p>
              <h3 class="font-semibold text-white">{{ course.name }}</h3>
              <p class="mt-1 text-sm text-slate-400">{{ t(`learning.courses.${course.key}`) }}</p>
            </div>
          </div>
          <div class="flex flex-wrap items-center gap-2">
            <span v-if="course.optional" class="chip">{{ t('learning.optional') }}</span>
            <span class="chip" :class="statusStyles[course.status]">{{ t(`learning.status.${course.status}`) }}</span>
            <a
              v-if="course.certificateUrl"
              :href="course.certificateUrl"
              target="_blank"
              rel="noopener"
              class="inline-flex items-center gap-1 text-sm font-medium text-cyan-300 hover:text-cyan-200"
            >
              {{ t('learning.viewCertificate') }}
              <AppIcon name="external" class="h-4 w-4" />
            </a>
          </div>
        </article>
      </li>
    </ol>
  </section>
</template>
