import rolldownBabel from '@rolldown/plugin-babel'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import type { PluginOption } from 'vite'

export const plugins: PluginOption[] = [
  react(),
  rolldownBabel({
    presets: [reactCompilerPreset()]
  }),
  tailwindcss()
]