/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { defineConfig, loadEnv } from 'vite'

const rootDir = dirname(fileURLToPath(import.meta.url))

const packageJson = JSON.parse(
  readFileSync(resolve(rootDir, 'package.json'), 'utf-8'),
) as { version: string }

function formatReleaseDate(override?: string): string {
  if (override && override.trim()) {
    return override.trim()
  }

  return new Intl.DateTimeFormat('en-US', {
    timeZone: 'America/Jamaica',
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  }).format(new Date())
}

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, process.cwd(), '')
  const releaseDate = formatReleaseDate(env.VITE_RELEASE_DATE)

  return {
    plugins: [react(), tailwindcss()],
    define: {
      __APP_VERSION__: JSON.stringify(packageJson.version),
      __RELEASE_DATE__: JSON.stringify(releaseDate),
    },
    ssr: {
      noExternal: [],
    },
    build: {
      cssCodeSplit: true,
    },
    test: {
      environment: 'node',
      include: ['src/**/*.{test,spec}.{ts,tsx}'],
    },
  }
})
