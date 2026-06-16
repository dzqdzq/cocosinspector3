"use strict";
const {
  dialog,
  Extension,
  shell,
  BrowserWindow,
  app,
  ipcMain,
  Menu,
  Tray,
  nativeImage,
  MenuItem,
  clipboard,
  webContents,
  session,
  Session,
} = require("electron");
const path = require("path");
const pcs = require("process");
const os = require("os");
const { name, version } = require("./package.json");
const fs = require("fs");
let eq3_8_0 = Editor.App.version == "3.8.0";
let bigThan3_8_0 =
  Editor.App.version.localeCompare("3.8.0", undefined, {
    numeric: true,
  }) >= 0;
let bigThan3_8_4 =
  Editor.App.version.localeCompare("3.8.4", undefined, {
    numeric: true,
  }) >= 0;
let bigThan3_8_5 =
  Editor.App.version.localeCompare("3.8.5", undefined, {
    numeric: true,
  }) >= 0;
let bigThan3_8_6 =
  Editor.App.version.localeCompare("3.8.6", undefined, {
    numeric: true,
  }) >= 0;
let bigThan3_5_1 =
  Editor.App.version.localeCompare("3.5.1", undefined, {
    numeric: true,
  }) >= 0;
const remoteMainPath = path.join(
  Editor.App.path,
  "node_modules/@electron/remote/main",
);
const remote = bigThan3_8_5
  ? require(remoteMainPath)
  : require("electron/remote");
