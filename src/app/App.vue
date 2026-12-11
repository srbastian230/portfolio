<script setup lang="ts">
import { watch } from 'vue'
import { useI18n } from 'vue-i18n'
import { persistLocale, type AppLocale } from '@/shared/i18n/locale'
import { NavBar, FooterBar } from '@/layout'
import { HeroSection } from '@/features/hero'
import { AboutSection } from '@/features/about'
import { AiEngineeringSection } from '@/features/ai-engineering'
import { ExperienceSection } from '@/features/experience'
import { SkillsSection } from '@/features/skills'
import { EducationSection } from '@/features/education'
import { LearningSection } from '@/features/learning'
import { ContactSection } from '@/features/contact'

const { locale, t } = useI18n()

// Al cambiar de idioma: guardar la preferencia y actualizar <html lang>, el título y la descripción.
watch(
  locale,
  (value) => {
    persistLocale(value as AppLocale)
    document.documentElement.lang = value
    document.title = t('meta.title')
    document.querySelector('meta[name="description"]')?.setAttribute('content', t('meta.description'))
  },
  { immediate: true },
)
</script>

<template>
  <NavBar />
  <main>
    <HeroSection />
    <AboutSection />
    <AiEngineeringSection />
    <ExperienceSection />
    <SkillsSection />
    <EducationSection />
    <LearningSection />
    <ContactSection />
  </main>
  <FooterBar />
</template>
