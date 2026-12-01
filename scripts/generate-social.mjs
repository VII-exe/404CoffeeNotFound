// Renders the Open Graph image and the Apple touch icon with headless Chrome/Edge.
// Usage: npm run social   (set CHROME_PATH if the browser is not in a common location)
import { spawnSync } from 'node:child_process'
import { existsSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')

const candidates = [
  process.env.CHROME_PATH,
  'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
  '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
  '/usr/bin/google-chrome',
  '/usr/bin/chromium',
  '/usr/bin/chromium-browser',
].filter(Boolean)

const browser = candidates.find((path) => existsSync(path))
if (!browser) {
  console.error('No Chrome, Chromium or Edge found. Set CHROME_PATH and try again.')
  process.exit(1)
}

function render(page, output, width, height) {
  const result = spawnSync(
    browser,
    [
      '--headless=new',
      '--disable-gpu',
      '--hide-scrollbars',
      '--force-device-scale-factor=1',
      '--virtual-time-budget=6000',
      '--allow-file-access-from-files',
      `--screenshot=${join(root, output)}`,
      `--window-size=${width},${height}`,
      pathToFileURL(join(root, page)).href,
    ],
    { stdio: 'inherit' },
  )
  if (result.status !== 0) process.exit(result.status ?? 1)
}

render('scripts/social/og.html', 'public/og-image.png', 1200, 630)
render('scripts/social/apple-icon.html', 'public/apple-touch-icon.png', 180, 180)
