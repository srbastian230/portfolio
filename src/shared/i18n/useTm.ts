import { computed, type ComputedRef } from 'vue'
import { useI18n } from 'vue-i18n'

type Rt = ReturnType<typeof useI18n>['rt']

function resolve(value: unknown, rt: Rt): unknown {
  if (Array.isArray(value)) return value.map((v) => resolve(v, rt))
  if (typeof value === 'string' || typeof value === 'function') return rt(value as Parameters<Rt>[0])
  if (value && typeof value === 'object') {
    return Object.fromEntries(Object.entries(value).map(([k, v]) => [k, resolve(v, rt)]))
  }
  return value
}

/**
 * Lee estructuras (listas / objetos) de los mensajes de vue-i18n con tm() + rt(),
 * y las devuelve tipadas y reactivas al idioma activo.
 * Ejemplo: useTm<typeof messages.paragraphs>('about.paragraphs')
 */
export function useTm<T>(key: string): ComputedRef<T> {
  const { tm, rt, locale } = useI18n()
  return computed(() => {
    void locale.value // dependencia explícita del idioma
    return resolve(tm(key), rt) as T
  })
}
