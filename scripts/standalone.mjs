// Build from Vite's output and embed all assets so the game can also be opened via file://.
import { readFileSync, writeFileSync } from 'node:fs'
const read = (file) => readFileSync('dist/' + file, 'utf8')
const base64 = (file, type) => 'data:' + type + ';base64,' + readFileSync('dist/' + file).toString('base64')
let html = read('index.html')
const js = read(html.match(/<script[^>]+src="\.\/(.*?)"/)[1])
const css = read(html.match(/<link rel="stylesheet"[^>]+href="\.\/(.*?)"/)[1])
  .replaceAll('../title.otf', base64('title.otf', 'font/otf'))
  .replace(/\.\.\/(art\/\w+\.webp)/g, (_, file) => base64(file, 'image/webp'))
const art = Object.fromEntries(
  ['school', 'crossing', 'station', 'store', 'river', 'books', 'witch', 'bridge', 'map'].map((name) => [
    name,
    base64('art/' + name + '.webp', 'image/webp'),
  ]),
)
const licenses = ['OFL.txt', 'lucide-license.txt'].map(read).join('\n').replaceAll('--', '—')
html = html
  .replace(/<link rel="preload".*?>/, '')
  .replace(/<link rel="stylesheet".*?>/, () => '<style>' + css + '</style>')
  .replace(/<script type="module".*?<\/script>/, '')
  .replace(
    '</body>',
    () => `<!-- ${licenses} -->
<script type="module">
window.gameArt = ${JSON.stringify(art)};
${js}
</script></body>`,
  )
writeFileSync('dist/Tokyo-Blues.html', html)
