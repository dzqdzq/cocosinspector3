let fs = require('fs');
let path = require('path');
let pcs = require('process');
let os = require('os');
let { remote, ipcRenderer } = require('electron');
const { name, version } = require('./package.json');
let a = location.search.slice(1).split('&');
const appPath = a[2].split('=')[1];
const bigThan3_8_5 = a[4].split('=')[1] == 'true';
if (!remote) {
  remote = require(path.join(decodeURIComponent(appPath), 'node_modules/@electron/remote'));
}
var str = fs.readFileSync(path.join(__dirname, 'aa.js'), {
  encoding: 'utf-8',
});
let dwStr = fs.readFileSync(path.join(__dirname, 'dwPreload.js'), {
  encoding: 'utf-8',
});
var wv;
var dwv;
const highElectron = process.versions.electron.split('.')[0] >= 5;
window.addEventListener(
  'error',
  (event) => {
    let tmp = [event.message, event.filename, `${event.lineno}:${event.colno}`];
    ipcRenderer.send(`${name}:saveError`, tmp.join('\x0a'));
  },
  true
);
window.addEventListener(
  'unhandledrejection',
  (rejectionEvent) => {
    ipcRenderer.send(`${name}:saveError`, rejectionEvent.reason);
  },
  true
);
let isWindows = os.type().includes('Windows');
let setting = new Vue({
  el: '#setting',
  data: {
    isMuted: false,
    showFps: true,
    logCount: 3,
    retinaEnable: true,
    autoUpdateTree: true,
    displayAsFairyTree: false,
    hideFairyComContainer: false,
    syncNodeDetail: true,
    disableWebSec: false,
    showDevToolInTab: true,
    size: [320, 480],
    extraSizes: [],
    isPortrait: true,
    show: false,
    urlParams: '',
    customUrl: '',
    clearLogAfterRefresh: true,
    statisticing: false,
    statistics: null,
    sortCompProperties: {},
    simpleMode: false,
    showDc: false,
    showNodeIcon: true,
    showChildrenCount: false,
    openArrayLimit: 5,
    prefabFontSize: 1.15,
    httpProxyServer: '',
    proxyBypassRules: '',
    openHttpProxy: false,
    propertyAlignLeft: true,
    userAgent: '',
  },
  watch: {
    userAgent(newVal, oldVal) {
      wv.setUserAgent(this.userAgent);
    },
    httpProxyServer(newVal, oldVal) {
      this.setProxy();
    },
    openHttpProxy(newVal, oldVal) {
      this.setProxy();
    },
    proxyBypassRules(newVal, oldVal) {
      this.setProxy();
    },
    showDevToolInTab(newVal, oldVal) {
      v.syncBv();
    },
    show(newVal, oldVal) {
      if (!newVal) {
        setTimeout(() => {
          v.syncBv();
        }, 500);
      } else {
        v.syncBv();
      }
    },
  },
  async created() {
    let savedConfig = readConfig();
    if (savedConfig) {
      Object.assign(this, savedConfig);
      this.show = false;
    }
    await this.$nextTick();
  },
  computed: {
    w() {
      if (this.isPortrait) {
        return this.size[0];
      }
      return this.size[1];
    },
    h() {
      if (this.isPortrait) {
        return this.size[1];
      }
      return this.size[0];
    },
    webviewStyle() {
      const win = remote.getCurrentWindow();
      if (win) {
        const height = this.h + 45;
        const width = this.simpleMode ? this.w : this.w + 546 + (isWindows ? 18 : 0);
        if (this.simpleMode) {
          if (win.isMaximized()) win.unmaximize();
          if (win.isFullScreen()) win.setFullScreen(false);
          win.setMinimumSize(width, height);
          win.setMinimizable(false);
          win.setResizable(false);
          win.setMaximizable(false);
          win.setContentSize(width, height);
        } else {
          win.setMinimizable(true);
          win.setResizable(true);
          win.setMaximizable(true);
          win.setMinimumSize(width, height + (isWindows ? 45 : 37));
          const [curW, curH] = win.getContentSize();
          win.setContentSize(Math.max(width, curW), Math.max(height, curH));
        }
      }
      return `width:${this.w}px;height:${this.h}px;min-width:${this.w}px;min-height:${this.h}px`;
    },
    gamePanelStyle() {
      return `max-width:${this.w}px`;
    },
    configDataForMain() {
      return {
        simpleMode: this.simpleMode,
        isPortrait: this.isPortrait,
        size: this.size,
      };
    },
  },
  methods: {
    toggleFps() {
      this.showFps = !this.showFps;
      wv.executeJavaScript(`__toggleFps(${this.showFps})`);
      this.saveToStorage('showFps');
    },
    toggleSnd() {
      let tmp = wv.getWebContents
        ? wv.getWebContents()
        : remote.webContents.fromId(wv.getWebContentsId());
      this.isMuted = !this.isMuted;
      tmp.setAudioMuted(this.isMuted);
      this.saveToStorage('isMuted');
    },
    async setProxy(closeConnections = true) {
      if (!wc) {
        return;
      }
      let browserSession = wc.session;
      if (!browserSession) {
        return;
      }
      if (closeConnections) {
        browserSession.closeAllConnections();
      }
      if (this.openHttpProxy && this.httpProxyServer) {
        await browserSession.setProxy({
          mode: 'fixed_servers',
          proxyRules: this.httpProxyServer,
          proxyBypassRules: this.proxyBypassRules,
        });
      } else {
        await browserSession.setProxy({
          mode: 'system',
        });
      }
      browserSession.forceReloadProxyConfig();
    },
    togglePortrait() {
      this.isPortrait = !this.isPortrait;
      this.syncPortrait();
    },
    syncPortrait() {
      this.saveToStorage();
      this.$nextTick().then(() => {
        wv.executeJavaScript('setTimeout(__resizeCvn,200)');
      });
      v.showResolutionSelector = false;
      v.syncBv();
    },
    toggleSimpleMode() {
      this.simpleMode = !this.simpleMode;
      this.saveToStorage();
    },
    toggleSortComp(key) {
      this.sortCompProperties[key] = this.sortCompProperties[key] ? 0 : 1;
      this.saveToStorage('toggleSortComp');
    },
    toggleDc() {
      this.showDc = !this.showDc;
      wv.executeJavaScript('__toggleDC()');
      this.saveToStorage();
    },
    toggleNodeIcon() {
      this.showNodeIcon = !this.showNodeIcon;
      this.saveToStorage();
    },
    toggleChildrenCount() {
      this.showChildrenCount = !this.showChildrenCount;
      this.saveToStorage();
    },
    toggleStatistic() {
      this.statisticing = !this.statisticing;
      wv.executeJavaScript(`__startStatistic(${this.statisticing})`);
    },
    initMv(mvOptions = {}) {
      let tmp = `__showFps=${this.showFps};__dc=${this.showDc};__autoUpdateTree=${this.autoUpdateTree};__syncNodeDetail=${this.syncNodeDetail};`;
      for (let tmp2 in mvOptions) {
        const tmp3 = mvOptions[tmp2];
        if (typeof tmp3 === 'string') {
          tmp += `${tmp2}='${tmp3}';`;
        } else {
          tmp += `${tmp2}=${tmp3};`;
        }
      }
      tmp += `var dectedCC = setInterval(function(){
                if(!window["cc"]){
                    return
                }
                clearInterval(dectedCC)
                cc.director.once(cc.Director.EVENT_BEFORE_SCENE_LAUNCH,function(){
                    // if(!__moreThen3_4_0()){
                        try{
                        let ort = cc.view.enableRetina;
                        cc.view.enableRetina = function(b){ort.call(cc.view, ${this.retinaEnable})}
                    }catch(e){}
                    // }
                })
            }, 10)
                `;
      wv.executeJavaScript(tmp);
      return tmp;
    },
    changeSetting() {
      try {
        if (this.autoUpdateTree && v.canUpdateTree) {
          v.forceUpdateTree();
        }
        wv.executeJavaScript(
          `__autoUpdateTree=${this.autoUpdateTree};__syncNodeDetail=${this.syncNodeDetail};`
        );
      } catch (err) {}
    },
    onPasteParams(inputEvent) {
      setTimeout(() => {
        let tmp = inputEvent.target.value;
        if (tmp.startsWith('https:') || tmp.startsWith('http:')) {
          tmp = new URL(tmp).search;
        }
        this.urlParams = tmp;
      }, 0);
    },
    saveToStorage(eventName) {
      this.changeSetting();
      saveConfig(this.$data);
      this.$emit(eventName || 'settingSize_change');
    },
    close() {
      this.show = false;
    },
  },
});
const { Menu, MenuItem, BrowserView } = remote;
let appMenu = new Menu();
appMenu.append(
  new MenuItem({
    id: 'miniMode',
    type: 'checkbox',
    checked: setting.simpleMode,
    label: '迷你模式',
    click() {
      setting.toggleSimpleMode();
    },
  })
);
appMenu.append(
  new MenuItem({
    type: 'separator',
  })
);
appMenu.append(
  new MenuItem({
    label: '切换横/竖屏',
    click() {
      setting.togglePortrait();
    },
  })
);
appMenu.append(
  new MenuItem({
    label: '自定义分辨率',
    click() {
      v.showResolutionSelector = !v.showResolutionSelector;
    },
  })
);
appMenu.append(
  new MenuItem({
    type: 'separator',
  })
);
appMenu.append(
  new MenuItem({
    label: '资源管理(外部插件)',
    click() {
      ipcRenderer.send(`${name}:openAssetManager`);
    },
  })
);
appMenu.append(
  new MenuItem({
    label: '清除缓存',
    submenu: [
      new MenuItem({
        label: '清除Http缓存',
        click(menuItem) {
          if (wc) {
            let menuItem2 = wc.session;
            menuItem2.clearCache();
            v.pushNormalLog(menuItem.label + ('成功!'));
          }
        },
      }),
      new MenuItem({
        label: '清除LocalStorage',
        click(menuItem) {
          if (wc) {
            let menuItem2 = wc.session;
            menuItem2.clearStorageData({
              storages: ['localstorage'],
            });
            v.pushNormalLog(menuItem.label + ('成功!'));
          }
        },
      }),
      new MenuItem({
        label: '清除Cookies',
        click(menuItem) {
          if (wc) {
            let menuItem2 = wc.session;
            menuItem2.clearStorageData({
              storages: ['cookies'],
            });
            v.pushNormalLog(menuItem.label + ('成功!'));
          }
        },
      }),
      new MenuItem({
        type: 'separator',
      }),
      new MenuItem({
        label: '清除全部',
        click(menuItem) {
          if (wc) {
            let menuItem2 = wc.session;
            menuItem2.clearStorageData({
              storages: ['localstorage', 'cookies'],
            });
            menuItem2.clearCache();
            v.pushNormalLog(menuItem.label + ('成功!'));
          }
        },
      }),
    ],
  })
);
appMenu.append(
  new MenuItem({
    label: '打开开发者工具',
    click() {
      if (!setting.showDevToolInTab) {
        v.openWvDevTool();
      } else {
        if (setting.simpleMode) {
          setting.toggleSimpleMode();
        }
        v.openDevToolsTab();
      }
    },
    accelerator: 'CommandOrControl+P',
  })
);
appMenu.append(
  new MenuItem({
    type: 'separator',
  })
);
appMenu.append(
  new MenuItem({
    label: '帮助',
    click() {
      v.showHelp();
    },
  })
);
appMenu.append(
  new MenuItem({
    label: '设置',
    click() {
      v.showSetting();
    },
    accelerator: isWindows ? 'Ctrl+,' : 'Command+,',
  })
);
let debug = false;
try {
  let awc = remote.getCurrentWindow().webContents;
  if (debug) {
    appMenu.append(
      new MenuItem({
        type: 'separator',
      })
    );
    appMenu.append(
      new MenuItem({
        label: '打开App开发者工具',
        click() {
          awc.openDevTools();
        },
      })
    );
    appMenu.append(
      new MenuItem({
        label: '打开DevTools开发者工具',
        click() {
          dwc.openDevTools();
        },
      })
    );
  }
} catch (err) {
  console.error('heihei', err);
}
let menuId;
let menuNode;
let nodeMenu = new Menu();
nodeMenu.append(
  new MenuItem({
    label: '开启/关闭节点',
    click() {
      wv.executeJavaScript(`__toggleNode('${menuId}')`);
    },
  })
);
nodeMenu.append(
  new MenuItem({
    label: '移除节点',
    click() {
      wv.executeJavaScript(`__removeNode('${menuId}')`);
    },
    icon: remote.nativeImage.createFromPath(`${__dirname}/static/delete.png`).resize({
      width: 16,
    }),
  })
);
nodeMenu.append(
  new MenuItem({
    type: 'separator',
  })
);
nodeMenu.append(
  new MenuItem({
    label: '复制uuid',
    click() {
      remote.clipboard.writeText(menuId);
    },
  })
);
nodeMenu.append(
  new MenuItem({
    label: '打印节点路径',
    click: async function () {
      let menuItem = await wv.executeJavaScript(`__printPath('${menuId}')`);
      v.pushNormalLog(menuItem);
    },
  })
);
nodeMenu.append(
  new MenuItem({
    label: '在全局变量中存储节点',
    click: async function () {
      let menuItem = await wv.executeJavaScript(`__storeInGlobal('${menuId}')`);
      v.pushNormalLog(menuItem);
    },
  })
);
nodeMenu.append(
  new MenuItem({
    label: '锁定拖拽',
    click() {
      v.toggleDrag(menuId);
    },
  })
);
nodeMenu.append(
  new MenuItem({
    type: 'separator',
  })
);
nodeMenu.append(
  new MenuItem({
    label: '在此节点中搜索组件',
    click() {
      searchVm.n = menuNode;
    },
    icon: remote.nativeImage
      .createFromPath(
        remote.nativeTheme?.shouldUseDarkColors
          ? `${__dirname}/static/search.png`
          : `${__dirname}/static/search_dark.png`
      )
      .resize({
        width: 16,
        height: 16,
      }),
  })
);
nodeMenu.append(
  new MenuItem({
    label: '开关此节点的自动更新',
    click() {
      wv.executeJavaScript(`__donotAutoUpdate('${menuId}')`);
    },
  })
);
nodeMenu.append(
  new MenuItem({
    type: 'separator',
  })
);
nodeMenu.append(
  new MenuItem({
    id: 'break',
    icon: remote.nativeImage.createFromPath(`${__dirname}/static/thunder.png`).resize({
      width: 16,
    }),
    label: '设定断点',
    submenu: [
      new MenuItem({
        label: 'transform-changed',
        submenu: ['POSITION', 'ROTATION', 'SCALE'].map(
          (item) =>
            new MenuItem({
              label: item,
              click() {
                wv.executeJavaScript(
                  `__setBreakPoint('${menuId}', 'transform-changed', '${item}')`
                );
              },
            })
        ),
      }),
      ...[
        'size-changed',
        'color-changed',
        'child-removed',
        'child-added',
        'layer-changed',
        'sibling-order-changed',
        'active-in-hierarchy-changed',
      ].map(
        (item) =>
          new MenuItem({
            label: item,
            click() {
              wv.executeJavaScript(`__setBreakPoint('${menuId}', '${item}')`);
            },
          })
      ),
    ],
  })
);
nodeMenu.append(
  new MenuItem({
    label: '移除断点',
    click() {
      wv.executeJavaScript(`__removeBreakPoint('${menuId}')`);
    },
  })
);
nodeMenu.append(
  new MenuItem({
    label: '移除所有断点',
    click() {
      wv.executeJavaScript('__removeAllBreakPoint()');
    },
  })
);
nodeMenu.append(
  new MenuItem({
    type: 'separator',
  })
);
nodeMenu.append(
  new MenuItem({
    label: '在编辑器中选中节点/prefab资源',
    click: async function () {
      let menuItem = await wv.executeJavaScript(`__getPrefabUuid('${menuId}')`);
      if (menuItem) {
        ipcRenderer.send(`${name}:focusAsset`, menuItem);
      } else {
        ipcRenderer.send(`${name}:focusNode`, menuId);
      }
    },
    icon: remote.nativeImage.createFromPath(`${__dirname}/static/locate.png`).resize({
      width: 16,
    }),
  })
);
nodeMenu.append(
  new MenuItem({
    label: '尝试保存prefab修改至项目资源文件',
    click: async function () {
      let menuItem = await wv.executeJavaScript(`__getPrefabChanges('${menuId}')`);
      if (Object.keys(menuItem).length == 0) {
        remote.dialog.showMessageBoxSync({
          message: '没有任何修改',
        });
        return;
      } else {
        let menuItem2 = showPrefabSaveDialog();
        switch (menuItem2) {
          case 0:
            break;
          case 1:
            ipcRenderer.send(`${name}:savePrefab`, menuItem);
            break;
        }
      }
    },
    icon: remote.nativeImage.createFromPath(`${__dirname}/static/save.png`).resize({
      width: 16,
      quality: 'best',
    }),
  })
);
function showPrefabSaveDialog() {
  return remote.dialog.showMessageBoxSync({
    message: '确定要保存Prefab吗？\n\n此操作可能会破坏你的Prefab,\n\n请确定你的Prefab已经处于版本控制之中',
    buttons: ['取消', '保存'],
    type: 'warning',
    cancelId: 0,
    defaultId: 1,
  });
}
let compId;
let compCid;
let compName;
let comMenu = new Menu();
comMenu.append(
  new MenuItem({
    label: '通过代码编辑器打开',
    click() {
      if (compCid.includes('.')) {
        v.pushWarnLog(`${compCid}不可以打开`);
        return;
      }
      ipcRenderer.send(`${name}:openTS`, compCid);
    },
    icon: remote.nativeImage.createFromPath(`${__dirname}/static/code.png`).resize({
      width: 16,
    }),
  })
);
comMenu.append(
  new MenuItem({
    label: '在开发者工具中打开',
    click() {
      v.openDevToolsTab();
      setTimeout(() => {
        wv.executeJavaScript(`__inspectComp('${v.selectedNode}','${compId}')`, true);
      }, 100);
    },
  })
);
comMenu.append(
  new MenuItem({
    type: 'separator',
  })
);
comMenu.append(
  new MenuItem({
    label: '移除',
    click() {
      wv.executeJavaScript(`__removeComp('${v.selectedNode}','${compId}')`);
    },
    icon: remote.nativeImage.createFromPath(`${__dirname}/static/delete.png`).resize({
      width: 16,
    }),
  })
);
comMenu.append(
  new MenuItem({
    label: '字段排序',
    click() {
      setting.toggleSortComp(compName);
    },
    icon: remote.nativeImage.createFromPath(`${__dirname}/static/sort.png`).resize({
      width: 16,
    }),
  })
);
comMenu.append(
  new MenuItem({
    type: 'separator',
  })
);
comMenu.append(
  new MenuItem({
    label: '在全局变量中存储该组件实例',
    click: async function () {
      let menuItem = await wv.executeJavaScript(
        `__storeCompInGlobal('${v.selectedNode}','${compId}')`
      );
      v.pushNormalLog(menuItem);
    },
  })
);
comMenu.append(
  new MenuItem({
    label: '在场景中搜索同名组件',
    click() {
      searchVm.startSearch(compName.replaceAll('<', '').replaceAll('>', ''));
    },
  })
);
let propertyName;
let proMenu = new Menu();
proMenu.append(
  new MenuItem({
    label: '复制访问代码',
    click: async function () {
      let menuItem = await wv.executeJavaScript(`__getPathByid('${v.selectedNode}')`);
      if (compCid.startsWith('cc.')) {
        compName = compCid;
      }
      let menuItem2 = `cc.find('${menuItem}').getComponent('${compName}').${propertyName} = `;
      remote.clipboard.writeText(menuItem2);
    },
  })
);
proMenu.append(
  new MenuItem({
    label: '复制访问代码2',
    click: async function () {
      if (compCid.startsWith('cc.')) {
        compName = compCid;
      }
      let menuItem = `cc.director.getScene().getComponentInChildren('${compName}').${propertyName} = `;
      remote.clipboard.writeText(menuItem);
    },
  })
);
let treeMenu = new Menu();
treeMenu.append(
  new MenuItem({
    id: 'showDc',
    type: 'checkbox',
    checked: setting.showDc,
    label: '开启DrawCall分析模式（beta)',
    click() {
      setting.toggleDc();
    },
  })
);
treeMenu.append(
  new MenuItem({
    label: '友链:98k多纹理合批',
    click() {
      remote.shell.openExternal('https://store.cocos.com/app/detail/6587');
    },
  })
);
treeMenu.append(
  new MenuItem({
    id: 'showNodeIcon',
    type: 'checkbox',
    checked: setting.showNodeIcon,
    label: '显示节点图标',
    click() {
      setting.toggleNodeIcon();
    },
  })
);
treeMenu.append(
  new MenuItem({
    id: 'hide3dRootNode',
    type: 'checkbox',
    checked: false,
    label: '隐藏3d节点的Root节点',
    click() {
      v.hide3dRootNode = !v.hide3dRootNode;
    },
  })
);
treeMenu.append(
  new MenuItem({
    id: 'showChildrenCount',
    type: 'checkbox',
    checked: setting.showChildrenCount,
    label: '显示子节点数量',
    click() {
      setting.toggleChildrenCount();
    },
  })
);
treeMenu.append(
  new MenuItem({
    type: 'separator',
  })
);
treeMenu.append(
  new MenuItem({
    label: '显示场景属性',
    click() {
      v.toggleSceneDetail();
    },
  })
);
treeMenu.append(
  new MenuItem({
    type: 'separator',
  })
);
treeMenu.append(
  new MenuItem({
    label: '强制刷新一次节点树',
    click() {
      wv.executeJavaScript('__readyUpdateTree(true);');
    },
    icon: remote.nativeImage.createFromPath(`${__dirname}/static/refresh.png`).resize({
      width: 16,
    }),
  })
);
let widgetSort = (tmp, arg2) =>
  arg2.split('').reverse().join('').localeCompare(tmp.split('').reverse().join(''));
