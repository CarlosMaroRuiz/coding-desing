import { defineConfig } from 'vite'
import { plugins } from '../desing_sys/vite/pluggins.ts'
import { resolve as resolveConfig } from '../desing_sys/vite/resolve.ts'
// https://vite.dev/config/
export default defineConfig({
  plugins,
  resolve: resolveConfig
})