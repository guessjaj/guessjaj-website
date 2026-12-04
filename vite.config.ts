import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// Custom domain guessjaj.com is served from the site root.
// Keep base as '/'. Do not set it to the repository name.
export default defineConfig({
  base: '/',
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [react()],
})
