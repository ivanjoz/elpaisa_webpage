# Web de El Paisa

Código de [elpaisa.com.pe](https://elpaisa.com.pe), la web del restaurante El Paisa (Trujillo, Perú).

Es un sitio estático hecho con [Next.js 16](https://nextjs.org/docs/pages) (Pages Router), React 19 y TypeScript 7. No tiene backend ni base de datos: todo el contenido está en este repositorio. Se publica en GitHub Pages automáticamente con cada push a `main`.

## Empezar

Necesitas [Node.js](https://nodejs.org) en la versión que indica `.nvmrc` (con [nvm](https://github.com/nvm-sh/nvm): `nvm install`).

```bash
git clone git@github.com:ivanjoz/elpaisa_webpage.git
cd elpaisa_webpage
npm ci
npm run dev
```

Abre <http://localhost:3000>. Los cambios se ven al guardar.

| Comando | Qué hace |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Genera el sitio en `out/` y valida los tipos |
| `npm run check` | Verifica que a `out/` no le falten páginas, imágenes ni archivos |
| `npm start` | Sirve `out/` en local, igual que se verá publicado |
| `npm run carta` | Convierte el PDF de la carta en imágenes |

## Dónde está cada cosa

| Qué quieres cambiar | Dónde |
| --- | --- |
| Textos de la portada, servicios, locales, teléfonos, galería | `pages/index.tsx` |
| Carrusel de inicio, noticias y "Nuestros Platos" | `components/entradas.tsx` |
| Menú superior y pie de página | `components/components.tsx` |
| Página de la carta (`/carta`) | `pages/carta.tsx` |
| Título, descripción y datos para buscadores y redes | `pages/_app.tsx` |
| Estilos | `styles/` |
| Imágenes, fuentes e íconos | `public/` |

Todo lo que está en `public/` se publica tal cual: `public/images/local1.jpg` queda en `elpaisa.com.pe/images/local1.jpg`. No pongas ahí archivos que no deban ser públicos.

### Actualizar la carta

La carta se muestra como una imagen por página, generada a partir del PDF. Necesitas [Bun](https://bun.sh) y dos herramientas del sistema:

```bash
sudo dnf install poppler-utils libavif-tools   # Fedora
sudo apt install poppler-utils libavif-bin     # Ubuntu / Debian
```

1. Reemplaza el PDF que está en `carta/`. Debe quedar solo uno.
2. Ejecuta `npm run carta`. Borra las imágenes anteriores de `public/carta/` y crea las nuevas.
3. Si cambió la cantidad de páginas, actualiza `length: 12` en `pages/carta.tsx`.
4. Ejecuta `npm run build && npm run check` y revisa el resultado con `npm start` en <http://localhost:3000/carta>.

Las opciones de tamaño y calidad están al inicio de `scripts/carta-to-avif.ts`.

## Publicar cambios (deploy)

No hay que ejecutar nada a mano: al llegar un cambio a `main`, GitHub Actions compila el sitio y lo publica.

1. Crea una rama y sube tus cambios:

   ```bash
   git switch -c mi-cambio
   git add .
   git commit -m "Actualiza teléfonos de los locales"
   git push -u origin mi-cambio
   ```

2. Abre un pull request hacia `main`. El CI compila y verifica el sitio, sin publicarlo.
3. Si el check pasa, haz merge. Eso inicia la publicación.
4. Sigue el avance en la pestaña [Actions](https://github.com/ivanjoz/elpaisa_webpage/actions) y revisa <https://elpaisa.com.pe>. Si ves la versión anterior, recarga con `Ctrl+Shift+R`.

También puedes hacer push directo a `main`; se publica igual, pero sin la verificación previa. Para volver a publicar sin cambios, usa **Actions → CI/CD → Run workflow**.

### Si algo sale mal

- **El workflow falla:** el sitio publicado no cambia. Abre la ejecución en Actions y mira el paso en rojo; con `npm ci && npm run build && npm run check` puedes reproducirlo en local.
- **Se publicó un error:** revierte el commit y haz push. Se publicará la versión anterior.

  ```bash
  git revert <commit>      # si es un merge: git revert -m 1 <commit>
  git push
  ```

### Cómo funciona el CI/CD

Está definido en `.github/workflows/deploy.yml` y tiene dos jobs:

1. **Compilar y verificar:** `npm ci`, `npm run build` y `npm run check`. Corre en los pull requests y en `main`.
2. **Publicar en GitHub Pages:** sube `out/` a Pages. Corre solo en `main` y solo si el anterior pasó.

No usa secretos ni claves. `out/` no se guarda en git.

### Configuración en GitHub y dominio

Ya está hecha; sirve de referencia si hay que rehacerla:

- **Settings → Pages → Source:** `GitHub Actions`.
- **Settings → Pages → Custom domain:** `elpaisa.com.pe`, con **Enforce HTTPS** activado. El dominio se configura solo aquí; no hace falta un archivo `CNAME`.
- **DNS (en Cloudflare):** `elpaisa.com.pe` apunta a las [IP de GitHub Pages](https://docs.github.com/es/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site) y `www` es un `CNAME` a `ivanjoz.github.io`.

Para mantener el proyecto necesitas permiso de escritura en el repositorio. Cambiar la configuración de Pages requiere ser administrador, y cambiar el DNS, acceso a la cuenta de Cloudflare.

## Pendientes conocidos

- Los formularios de contacto y de reservas son solo visuales: no envían nada.

## Licencia

[GPL v3](LICENSE)