if (bigThan3_8_5) {
  try {
    remote.initialize();
  } catch (err) {}
}
let ext;
const extensionPath = path.join(__dirname, "chrome-extension");
async function loadExt() {
  if (!bigThan3_8_5) {
    fs.copyFileSync(
      path.join(extensionPath, "manifestv2.json"),
      path.join(extensionPath, "manifest.json"),
    );
  }
  const chromeSession = session.defaultSession;
  if (chromeSession?.getAllExtensions().length > 0) {
    console.log("插件已存在");
    return;
  }
  ext = await chromeSession.loadExtension(extensionPath, {
    allowFileAccess: true,
  });
}
async function unloadExt() {
  const chromeSession = session.defaultSession;
  if (ext) {
    chromeSession.removeExtension(ext.id);
    ext = null;
  }
}
const folder = "";
const dts = true;
let win;
let tray = null;
let mode = 0;
let unloaded = false;
let _configPath = path.join(__dirname, "config.json");
let __parentConfig = path.join(__dirname, "../cocos-inspector-config.json");
function readConfig() {
  let configText = "";
  if (fs.existsSync(__parentConfig)) {
    configText = fs.readFileSync(__parentConfig, {
      encoding: "utf8",
    });
  } else {
    configText = fs.readFileSync(_configPath, {
      encoding: "utf8",
    });
  }
  return JSON.parse(configText);
}
let config = readConfig();
let disableWebSec = Boolean(config.disableWebSec);
let dw = 0;
let dh = 0;
function changeDWH() {
  dw = config.simpleMode
    ? config.isPortrait
      ? config.size[0]
      : config.size[1]
    : 878;
  dh = config.simpleMode
    ? (config.isPortrait ? config.size[1] : config.size[0]) + 51
    : 600;
}
changeDWH();
module.exports = {
  async load() {
    ipcMain.on(`${name}:openAssetManager`, openAssetManager);
    ipcMain.on(`${name}:openTS`, openTS);
    ipcMain.on(`${name}:fetchIcon`, fetchIcon);
    ipcMain.on(`${name}:savePrefab`, savePrefab);
    ipcMain.on(`${name}:saveError`, saveError);
    ipcMain.on(`${name}:focusNode`, focusNode);
    ipcMain.on(`${name}:focusAsset`, focusAsset);
    await loadExt();
  },
  unload() {
    unloaded = true;
    ipcMain.removeAllListeners(`${name}:openAssetManager`);
    ipcMain.removeAllListeners(`${name}:openTS`);
    ipcMain.removeAllListeners(`${name}:fetchIcon`);
    ipcMain.removeAllListeners(`${name}:savePrefab`);
    ipcMain.removeAllListeners(`${name}:saveError`);
    ipcMain.removeAllListeners(`${name}:focusNode`);
    ipcMain.removeAllListeners(`${name}:focusAsset`);
    unloadExt();
  },
  methods: {
    previewMode() {
      if (unloaded) {
        return;
      }
      tryShowWindow(0);
    },
    buildMobileMode() {
      if (unloaded) {
        return;
      }
      tryShowWindow(1);
    },
    buildDesktopMode() {
      if (unloaded) {
        return;
      }
      tryShowWindow(3);
    },
    openCustomPage() {
      if (unloaded) {
        return;
      }
      tryShowWindow(2);
    },
    refresh() {
      win?.webContents?.executeJavaScript("v?.refresh()");
    },
  },
};
let lastErrors = [];
function saveError(_event, error) {
  lastErrors.push(error);
  if (lastErrors.length > 3) {
    lastErrors.splice(0, 1);
  }
}
async function fetchIcon(_event, assetKey, iconArgs) {
  let iconData = await Editor.Message.request(
    "scene",
    "execute-scene-script",
    {
      name,
      method: "fetch-icon",
      args: [assetKey, iconArgs],
    },
  );
  win?.webContents?.executeJavaScript(
    `v.\$set(v.iconMap, "${assetKey}",\`${iconData}\`)`,
  );
}
async function openAssetManager() {
  let assetsManagerPath = Editor.Package.getPath("assets-manager");
  if (!assetsManagerPath) {
    let choice = dialog.showMessageBoxSync({
      message: "[资源管理]扩展不存在，是否去Cocos商店下载?",
      buttons: ["取消", "前往CocosStore"],
      cancelId: 0,
      defaultId: 1,
    });
    if (choice == 0) {
      return;
    } else {
      shell.openExternal("https://store.cocos.com/app/detail/6487");
    }
  } else {
    let processId =
      await win.webContents.executeJavaScript("wc.getProcessId()");
    Editor.Message.request("assets-manager", "open", processId);
  }
}
function openTS(_event, uuid) {
  try {
    let decompressedUuid = Editor.Utils.UUID.decompressUUID(uuid);
    Editor.Message.request("asset-db", "open-asset", decompressedUuid);
  } catch (err) {
    console.error(err);
  }
}
function savePrefab(_event, prefabChanges) {
  Editor.Message.request("scene", "execute-scene-script", {
    name,
    method: "save-prefab-from-changes",
    args: [prefabChanges],
  });
}
function focusNode(_event, nodeUuid) {
  let selectedNodes = Editor.Selection.getSelected("node");
  Editor.Selection.unselect("node", selectedNodes);
  Editor.Selection.select("node", nodeUuid);
}
function focusAsset(_event, assetUuid) {
  if (!Editor.Utils.UUID.isUUID(assetUuid)) {
    assetUuid = `db://internal/default_materials/${assetUuid}.mtl`;
  }
  Editor.Message.broadcast("ui-kit:touch-asset", assetUuid);
  let selectedAssets = Editor.Selection.getSelected("asset");
  Editor.Selection.unselect("asset", selectedAssets);
  Editor.Selection.select("asset", assetUuid);
}
async function showWindow() {
  let preloads = session.defaultSession.getPreloads();
  session.defaultSession.setPreloads([]);
  if (win) {
    win.show();
    win.webContents.executeJavaScript(`v.switchMode(${mode})`);
    return;
  }
  win = new BrowserWindow({
    width: dw,
    height: dh,
    title: `Cocos Inspector v${version}`,
    backgroundColor: "#2e2c29",
    autoHideMenuBar: true,
    webPreferences: {
      useContentSize: true,
      enablePreferredSizeMode: false,
      preferredSizeMode: false,
      webviewTag: true,
      nodeIntegration: true,
      nodeIntegrationInSubFrames: true,
      enableRemoteModule: true,
      sandbox: false,
      devTools: dts,
      contextIsolation: false,
      webSecurity: !disableWebSec,
      resizable: !config.simpleMode,
      minimizable: !config.simpleMode,
      maximizable: !config.simpleMode,
      partition: "persist:app",
      preload: path.join(__dirname, `${folder}mainPreload.js`),
    },
  });
  if (bigThan3_8_5) {
    remote.enable(win.webContents);
  }
  try {
    win.setMenu(null);
    win.setMenuBarVisibility(false);
    win.setMenuBarVisibility = win.setMenu = (_menu) => {};
  } catch (err) {}
  win.on("resize", () => {
    try {
      win.webContents
        .executeJavaScript("setting.configDataForMain")
        .then((configData) => {
          if (configData) {
            config = configData;
          }
          changeDWH();
          if (config.simpleMode && win.webContents) {
            let contentSize = win.getContentSize();
            if (dw != contentSize[0] || dh != contentSize[1]) {
              win.setContentSize(dw, dh);
              if (dts) {
                console.warn("fixed content size");
              }
            }
          }
        });
    } catch (err) {
      console.error(err);
    }
  });
  win.on("ready-to-show", () => {
    setTimeout(() => {
      session.defaultSession.setPreloads(preloads);
    }, 3000);
    if (!bigThan3_8_0) {
      let fontFaceCss = `
      @font-face {
          font-family: 'editor-icon';
          src: url('${Editor.App.path}/node_modules/@editor/creator/dist/ui-kit/renderer/components/icon/iconfont.woff') format('woff');
      }
      `.replaceAll("\x0a", "");
      win.webContents.executeJavaScript(
        `if(!window["st"]){let st = document.createElement("style");st.innerText="${fontFaceCss}";document.head.append(st);window["st"] = st;};1;`,
      );
    } else {
      let assetIconCss =
        "\n      .asset-icon::before {\n          content: unset;\n      }\n      ".replaceAll(
          "\x0a",
          "",
        );
      win.webContents.executeJavaScript(
        `v.eq3_8_0=${eq3_8_0};v.bigThan3_8_0 = true;if(!window["st"]){var st = document.createElement("style");st.innerText="${assetIconCss}";document.head.append(st);window["st"] = st;};1;`,
      );
    }
    if (bigThan3_5_1) {
      win.webContents.executeJavaScript("v.bigThan3_5_1=true;1;");
    }
    win.show();
  });
  win.on("closed", () => {
    win.removeAllListeners();
    win.destroy();
    win = null;
    if (tray) {
      tray.destroy();
    }
    tray = null;
  });
  let htmlFile = `${folder}index_low_electron.html`;
  if (Number(process.versions.electron.split(".")[0]) >= 5) {
    htmlFile = `${folder}index.html`;
  }
  let port = await Editor.Message.request("server", "query-port");
  let indexUrl = path.join(
    __dirname,
    `${htmlFile}?port=${port}&mode=${mode}`,
  );
  let queryParams = {
    appPath: Editor.App.path,
    bigThan3_8_0,
    bigThan3_8_5,
    bigThan3_5_1,
    bigThan3_8_4,
  };
  for (let key in queryParams) {
    indexUrl += `&${key}=${queryParams[key]}`;
  }
  win.loadURL(`file://${indexUrl}`);
}
function tryShowWindow(windowMode) {
  try {
    let trayIcon = nativeImage.createFromPath(
      path.join(__dirname, "./static/icon.png"),
    );
    trayIcon = trayIcon.resize({
      width: 16,
      height: 16,
    });
    if (tray) {
      tray.setImage(trayIcon);
    }
    if (!tray) {
      tray = new Tray(trayIcon);
      tray.on("click", () => {
        win.show();
      });
      let contextMenu = new Menu();
      contextMenu.append(
        new MenuItem({
          label: "复制最近错误",
          click() {
            clipboard.writeText(lastErrors.join("\n______\n"));
          },
        }),
      );
      if (dts) {
        contextMenu.append(
          new MenuItem({
            label: "打开开发者工具",
            click() {
              if (win) {
                win.webContents.openDevTools();
              }
            },
          }),
        );
      }
      tray.setContextMenu(contextMenu);
    } else {
      if (dts) {
        console.warn("has tray already!");
      }
    }
  } catch (err) {
    if (dts) {
      console.error(err);
    }
  }
  mode = windowMode;
  try {
    showWindow();
  } catch (err) {
    console.error(err);
  }
}
