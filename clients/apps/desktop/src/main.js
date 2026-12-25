const { app, BrowserWindow, shell } = require('electron')
const path = require('node:path')
const fs = require('node:fs')

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return

  const content = fs.readFileSync(filePath, 'utf8')
  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim()
    if (!line || line.startsWith('#')) continue

    const match = line.match(/^([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/)
    if (!match) continue

    const key = match[1]
    let value = match[2] ?? ''

    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1)
    }

    if (process.env[key] === undefined) {
      process.env[key] = value
    }
  }
}

function resolveAppUrl() {
  const explicit = process.env.APP_URL || process.env.WEB_URL || process.env.NEXT_PUBLIC_APP_URL
  if (explicit) return explicit

  const port = process.env.PORT || '3000'
  return `http://localhost:${port}`
}

function createWindow() {
  const win = new BrowserWindow({
    width: 1280,
    height: 800,
    minWidth: 960,
    minHeight: 640,
    autoHideMenuBar: true,
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
    },
  })

  const appUrl = resolveAppUrl()
  console.log(`[desktop] loading ${appUrl}`)
  win.loadURL(appUrl)

  win.webContents.on('did-finish-load', () => {
    console.log(`[desktop] loaded ${win.webContents.getURL()}`)
  })

  win.webContents.setWindowOpenHandler(({ url }) => {
    if (url.startsWith('http:') || url.startsWith('https:')) {
      shell.openExternal(url)
    }
    return { action: 'deny' }
  })

  win.webContents.on('did-fail-load', (_event, errorCode, errorDescription, validatedURL) => {
    const message = `
      <html>
        <body style="font-family: -apple-system, system-ui, sans-serif; padding: 24px; line-height: 1.5;">
          <h2>Failed to load app</h2>
          <p><strong>URL:</strong> ${validatedURL}</p>
          <p><strong>Error:</strong> ${errorDescription} (${errorCode})</p>
          <p>Make sure the web app is running, or update <code>apps/desktop/.env</code>.</p>
        </body>
      </html>
    `
    win.loadURL(`data:text/html;charset=utf-8,${encodeURIComponent(message)}`)
  })
}

app.whenReady().then(() => {
  const envPaths = []
  if (app.isPackaged && process.resourcesPath) {
    envPaths.push(path.join(process.resourcesPath, '.env'))
  }
  envPaths.push(path.join(__dirname, '..', '.env'))

  for (const envPath of envPaths) {
    loadEnvFile(envPath)
  }

  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
