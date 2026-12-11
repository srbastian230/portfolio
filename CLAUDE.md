# CLAUDE.md

Portafolio personal de Sebastián Sánchez Herrera (Senior Software Engineer, Frontend & AI Developer).
Página única (single page), en español por defecto con switch ES/EN.

## Stack

- Vue 3 (`<script setup lang="ts">`, Composition API) + TypeScript estricto
- Vite 8, Tailwind CSS v4 (plugin `@tailwindcss/vite`, sin `tailwind.config`; tema en `src/app/styles.css` con `@theme`)
- vue-i18n 11 en modo Composition (`legacy: false`)
- Sin router, sin librería de íconos, sin store: no agregar dependencias sin una razón clara.

## Comandos

```bash
pnpm dev          # http://localhost:5173
pnpm build        # check:arch + vue-tsc -b + vite build (es la verificación principal)
pnpm check:arch   # solo las reglas de arquitectura
pnpm preview      # sirve dist/ en http://localhost:4173
```

Después de cada cambio, correr `pnpm build`: debe pasar el chequeo de arquitectura y no tener errores de tipos.

## Arquitectura: Screaming Architecture

Las carpetas "gritan" de qué trata el producto (hero, experiencia, skills…), no qué tipo de archivo contienen.
**No crear carpetas por tipo** (`components/`, `composables/`, `data/`, `utils/`) a nivel de `src/`.

```
src/
├── app/                  # Raíz de composición: arranque y ensamblado
│   ├── main.ts           # createApp + plugins + directivas
│   ├── App.vue           # Orden de las secciones; sincroniza el idioma con el documento
│   ├── i18n.ts           # createI18n: junta los *.i18n.ts de cada feature
│   └── styles.css        # Tailwind, tema y utilidades globales
├── features/             # Una carpeta por sección/capacidad del portafolio
│   └── <feature>/
│       ├── index.ts              # API pública: lo único que se importa desde fuera
│       ├── <Feature>Section.vue  # Componente principal
│       ├── <feature>.i18n.ts     # Textos `es` y `en` de la feature
│       └── <feature>.data.ts     # Datos sin idioma (opcional)
├── layout/               # Estructura de la página: NavBar, LanguageSwitch, FooterBar, layout.i18n.ts
└── shared/               # Lo que usan varias features; no conoce ninguna feature
    ├── i18n/             # locale.ts, useTm, useFormatDate, common.i18n.ts
    ├── ui/               # AppIcon, icons.ts, SectionHeading
    ├── directives/       # v-reveal
    └── profile.ts        # Identidad y contacto: nombre, título, email, LinkedIn, PDFs del CV
```

Features actuales: `hero`, `about`, `ai-engineering`, `experience`, `skills`, `education`, `learning`, `contact`.

### Reglas de dependencias (las verifica `scripts/check-architecture.mjs`)

| Capa | Puede importar de |
| --- | --- |
| `app/` | todo; las features, **solo por su `index.ts`** (o su `*.i18n.ts` en `app/i18n.ts`) |
| `layout/` | `shared/` y sí misma |
| `features/<x>/` | `shared/` y su propia carpeta. **Nunca de otra feature** ni de `layout/` o `app/` |
| `shared/` | solo `shared/` |

- **Importaciones siempre con `@/`** desde la raíz de `src` (`@/shared/ui/AppIcon.vue`, `@/features/hero/hero.data`), incluso dentro de la misma carpeta. Prohibido usar `./` y `../`.
  El alias está en `vite.config.ts` (`'@': '/src'`) y en `tsconfig.app.json` (`paths`).
- Si dos features necesitan lo mismo, se mueve a `shared/`; no se importa de una a otra.
  Ejemplo: "Descargar CV", "Contáctame" y la ubicación están en `shared/i18n/common.i18n.ts`.
- Lo que solo usa una feature vive dentro de ella, aunque sea un componente o composable genérico. Se mueve a `shared/` recién cuando lo necesita una segunda feature.

### Cómo agregar una sección nueva

1. Crear `src/features/<nombre>/` con `<Nombre>Section.vue`, `<nombre>.i18n.ts` (exporta `es` y `en: typeof es`) e `index.ts`.
2. Registrar sus textos en `src/app/i18n.ts` (función `build`).
3. Agregarla en `src/app/App.vue` en el orden deseado.
4. Agregar su `id` a `sections` en `src/layout/NavBar.vue` y su etiqueta en `nav` de `src/layout/layout.i18n.ts`.
5. Usar `<SectionHeading index="0N" ...>` y un `id` igual al de la navegación.

