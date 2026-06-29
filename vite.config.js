import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Public marketing site for Reliant Operations Group.
// Standalone project — unrelated to the private Command Center app.
export default defineConfig({
  plugins: [react()],
})
