<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from 'vue'
import { useI18n } from 'vue-i18n'
import LanguageSwitch from '@/layout/LanguageSwitch.vue'
import AppIcon from '@/shared/ui/AppIcon.vue'
import { profile } from '@/shared/profile'
import { useActiveSection } from '@/layout/useActiveSection'

const { t } = useI18n()

const sections = ['about', 'ai', 'experience', 'skills', 'education', 'learning', 'contact'] as const
const active = useActiveSection(sections)

const open = ref(false)
const scrolled = ref(false)
const onScroll = () => (scrolled.value = window.scrollY > 16)

onMounted(() => {
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
})
onBeforeUnmount(() => window.removeEventListener('scroll', onScroll))
</script>

<template>
  <header
    class="fixed inset-x-0 top-0 z-50 transition-all duration-300"
    :class="scrolled || open ? 'border-b border-white/10 bg-ink-950/80 backdrop-blur-lg' : 'bg-transparent'"
  >
    <nav class="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
      <a href="#top" class="group flex items-center gap-2 font-bold text-white" @click="open = false">
        <span
          class="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-indigo-500 to-cyan-500 text-sm shadow-lg shadow-indigo-500/30 transition-transform group-hover:rotate-6"
        >
          {{ profile.initials }}
        </span>
        <span class="hidden sm:inline">{{ profile.shortName }}</span>
      </a>

      <ul class="hidden items-center gap-1 lg:flex">
        <li v-for="id in sections" :key="id">
          <a
            :href="`#${id}`"
            class="rounded-full px-3 py-2 text-sm transition-colors"
            :class="active === id ? 'bg-white/10 text-white' : 'text-slate-400 hover:text-white'"
          >
            {{ t(`nav.${id}`) }}
          </a>
        </li>
      </ul>

      <div class="flex items-center gap-3">
        <LanguageSwitch />
        <button
          type="button"
          class="grid h-9 w-9 cursor-pointer place-items-center rounded-lg text-slate-300 hover:bg-white/10 lg:hidden"
          :aria-label="t('nav.menu')"
          :aria-expanded="open"
          @click="open = !open"
        >
          <AppIcon :name="open ? 'x' : 'menu'" class="h-5 w-5" />
        </button>
      </div>
    </nav>

    <Transition
      enter-active-class="transition duration-200 ease-out"
      enter-from-class="-translate-y-2 opacity-0"
      leave-active-class="transition duration-150 ease-in"
      leave-to-class="-translate-y-2 opacity-0"
    >
      <ul v-if="open" class="mx-auto grid max-w-6xl gap-1 px-6 pb-6 lg:hidden">
        <li v-for="id in sections" :key="id">
          <a
            :href="`#${id}`"
            class="block rounded-lg px-3 py-2 text-slate-300 hover:bg-white/5 hover:text-white"
            :class="{ 'bg-white/10 text-white': active === id }"
            @click="open = false"
          >
            {{ t(`nav.${id}`) }}
          </a>
        </li>
      </ul>
    </Transition>
  </header>
</template>
