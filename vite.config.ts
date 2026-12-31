import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
    // the repository name, because GitHub Pages serves the site from a sub-folder
    base: '/kesem-shokolad/',
    plugins: [react()],
})
