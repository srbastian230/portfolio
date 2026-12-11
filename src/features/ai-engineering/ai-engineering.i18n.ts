// Textos de la sección Ingeniería con IA. `es` es la fuente; `en` debe tener la misma forma (si falta una clave, el build falla).
// No usar  @  |  {  }  dentro de los textos: vue-i18n los interpreta.
export const es = {
  title: 'Ingeniería con IA',
  subtitle: 'Cómo uso agentes de IA en el día a día, de punta a punta',
  highlights: [
    {
      title: 'Desarrollo agéntico',
      text: 'Construí y refactoricé funcionalidades en producción con agentes de código (Claude, incluidos los modelos Opus), guiados por skills de la empresa que codifican convenciones, reglas de arquitectura y flujos de trabajo.',
    },
    {
      title: 'Integraciones MCP',
      text: 'Uso servidores Model Context Protocol conectados a Jira y Figma para que los agentes lean tickets y especificaciones de diseño directamente, acelerando el análisis, la implementación y el paso de diseño a código.',
    },
    {
      title: 'Code review con IA en CI/CD',
      text: 'Agregué la configuración del workflow de GitHub Actions (YAML) del revisor de código con IA a cada proyecto nuevo o actualizado, habilitando revisión automática en cada pull request junto a los tests y la revisión humana.',
    },
    {
      title: 'Práctica de ingeniería asistida por IA',
      text: 'Aplico IA en todo el ciclo: análisis de requerimientos, implementación, debugging, refactorización, testing y documentación, manteniendo la responsabilidad humana sobre la calidad y la arquitectura.',
    },
  ],
  flowTitle: 'Mi flujo de trabajo con agentes',
  flow: [
    { title: 'Ticket en Jira', text: 'El agente lee el requerimiento vía MCP' },
    { title: 'Diseño en Figma', text: 'Specs y componentes vía MCP' },
    { title: 'Agente + skills', text: 'Claude implementa siguiendo las convenciones del equipo' },
    { title: 'Pull request', text: 'Tests y validaciones en GitHub Actions' },
    { title: 'Review con IA', text: 'Revisión automática en cada PR' },
    { title: 'Review humano', text: 'Yo valido calidad y arquitectura' },
  ],
}

export const en: typeof es = {
  title: 'AI Engineering',
  subtitle: 'How I use AI agents day to day, end to end',
  highlights: [
    {
      title: 'Agentic development',
      text: 'Built and refactored production features with AI coding agents (Claude, including Opus models), guided by company-defined agent skills that encode team conventions, architecture rules and workflows.',
    },
    {
      title: 'MCP integrations',
      text: 'Used Model Context Protocol servers connected to Jira and Figma, letting agents read tickets and design specs directly to speed up analysis, implementation and design-to-code handoff.',
    },
    {
      title: 'AI code review in CI/CD',
      text: "Added the AI code reviewer's GitHub Actions workflow configuration (YAML) to each new or updated project, enabling automated AI review on every pull request alongside tests and human review.",
    },
    {
      title: 'AI-assisted engineering practice',
      text: 'Applied AI across the full cycle (requirements analysis, implementation, debugging, refactoring, testing and documentation) while keeping human ownership of quality and architecture.',
    },
  ],
  flowTitle: 'My agent-based workflow',
  flow: [
    { title: 'Jira ticket', text: 'The agent reads the requirement via MCP' },
    { title: 'Figma design', text: 'Specs and components via MCP' },
    { title: 'Agent + skills', text: 'Claude implements following team conventions' },
    { title: 'Pull request', text: 'Tests and checks in GitHub Actions' },
    { title: 'AI review', text: 'Automated review on every PR' },
    { title: 'Human review', text: 'I own quality and architecture' },
  ],
}
