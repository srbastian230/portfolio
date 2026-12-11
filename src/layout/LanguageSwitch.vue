<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import { SUPPORTED_LOCALES } from '@/shared/i18n/locale'

// Solo cambia el idioma: App.vue se encarga de guardarlo y de actualizar <html lang>, el título y la descripción.
const { locale, t } = useI18n()
</script>

<template>
  <div
    role="group"
    :aria-label="t('nav.language')"
    class="relative inline-flex rounded-full border border-white/10 bg-white/5 p-1 text-xs font-semibold"
  >
    <span
      class="absolute inset-y-1 left-1 w-[calc(50%-0.25rem)] rounded-full bg-gradient-to-r from-indigo-500 to-cyan-500 shadow-lg shadow-indigo-500/30 transition-transform duration-300"
      :class="locale === 'en' ? 'translate-x-full' : 'translate-x-0'"
      aria-hidden="true"
    />
    <button
      v-for="code in SUPPORTED_LOCALES"
      :key="code"
      type="button"
      :aria-pressed="locale === code"
      class="relative z-10 w-10 cursor-pointer rounded-full py-1 uppercase transition-colors"
      :class="locale === code ? 'text-white' : 'text-slate-400 hover:text-white'"
      @click="locale = code"
    >
      {{ code }}
    </button>
  </div>
</template>
