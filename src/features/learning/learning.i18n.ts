// Textos de la sección Aprendizaje continuo. `es` es la fuente; `en` debe tener la misma forma (si falta una clave, el build falla).
// No usar  @  |  {  }  dentro de los textos: vue-i18n los interpreta.
export const es = {
  title: 'Aprendizaje continuo',
  subtitle: 'Certificaciones de IA y agentes que estoy cursando',
  status: {
    planned: 'Próximamente',
    inProgress: 'En curso',
    done: 'Completado',
  },
  optional: 'Opcional',
  viewCertificate: 'Ver certificado',
  courses: {
    claudeCode: 'Uso de Claude Code como agente de desarrollo en flujos reales.',
    mcpIntro: 'Fundamentos del Model Context Protocol: servidores, herramientas y recursos.',
    mcpAdvanced: 'Temas avanzados de MCP: transporte, sampling, notificaciones y producción.',
    hfAgents: 'Construcción de agentes de IA: herramientas, razonamiento y frameworks.',
    msFoundry: 'Credenciales prácticas de Microsoft para agentes y MCP en Azure AI Foundry.',
  },
}

export const en: typeof es = {
  title: 'Continuous learning',
  subtitle: "AI and agent certifications I'm working on",
  status: {
    planned: 'Coming soon',
    inProgress: 'In progress',
    done: 'Completed',
  },
  optional: 'Optional',
  viewCertificate: 'View certificate',
  courses: {
    claudeCode: 'Using Claude Code as a development agent in real workflows.',
    mcpIntro: 'Model Context Protocol fundamentals: servers, tools and resources.',
    mcpAdvanced: 'Advanced MCP topics: transports, sampling, notifications and production.',
    hfAgents: 'Building AI agents: tools, reasoning and frameworks.',
    msFoundry: 'Microsoft hands-on credentials for agents and MCP on Azure AI Foundry.',
  },
}
