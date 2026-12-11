// Textos de la estructura de la página (meta, navegación y footer). `es` es la fuente; `en` debe tener la misma forma (si falta una clave, el build falla).
// No usar  @  |  {  }  dentro de los textos: vue-i18n los interpreta.
export const es = {
  meta: {
    title: 'Sebastián Sánchez Herrera · Senior Software Engineer',
    description:
      'Portafolio de Sebastián Sánchez Herrera: Senior Software Engineer especializado en frontend (Vue.js, React, TypeScript, microfrontends) y desarrollo asistido por IA (agentes, MCP, code review con IA).',
  },
  nav: {
    about: 'Sobre mí',
    ai: 'IA',
    experience: 'Experiencia',
    skills: 'Habilidades',
    education: 'Formación',
    learning: 'Aprendiendo',
    contact: 'Contacto',
    menu: 'Abrir menú',
    language: 'Cambiar idioma',
  },
  footer: {
    built: 'Hecho con Vue 3, TypeScript, Tailwind CSS y vue-i18n.',
    rights: 'Todos los derechos reservados.',
    backToTop: 'Volver arriba',
  },
}

export const en: typeof es = {
  meta: {
    title: 'Sebastián Sánchez Herrera · Senior Software Engineer',
    description:
      'Portfolio of Sebastián Sánchez Herrera: Senior Software Engineer specialized in frontend (Vue.js, React, TypeScript, microfrontends) and AI-augmented development (agents, MCP, AI code review).',
  },
  nav: {
    about: 'About',
    ai: 'AI',
    experience: 'Experience',
    skills: 'Skills',
    education: 'Education',
    learning: 'Learning',
    contact: 'Contact',
    menu: 'Open menu',
    language: 'Change language',
  },
  footer: {
    built: 'Built with Vue 3, TypeScript, Tailwind CSS and vue-i18n.',
    rights: 'All rights reserved.',
    backToTop: 'Back to top',
  },
}
