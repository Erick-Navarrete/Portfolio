  import { defineConfig } from 'vite'
  import react from '@vitejs/plugin-react'

  // Use /Portfolio/ base only when deploying to GitHub Pages
  // Otherwise default to / (for InfinityFree & other hosts)
  const base = process.env.GITHUB_PAGES ? '/Portfolio/' : '/'

  // https://vite.dev/config/
  export default defineConfig({
    base,
    plugins: [react()],
  })
