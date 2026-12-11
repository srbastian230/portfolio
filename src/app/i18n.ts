// Composición de los textos: cada feature aporta su propio archivo *.i18n.ts.
import { createI18n } from 'vue-i18n'
import { DEFAULT_LOCALE, getInitialLocale, type AppLocale } from '@/shared/i18n/locale'
import * as common from '@/shared/i18n/common.i18n'
import * as layout from '@/layout/layout.i18n'
import * as hero from '@/features/hero/hero.i18n'
import * as about from '@/features/about/about.i18n'
import * as aiEngineering from '@/features/ai-engineering/ai-engineering.i18n'
import * as experience from '@/features/experience/experience.i18n'
import * as skills from '@/features/skills/skills.i18n'
import * as education from '@/features/education/education.i18n'
import * as learning from '@/features/learning/learning.i18n'
import * as contact from '@/features/contact/contact.i18n'

const build = (locale: AppLocale) => ({
  common: common[locale],
  ...layout[locale],
  hero: hero[locale],
  about: about[locale],
  ai: aiEngineering[locale],
  experience: experience[locale],
  skills: skills[locale],
  education: education[locale],
  learning: learning[locale],
  contact: contact[locale],
})

export type MessageSchema = ReturnType<typeof build>

export const i18n = createI18n<[MessageSchema], AppLocale, false>({
  legacy: false,
  locale: getInitialLocale(),
  fallbackLocale: DEFAULT_LOCALE,
  messages: { es: build('es'), en: build('en') },
})
