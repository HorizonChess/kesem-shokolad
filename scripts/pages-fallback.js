// GitHub Pages has no server routing: give every route its own copy of index.html
import { copyFileSync, mkdirSync } from 'node:fs'

mkdirSync('dist/דף-תודה', { recursive: true })
copyFileSync('dist/index.html', 'dist/דף-תודה/index.html')
copyFileSync('dist/index.html', 'dist/404.html')
