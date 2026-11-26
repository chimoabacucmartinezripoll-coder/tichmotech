const { app, BrowserWindow } = require('electron')
const path = require('node:path')

app.setName('TichmoTech')

function createWindow () {
  const mainWindow = new BrowserWindow({
    width: 1200,
    height: 800,
    title: 'TichmoTech',
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      webviewTag: true
    }
  })

  mainWindow.on('page-title-updated', e => e.preventDefault())
  mainWindow.loadFile('index.html')
}

app.whenReady().then(() => {
  createWindow()

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) createWindow()
  })
})

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit()
})
