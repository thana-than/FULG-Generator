const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');

app.commandLine.appendSwitch('disable-backgrounding-occluded-windows', 'true');
app.commandLine.appendSwitch('enable-webgl');

function createWindow() {
    const home = `file://${path.join(__dirname, 'index.html')}`;

    const win = new BrowserWindow({
        width: 773,
        height: 1080,
        transparent: true,
        frame: false,
        resizable: true,
        hasShadow: false,
        minimizable: false,
        webPreferences: {
            contextIsolation: false,
            nodeIntegration: false,
            backgroundThrottling: false,
            preload: path.join(__dirname, 'electronPreload.js'),
            // devTools: false
        }
    });

    win.loadURL(home);

    const captureTwitchToken = (event, newUrl) => {
        if (!newUrl.includes('access_token'))
            return;

        event.preventDefault();

        const token = new URLSearchParams(new URL(newUrl).hash.substring(1)).get('access_token');
        if (token) {
            const url = new URL(home);
            url.searchParams.set("access_token", token);
            win.loadURL(url.toString());
        }
    };

    win.webContents.on('will-navigate', captureTwitchToken);
    win.webContents.on('will-redirect', captureTwitchToken);

    win.on('minimize', (event) => {
        event.preventDefault();
        setTimeout(() => {
            win.restore();  //* Bring it back
        }, 10);
    });

    return win;
}

function setUpUpdates(win) {
    let readyVersion = null;
    ipcMain.handle('update:get-ready-version', () => readyVersion);

    if (!app.isPackaged)
        return;

    const { autoUpdater } = require('electron-updater');

    autoUpdater.on('update-downloaded', (info) => {
        readyVersion = info.version;
        win.webContents.send('update:ready', readyVersion);
    });

    autoUpdater.on('error', (error) => console.error('Update failed:', error));

    ipcMain.on('update:install', () => autoUpdater.quitAndInstall());

    autoUpdater.checkForUpdates();
}

app.whenReady().then(() => setUpUpdates(createWindow()));
