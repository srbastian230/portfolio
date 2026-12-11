/// <reference types="vite/client" />
import type { vReveal } from '@/shared/directives/reveal'

declare module 'vue' {
  interface GlobalDirectives {
    vReveal: typeof vReveal
  }
}