## Reglas de i18n

- Todo texto visible va en el `*.i18n.ts` de su feature, nunca escrito directo en el componente.
  Excepción: nombres propios y tecnologías, que van en el `*.data.ts` o en `shared/profile.ts`.
- En cada `*.i18n.ts`, `es` es la fuente y `en` está tipado como `typeof es`: si falta una clave en inglés, el build falla.
- La clave raíz de cada feature se define en `app/i18n.ts` (por ejemplo, `ai-engineering` → `ai`). En los componentes se usa `t('<raíz>.<clave>')`.
- **Nunca usar `@`, `|`, `{`, `}` dentro de un mensaje**: vue-i18n los interpreta (linked messages, plurales, interpolación). Por eso el correo y el título con `|` están en `shared/profile.ts`.
- Listas u objetos: `useTm<typeof messages.clave>('<raíz>.clave')`, con `import type { es as messages } from '@/features/<x>/<x>.i18n'`.
- Las listas de `*.data.ts` y `*.i18n.ts` se emparejan por índice (por ejemplo, `jobs[i]` ↔ `experience.jobs[i]`): mantener el mismo orden.
- Para cambiar de idioma basta con asignar `locale.value` (lo hace `LanguageSwitch`). `App.vue` observa el idioma y lo guarda en `localStorage`, además de actualizar `<html lang>`, el título y la meta description.
  Prioridad inicial (`shared/i18n/locale.ts`): `?lang=` en la URL → preferencia guardada → español.
- Las fechas se guardan como `'YYYY-MM'` y se formatean con `useFormatDate()`.

## Estilo y UI

- Tema oscuro único: fondos `ink-950/900/800`, acentos en degradé `indigo-500 → cyan-500`, texto `slate-300/400`, títulos `white`.
- Utilidades propias en `app/styles.css`: `card`, `chip`, `text-gradient`. Reutilizarlas antes de crear clases nuevas.
- Animación de entrada con `v-reveal` (o `v-reveal="ms"` para dar un retraso). Respeta `prefers-reduced-motion`.
- En grillas que contienen bloques anchos (por ejemplo, `<pre>`), usar `grid-cols-[minmax(0,1fr)]` para evitar desbordes en móvil.
- Accesibilidad: `aria-label` en botones que solo tienen ícono, `aria-hidden` en lo decorativo y roles de pestañas en Experiencia.

## Tareas frecuentes

- **Al terminar un curso**: en `features/learning/learning.data.ts`, cambiar `status` a `'done'` (o `'inProgress'`) y agregar `certificateUrl`.
- **Al agregar un PDF**: ponerlo en `public/cv/` con un nombre descriptivo con guiones (por ejemplo, `Diploma-Ingeniero-PUCP.pdf`) y referenciarlo desde el `*.data.ts` correspondiente o desde `shared/profile.ts`.
- **Al actualizar el CV**: reemplazar `CV-Sebastian-Sanchez-Herrera-ES.pdf` y `-EN.pdf` manteniendo los nombres. El botón de descarga elige el PDF según el idioma activo.

## Privacidad

- Todo lo que está en `public/` queda descargable públicamente. Antes de agregar un PDF, revisar si tiene DNI, teléfono u otros datos sensibles, y avisar al usuario.
- Por decisión del usuario, los diplomas se publican completos (incluyen el DNI) y los CV incluyen el teléfono.
- El teléfono no se muestra en la página. No agregarlo salvo que el usuario lo pida.

## Verificación visual

Chrome headless sirve para tomar capturas (guardarlas en el scratchpad, no en el repo):

```bash
pnpm build && pnpm exec vite preview --port 4173 &
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --hide-scrollbars \
  --window-size=1440,8200 --virtual-time-budget=4000 --screenshot=/ruta/es.png "http://localhost:4173/"
```

Usar una ventana alta para que `v-reveal` muestre todas las secciones, `?lang=en` para revisar el inglés y `--window-size=500,2400` para móvil (Chrome headless no baja de unos 500 px). Al terminar, detener el servidor de preview.

## Git

- Hacer commit solo cuando el usuario lo pida.
- No subir `node_modules`, `dist` ni archivos `*.local` (ya están en `.gitignore`).
