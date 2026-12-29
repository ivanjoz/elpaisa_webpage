// Verifica el sitio generado en out/ antes de publicarlo:
//   1. Existen las páginas principales.
//   2. Existen todos los archivos locales (imágenes, css, js) que usa el HTML.
//   3. La página de la carta muestra todas las imágenes de public/carta.
//
// Uso: npm run build && npm run check

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const out = fileURLToPath(new URL('../out', import.meta.url))
const pages = ['index.html', 'carta.html', '404.html']
const errors = []

for (const page of pages) {
  const file = path.join(out, page)
  if (!fs.existsSync(file)) {
    errors.push(`Falta la página out/${page}`)
    continue
  }

  const html = fs.readFileSync(file, 'utf8')
  const refs = [
    ...html.matchAll(/\s(?:src|href|srcset)="([^"]+)"/gi),
    // El ")" final es opcional: los navegadores aceptan url(...) sin cerrar.
    ...html.matchAll(/url\(([^)"]+)/gi),
  ].map((match) => match[1].replace(/&#x27;|&quot;|'/g, ''))

  for (const ref of new Set(refs)) {
    // Ignora enlaces externos, data:, anclas y enlaces a páginas (sin extensión).
    if (/^([a-z][a-z0-9+.-]*:|\/\/|#|%23)/i.test(ref)) continue
    const pathname = decodeURIComponent(ref.split(/[?#]/)[0])
    if (!path.extname(pathname)) continue
    if (!fs.existsSync(path.join(out, pathname))) {
      errors.push(`${page} usa un archivo que no existe: ${ref}`)
    }
  }

  if (page === 'carta.html') {
    for (const image of fs.readdirSync(path.join(out, 'carta'))) {
      if (image.endsWith('.avif') && !html.includes(`/carta/${image}"`)) {
        errors.push(`La carta no muestra ${image}: revisar la cantidad de páginas en pages/carta.tsx`)
      }
    }
  }
}

if (errors.length > 0) {
  console.error(`El sitio generado tiene ${errors.length} error(es):`)
  for (const error of errors) console.error(`  - ${error}`)
  process.exit(1)
}

console.log(`Sitio verificado: ${pages.join(', ')}`)
