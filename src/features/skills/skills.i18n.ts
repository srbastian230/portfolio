// Textos de la sección Habilidades. `es` es la fuente; `en` debe tener la misma forma (si falta una clave, el build falla).
// No usar  @  |  {  }  dentro de los textos: vue-i18n los interpreta.
export const es = {
  title: 'Habilidades técnicas',
  subtitle: 'Las herramientas con las que trabajo a diario',
  groups: {
    ai: 'IA y agentes',
    frontend: 'Frontend y arquitectura',
    devops: 'DevOps y calidad',
    design: 'Diseño y UI',
    backend: 'Backend e integración',
  },
  pillars: [
    { title: 'Arquitectura frontend', text: 'Microfrontends, modularidad, migraciones y estándares de código.' },
    { title: 'Design systems', text: 'Componentes reutilizables y documentados con Storybook.' },
    { title: 'Calidad', text: 'Testing unitario y de UI, CI/CD y code review.' },
    { title: 'IA aplicada', text: 'Agentes, skills, MCP y review automatizado.' },
  ],
}

export const en: typeof es = {
  title: 'Technical skills',
  subtitle: 'The tools I work with every day',
  groups: {
    ai: 'AI & Agents',
    frontend: 'Frontend & Architecture',
    devops: 'DevOps & Quality',
    design: 'Design & UI',
    backend: 'Backend & Integration',
  },
  pillars: [
    { title: 'Frontend architecture', text: 'Microfrontends, modularity, migrations and code standards.' },
    { title: 'Design systems', text: 'Reusable components documented in Storybook.' },
    { title: 'Quality', text: 'Unit and UI testing, CI/CD and code review.' },
    { title: 'Applied AI', text: 'Agents, skills, MCP and automated review.' },
  ],
}
