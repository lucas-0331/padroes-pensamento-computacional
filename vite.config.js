import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import catalogoPadroes from './scripts/catalogo-vite.mjs'

export default defineConfig({ base: './', plugins: [catalogoPadroes(), vue()] })
