// Textos de la portada. `es` es la fuente; `en` debe tener la misma forma (si falta una clave, el build falla).
// No usar  @  |  {  }  dentro de los textos: vue-i18n los interpreta.
export const es = {
  greeting: 'Hola, soy',
  tagline:
    'Construyo productos web escalables con Vue.js, React y TypeScript, y llevo el desarrollo al siguiente nivel con agentes de IA, MCP y code review automatizado.',
  available: 'Disponible para nuevos retos',
  ctaExperience: 'Ver experiencia',
  stats: {
    years: 'años de experiencia',
    companies: 'empresas',
    countries: 'países',
    microfrontends: 'módulos migrados a microfrontends',
  },
}

export const en: typeof es = {
  greeting: "Hi, I'm",
  tagline:
    'I build scalable web products with Vue.js, React and TypeScript, and take development further with AI agents, MCP and automated code review.',
  available: 'Open to new challenges',
  ctaExperience: 'View experience',
  stats: {
    years: 'years of experience',
    companies: 'companies',
    countries: 'countries',
    microfrontends: 'modules migrated to microfrontends',
  },
}
