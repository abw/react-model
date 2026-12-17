import react            from '@vitejs/plugin-react'
import mdx              from '@mdx-js/rollup'
import define           from  './vite.defs.js'
import svgr             from 'vite-plugin-svgr'
import rehypeCodeProps  from 'rehype-mdx-code-props'
import { resolveAliases } from './web/lib/aliases.js'
import { defineConfig } from 'vite'

const resolve = await resolveAliases()

export default defineConfig({
  resolve,
  plugins: [
    {
      enforce: 'pre',
      ...mdx({
        rehypePlugins: [rehypeCodeProps],
        providerImportSource: '@mdx-js/react'
      })
    },
    react({
      include: /\.(jsx|js|mdx|md|tsx|ts)$/
    }),
    svgr(),
  ],
  root: 'web',
  base: '/react-model/',
  envDir: '../',
  define,
  build: {
    emptyOutDir: true,
    outDir: '../docs',
    chunkSizeWarningLimit: 1800
  }
})

