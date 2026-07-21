const {
    app,
    BrowserWindow
} = require("electron");

function createWindow() {
    const window = new BrowserWindow({
        width: 800,
        height: 600,
        show: false
    });

    window.webContents.on("did-finish-load", () => {
        window.show();
        window.focus();
    });

    window.loadFile("dist/index.html");
}

app.whenReady().then(() => {
    createWindow();

    app.on("activate", () => {
        if (BrowserWindow.getAllWindows().length === 0) {
            createWindow();
        }
    });
});

app.on("window-all-closed", function () {
    if (process.platform !== "darwin") {
        app.quit();
    }
});
