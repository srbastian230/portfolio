<script setup lang="ts">
import { useI18n } from 'vue-i18n'
import AppIcon from '@/shared/ui/AppIcon.vue'
import { profile } from '@/shared/profile'

const { t } = useI18n()
const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-white/5">
    <div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-6 py-8 text-sm text-slate-500 sm:flex-row">
      <p>© {{ year }} {{ profile.name }}. {{ t('footer.rights') }}</p>
      <p class="font-mono text-xs">{{ t('footer.built') }}</p>
      <a href="#top" class="inline-flex items-center gap-1 hover:text-white">
        {{ t('footer.backToTop') }} <AppIcon name="arrowUp" class="h-4 w-4" />
      </a>
    </div>
  </footer>
</template>