let comSet = new Set([
  'cid',
  'uuid',
  'name',
  'enabled',
  'isCC_COM',
  'packageItem',
  'node',
  '__methods___',
]);
Vue.component('NodeComponent', {
  props: {
    com: Object,
  },
  data() {
    return {
      filterStr: '',
      sort: false,
    };
  },
  created() {
    let self = this;
    this.fupdate = () => {
      if (setting.sortCompProperties[self.comName] == undefined) {
        setting.sortCompProperties[self.comName] = self.sort = self.defaultSort;
      } else {
        self.sort = Boolean(setting.sortCompProperties[self.comName]);
      }
    };
    setting.$on('toggleSortComp', this.fupdate);
    this.fupdate();
  },
  beforeDestroy() {
    setting.$off('toggleSortComp', this.fupdate);
  },
  computed: {
    comName() {
      let tmp = this.com.name;
      if (!this.com.isCC_COM || this.com.isScene) {
        return tmp;
      }
      return `<${tmp.split('<')[1]}`;
    },
    defaultSort() {
      return true;
    },
    afterFilters() {
      let tmp = this.sort ? widgetSort : undefined;
      if (this.filterStr.trim() == '') {
        return Object.keys(this.com)
          .sort(tmp)
          .filter((entry) => {
            if (this.com.isScene) {
              if (entry == 'isScene') {
                return false;
              }
              if (entry == 'enabled') {
                return true;
              }
            }
            return !comSet.has(entry);
          });
      }
      return Object.keys(this.com)
        .sort(tmp)
        .filter((entry) => {
          if (this.com.isScene) {
            if (entry == 'isScene') {
              return false;
            }
            if (entry == 'enabled') {
              return true;
            }
          }
          return !comSet.has(entry) && entry.toLowerCase().includes(this.filterStr.toLowerCase());
        });
    },
    showSearch() {
      return Object.keys(this.com).length > 10;
    },
    checkVisible() {
      if (this.com.isCC_COM && !this.com.isScene) {
        return 'visible';
      }
      return 'hidden';
    },
  },
  methods: {
    onIconErr() {},
    showMenu2() {
      compId = this.com.uuid;
      compCid = this.com.cid;
      compName = this.comName;
      let tmp = this.com.__methods___;
      if (tmp.length > 0) {
        let self = this;
        let tmp2 = Menu.buildFromTemplate(comMenu.items);
        tmp2.append(
          new MenuItem({
            type: 'separator',
          })
        );
        tmp.forEach((item) => {
          tmp2.append(
            new MenuItem({
              label: `${item}()`,
              click() {
                self.execCompMethod(item);
              },
            })
          );
        });
        tmp2.popup(remote.getCurrentWindow());
        return;
      } else {
        comMenu.popup(remote.getCurrentWindow());
      }
    },
    showProMenu(property) {
      if (typeof property === 'number') {
        return;
      }
      compName = this.com.name.split('<')[1].slice(0, -1);
      propertyName = property;
      compCid = this.com.cid;
      proMenu.popup(remote.getCurrentWindow());
    },
    execCompMethod(arg) {
      wv.executeJavaScript(`__execCompMethod('${v.selectedNode}','${this.com.uuid}','${arg}')`);
    },
    toggleComp() {
      wv.executeJavaScript(`__toggleComp('${v.selectedNode}','${this.com.uuid}')`);
    },
    setKV(tmp, tmp2, tmp3) {
      this.com[tmp][0] = tmp2;
      tmp2 = typeof tmp2 === 'string' ? `\`${tmp2}\`` : tmp2;
      if (this.com.isScene) {
        wv.executeJavaScript(`__setSceneComAttr('${this.com.name}','${tmp}',${tmp2})`);
        return;
      }
      wv.executeJavaScript(
        `__setComAttr('${v.selectedNode}','${this.com.uuid}','${tmp}',${tmp2},${tmp3})`
      );
    },
  },
  template:
    '\n    <div class="Component">        \n        <div style="height:1em;"></div>\n        <div class="nodeName">\n            <label>\n                <!-- @change="syncNode(\'active\')" -->\n                <input :style="{visibility:checkVisible}" @change="toggleComp" type="checkbox"  v-model="com.enabled" />\n                <com-icon :comName="com.cid" iconType="component"></com-icon>{{comName}}       \n            </label>\n            <!-- @click.stop="toggleNode()" :style="iconTransform" -->\n            <span style="flex:1"></span>\n            <span v-if="com.isCC_COM && !com.isScene" @click.prevent="showMenu2" class="iconfont icon-menu"></span>\n        </div>\n        <!-- <hr> -->\n        <!-- @change="syncNode(\'active\')"  -->\n        <input v-if="!com.isScene" :placeholder="\'过滤属性\'" type="search" v-model="filterStr" v-if="showSearch"/>\n        <com-property v-for="k in afterFilters" :showProMenu="showProMenu" :d="com[k]" :setKV="setKV" :k="k"  :isc="com.isCC_COM" :key="com+k"></com-property>                            \n    </div>\n    ',
});
Vue.component('SceneTab', {
  template:
    '\n    <span style="font-size:0;">\n        <span v-if="!v.bigThan3_8_0" class="iconfont icon-shuxingjiegou"></span>\n        <com-icon v-if="v.bigThan3_8_0" comName="scene" iconType="scene"></com-icon>\n        <span v-text="v.sceneName" style="font-size:1rem"></span>\n    </span>\n    ',
});
Vue.component('ComIcon', {
  props: ['comName', 'iconType'],
  template: '<span color="true" :class="linkIconCls" @error="onIconErr" v-html="iconSvg"></span>',
  methods: {
    onIconErr() {},
  },
  computed: {
    icon() {
      if (this.iconType == 'node') {
        if (v.eq3_8_0) {
          return 'coordinates-local';
        } else {
          if (!v.bigThan3_8_0) {
            return 'cube';
          }
        }
      }
      return this.comName;
    },
    linkIconCls() {
      return `asset-icon asset-icon-${this.icon}`;
    },
    iconSvg() {
      if (v?.bigThan3_8_0) {
        let tmp = this.icon;
        if (v.iconMap[tmp]) {
          return v.iconMap[tmp];
        }
        return (ipcRenderer.send(`${name}:fetchIcon`, tmp, this.iconType ?? 'component'), '');
      } else {
        return '';
      }
    },
  },
});
Vue.component('ComProperty', {
  props: ['k', 'isc', 'setKV', 'showProMenu', 'd'],
  created() {
    const propData = this.d;
    this.vl = propData.v;
    if (this.isEnum) {
      this.vl = propData.param.find((entry) => entry.value == this.vl.value);
    }
    if (this.isArray && this.vl.length <= setting.openArrayLimit) {
      this.arrayClose = false;
    }
  },
  data() {
    return {
      vl: null,
      numberEdit: false,
      arrayClose: true,
    };
  },
  methods: {
    toggleArray() {
      this.arrayClose = !this.arrayClose;
    },
    onIconErr() {},
    locate() {
      switch (this.d.t) {
        case 'node':
        case 'component':
          v.locateNode(this.d.uuidPath);
          break;
        case 'asset':
          ipcRenderer.send(`${name}:focusAsset`, this.d.uuid);
          break;
      }
    },
    clickBool() {
      if (!this.isc) {
        return;
      }
      this.vl = !this.vl;
      this.setKV(this.k, this.vl);
    },
    changeColor() {
      this.setKV(this.k, this.vl);
    },
    changeEnum() {
      this.setKV(this.k, this.vl.value);
    },
    changeNumber() {
      this.setKV(this.k, Number(this.vl));
    },
    changeString() {
      this.setKV(this.k, this.vl);
    },
    setArrayKV(arrayIndex, value) {
      if (this.isArray && typeof arrayIndex === 'number') {
        this.setKV(this.k, arrayIndex, value);
      }
    },
    closeNumberEdit() {
      this.numberEdit = false;
    },
    openNumberEdit() {
      this.numberEdit = true;
      this.$nextTick().then(() => {
        this.$refs.numInput?.focus();
      });
    },
  },
  computed: {
    isAsset() {
      return this.d.t == 'asset';
    },
    iconTransform() {
      let tmp = this.arrayClose ? 'transform:rotate(90deg)' : 'transform:rotate(180deg)';
      return `display: inline-block;${tmp}`;
    },
    isColor() {
      if (this.d.t == 'color') {
        return true;
      }
      if (typeof this.vl !== 'string') {
        return false;
      }
      return this.vl.startsWith('Color:rgba(');
    },
    isEnum() {
      return this.d.t == 'enum';
    },
    isArray() {
      return this.d.t == 'array';
    },
    color() {
      return `background:${this.vl}`;
    },
    isBool() {
      return typeof this.vl === 'boolean';
    },
    isTrue() {
      return this.vl === true;
    },
    isFalse() {
      return this.vl === false;
    },
    isNumber() {
      return this.t == 'number';
    },
    isString() {
      return this.t == 'string';
    },
    transStr() {
      return this.vl.replace(/\n/g, '\x5cn');
    },
    isNormal() {
      return (
        !this.isString &&
        !this.isNumber &&
        !this.isEnum &&
        !this.isColor &&
        !this.isBool &&
        !linkTypes.has(this.t) &&
        !this.isArray
      );
    },
    boolIcon() {
      if (this.isTrue) {
        return 'iconfont icon-right';
      }
      return 'iconfont icon-wrong2';
    },
    t() {
      return this.d.t;
    },
    linkTitle() {
      if (!this.d.uuidPath && !this.d.uuid) {
        if (this.t == 'asset') {
          return `${this.d.st}类型属性值为空`;
        } else {
          if (this.t == 'node') {
            return '此节点类型属性值为空';
          }
          if (this.t == 'component') {
            return `此${this.d.st}类型属性值为空`;
          }
        }
      }
      if (this.t == 'node') {
        return '点击可在节点树中定位此节点类型属性';
      }
      if (this.t == 'component') {
        return '点击可在节点树中定位此组件所在节点';
      }
      if (this.t == 'asset') {
        return `点击可在CocosCreator中定位此${this.d.st}资源`;
      }
    },
    splitTitle() {
      let tmp = this.k;
      if (typeof tmp === 'number') {
        return tmp;
      }
      const tmp2 = tmp[0];
      tmp = tmp.slice(1);
      return tmp2.toUpperCase() + tmp.replace(/([A-Z])/g, (arg) => `​${arg}`);
    },
    pcls() {
      return `comProperty ${setting.propertyAlignLeft ? 'alignLeft' : 'alignRight'}`;
    },
    linkIconCls() {
      return `asset-icon asset-icon-${this.assetIcon}`;
    },
    assetIcon() {
      let tmp = this.d.st;
      if (tmp == 'MaterialVariant') {
        tmp = 'Material';
      }
      if (tmp == 'TTFFont') {
        tmp = 'TtfFont';
      }
      if (tmp != 'Asset' && tmp.endsWith('Asset')) {
        tmp = tmp.replace('Asset', '');
      }
      let tmp2 = tmp
        .replace(/([A-Z])/g, (arg) => `-${arg}`)
        .slice(1)
        .toLowerCase();
      if (tmp == 'Texture2D' || tmp == 'SpriteFrame') {
        tmp2 = 'image';
      }
      return tmp2;
    },
    iconSvg() {
      const assetIcon = this.assetIcon;
      if (v.bigThan3_8_0) {
        if (v.iconMap[assetIcon]) {
          return v.iconMap[assetIcon];
        }
        return (ipcRenderer.send(`${name}:fetchIcon`, assetIcon), '');
      }
      return '';
    },
    isNullLink() {
      return linkTypes.has(this.t) && !this.d.uuidPath && !this.d.uuid;
    },
    isLink() {
      return linkTypes.has(this.t) && (this.d.uuidPath || this.d.uuid);
    },
    linkName() {
      if (this.t != 'component') {
        return this.d.name;
      }
      return `​<${this.d.st}>​${this.d.name}`;
    },
  },
  template:
    '\n    <div :class="pcls">\n        <div class="nodePropertyTitle" @contextmenu.stop="showProMenu(k)">{{splitTitle}}</div>   \n        <!-- <spacer /> -->\n        <div v-if="isColor" class="nodePropertySubTitle" style="display:flex;align-items:center;">                        \n            <span v-if="!isc" :style="color" class="colorRect"></span>\n            <input v-if="isc" @input="changeColor" type="color" v-model="vl" />\n            <span>{{vl}}</span>   \n        </div>\n        <div v-if="isEnum && isc" class="nodePropertySubTitle">   \n            <select v-model="vl" @change="changeEnum">\n                <option v-for="p in d.param" :value="p">{{p.name}}</option>\n            </select>\n        </div>\n        <div v-if="isEnum && !isc" class="nodePropertySubTitle prewrap">{{vl.value}}</div>\n        <div v-if="isNumber" class="nodePropertySubTitle" >     \n            <div v-if="!numberEdit" @click.stop="openNumberEdit" style="color:lightblue;padding-left:2px;">{{vl}}</div> \n            <input ref="numInput" @blur="closeNumberEdit" @keyup.esc.stop="closeNumberEdit" @keyup.enter.stop="closeNumberEdit" v-if="numberEdit" type="number" v-model="vl" @input="changeNumber" />\n        </div>\n\n        <div v-if="isString" class="nodePropertySubTitle" @click.stop="openNumberEdit">     \n            <span v-if="!numberEdit" >{{ transStr }}</span> \n            <!-- <input ref="numInput" @blur="closeNumberEdit" @keyup.esc.stop="closeNumberEdit" @keyup.enter.stop="closeNumberEdit" v-if="numberEdit" type="text" v-model="vl" @input="changeString" /> -->\n            <textarea ref="numInput" @blur="closeNumberEdit" @keyup.esc.stop="closeNumberEdit" v-if="numberEdit" v-model="vl" @input="changeString" ></textarea>\n        </div>\n\n        <div v-if="isBool" class="nodePropertySubTitle" @click.stop="clickBool">     \n            <span :class="boolIcon" ></span> \n        </div>\n        <div v-if="isNormal" class="nodePropertySubTitle prewrap">{{String(vl)}}</div>\n        <a v-if="isLink" :title="linkTitle"  class="nodePropertySubTitle prewrap" @click.stop="locate()"><span v-if="isAsset" color="true" :class="linkIconCls" @error="onIconErr" v-html="iconSvg"></span><com-icon v-if="!isAsset" :comName="d.param ?? d.st" :iconType="d.t"></com-icon>{{linkName}}</a>\n        <span v-if="isNullLink" :title="linkTitle" style="color:gray"><span v-if="isAsset" color="true" :class="linkIconCls" @error="onIconErr" v-html="iconSvg"></span><com-icon v-if="!isAsset" :comName="d.param ?? d.st" :iconType="d.t"></com-icon>{{linkName}}</span>\n        <div class="nodePropertySubTitle" v-if="isArray" >\n            <div style="cursor:pointer" @click.stop="toggleArray()" :title="\'点击可开关数组\'">array[{{vl.length}}]\n                <span :style="iconTransform"  class="nodearrow iconfont icon-shangsanjiao"></span>\n            </div>            \n            <div class="arrayItems" v-if="isArray && !arrayClose">\n            <com-property v-for="(vi,idx) in vl" :showProMenu="showProMenu" :d="vi" :setKV="setArrayKV" :k="idx" :isc="isc" :key="vi+idx"></com-property>\n            </div>\n        </div> \n    </div>\n    ',
});
const linkTypes = new Set(['component', 'asset', 'node']);
Vue.component('Ad', {
  computed: {
    isMac() {
      return os.type().toLowerCase() == 'darwin';
    },
    linkAddr() {
      return 'https://apps.apple.com/cn/app/id1644620502?mt=12&l=zh';
    },
    title() {
      return '船神浏览器';
    },
  },
  methods: {
    clickAd() {
      remote.shell.openExternal(this.linkAddr);
    },
  },
  template:
    '\n    <div v-show="isMac" style="font-size: 12px;">\n    <!-- <div style="font-size: 12px;margin-top: auto;color: rgba(28, 150, 249, 0.579);">ad: 船神浏览器</div> -->\n    ad:<a @click.stop="clickAd" style="color: gray">{{title}}</a>\n    </div>\n    ',
});
let opset = new Set(['+', '-', '/', '*']);
Vue.component('NodeDetailView', {
  props: {
    detail: Object,
  },
  data() {
    return {
      close: false,
      nanStr: '',
      inputingK: '',
      left: 0,
      top: 0,
    };
  },
  computed: {
    iconTransform() {
      let tmp = this.close ? 'transform:rotate(90deg)' : 'transform:rotate(180deg)';
      return `display: inline-block;${tmp}`;
    },
    nanStrStyle() {
      return `position:fixed;left:${this.left};top:${this.top};`;
    },
    nodePropertyTitle() {
      return `nodePropertyTitle ${setting.propertyAlignLeft ? 'alignLeft' : 'alignRight'}`;
    },
  },
  methods: {
    toggleNode() {
      this.close = !this.close;
    },
    onKeydown(inputEvent) {
      let eventTarget = inputEvent.target;
      let webviewEl = eventTarget.offsetParent;
      this.left = eventTarget.offsetLeft + webviewEl.offsetLeft;
      this.top = eventTarget.offsetTop + webviewEl.offsetTop - eventTarget.offsetHeight;
      if (opset.has(inputEvent.key)) {
        this.nanStr += inputEvent.key;
        inputEvent.preventDefault();
        return false;
      }
      if (this.nanStr.length > 0) {
        if (inputEvent.key == 'Enter') {
          this.calc();
          inputEvent.preventDefault();
          return false;
        }
        if (inputEvent.key == 'Backspace') {
          this.nanStr = this.nanStr.slice(0, this.nanStr.length - 2);
        } else if (!isNaN(inputEvent.key) || inputEvent.key == '.') {
          this.nanStr += inputEvent.key;
        }
        inputEvent.preventDefault();
        return false;
      }
    },
    calc() {
      if (this.nanStr.length == 0) {
        return;
      }
      let tmp = this.inputingK.split('.');
      let tmp2 = tmp.length > 1 ? this.detail[tmp[0]][tmp[1]] : this.detail[tmp[0]];
      let tmp3 = eval(tmp2 + this.nanStr);
      if (!isNaN(tmp3)) {
        if (tmp.length > 1) {
          this.detail[tmp[0]][tmp[1]] = tmp3;
        } else {
          this.detail[tmp[0]] = tmp3;
        }
        this.syncNode(this.inputingK);
      }
      this.nanStr = '';
    },
    startInput(arg) {
      this.inputingK = arg;
    },
    endInput() {
      this.inputingK = '';
      this.nanStr = '';
    },
    syncNode(tmp, arg2) {
      this.nanStr = '';
      let tmp2 = tmp.split('.');
      let tmp3 = tmp2.length > 1 ? this.detail[tmp2[0]][tmp2[1]] : this.detail[tmp2[0]];
      let tmp4 = this.detail.id;
      if (typeof tmp3 === 'string') {
        tmp3 = `'${tmp3}'`;
      }
      wv.executeJavaScript(`__syncNode('${tmp4}','${tmp}',${tmp3})`);
    },
  },
  template: `
    <div class="nodeDetail" >
    <div class="nanStr" :style="nanStrStyle" v-show="nanStr.length>0">{{nanStr}}</div>
        <div class="nodeName" v-if="detail.isScene">
            <label>                
            场景：{{detail.name}}   
            </label>
        </div>
        <div class="nodeName" v-if="!detail.isScene">
            <label>
                <input @change="syncNode('active')" type="checkbox" value="detail.name" v-model="detail.active" />
                节点：{{detail.name}}{{setting.displayAsFairyTree&&detail.gobjName?":"+detail.gobjName:""}}         
            </label>
            <span style="flex:1"></span>
            <span @click.stop="toggleNode()" :style="iconTransform"  class="nodearrow iconfont icon-shangsanjiao"></span>
        </div>
    
    <!-- <hr> -->
    <div v-show="!close" class="nodeProperties" v-if="!detail.isScene">
    <div class="nodeProperty">
        <div :class="nodePropertyTitle">Position</div>
        <div class="nodePropertySubTitle">X</div>
        <!-- <input @input="syncNode('position.x',event)" @blur="endInput" @focus="startInput('position.x')" @keydown="onKeydown(event)" step="0.02" type="number" v-model.number="detail.position.x" /> -->
        ${createInput('position.x', 0.02)}
        <div class="nodePropertySubTitle">Y</div>
        <!-- <input @input="syncNode('position.y')" step="0.02" type="number" v-model="detail.position.y" /> -->
        ${createInput('position.y', 0.02)}
        <div class="nodePropertySubTitle">Z</div>
        <!-- <input @input="syncNode('position.z')" step="0.02" type="number" v-model="detail.position.z" /> -->
        ${createInput('position.z', 0.02)}
    </div>
    <div class="nodeProperty">
        <div :class="nodePropertyTitle">Rotation</div>
        <div class="nodePropertySubTitle">X</div>
        <!-- <input @input="syncNode('eulerAngles.x')" step="5" type="number" v-model="detail.eulerAngles.x" /> -->
        ${createInput('eulerAngles.x', 5)}
        <div class="nodePropertySubTitle">Y</div>
        <!-- <input @input="syncNode('eulerAngles.y')" step="5" type="number" v-model="detail.eulerAngles.y" /> -->
        ${createInput('eulerAngles.y', 5)}
        <div class="nodePropertySubTitle">Z</div>
        <!-- <input @input="syncNode('eulerAngles.z')" step="5" type="number" v-model="detail.eulerAngles.z" /> -->
        ${createInput('eulerAngles.z', 5)}
    </div>
    <div class="nodeProperty">
        <div :class="nodePropertyTitle">Scale</div>
        <div class="nodePropertySubTitle">X</div>
        <!-- <input @input="syncNode('scale.x')" step="0.02" type="number" v-model="detail.scale.x" /> -->
        ${createInput('scale.x', 0.02)}
        <div class="nodePropertySubTitle">Y</div>
        <!-- <input @input="syncNode('scale.y')" step="0.02" type="number" v-model="detail.scale.y" /> -->
        ${createInput('scale.y', 0.02)}
        <div class="nodePropertySubTitle">Z</div>
        <!-- <input @input="syncNode('scale.z')" step="0.02" type="number" v-model="detail.scale.z" /> -->
        ${createInput('scale.z', 0.02)}
    </div>
    
    <hr>
    
    <!-- <div class="nodeProperty">
        <div :class="nodePropertyTitle">Opacity</div>
        <input @input="syncNode('opacity')" min="0" max="255" type="range" v-model="detail.opacity" />
    </div> -->
    <div class="nodeProperty">
        <div :class="nodePropertyTitle">Layer</div>
        <div class="nodePropertySubTitle">{{detail.layer}}</div>
    </div>
    <div class="nodeProperty" v-if="!isNaN(detail.opacity)" title="node._uiProps?.opacity ?? 1">
        <div :class="nodePropertyTitle">Opacity</div>
        <div class="nodePropertySubTitle">{{detail.opacity}}</div>
    </div>
    </div>
    </div>
    <
    `,
});
function createInput(tmp, arg2) {
  return `<input @input="syncNode('${tmp}')" @blur="endInput" @focus="startInput('${tmp}')" @keydown="onKeydown(event)" step="${arg2}" type="number" v-model.number="detail.${tmp}" />`;
}
Vue.component('CalcInput', {
  props: {
    detail: Function,
  },
  template:
    '\n    <input @input="syncNode(\'position.x\')" step="0.02" type="number" v-model="detail.position.x" />\n    ',
});
let searchVm;
Vue.component('SearchPanel', {
  data() {
    return {
      exactMatch: false,
      n: null,
      searchStr: '',
      list: [],
      includeInvisible: true,
      kd: null,
      hideBuildin: false,
    };
  },
  watch: {
    n(newVal, oldVal) {
      this.startSearch(this.searchStr);
    },
  },
  methods: {
    onChange() {
      if (this.searchStr.trim() == '') {
        this.list = [];
        return;
      }
      let tmp = (arg) => {
        this.list = arg || [];
      };
      if (highElectron) {
        wv.executeJavaScript(
          `__searchComs('${this.searchStr.trim()}', '${this.n ? this.n.id : ''}')`
        ).then(tmp);
      } else {
        wv.executeJavaScript(
          `__searchComs('${this.searchStr.trim()}', '${this.n ? this.n.id : ''}')`,
          tmp
        );
      }
    },
    locate(arg) {
      v.locateNode(arg);
    },
    clearSearch() {
      this.n = null;
      this.searchStr = '';
      this.list.length = 0;
    },
    startSearch(arg) {
      this.searchStr = arg;
      this.onChange();
      this.$refs.tf.focus();
    },
    searchInputContext() {
      v.showInputMenu();
    },
  },
  computed: {
    calcName() {
      if (setting.displayAsFairyTree) {
        return this.n.gobjName || this.n.name;
      }
      return this.n.name;
    },
    prefabColor() {
      if (!this.n.isPrefab) {
        return 'color:rgb(189, 189, 189);';
      }
      if (this.n.isLinkedPrefab) {
        return 'color:#3FC345;';
      }
      return 'color:rgb(52, 146, 235);';
    },
    filteredList() {
      return this.list.filter((entry) => {
        if (this.hideBuildin && entry.name.startsWith('cc.')) {
          return false;
        }
        if (!this.includeInvisible && !entry.visible) {
          return false;
        }
        if (this.exactMatch) {
          return entry.name.toLowerCase() == this.searchStr.toLowerCase();
        }
        return true;
      });
    },
    panelStyle() {
      if (this.searchStr.length > 0) {
        return 'right:0;';
      }
      return 'right:302;';
    },
  },
  created() {
    this.kd = (arg) => {
      if ((arg.key == 27 || arg.keyCode == 27) && this.searchStr.trim() != '') {
        this.clearSearch();
        arg.stopImmediatePropagation();
        arg.stopPropagation();
      }
      if (arg.key == 'p' && (arg.metaKey || arg.ctrlKey)) {
        arg.stopImmediatePropagation();
        arg.stopPropagation();
        arg.preventDefault();
        v.openDevToolsTab(true);
      }
    };
    document.addEventListener('keydown', this.kd, true);
    searchVm = this;
  },
  beforeDestroy() {
    document.removeEventListener('keydown', this.kd, true);
  },
  template:
    '\n    <div class="searchPanel" :style="panelStyle">\n        <div class="searchTitle" v-show="list.length>0">\n            <!-- 结果: -->\n            <label>{{filteredList.length}}/{{list.length}}</label>\n            <div style="flex:1"></div>\n            <label><input type="checkbox" v-model="exactMatch" />完全匹配   </label>  \n            <label><input type="checkbox" v-model="hideBuildin" />隐藏内建组件   </label>  \n            <label><input type="checkbox" v-model="includeInvisible" />包含不可见节点   </label>            \n            <span class="iconfont icon-shanchu" @click="clearSearch"></span>\n        </div>        \n        <div class="searchList" v-show="list.length>0">\n            <div class="searchItem" @mouseover="v.overNode(c.nodeUuid, c.uuidPath)" @mouseout="v.outNode" v-for="(c,i) in filteredList" >\n                <hr>\n                <com-icon :comName="c.name" iconType="component"></com-icon>\n                <span>{{c.name}}</span>\n                \n                <span v-if="!c.visible" >不可见</span>\n                <br>\n                <a @click="locate(c.uuidPath)">\n                <!-- <span class="iconfont icon-dingwei"></span> -->\n                    <span class="itemPath">{{c.path}}</span>\n                </a>\n            </div>\n            <hr v-show="n!=null">\n        </div>\n        <div class="searchTitle" v-if="n!=null">\n            在节点:\n            <a @click="v.selectNode(n.id)">[<span :style="prefabColor">{{calcName}}</span>]</a>\n            中搜索\n            <a @click="n=null"><span class="iconfont icon-wrong2" ></span></a>\n            <div style="flex:1"></div>\n        </div>\n        <div class="searchBox">\n            <span class="iconfont icon-sousuo"></span>\n            <input ref="tf" @contextmenu="searchInputContext" @input="onChange" type="search" :placeholder="\'搜索组件\'" v-model="searchStr" />\n        </div>\n    </div>\n    ',
});
Vue.component('NodeView', {
  props: {
    n: Object,
    deep: Number,
  },
  data() {
    return {
      bold: false,
      close: !(this.n.name == 'Canvas' && this.deep == 1) && !v.openNodes.has(this.n.id),
      selected: this.n.id == v.selectedNode,
      childSelected: this.children?.some((arg) => arg.id == v.selectedNode),
    };
  },
  watch: {
    close(newVal, oldVal) {
      if (
        !newVal &&
        this.n.isFairyCom &&
        setting.displayAsFairyTree &&
        setting.hideFairyComContainer
      ) {
        v.syncOpenFcom(this.n.id);
      }
    },
  },
  computed: {
    needUseChildChilren() {
      return (
        (setting.displayAsFairyTree &&
          setting.hideFairyComContainer &&
          this.n.isFairyCom &&
          this.n.children.length == 1 &&
          this.n.children[0].name == 'Container') ||
        (v.hide3dRootNode &&
          this.n.children.length == 1 &&
          this.n.children[0].name == 'RootNode' &&
          this.n.children[0].children[0]?.isMeshRender)
      );
    },
    children() {
      if (this.needUseChildChilren) {
        return this.n.children[0].children;
      }
      return this.n.children;
    },
    realDeep() {
      return this.deep;
    },
    isShowLine() {
      return v.dragingEN?.id == this.n.id;
    },
  },
  created() {
    v.$on('selectedNode_changed', this.updateSelected);
    v.$on('locateNode', this.onLocateNode);
    this.bold = v.openNodes.has(this.n.id);
    if (this.n.name == 'Canvas') {
      v.syncOpen(this.n.id, !this.close);
    }
  },
  beforeDestroy() {
    v.$off('locateNode', this.onLocateNode);
    v.$off('selectedNode_changed', this.updateSelected);
  },
  methods: {
    onLocateNode(inputEvent) {
      if (inputEvent.has(this.n.id)) {
        this.close = false;
      }
      this.bold = inputEvent.has(this.n.id);
    },
    updateSelected() {
      this.selected = this.n.id == v.selectedNode;
      this.childSelected = this.children?.some((arg) => arg.id == v.selectedNode);
    },
    dragstart(arg) {
      v.dragingSN = arg;
    },
    dragenter(arg) {
      v.pushLog(new Date().toLocaleTimeString(), 'consoleLog', arg.name);
      v.dragingEN = arg;
    },
    dragend() {
      wv.executeJavaScript(`__swapPos('${v.dragingSN.id}','${v.dragingEN.id}')`);
      v.dragingEN = null;
      v.dragingSN = null;
    },
  },
  template:
    '\n    <div class="node" draggable \n        @dragstart.stop="dragstart(n)" @dragenter.stop="dragenter(n)" @dragend.stop="dragend">\n        <hr v-if="isShowLine">\n        <node-view-title :bold="bold" :selected="selected" :n="n" :childCount="n.childCount" v-model="close" :deep="deep"></node-view-title>\n        <node-view v-if="!close"  v-for="sn in children" :n="sn" :deep="realDeep+1" :key="sn.id">\n        </node-view>\n        <node-outline v-if="deep>0 && !close" :deep="deep" :curr="childSelected" :n=\'n\'></node-outline>\n    </div>',
});
Vue.component('NodeOutline', {
  props: ['deep', 'curr', 'n'],
  template: '\n    <span class="nodeTitleOutline" :style="outlineLeft"></span>\n    ',
  computed: {
    outlinePadding() {
      return (this.deep - 1) * 20 + 7;
    },
    padding() {
      let tmp = this.n.childCount > 0 ? 21 : 0;
      return this.deep * 20 - tmp + 7 + (this.deep == 1 ? 1 : 0.7);
    },
    outlineLeft() {
      return `left:${this.padding}px;opacity:${this.curr ? 1 : 0.2};`;
    },
  },
});
Vue.component('NodeViewTitle', {
  props: ['n', 'bold', 'deep', 'close', 'selected', 'childCount'],
  model: {
    prop: 'close',
    event: 'change',
  },
  template:
    '\n        <div :id="refName" @mouseover="overNode" @mouseout="outNode" class="nodeTitle" @click="selectNode()" :style="nodePadding+selectedBg+isBold" @contextmenu.stop="onContextMenu">\n            <!-- <span :style="nodePadding" v-if="children.length==0"></span> -->\n            <span @click.stop="toggleNode()" :style="iconTransform" v-if="childCount>0" class="nodearrow iconfont icon-shangsanjiao"></span>\n            \n            <span :style="disable" ><com-icon v-if="showNodeIcon" :comName="n.rc" :iconType="iconType"></com-icon>{{nodeName}}</span>\n            <span class="dcDesc" :style="selectedDc">{{dcDesc}}</span>\n            <a v-if="!n.autoUpdate" @click.stop="forceUpdateTree" class="iconfont icon-shuaxin"></a>\n            <span v-if="isLockedDragNode" class="iconfont icon-drag"></span>\n        </div>\n    ',
  watch: {
    childCount(newVal, oldVal) {
      if (this.deep == 1) {
        this.$el.style = this.nodePadding + this.selectedBg + this.isBold;
      }
    },
  },
  computed: {
    iconType() {
      if (this.n.rc?.startsWith('node-')) {
        return 'node';
      }
      return 'component';
    },
    showNodeIcon() {
      return setting.showNodeIcon && v.bigThan3_8_0 && !v.eq3_8_0;
    },
    isLockedDragNode() {
      return v.lockNode == this.n.id;
    },
    isBold() {
      return '';
    },
    calcName() {
      if (setting.displayAsFairyTree) {
        return this.n.gobjName || this.n.name;
      }
      return this.n.name;
    },
    nodeName() {
      return this.pre + this.calcName + this.childrenCount + (this.n.prefabChanged ? '\x20*' : '');
    },
    childrenCount() {
      let tmp = this.n.childCount;
      if (setting.showChildrenCount && tmp > 0) {
        return ` [${tmp}]`;
      }
      return '';
    },
    pre() {
      if (this.n.breaks) {
        return '⭕️';
      }
      return '';
    },
    iconTransform() {
      let tmp = this.close ? 'transform:rotate(90deg)' : 'transform:rotate(180deg)';
      return `display: inline-block;${tmp}`;
    },
    refName() {
      if (this.selected) {
        return 'selectedNode';
      }
      return '';
    },
    nodePadding() {
      let tmp = this.n.childCount > 0 ? 20.6 : 0;
      return `padding-left:${this.deep * 20 - tmp}px;`;
    },
    prefabColor() {
      if (!this.n.isPrefab) {
        if (this.selected) {
          return 'color:black;';
        }
        return '';
      }
      if (this.n.isLinkedPrefab) {
        if (this.selected) {
          return 'color:#0aab10;';
        }
        return 'color:#3FC345;';
      }
      if (this.selected) {
        return 'color:#0070ff;';
      }
      return 'color:rgb(52, 146, 235);';
    },
    bold() {
      if (this.n.isPrefabRoot) {
        return `font-weight:bolder;font-size:${setting.prefabFontSize}em;`;
      }
      return 'font-weight:normal;';
    },
    txtShadow() {
      if (this.n.isPrefab == '') {
        return '';
      }
      return 'text-shadow: black 1px 1px 2px;';
    },
    background() {
      if (this.selected) {
        return 'background-color:rgba(204, 204, 204, 1);';
      }
      return '';
    },
    selectedBg() {
      if (setting.glass) {
        if (this.selected) {
          return 'color:black;background-color:rgba(255, 255, 255, 0.5);';
        }
        return '';
      }
      return `${this.bold}${this.prefabColor}${this.background}`;
    },
    selectedDc() {
      if (this.selected) {
        return 'color:rgb(14, 127, 233)';
      }
      return '';
    },
    nodeNameMargin() {
      if (this.n.isPrefabRoot) {
        return `margin-left:-${(setting.prefabFontSize - 1) / 3}em;`;
      }
      return '';
    },
    disable() {
      if (this.n.activeInHierarchy && this.n.opacityInHierarchy) {
        return `${this.nodeNameMargin}`;
      }
      return `${this.nodeNameMargin}opacity:0.5;`;
    },
    rtypeDesc() {
      let tmp = [];
      const rtypeMap = this.n.rtype;
      for (let tmp2 in rtypeMap) {
        tmp.push(`${tmp2}:${rtypeMap[tmp2]}`);
      }
      return tmp.join(',');
    },
    dcDesc() {
      if (this.n.dc == undefined) {
        return '';
      }
      if (this.n.rtype && Object.keys(this.n.rtype).length > 0) {
        return ` ${this.n.dc} + ${this.rtypeDesc}`;
      } else {
        if (this.n.dc == 0) {
          return '';
        }
        return ` ${this.n.dc}`;
      }
    },
  },
  methods: {
    forceUpdateTree() {
      v.forceUpdateTree();
    },
    toggleNode() {
      v.syncOpen(this.n.id, this.close);
      this.$emit('change', !this.close);
    },
    selectNode() {
      v.selectNode(this.n.id);
    },
    onContextMenu() {
      menuId = this.n.id;
      menuNode = this.n;
      nodeMenu.items.shift();
      remote.getCurrentWindow().focus();
      nodeMenu.popup(remote.getCurrentWindow());
    },
    overNode() {
      wv.executeJavaScript(`if(window["__drawRect"])__drawRect('${this.n.id}')`);
    },
    outNode() {
      wv.executeJavaScript('if(window["__clearRect"])__clearRect()');
    },
  },
});
Vue.component('Spacer', {
  template: '\n    <div class="flex1"></div>\n    ',
});
let consoleMenu = new Menu();
consoleMenu.append(
  new MenuItem({
    label: 'Clear Logs',
    click() {
      v.logs = [];
    },
  })
);
Vue.component('ConsolePanel', {
  data() {
    return {
      type: 'All',
      types: ['All', 'Log', 'Error', 'Warn'],
      filterStr: '',
      code: '',
      codeTip: [],
      tipIndex: 0,
      atBottom: true,
    };
  },
  computed: {
    logs() {
      if (this.type == 'All') {
        return v.bigLogs.filter((entry) =>
          entry.d.toLowerCase().includes(this.filterStr.toLowerCase())
        );
      }
      return v.bigLogs.filter(
        (entry) => entry.t.endsWith(this.type) && entry.d.includes(this.filterStr)
      );
    },
  },
  mounted() {
    this.scrollLogToBottom();
  },
  updated() {
    this.scrollLogToBottom();
  },
  methods: {
    checkBottom() {
      let tmp = this.$refs.logsMain;
      this.atBottom = tmp.scrollHeight - tmp.clientHeight == tmp.scrollTop;
    },
    showMenu() {
      consoleMenu.popup(remote.getCurrentWindow());
    },
    clearLogs() {
      v.logs = [];
    },
    scrollLogToBottom() {
      if (!this.atBottom) {
        return;
      }
      let tmp = this.$refs.logsMain;
      this.$nextTick(() => {
        tmp.scrollTop = tmp.scrollHeight;
      });
    },
    gotoStore() {
      remote.shell.openExternal('https://store.cocos.com/app/detail/2940');
    },
    gotoScM() {
      remote.shell.openExternal('https://forum.cocos.org/t/topic/116310');
    },
    exec() {
      this.codeTip = [];
      if (this.code.trim() != '') {
        let tmp = this.code;
        v.pushLog(new Date().toLocaleTimeString(), 'consoleLog', `> ${tmp}:`);
        if (
          !tmp.startsWith('var ') &&
          !tmp.startsWith('var ') &&
          !tmp.startsWith('console.') &&
          !tmp.startsWith('cc.log')
        ) {
          tmp = `console.log(${tmp})`;
        }
        let tmp2 = (arg) => {
          if (arg != null) {
            v.pushLog(new Date().toLocaleTimeString(), 'consoleLog', `${arg}`);
          }
          this.code = '';
        };
        if (highElectron) {
          wv.executeJavaScript(tmp).then(tmp2);
        } else {
          wv.executeJavaScript(tmp, tmp2);
        }
      }
    },
    up() {
      if (this.tipIndex == 0) {
        this.tipIndex = this.codeTip.length - 1;
      } else {
        this.tipIndex--;
      }
      this.$nextTick().then(() => {
        let tmp = this.$refs.selected[0];
        if (tmp) {
          tmp.scrollIntoViewIfNeeded(false);
        }
      });
    },
    down() {
      if (this.tipIndex == this.codeTip.length - 1) {
        this.tipIndex = 0;
      } else {
        this.tipIndex++;
      }
      this.$nextTick().then(() => {
        let tmp = this.$refs.selected[0];
        if (tmp) {
          tmp.scrollIntoViewIfNeeded(false);
        }
      });
    },
    esc() {
      this.codeTip = [];
    },
    tab() {
      let tmp = this.codeTip[this.tipIndex][0];
      let tmp2 = this.code.split('.');
      tmp2.pop();
      if (!isNaN(tmp)) {
        this.code = `${tmp2.join('.')}[${tmp}]`;
      } else {
        tmp2.push(tmp);
        this.code = tmp2.join('.');
      }
      this.codeTip = [];
      return false;
    },
    getTip() {
      if (this.code.trim() == '') {
        this.codeTip = [];
      } else {
        let tmp = `__codeTip('${this.code}')`;
        let tmp2 = (arg) => {
          this.tipIndex = 0;
          this.codeTip = arg;
        };
        if (highElectron) {
          wv.executeJavaScript(tmp).then(tmp2);
        } else {
          wv.executeJavaScript(tmp, tmp2);
        }
      }
    },
    splitMsg(arg) {
      let tmp = RegExp(`(${this.filterStr})`, 'i');
      return arg.split(tmp);
    },
  },
  template:
    '\n    <div class="consolePanel">\n        <div class="topMenu">\n            <!-- <a @click="clearLogs" title="clear logs">\n                <span class="iconfont icon-wrong2"></span>\n            </a> -->\n            <input placeholder="输入关键字过滤日志" type="search" v-model="filterStr" />\n            <label v-for="t in types"><input type="radio" :value="t" v-model="type">{{t}}</label>\n\n            <label><input @change="setting.saveToStorage()" type="checkbox" v-model="setting.clearLogAfterRefresh" />刷新后清空日志</label>\n            <a @click="gotoStore">觉得好用？给个五星吧</a>\n            新功能:<a @click="gotoScM">快捷键管理器</a>\n        </div>\n        <hr>\n        <div class="logs flex1" ref="logsMain" @contextmenu.stop="showMenu" @scroll="checkBottom">\n            <div class="logItem" v-for="l in logs" :style="{color:v.logColor(l.t)}">\n                <span class="logTime">{{l.time}}:</span>\n                <!-- {{l.d}} -->\n                <span v-if="filterStr.trim()==\'\'">{{l.d}}</span>\n                <span v-if="filterStr.trim()!=\'\'" v-for="d in splitMsg(l.d)" :class="{filter:d.toLowerCase()==filterStr.toLowerCase()}">{{d}}</span>\n            </div>\n        </div>\n        <input @keydown.tab.prevent="tab" @keyup.esc.stop="esc" @keydown.up.prevent="up" @keydown.down.prevent="down" @keyup.enter="exec" @input="getTip" placeholder="在此输入代码" type="text" v-model="code"/>\n        <div class="codeTips" v-show="codeTip.length>0">\n            <div class="helpCon">\n                <span class="help"><b>TAB</b>: 选择并填充</span>  \n                <span class="help"><b>UP/DOWN</b>: 切换</span> \n                <span class="help"><b>ENTER</b>: 执行</span>\n            </div>\n            <hr>\n            <div class="tipsCon">\n                <div :ref="tipIndex==i?\'selected\':null" :class="{tipItem:true,selected:tipIndex==i}" v-for="(t,i) in codeTip" :key="t">\n                    <b>{{t[0]}}</b>:<span>{{t[1]}}</span>                \n                </div>\n            </div>\n        </div>\n    </div>\n    ',
});
Vue.component('LocalStoragePanel', {
  data() {
    return {
      lcStorage: {},
    };
  },
  computed: {
    keys() {
      return Object.keys(this.lcStorage);
    },
  },
  created() {
    let tmp =
      '\n        var o2 = {}\n        Object.keys(cc.sys.localStorage).forEach(function(k){\n            o2[k] = cc.sys.localStorage[k]\n        })\n        o2\n        ';
    let tmp2 = (arg) => {
      this.lcStorage = arg;
    };
    if (highElectron) {
      wv.executeJavaScript(tmp).then(tmp2);
    } else {
      wv.executeJavaScript(tmp, tmp2);
    }
  },
  methods: {
    del(arg) {
      let tmp = `cc.sys.localStorage.removeItem('${arg}')`;
      if (highElectron) {
        wv.executeJavaScript(tmp);
      } else {
        wv.executeJavaScript(tmp);
      }
      Vue.delete(this.lcStorage, arg);
    },
  },
  template:
    '\n    <div>\n        <br>\n        <div class="topSticky">本地存储</div>\n        <!-- <hr> -->\n        <div class="localStorageCon">\n            <span v-for="k in keys" :key="k" class="varItem" style="color:white">\n                {{k}}: \n                <span class="varItemValue">{{lcStorage[k]}}</span>\n                <a @click.stop="del(k)"><span class="iconfont icon-wrong2"></span></a>\n            </span>\n        </div>\n    </div>',
});
Vue.component('StatisticPanel', {
  methods: {
    toggle() {
      v.toggleStatistic();
    },
  },
  computed: {
    btnLabel() {
      if (v.statisticing) {
        return '停止';
      }
      return '开始';
    },
  },
  template:
    '\n    <div class="cocosPanel">\n        <button @click="toggle">{{btnLabel}}</button>\n    </div>\n    ',
});
let _filterSet = new Set(['CollisionManager', 'Collision_DebugDraw', 'isDynamicAtlasDebugShow']);
Vue.component('CocosPanel', {
  data() {
    return {
      ccVars: {},
      lcStorage: {},
    };
  },
  computed: {
    keys() {
      return Object.keys(this.ccVars)
        .sort()
        .filter((entry) => !_filterSet.has(entry));
    },
  },
  created() {
    this.refreshVars();
  },
  methods: {
    refreshVars() {
      let tmp =
        '\n            var o = {}\n            for(var k in window){\n                if(k.startsWith("CC_")){\n                    o[k] = window[k]\n                }\n            }\n            if(cc){\n                for(let k in cc.sys){\n                    if(k.startsWith("is")){\n                        if(typeof cc.sys[k] != "function"){\n                            o[k] = cc.sys[k]\n                        }\n                    }\n                }\n                try{\n                o["enabledDynamicAtlas"] = cc.dynamicAtlasManager?.enabled ?? cc.internal.dynamicAtlasManager.enabled\n                }catch(e){\n                }\n                try{\n                    o["isDynamicAtlasDebugShow"] = cc.find("DYNAMIC_ATLAS_DEBUG_NODE") != null\n                }catch(e){\n                }\n                \n                try{\n                    o["enabledRetina"] = cc.view.isRetinaEnabled()\n                }catch(e){\n                }\n            \n                try{\n                    o["ENGINE_VERSION"] = cc.ENGINE_VERSION\n                }catch(e){\n                }\n\n                try{\n                    o["CollisionManager"] = cc.director.getCollisionManager?.().enabled\n                }catch(e){\n                }\n\n                try{\n                    o["Collision_DebugDraw"] = cc.director.getCollisionManager?.().enabledDebugDraw\n                }catch(e){\n                }\n            \n            }\n            \n            o\n            ';
      let tmp2 = (arg) => {
        this.ccVars = arg;
      };
      if (highElectron) {
        wv.executeJavaScript(tmp).then(tmp2);
      } else {
        wv.executeJavaScript(tmp, tmp2);
      }
    },
    getStyle(arg) {
      if (this.ccVars[arg]) {
        return 'color:white;';
      }
      return 'color:grey;';
    },
    syncColEnable() {
      wv.executeJavaScript(
        `cc.director.getCollisionManager().enabled = ${this.ccVars.CollisionManager}`
      );
    },
    syncColDebugDraw() {
      wv.executeJavaScript(
        `cc.director.getCollisionManager().enabledDebugDraw = ${this.ccVars.Collision_DebugDraw}`
      );
    },
    toggleDynamicAtlasShow() {
      let tmp = `cc.dynamicAtlasManager.showDebug(${this.ccVars.isDynamicAtlasDebugShow});${this.ccVars.isDynamicAtlasDebugShow}`;
      wv.executeJavaScript(tmp);
    },
  },
  template:
    '\n    <div class="cocosPanel">\n        <div class="topSticky"> 引擎版本: {{ccVars.ENGINE_VERSION}}</div>\n        <!-- <hr> -->\n        <div class="varsCon">\n            <span v-for="k in keys" :key="k" class="varItem" :style="getStyle(k)">{{k}}: {{ccVars[k]}}</span>\n        </div>\n        <!-- <hr> -->\n        <div class="varsCon">\n                <!-- <label class="varItem">\n                    <input @change="syncColEnable" type="checkbox" v-model="ccVars.CollisionManager" />\n                    CollisionManager\n                </label>\n                <label class="varItem">\n                    <input @change="syncColDebugDraw" type="checkbox" v-model="ccVars.Collision_DebugDraw" />\n                    Collision_DebugDraw\n                </label>\n                <label class="varItem" v-if="ccVars.enabledDynamicAtlas && ccVars.CC_PREVIEW">\n                    <input @change="toggleDynamicAtlasShow" type="checkbox" v-model="ccVars.isDynamicAtlasDebugShow" />\n                    Show DynamicAtlas\n                </label> -->\n        </div>\n        <!-- <hr> -->\n        <local-storage-panel></local-storage-panel>\n    </div>\n    ',
});
Vue.component('ResolutionResizer', {
  data() {
    return {
      size: [320, 480],
      isPortrait: false,
    };
  },
  mounted() {
    if (bigThan3_8_5) {
      setTimeout(() => {
        this.$el.remove();
        wv.style.resize = 'both';
        wv.style.overflow = 'hidden';
        wv.style.minWidth = '280px';
        wv.style.minHeight = '200px';
        wv.addEventListener(
          'mousedown',
          () => {
            this.addBg();
          },
          true
        );
      }, 1000);
    }
  },
  created() {
    this.syncSettingValues();
    let self = this;
    setting.$on('settingSize_change', () => {
      self.syncSettingValues();
    });
  },
  computed: {
    w() {
      if (this.isPortrait) {
        return this.size[0];
      }
      return this.size[1];
    },
    h() {
      if (this.isPortrait) {
        return this.size[1];
      }
      return this.size[0];
    },
    resizeStyle() {
      return 'resize:both;overflow:auto;';
    },
    whStyle() {
      return `width:${this.w}px;height:${this.h}px;`;
    },
  },
  methods: {
    syncSettingValues() {
      this.size = setting.size;
      this.isPortrait = setting.isPortrait;
      this.$forceUpdate();
      if (bigThan3_8_5) {
        setTimeout(() => {
          wv.style.width = this.w;
          wv.style.height = this.h;
        }, 0);
      }
    },
    onResize1() {
      let { width: width, height: height } = bigThan3_8_5 ? wv.style : this.$el.style;
      let tmp = Number(width.slice(0, -2));
      let tmp2 = Number(height.slice(0, -2));
      if (tmp == 0 || tmp2 == 0) {
        return;
      }
      tmp = Math.max(280, tmp);
      tmp2 = Math.max(200, tmp2);
      setting.isPortrait = tmp < tmp2;
      this.setSize([tmp, tmp2]);
    },
    setSize(size) {
      if (size[0] == 0 || size[1] == 0) {
        return;
      }
      size.sort((a2, b) => a2 - b);
      if (size.join(',') == setting.size.join(',')) {
        return;
      }
      setting.size = size;
      this.$nextTick().then(() => {
        wv.executeJavaScript('setTimeout(__resizeCvn,70)');
        v.syncBv(false);
      });
    },
    addBg() {
      wv.style.pointerEvents = 'none';
      if (dwv) {
        dwv.style.pointerEvents = 'none';
      }
      window.addEventListener('mousemove', this.onResize1, true);
      window.addEventListener('mouseup', this.removeBg, true);
    },
    removeBg() {
      this.onResize1();
      wv.style.pointerEvents = 'unset';
      if (dwv) {
        dwv.style.pointerEvents = 'unset';
      }
      window.removeEventListener('mousemove', this.onResize1, true);
      window.removeEventListener('mouseup', this.removeBg, true);
      setting.saveToStorage();
      let tmp = this.$el;
      tmp.removeAttribute('style');
    },
  },
  template:
    '\n    <div class="ResolutionResizer"  @mousedown="addBg" >\n        <div :style="whStyle"></div>\n        <!-- <div ref="cover" class="movingCover" @mousemove="onResize1" @mouseup="removeBg"></div> -->\n    </div>\n    ',
});
Vue.component('ResolutionSelector', {
  data() {
    return {
      sizes: [
        {
          name: 'iPhone 4',
          s: [320, 480],
        },
        {
          name: 'iPhone 5',
          s: [320, 568],
        },
        {
          name: 'iPhone 7',
          s: [375, 667],
        },
        {
          name: 'iPhone 7 Plus',
          s: [414, 736],
        },
        {
          name: 'iPhone X',
          s: [375, 812],
        },
        {
          name: 'iPad',
          s: [768, 1024],
        },
        {
          name: 'HW P9',
          s: [540, 960],
        },
        {
          name: 'HW Mate9 Pro',
          s: [720, 1280],
        },
      ],
      showCustom: false,
      costomSize: {
        name: 'custom',
        s: [640, 960],
      },
    };
  },
  created() {
    setting.extraSizes = setting.extraSizes.filter((entry) => !Array.isArray(entry));
  },
  methods: {
    isCurrSize(arg) {
      return setting.size.join(',') == arg.join(',');
    },
    setSize(size) {
      setting.size = size;
      setting.saveToStorage();
      this.$nextTick().then(() => {
        wv.executeJavaScript('setTimeout(__resizeCvn,100)');
      });
      v.showResolutionSelector = false;
    },
    addCustom() {
      let tmp = this.costomSize.s.concat();
      tmp.sort((a2, b) => a2 - b);
      setting.extraSizes.push({
        name: this.costomSize.name,
        s: tmp,
      });
      setting.saveToStorage();
      this.showCustom = false;
    },
    delSize(arg) {
      setting.extraSizes.splice(arg, 1);
      setting.saveToStorage();
    },
  },
  template:
    '\n    <div class="ResolutionSelector" @click.stop>\n        <label>\n            <input @change="setting.syncPortrait" type="checkbox"  v-model="setting.isPortrait" />\n            竖屏\n        </label>\n        <hr>\n\n        <div @click="setSize(s.s)" class="resoItem" v-for="s in sizes" :key="s" >\n            <span class="sizeName">\n                {{s.name}}\n                <spacer />\n                {{s.s.join("*")}}\n            </span>\n            <span class="iconfont icon-right" v-if="isCurrSize(s.s)"></span>\n            <span class="flex1"></span>\n        </div>\n        <hr v-if="setting.extraSizes.length>0">\n        <div @click="setSize(s.s)" class="resoItem" v-for="(s,i) in setting.extraSizes" :key="s" >\n            <span class="sizeName">\n                {{s.name}}\n                <spacer />\n                {{s.s.join("*")}}\n            </span>\n            <span class="iconfont icon-right" v-if="isCurrSize(s.s)"></span>\n            <!-- <span class="flex1"></span> -->\n            <a @click.stop="delSize(i)"><span class="iconfont icon-wrong2"></span></a>\n        </div>\n        <span class="settingDesc">\n            拖拽游戏区域右下角可自动调节分辨率\n        </span>\n        <hr>\n        <a v-show="!showCustom" @click.stop="showCustom=true">\n            添加自定义分辨率\n        </a>\n        <div v-show="showCustom" style="display:flex;flex-direction:column;">\n            名称:<input type="text" v-model="costomSize.name" />\n            宽度:<input type="number" v-model.number="costomSize.s[0]" />\n            \n            高度:<input type="number" v-model.number="costomSize.s[1]" />\n            \n            <div style="display:flex">\n                <a @click.stop="addCustom()">确认</a>\n                <spacer />\n                <a @click.stop="showCustom=false">取消</a>\n            </div>\n        </div>\n    </div>',
});
Vue.component('MyHelp', {
  data() {
    return {
      show: false,
    };
  },
  watch: {
    show(newVal, oldVal) {
      v.syncBv();
    },
  },
  template:
    '\n    <div class="helpPanel setting" v-show="show">\n    <div class="settingHeader">\n        <span class="iconfont icon-shanchu" @click="show=false" style="font-size: 1.5em;"></span>\n        <div class="settingTitle">帮助</div>\n    </div>\n        <h1>DrawCall分析</h1>\n        <ul>\n            <li>\n                <div class="helpTitle">怎么打开DrawCall分析</div>\n                在场景名称上右键\n            </li>\n            <li>\n                <div class="helpTitle">为什么有时不太准确?</div>\n                drawcall包含 数字 + mk + gh + ot， 不仅仅是数字;\n                <br>\n                目前仅计算了Sprite和Label(包含自动图集，动态图集，静态图集等因素)\n                <br>\n                Shader，Meterial产生的DrawCall暂时并未包含\n                <br>\n                <br>\n                macro.BATCHER2D_MEM_INCREMENT 对DrawCall的影响也未考虑                \n            </li>\n            <li>\n                <div class="helpTitle">mk, gh, ot是什么意思?</div>\n                mk 是 Mask, gh 是 Graphics, ot is 其他渲染组件;\n                <br>\n                他们有很多因素来影响DrawCall，暂时不方便计算，所以现在仅仅在节点树标记出来，方便知道影响DrawCall的可能因素\n            </li>\n        </ul>\n        <hr>\n        <h1>FGUI支持</h1>\n        <ul>\n            <li>\n                <div class="helpTitle">为什么节点没有显示成FGUI结构</div>\n                首先要在设置开启fairyGUI，其次，ccc3.x版本要保证window["fgui"]可以访问\n            </li>\n        </ul>\n    </div>\n    ',
});
let __tempNodeTree = null;
let __lastNodeSet = new Set();
let __tempLogs = [];
let bv;
let wc;
let cw = remote.getCurrentWindow();
let winResizeTid;
let lastBound;
let v = new Vue({
  el: '#app',
  mounted() {
    document.addEventListener(
      'keydown',
      (inputEvent) => {
        if ((inputEvent.key == 27 || inputEvent.keyCode == 27) && this.showResolutionSelector) {
          this.showResolutionSelector = false;
        } else {
          if (inputEvent.key == 32 || inputEvent.keyCode == 32) {
            if (!setting.spaceToPause) {
              return;
            }
            if (inputEvent.target instanceof HTMLInputElement) {
              return;
            }
            if (inputEvent.target instanceof HTMLButtonElement) {
              return;
            }
            if (inputEvent.target instanceof HTMLTextAreaElement) {
              return;
            }
            if (inputEvent.target instanceof HTMLLinkElement) {
              return;
            }
            this.playOrPause();
          } else {
            if (inputEvent.key == ',' && (inputEvent.metaKey || inputEvent.ctrlKey)) {
              this.showSetting();
            } else {
              if (inputEvent.key == 'f' && (inputEvent.metaKey || inputEvent.ctrlKey)) {
                searchVm.startSearch(searchVm.searchStr);
                inputEvent.preventDefault();
              }
            }
          }
        }
      },
      true
    );
    let tmp = this.$refs.wv;
    let webviewEl = this.$refs.devtools;
    wv = tmp;
    wv.addEventListener('did-frame-navigate', (arg) => {
      wv.setUserAgent(setting.userAgent);
      if (arg.httpResponseCode != 404 || !arg.isMainFrame) {
        return;
      }
      if (this.mode == 1) {
        this.pushWarnLog(
          '还未构建web-mobile'
        );
      }
      if (this.mode == 3) {
        this.pushWarnLog(
          '还未构建web-desktop'
        );
      }
    });
    wv.addEventListener('dom-ready', async () => {
      let tmp2 = await wv.executeJavaScript("window['__logCount']!=undefined");
      if (tmp2) {
        return;
      }
      wv.executeJavaScript(
        `var __logCount=${setting.logCount};var __showDevToolInTab=${setting.showDevToolInTab}`
      );
      wv.executeJavaScript(str);
      setting.initMv({
        __lockDragNode: this.lockNode,
        __hover: this.hover,
        __designMode: this.designMode,
      });
      wc = wv.getWebContents
        ? wv.getWebContents()
        : remote.webContents.fromId(wv.getWebContentsId());
      setting?.setProxy?.(false);
      wc.setAudioMuted(setting.isMuted);
      if (!this.showDevToolInTab) {
        return;
      }
      if (wc.devToolsWebContents) {
        return;
      }
      if (!bv) {
        const tmp4 = webviewEl.getWebContents
          ? webviewEl.getWebContents()
          : remote.webContents.fromId(webviewEl.getWebContentsId());
        var tmp3 = tmp4.getWebPreferences?.() ?? tmp4.getLastWebPreferences?.();
        tmp3.nodeIntegration = true;
        bv = new BrowserView({
          backgroundColor: '#2e2c29',
          webPreferences: tmp3,
        });
        const tmp5 = 'document.createElement(")';
        if (!bigThan3_8_5) {
          bv.webContents.executeJavaScript(dwStr);
          bv.webContents.on('ipc-message', (tmp6, arg2) => {
            switch (arg2) {
              case 'DebuggerPaused':
                v.openDevToolsTab();
                try {
                  devtoolsContents
                    .executeJavaScript(
                      "Common.settings.moduleSetting('disablePausedStateOverlay').get()"
                    )
                    .then((arg) => {
                      if (!arg) {
                        devtoolsContents.executeJavaScript(
                          "Common.settings.moduleSetting('disablePausedStateOverlay').set(true)"
                        );
                      }
                    });
                } catch (err) {}
                break;
              default:
                break;
            }
          });
        }
        bv.setBounds({
          x: webviewEl.offsetLeft,
          y: webviewEl.offsetTop,
          width: webviewEl.offsetWidth,
          height: webviewEl.offsetHeight,
        });
        window.addEventListener('resize', () => {
          v.syncBv(false);
        });
      }
      dwv = webviewEl;
      this.syncBv(true);
      let devtoolsContents = bv.webContents;
      window.dwc = devtoolsContents;
      wc.setDevToolsWebContents(devtoolsContents);
      wc.openDevTools();
      if (!bigThan3_8_5) {
        return;
      }
      wc.debugger.attach();
      wc.debugger.on('message', async (tmp4, tmp5, tmp6) => {
        if (tmp5 == 'Debugger.paused') {
          v.openDevToolsTab();
        } else {
        }
      });
      await wc.debugger.sendCommand('Debugger.enable');
    });
    wv.addEventListener('did-finish-load', () => {
      v.clearTree();
    });
    function setNetworkCondition(arg) {
      if (!bv || !setting.showDevToolInTab) {
        return;
      }
      let devtoolsContents = bv.webContents;
      let tmp2 = `(async function(){
                let sdk;
                try{
                    sdk = await import("devtools://devtools/bundled/core/sdk/sdk.js");
                    
                }catch(e){
                    if(!sdk){
                        sdk = await import("devtools://devtools/bundled/sdk/sdk.js");
                    }
                }
                let n = sdk.NetworkManager;
                SDK.multitargetNetworkManager.setNetworkConditions(n["${arg}"]);
            })()
            `;
      devtoolsContents.executeJavaScript(tmp2);
    }
    wv.addEventListener('ipc-message', ({ args: args, channel: channel }) => {
      switch (channel) {
        case 'switchFast3G':
          setNetworkCondition('Fast3GConditions');
          break;
        case 'switchSlow3G':
          setNetworkCondition('Slow3GConditions');
          break;
        case 'switchOffline':
          setNetworkCondition('OfflineConditions');
          break;
        case 'switchOnline':
          setNetworkCondition('NoThrottlingConditions');
          break;
        case 'gameState':
          this.gamePaused = args[0];
          break;
        case 'locateNode':
          if (setting.simpleMode) {
            setting.toggleSimpleMode();
          }
          this.locateNode(args[0]);
          break;
        case 'consoleLog':
        case 'consoleError':
        case 'consoleWarn':
          this.pushLog(new Date().toLocaleTimeString(), channel, args[0]);
          break;
        case 'canUpdateTree':
          this.canUpdateTree = args[0];
          break;
        case 'updateTree':
          __tempNodeTree = args[0];
          this.treeUpdate = 0;
          break;
        case 'sendStatistic':
          this.statistics = args[0];
          break;
        case 'showNodeDetail':
          if (this.nodeDetail) {
            delete this.nodeDetail.gobjName;
            Object.assign(this.nodeDetail, args[0]);
          } else {
            this.nodeDetail = args[0];
          }
          break;
      }
    });
  },
  data: {
    bigThan3_8_0: false,
    eq3_8_0: false,
    bigThan3_5_1: false,
    iconMap: {},
    treeUpdate: 0,
    logUpdate: 0,
    gamePaused: false,
    canUpdateTree: false,
    logs: [],
    nodeTree: null,
    openNodes: new Set(),
    selectedNode: '',
    needScrollOneTime: false,
    nodeDetail: null,
    port: null,
    showResolutionSelector: false,
    designMode: false,
    tab: 0,
    mode: 0,
    urlParams: '',
    hover: 0,
    hide3dRootNode: false,
    dragingSN: null,
    dragingEN: null,
    lockNode: null,
    isMuted: false,
    showSceneDetail: false,
    inited: false,
  },
  watch: {
    tab(newVal, oldVal) {
      this.syncBv();
    },
  },
  computed: {
    showDevToolInTab() {
      return setting.showDevToolInTab;
    },
    designBtnStyle() {
      if (this.designMode) {
        return 'position:relative;color:rgb(52, 146, 235);';
      }
      return 'position:relative;';
    },
    hoverBtnStyle() {
      if (this.hover) {
        return 'position:relative;color:rgb(52, 146, 235);';
      }
      return 'position:relative;';
    },
    resolutionBtnStyle() {
      if (this.showResolutionSelector) {
        return 'color:rgb(52, 146, 235);';
      }
      return '';
    },
    hoverMark() {
      switch (this.hover) {
        case 0:
          return '';
        case 1:
          return '2D';
        case 2:
          return '3D';
      }
    },
    disableWebSec() {
      return setting.disableWebSec;
    },
    winTitle() {
      let tmp = `Cocos Inspector v${version}`;
      let tmp2 = {
        0x0: '预览模式',
        0x1: '构建移动端模式',
        0x2: '自定义页面',
        0x3: '构建桌面端模式',
      }[this.mode];
      return `${tmp} - ${tmp2}`;
    },
    gameUrl() {
      if (this.mode == 2 && setting.customUrl) {
        return setting.customUrl;
      }
      let tmp = '';
      if (this.mode > 0) {
        tmp =
          this.mode == 1
            ? 'web-mobile/web-mobile/index.html'
            : 'web-desktop/web-desktop/index.html';
      }
      let tmp2 = this.urlParams.trim();
      if (tmp2 != '') {
        tmp += tmp2.startsWith('?') ? tmp2 : `?${tmp2}`;
      }
      return `http://localhost:${this.port}/${tmp}`;
    },
    pauseIcon() {
      return `iconfont ${this.gamePaused ? 'icon-bofangsanjiaoxing' : 'icon-iconfront-'}`;
    },
    showRefreshTreeBtn() {
      return this.canUpdateTree && !setting.autoUpdateTree;
    },
    sceneName() {
      if (this.nodeTree) {
        return this.nodeTree.name || ('当前场景');
      }
      return '';
    },
    smallLogs() {
      if (setting.logCount == 0) {
        return [];
      }
      return this.logs.slice(-setting.logCount);
    },
    bigLogs() {
      return this.logs.slice(-100);
    },
  },
  created() {
    const windowTitle = remote.getCurrentWindow().getTitle();
    if (!windowTitle.startsWith('Cocos Inspector')) {
      this.$destroy();
      return;
    }
    this.checkUrlParams();
    let tmp = location.search.slice(1).split('&');
    this.port = tmp[0].split('=')[1];
    this.mode = tmp[1].split('=')[1];
    this.switchMode(this.mode);
    this.$nextTick().then(() => {
      this.$el.style.visibility = 'visible';
    });
    requestAnimationFrame(this.everyFrame);
    this.$nextTick().then(() => {
      this.inited = true;
      this.pushNormalLog(
        `Cocos Inspector v${version}启动完成`
      );
    });
    window.addEventListener('unload', () => {
      this.$destroy();
    });
  },
  destroyed() {
    if (bv) {
      if (bv.webContents) {
        bv.webContents.destroy();
      }
      dwc = null;
      bv = null;
    }
  },
  methods: {
    openDevToolsTab(arg = false) {
      this.tab = 1;
      if (arg) {
        try {
          dwc?.executeJavaScript?.("UI.actionRegistry.action('quickOpen.show').execute()");
          this.$nextTick().then(() => {
            dwc?.focus?.();
          });
        } catch (err) {}
      }
    },
    overNode(tmp, arg2 = []) {
      wv.executeJavaScript(`if(window["__drawRect"])__drawRect('${tmp}', ${JSON.stringify(arg2)})`);
    },
    outNode() {
      wv.executeJavaScript('if(window["__clearRect"])__clearRect()');
    },
    syncBv(arg = true) {
      if (
        bv &&
        this.tab == 1 &&
        setting.showDevToolInTab &&
        dwv &&
        !setting.show &&
        !this.$refs.help.show
      ) {
        if (arg && !cw.getBrowserView()) {
          cw.addBrowserView(bv);
        }
        if (
          lastBound &&
          lastBound.width == dwv.offsetWidth &&
          lastBound.height == dwv.offsetHeight
        ) {
          return;
        }
        if (bigThan3_8_5) {
          clearTimeout(winResizeTid);
          winResizeTid = setTimeout(() => {
            lastBound = {
              x: dwv.offsetLeft,
              y: dwv.offsetTop,
              width: dwv.offsetWidth,
              height: dwv.offsetHeight,
            };
            bv.setBounds(lastBound);
          }, 30);
        } else {
          bv.setBounds({
            x: 0,
            y: 0,
            width: 2,
            height: 2,
          });
          this.$nextTick().then(() => {
            this.$nextTick().then(() => {
              lastBound = {
                x: dwv.offsetLeft,
                y: dwv.offsetTop,
                width: dwv.offsetWidth,
                height: dwv.offsetHeight,
              };
              bv.setBounds(lastBound);
            });
          });
        }
      } else {
        if (lastBound && lastBound.x == -2) {
          return;
        }
        lastBound = {
          x: -2,
          y: -2,
          width: 1,
          height: 1,
        };
        bv.setBounds(lastBound);
      }
    },
    toggleSceneDetail() {
      this.showSceneDetail = true;
      this.selectNode('');
      wv.executeJavaScript('__getSceneDetail()');
    },
    toggleDrag(key) {
      if (this.lockNode != key) {
        this.lockNode = key;
      } else {
        this.lockNode = null;
      }
      if (this.lockNode && !this.designMode) {
        this.toggleDesignMode();
      }
      wv.executeJavaScript(`__toggleDrag('${this.lockNode}')`);
    },
    async syncOpenFcom(arg) {
      return await wv.executeJavaScript(`__syncOpenFcom('${arg}')`);
    },
    syncOpen(tmp, tmp2, tmp3 = true) {
      if (tmp2) {
        this.openNodes.add(tmp);
      } else {
        this.openNodes.delete(tmp);
      }
      wv.executeJavaScript(`__syncOpen('${tmp}', ${tmp2}, ${tmp3})`);
    },
    toggleSnd() {
      setting.toggleSnd();
    },
    everyFrame() {
      if (!this.simpleMode && this.treeUpdate == 1 && __tempNodeTree) {
        this.nodeTree = __tempNodeTree;
        if (this.needScrollOneTime) {
          this.$nextTick().then(() => {
            let tmp = document.querySelector('#selectedNode');
            if (tmp) {
              tmp.firstElementChild.scrollIntoViewIfNeeded();
            }
          });
          this.needScrollOneTime = false;
        }
        __tempNodeTree = null;
      }
      if (__tempLogs.length > 0) {
        this.logs.push(...__tempLogs);
        this.scrollLogToBottom();
        __tempLogs.length = 0;
      }
      requestAnimationFrame(this.everyFrame);
      if (this.treeUpdate < 1) {
        this.treeUpdate++;
      }
      if (this.logUpdate < 1) {
        this.logUpdate++;
      }
    },
    checkUrlParams() {
      if (setting.urlParams != this.urlParams) {
        return ((this.urlParams = setting.urlParams), true);
      }
      return false;
    },
    showAppMenu(inputEvent) {
      if (inputEvent.target instanceof HTMLInputElement) {
        return;
      }
      if (inputEvent.target instanceof HTMLButtonElement) {
        return;
      }
      remote.getCurrentWindow().focus();
      let tmp = appMenu.getMenuItemById('miniMode');
      tmp.checked = setting.simpleMode;
      appMenu.popup(remote.getCurrentWindow());
    },
    showMenu() {
      remote.getCurrentWindow().focus();
      treeMenu.getMenuItemById('showDc').checked = setting.showDc;
      treeMenu.getMenuItemById('hide3dRootNode').checked = v.hide3dRootNode;
      treeMenu.getMenuItemById('showChildrenCount').checked = setting.showChildrenCount;
      let tmp = treeMenu.getMenuItemById('showNodeIcon');
      tmp.checked = setting.showNodeIcon;
      tmp.visible = v.bigThan3_8_0;
      treeMenu.popup(remote.getCurrentWindow());
    },
    switchMode(arg) {
      this.mode = arg;
      remote.getCurrentWindow().title = this.winTitle;
      if (arg == 2 && !setting.customUrl) {
        this.pushWarnLog(
          '还未设置自定义页面'
        );
      }
    },
    pushLog(tmp, tmp2, tmp3) {
      if (!tmp) {
        tmp = new Date().toLocaleTimeString();
      }
      __tempLogs.push({
        time: tmp,
        t: tmp2,
        d: tmp3,
      });
      this.logUpdate = 0;
    },
    pushNormalLog(arg) {
      this.pushLog(null, 'consoleLog', arg);
    },
    pushWarnLog(arg) {
      this.pushLog(null, 'consoleWarn', arg);
    },
    scrollLogToBottom() {
      let tmp = this.$refs.logs;
      this.$nextTick(() => {
        tmp.scrollTop = tmp.scrollHeight;
      });
    },
    forceUpdateTree() {
      this.canUpdateTree = false;
      wv.executeJavaScript('__updateTree()');
    },
    selectNode(nodeId, getDetail = true) {
      this.selectedNode = nodeId;
      this.$emit('selectedNode_changed');
      if (!getDetail) {
        return;
      }
      if (nodeId == '') {
        return;
      }
      wv.executeJavaScript(`__getNodeDetail('${nodeId}')`);
    },
    locateNode(arg) {
      this.tab = 0;
      let tmp = arg.slice(-1)[0];
      let tmp2 = new Set(arg);
      tmp2.delete(tmp);
      tmp2.forEach((item) => {
        this.openNodes.add(item);
      });
      this.needScrollOneTime = true;
      wv.executeJavaScript(`__locateNode([${arg.map((item) => `"${item}"`)}])`);
      __lastNodeSet = tmp2;
      this.$emit('locateNode', tmp2);
      this.selectNode(tmp, false);
    },
    toggleNode(key) {
      if (this.openNodes.has(key)) {
        this.openNodes.delete(key);
      } else {
        this.openNodes.add(key);
      }
    },
    logColor(arg) {
      switch (arg) {
        case 'consoleLog':
          return 'unset';
        case 'consoleError':
          return 'red';
        case 'consoleWarn':
          return '#cc9138';
      }
    },
    playOrPause() {
      if (this.gamePaused) {
        wv.executeJavaScript('cc.game.resume()');
      } else {
        wv.executeJavaScript('cc.game.pause()');
      }
    },
    refresh() {
      if (!v.checkUrlParams()) {
        wv.reloadIgnoringCache();
      }
      this.clearTree();
    },
    clearTree() {
      this.nodeTree = null;
      this.selectedNode = null;
      this.nodeDetail = null;
      this.openNodes.clear();
      __lastNodeSet?.clear();
    },
    toggleFps() {
      setting.toggleFps();
    },
    toggleDesignMode() {
      this.designMode = !this.designMode;
      wv.executeJavaScript(
        `if(window['__toggleDesignMode']) __toggleDesignMode(${this.designMode})`
      );
    },
    toggleHover() {
      this.hover = this.hover == 0 ? 1 : 0;
      wv.executeJavaScript(`if(window['__setHover']) __setHover(${this.hover})`);
    },
    toggle3dHover() {
      this.hover = this.hover == 0 ? 2 : 0;
      wv.executeJavaScript(`if(window['__setHover']) __setHover(${this.hover})`);
    },
    compile() {
      this.pushLog(new Date().toLocaleTimeString(), 'consoleLog', '重新编译中...');
      wv.executeJavaScript('__reCompile()');
    },
    openWvDevTool() {
      wv.openDevTools();
    },
    showSetting() {
      setting.show = !setting.show;
    },
    showHelp() {
      v.$refs.help.show = true;
    },
  },
});
