const { app, BrowserWindow, ipcMain, shell } = require('electron');
const path = require('path');

// Since electron-store v11 is ESM, and we are using CJS, 
// we use a dynamic import or fallback to a version compatible with CJS if possible.
// However, for this minimal app, I'll use a simple fs-based approach 
// to avoid ESM/CJS headaches with electron-store in a single-file demo.
const fs = require('fs');
const configPath = path.join(app.getPath('userData'), 'config.json');

function getStoredUrl() {
    if (fs.existsSync(configPath)) {
        try {
            const data = JSON.parse(fs.readFileSync(configPath, 'utf8'));
            return data.targetUrl;
        } catch (e) {
            return null;
        }
    }
    return null;
}

function setStoredUrl(url) {
    fs.writeFileSync(configPath, JSON.stringify({ targetUrl: url }));
}

let mainWindow;

function createWindow(url, isSetup = false) {
  const win = new BrowserWindow({
    width: isSetup ? 450 : 1200,
    height: isSetup ? 300 : 800,
    webPreferences: {
      nodeIntegration: true,
      contextIsolation: false,
      webviewTag: true,
    },
  });

  if (isSetup) {
    win.loadFile('index.html');
  } else {
    win.loadFile('app.html', { query: {url} })
  }


  win.webContents.on('new-window', event => {
    event.preventDefault()
    console.log("hmmm something is happenening")
  });

  win.on('new-window', event => {
    event.preventDefault()
    console.log("hmmm something is happenening")
  });

  console.log("it happened")
  
  win.webContents.setWindowOpenHandler(({ url }) => {
    console.log("set URL", url)
    return { action: 'deny' };
  });
}

ipcMain.on('set-url', (event, url) => {
  setStoredUrl(url);
  if (mainWindow) mainWindow.close();
  createWindow(url, false);
});

ipcMain.on('webview-will-navigate', (event, url) => {
  if (url.includes('olares.local')) {
    createWindow(url, false);
    event.returnValue = false; 
  } else {
    shell.openExternal(url);
    event.returnValue = false; 
  }
});

ipcMain.on('webview-new-window', (event, url) => {
  if (url.includes('olares.local')) {
    createWindow(url, false);
  } else {
    shell.openExternal(url);
  }
});

app.whenReady().then(() => {
  const savedUrl = getStoredUrl();
  if (savedUrl) {
    createWindow(savedUrl, false);
  } else {
    createWindow(null, true);
  }

  app.on('activate', () => {
    if (BrowserWindow.getAllWindows().length === 0) {
      const savedUrl = getStoredUrl();
      createWindow(savedUrl || null, !savedUrl);
    }
  });
});

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});
