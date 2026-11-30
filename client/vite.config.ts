import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
<<<<<<< HEAD
=======
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
>>>>>>> 7c3f9f23cfeb309e22ba5180b2944157bbf8f5ff
  plugins: [react()],
})
