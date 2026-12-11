# Portafolio · Sebastián Sánchez Herrera

Portafolio personal hecho con **Vue 3 + TypeScript + Tailwind CSS v4 + vue-i18n** (Vite), organizado con **Screaming Architecture**.
Está en español por defecto y tiene un switch ES/EN (la elección se guarda en `localStorage`). Link directo en inglés: `/?lang=en`.

## Comandos

```bash
pnpm install
pnpm dev          # desarrollo en http://localhost:5173
pnpm build        # chequeo de arquitectura + type-check + build de producción en dist/
pnpm check:arch   # solo las reglas de arquitectura
pnpm preview      # sirve el build
```

## Estructura

```
src/
├── app/        # arranque: main.ts, App.vue, i18n.ts, styles.css
├── features/   # hero, about, ai-engineering, experience, skills, education, learning, contact
├── layout/     # navegación, switch de idioma y footer
└── shared/     # i18n, ui, directivas y datos de perfil compartidos
```

Cada feature contiene su componente (`*Section.vue`), sus textos (`*.i18n.ts`), sus datos (`*.data.ts`) y su `index.ts`.
Las importaciones usan siempre `@/` y una feature no puede importar de otra; `pnpm build` lo verifica.
Las reglas completas están en [CLAUDE.md](CLAUDE.md).

## Dónde editar

| Qué | Archivo |
| --- | --- |
| Textos de una sección | `src/features/<sección>/<sección>.i18n.ts` (`es` y `en`) |
| Experiencia | `src/features/experience/experience.data.ts` |
| Skills | `src/features/skills/skills.data.ts` |
| Cursos y certificados | `src/features/learning/learning.data.ts` |
| Nombre, email, LinkedIn, PDFs del CV | `src/shared/profile.ts` |
| PDFs | `public/cv/` |

**Ojo con vue-i18n:** dentro de los textos no uses `@`, `|`, `{` ni `}` (son sintaxis especial).
