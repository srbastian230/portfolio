export type CourseStatus = 'planned' | 'inProgress' | 'done'

/**
 * Actualiza el estado y agrega certificateUrl cuando termines cada curso.
 */
export const courses: {
  key: 'claudeCode' | 'mcpIntro' | 'mcpAdvanced' | 'hfAgents' | 'msFoundry'
  name: string
  provider: string
  status: CourseStatus
  optional?: boolean
  certificateUrl?: string
}[] = [
  { key: 'claudeCode', name: 'Claude Code in Action', provider: 'Anthropic Academy', status: 'done' },
  { key: 'mcpIntro', name: 'Introduction to Model Context Protocol', provider: 'Anthropic Academy', status: 'done' },
  { key: 'mcpAdvanced', name: 'MCP: Advanced Topics', provider: 'Anthropic Academy', status: 'done' },
  { key: 'hfAgents', name: 'AI Agents Course', provider: 'Hugging Face', status: 'planned' },
  { key: 'msFoundry', name: 'Applied Skills: Agents & MCP in Foundry', provider: 'Microsoft', status: 'planned', optional: true },
]

