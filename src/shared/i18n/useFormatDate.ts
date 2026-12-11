import { computed } from 'vue'
import { useI18n } from 'vue-i18n'

/** Formatea 'YYYY-MM' como "dic. 2022" / "Dec 2022" según el idioma activo. */
export function useFormatDate() {
  const { locale } = useI18n()
  const formatter = computed(
    () => new Intl.DateTimeFormat(locale.value, { month: 'short', year: 'numeric', timeZone: 'UTC' }),
  )
  return (yearMonth: string) => {
    const [y, m] = yearMonth.split('-').map(Number)
    return formatter.value.format(new Date(Date.UTC(y, m - 1, 1)))
  }
}
