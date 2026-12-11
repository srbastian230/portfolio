// Idiomas soportados y persistencia de la preferencia. No depende de ninguna feature.
export const SUPPORTED_LOCALES = ['es', 'en'] as const
export type AppLocale = (typeof SUPPORTED_LOCALES)[number]
export const DEFAULT_LOCALE: AppLocale = 'es'

const STORAGE_KEY = 'portfolio-locale'

const isLocale = (value: unknown): value is AppLocale =>
  SUPPORTED_LOCALES.includes(value as AppLocale)

/** Prioridad: ?lang= en la URL → preferencia guardada → español. */
export function getInitialLocale(): AppLocale {
  const fromUrl = new URLSearchParams(window.location.search).get('lang')
  if (isLocale(fromUrl)) return fromUrl
  const saved = localStorage.getItem(STORAGE_KEY)
  return isLocale(saved) ? saved : DEFAULT_LOCALE
}

export function persistLocale(locale: AppLocale) {
  localStorage.setItem(STORAGE_KEY, locale)
}
