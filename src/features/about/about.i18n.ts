// Textos de la sección Sobre mí. `es` es la fuente; `en` debe tener la misma forma (si falta una clave, el build falla).
// No usar  @  |  {  }  dentro de los textos: vue-i18n los interpreta.
export const es = {
  title: 'Sobre mí',
  subtitle: 'Ingeniero de software con foco en arquitectura frontend e IA aplicada',
  paragraphs: [
    'Soy Senior Software Engineer con más de 6 años de experiencia construyendo productos web para empresas de Perú, Chile y Estados Unidos: plataformas de RR. HH., software educativo, seguridad de la información y e-commerce.',
    'Me especializo en arquitectura frontend: diseño de componentes, modularidad, microfrontends, migraciones de Vue 2 a Vue 3 y design systems con Storybook y Tailwind CSS.',
    'En los últimos años incorporé la IA a todo mi ciclo de desarrollo: trabajo con agentes de código como Claude, guiados por skills definidas por el equipo, integraciones MCP con Jira y Figma, y code review con IA en los pipelines de CI/CD, siempre manteniendo la responsabilidad humana sobre la calidad y la arquitectura.',
    'Soy Ingeniero Informático por la PUCP y Magíster en Ingeniería de Sistemas con mención en TI por la UCV.',
  ],
  facts: {
    role: 'Rol',
    roleValue: 'Senior Software Engineer',
    focus: 'Enfoque',
    focusValue: 'Frontend y desarrollo con IA',
    base: 'Ubicación',
    baseValue: 'Lima, Perú',
    languages: 'Idiomas',
    languagesValue: 'Español (nativo), inglés (avanzado)',
  },
}

export const en: typeof es = {
  title: 'About me',
  subtitle: 'Software engineer focused on frontend architecture and applied AI',
  paragraphs: [
    "I'm a Senior Software Engineer with 6+ years of experience building web products for companies in Peru, Chile and the United States: HR platforms, educational software, information security and e-commerce.",
    'I specialize in frontend architecture: component design, modularity, microfrontends, Vue 2 to Vue 3 migrations and design systems built with Storybook and Tailwind CSS.',
    'In recent years I brought AI into my whole development cycle: I work with AI coding agents like Claude, guided by team-defined skills, MCP integrations with Jira and Figma, and AI code review inside CI/CD pipelines, always keeping human ownership of quality and architecture.',
    "I'm a Computer Engineer (PUCP) with a Master's degree in Systems Engineering, IT concentration (UCV).",
  ],
  facts: {
    role: 'Role',
    roleValue: 'Senior Software Engineer',
    focus: 'Focus',
    focusValue: 'Frontend and AI development',
    base: 'Location',
    baseValue: 'Lima, Peru',
    languages: 'Languages',
    languagesValue: 'Spanish (native), English (advanced)',
  },
}
