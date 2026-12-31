// Collects what goes online in online/: the game at / and the Android download at /app.
import { cpSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs'

process.chdir(new URL('..', import.meta.url).pathname.replace(/^\/(?=[A-Z]:)/i, ''))
mkdirSync('online', { recursive: true })
// .vercel remembers which Vercel project the folder belongs to.
for (const name of readdirSync('online')) if (name !== '.vercel') rmSync(`online/${name}`, { recursive: true })

cpSync('dist', 'online', { recursive: true })
mkdirSync('online/app')
cpSync('scripts/app-page.html', 'online/app/index.html')
cpSync('android/app/src/main/res/drawable-nodpi/bunny.png', 'online/app/bunny.png')
cpSync('tiny-garden.apk', 'online/app/tiny-garden.apk')
writeFileSync('online/vercel.json', JSON.stringify({
  headers: [
    { source: '/assets/(.*)', headers: [{ key: 'Cache-Control', value: 'public, max-age=31536000, immutable' }] },
    { source: '/app/tiny-garden.apk', headers: [{ key: 'Content-Type', value: 'application/vnd.android.package-archive' }] },
  ],
}, null, 2))
