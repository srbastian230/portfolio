<script setup lang="ts">
import { computed, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import SectionHeading from '@/shared/ui/SectionHeading.vue'
import AppIcon from '@/shared/ui/AppIcon.vue'
import { profile } from '@/shared/profile'
import type { AppLocale } from '@/shared/i18n/locale'

const { t, locale } = useI18n()
const cvUrl = computed(() => profile.cv[locale.value as AppLocale])

const copied = ref(false)
async function copyEmail() {
  try {
    await navigator.clipboard.writeText(profile.email)
    copied.value = true
    setTimeout(() => (copied.value = false), 2000)
  } catch {
    window.location.href = `mailto:${profile.email}`
  }
}
</script>

<template>
  <section id="contact" class="mx-auto max-w-6xl px-6 py-24">
    <SectionHeading index="07" :title="t('contact.title')" :subtitle="t('contact.subtitle')" />

    <div v-reveal class="card relative overflow-hidden p-8 sm:p-12">
      <div class="pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" aria-hidden="true" />
      <div class="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full bg-cyan-500/10 blur-3xl" aria-hidden="true" />

      <p class="relative max-w-2xl text-lg text-slate-300">{{ t('contact.text') }}</p>

      <div class="relative mt-8 grid gap-4 md:grid-cols-3">
        <div class="rounded-xl border border-white/10 bg-white/5 p-5">
          <p class="mb-1 flex items-center gap-2 text-xs tracking-wider text-slate-500 uppercase">
            <AppIcon name="mail" class="h-4 w-4" /> {{ t('contact.email') }}
          </p>
          <a :href="`mailto:${profile.email}`" class="block truncate font-medium text-white hover:text-cyan-300">{{ profile.email }}</a>
          <button type="button" class="mt-2 inline-flex cursor-pointer items-center gap-1 text-xs text-cyan-300 hover:text-cyan-200" @click="copyEmail">
            <AppIcon :name="copied ? 'check' : 'copy'" class="h-3.5 w-3.5" />
            <span aria-live="polite">{{ copied ? t('contact.copied') : t('contact.copy') }}</span>
          </button>
        </div>
        <a :href="profile.linkedin" target="_blank" rel="noopener" class="group rounded-xl border border-white/10 bg-white/5 p-5 transition hover:border-indigo-400/40">
          <p class="mb-1 flex items-center gap-2 text-xs tracking-wider text-slate-500 uppercase">
            <AppIcon name="linkedin" class="h-4 w-4" /> {{ t('contact.linkedin') }}
          </p>
          <p class="truncate font-medium text-white group-hover:text-cyan-300">{{ profile.linkedinLabel }}</p>
        </a>
        <div class="rounded-xl border border-white/10 bg-white/5 p-5">
          <p class="mb-1 flex items-center gap-2 text-xs tracking-wider text-slate-500 uppercase">
            <AppIcon name="mapPin" class="h-4 w-4" /> {{ t('contact.location') }}
          </p>
          <p class="font-medium text-white">{{ t('common.location') }}</p>
        </div>
      </div>

      <div class="relative mt-8 flex flex-wrap gap-3">
        <a
          :href="`mailto:${profile.email}`"
          class="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:shadow-indigo-500/50"
        >
          <AppIcon name="mail" class="h-4 w-4" /> {{ t('common.contactMe') }}
        </a>
        <a :href="cvUrl" download class="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3 font-semibold text-white transition hover:bg-white/10">
          <AppIcon name="download" class="h-4 w-4" /> {{ t('common.downloadCv') }} ({{ locale.toUpperCase() }})
        </a>
      </div>
    </div>
  </section>
</template>
