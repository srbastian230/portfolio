// Identidad y contacto: datos sin idioma usados por varias secciones.
import type { AppLocale } from '@/shared/i18n/locale'

export const profile = {
  name: 'Sebastián Andrés Sánchez Herrera',
  shortName: 'Sebastián Sánchez',
  initials: 'SS',
  title: 'Senior Software Engineer | Frontend & AI Developer',
  email: 'srbastian.sash@gmail.com',
  linkedin: 'https://www.linkedin.com/in/sebastiansanchez-herrera',
  linkedinLabel: 'linkedin.com/in/sebastiansanchez-herrera',
  cv: {
    es: '/cv/CV-Sebastian-Sanchez-Herrera-ES.pdf',
    en: '/cv/CV-Sebastian-Sanchez-Herrera-EN.pdf',
  } satisfies Record<AppLocale, string>,
}
