import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
  // The devtools badge in the page corner is off; set to { apply: 'serve' } to bring it back.
  devtools: false,
  plugins: [
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],
})
