const { app, BrowserWindow, ipcMain, shell, Menu, nativeImage, Tray } = require('electron');
const path = require('path');

const fs = require('fs');
const configPath = path.join(app.getPath('userData'), 'config.json');

let icon = nativeImage.createFromDataURL('data:image/png;base64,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')
icon = icon.resize({width: 24, height: 24})
let tray;
let trayListener;

function getStoredConfig() {
  if (fs.existsSync(configPath)) {
    try {
      return JSON.parse(fs.readFileSync(configPath, 'utf8'));
    } catch (e) {
      return null;
    }
  }
  return null;
}

function getStoredUrl() {
  const data = getStoredConfig()
  return data ? data.targetUrl : null;
}

function setStoredUrl(url) {
  const config = getStoredConfig() || {}
  config.targetUrl = url
  fs.writeFileSync(configPath, JSON.stringify(config));
}

function setTray() {
  const config = getStoredConfig() || {}
  config.trayEnabled = !!tray
  fs.writeFileSync(configPath, JSON.stringify(config));
}

function removeStoredFile() {
  fs.unlinkSync(configPath)
}

let mainWindow;
let loadedWindows = {}

async function createWindow(url, isSetup = false, isApp = false) {
  let win = new BrowserWindow({
    show: false,
    width: 1200,
    height: 800,
    titleBarStyle: "hidden",
    ...(process.platform !== 'darwin' ? {titleBarOverlay: true} : {}),
    title: isSetup ? 'Setup' : 'Olares Desktop',
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      webviewTag: true,
    },
  });

  console.log('Window created:', win.id, isSetup ? 'setup' : 'app', url || 'no url');

  if (isSetup) {
    await win.loadFile('index.html');
  } else {
    await win.loadFile('app.html', { query: {url, isApp} })
  }
  loadedWindows[url || "index.html"] = win
  win.on("closed", () => {
    delete loadedWindows[url]
    win = null
  })

  let isClosing = false
  win.on("close", (event) => {
    if (isClosing === false) {
      event.preventDefault()
      win.hide()
      isClosing = true
      setTimeout(() => win.close(), 120);
    }
  })

  return win;
}

ipcMain.on('set-url', async (event, url) => {
  setStoredUrl(url);
  if (mainWindow) mainWindow.close();
  await createWindow(url, false);
});

ipcMain.on('webview-loaded', (event, url) => {
  loadedWindows[url].show()
  loadedWindows[url].moveTop()
  loadedWindows[url].focus()
})

async function enableTray(){
  tray = new Tray(icon);
  tray.setToolTip('Olares Desktop')
  tray.on("click", () => {
    const savedUrl = getStoredUrl();
    const wins = BrowserWindow.getAllWindows()
    if (wins.length === 0) {
      createWindow(savedUrl, false)
    } else {
      for (let i = wins.length - 1; i >= 0; i--) {
        let win = wins[i]
        win.show()
        win.moveTop()
        win.focus()
      }
    }
  });
  trayListener = () => {
    // having this listener active will prevent the app from quitting.
  }
  app.on('window-all-closed', trayListener);
  const menu = Menu.buildFromTemplate(menuTemplate())
  Menu.setApplicationMenu(menu)
  setTray()
}

async function disableTray() {
  tray.destroy()
  app.removeListener('window-all-closed', trayListener)
  tray = undefined
  trayListener = undefined
  const menu = Menu.buildFromTemplate(menuTemplate())
  Menu.setApplicationMenu(menu)
  setTray()
}

const menuTemplate = () => [
  {
    label: "Main",
    submenu: [
      {
        label: "Logout",
        click: async () => {
          fs.rmSync(app.getPath("userData"), { recursive: true, force: true })
          app.relaunch();
          app.exit()
        }
      },
      (tray == null ? {
        label: "Enable Tray",
        click: enableTray
      }: {
        label: "Disable Tray",
        click: disableTray
      }),
      {
        label: "Quit",
        accelerator: 'CommandOrControl+Q',
        click: () => {
          if (tray) {
            tray.destroy()
            app.removeListener('window-all-closed', trayListener)
            tray = undefined
            trayListener = undefined
          }
          app.quit()
        }
      }
    ]
  },
  {role: 'fileMenu' },
  {role: 'editMenu' },
  {role: 'viewMenu' },
  {role: 'windowMenu'}
]

app.whenReady().then(async () => {
  const config = getStoredConfig()
  if (config && config.trayEnabled) {
    await enableTray()
  }

  const menu = Menu.buildFromTemplate(menuTemplate())
  Menu.setApplicationMenu(menu)

  console.log('App is ready');
  const savedUrl = getStoredUrl();
  console.log('Saved URL:', savedUrl);
  if (savedUrl) {
    console.log('Creating app window with URL:', savedUrl);
    mainWindow = await createWindow(savedUrl, false);
  } else {
    console.log('Creating setup window');
    mainWindow = await createWindow(null, true);
  }

  app.on('activate', async () => {
    console.log('App activate event');
    if (BrowserWindow.getAllWindows().length === 0) {
      const savedUrl = getStoredUrl();
      console.log('No windows, creating window. Saved URL:', savedUrl);
      mainWindow = await createWindow(savedUrl || null, !savedUrl);
    }
  });

  console.log('Main window stored:', !!mainWindow);
});

app.on('web-contents-created', (e, wc) => {
  wc.setWindowOpenHandler((handler) => {
    if (handler.url.endsWith("olares.local/")) {
      createWindow(handler.url, false, true)
      return {action: "deny"}
    }
    shell.openExternal(handler.url)
    return {action : "deny"}; // deny or allow
  });
});
