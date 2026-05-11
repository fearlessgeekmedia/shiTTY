import { app, BrowserWindow, ipcMain } from 'electron'
import path from 'node:path'
import os from 'node:os'
import * as pty from 'node-pty'

// The built directory structure
//
// ├─┬─┬ dist
// │ │ └── index.html
// │ ├── dist-electron
// │ │ ├── main
// │ │ │ └── index.js
// │ │ └── preload
// │ │   └── index.js
//
process.env.DIST = path.join(__dirname, '../..')
process.env.PUBLIC = app.isPackaged ? process.env.DIST : path.join(process.env.DIST, '../public')

let win: BrowserWindow | null

function createWindow() {
  win = new BrowserWindow({
    width: 800,
    height: 600,
    webPreferences: {
      preload: path.join(__dirname, '../preload/index.js'),
      nodeIntegration: false,
      contextIsolation: true,
      webSecurity: false, // Allow loading local resources for the prototype
    },
    backgroundColor: '#000000',
  })

  if (process.env.VITE_DEV_SERVER_URL) {
    win.loadURL(process.env.VITE_DEV_SERVER_URL)
  } else {
    // Correctly resolve the path relative to the executable for the packaged app
    const indexPath = path.join(__dirname, '../../dist/index.html')
    win.loadFile(indexPath)
  }
}

app.on('window-all-closed', () => {
  app.quit()
  win = null
})

app.whenReady().then(() => {
  createWindow()

  const shell = os.platform() === 'win32' ? 'powershell.exe' : process.env.SHELL || 'bash'
  console.log('Spawning shell:', shell)
  
  try {
    const ptyProcess = pty.spawn(shell, [], {
      name: 'xterm-color',
      cols: 80,
      rows: 24,
      cwd: process.env.HOME,
      env: process.env as any
    })

    console.log('PTY Process spawned with PID:', ptyProcess.pid)

    ptyProcess.onData((data) => {
      win?.webContents.send('terminal-data', data)
    })

    ipcMain.on('terminal-input', (event, data) => {
      ptyProcess.write(data)
    })

    ipcMain.on('terminal-resize', (event, { cols, rows }) => {
      ptyProcess.resize(cols, rows)
    })
  } catch (err) {
    console.error('Failed to spawn PTY:', err)
  }
})
