/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',
  reactStrictMode: true,
  images: {
    unoptimized: true
  },
  turbopack: {
    // Los .svg se importan como texto; parseSVG() los convierte en data URI.
    rules: {
      '*.svg': { type: 'raw' },
    },
  },
  // Evita que "next dev" genere un AGENTS.md en el repositorio.
  agentRules: false,
  experimental: {
    agentUpgrade: false,
    // Necesario para validar los tipos con TypeScript 7.
    useTypeScriptCli: true,
  },
}

export default nextConfig
