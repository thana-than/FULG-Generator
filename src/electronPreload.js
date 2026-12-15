const { ipcRenderer } = require('electron');

window.appUpdates = {
    getReadyVersion: () => ipcRenderer.invoke('update:get-ready-version'),
    onReady: (callback) => {
        const listener = (_event, version) => callback(version);
        ipcRenderer.on('update:ready', listener);
        return () => ipcRenderer.removeListener('update:ready', listener);
    },
    install: () => ipcRenderer.send('update:install')
};
