// Verifica las reglas de screaming architecture (ver CLAUDE.md). Corre antes de cada build.
import { readdirSync, readFileSync, statSync } from 'node:fs'
import { join, relative, sep } from 'node:path'

const SRC = 'src'
const files = []
const walk = (dir) => {
  for (const name of readdirSync(dir)) {
    const path = join(dir, name)
    if (statSync(path).isDirectory()) walk(path)
    else if (/\.(ts|vue)$/.test(name)) files.push(path)
  }
}
walk(SRC)

const importRe = /(?:import|export)\s[^'"]*?from\s+['"]([^'"]+)['"]|import\s+['"]([^'"]+)['"]/g
const errors = []

for (const file of files) {
  const [layer, feature] = relative(SRC, file).split(sep)
  const source = readFileSync(file, 'utf8')
  for (const match of source.matchAll(importRe)) {
    const spec = match[1] ?? match[2]
    const fail = (reason) => errors.push(`${file}: "${spec}" → ${reason}`)

    if (spec.startsWith('.')) fail('usar rutas absolutas con @/ en vez de rutas relativas')
    if (!spec.startsWith('@/')) continue
    const [target, targetFeature, ...rest] = spec.slice(2).split('/')

    if (layer === 'shared' && target !== 'shared') fail('shared/ no puede depender de features/, layout/ ni app/')
    if (layer === 'layout' && (target === 'features' || target === 'app')) fail('layout/ solo puede depender de shared/')
    if (layer === 'features') {
      if (target === 'app' || target === 'layout') fail('una feature solo puede depender de shared/ y de sí misma')
      if (target === 'features' && targetFeature !== feature) fail(`la feature "${feature}" no puede importar de la feature "${targetFeature}"`)
    }
    if ((layer === 'app' || layer === 'env.d.ts') && target === 'features' && rest.length && !/\.i18n$/.test(rest.at(-1))) {
      fail('app/ importa features solo por su index.ts (o su *.i18n.ts)')
    }
  }
}

if (errors.length) {
  console.error(`✗ Arquitectura: ${errors.length} problema(s)\n  ` + errors.join('\n  '))
  process.exit(1)
}
console.log(`✓ Arquitectura OK (${files.length} archivos)`)
