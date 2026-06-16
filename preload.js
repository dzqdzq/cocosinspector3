const { ipcRenderer } = require('electron');

global.sendGameState = (data) => {
  ipcRenderer.sendToHost('gameState', data);
};
global.locateNode = (id) => {
  ipcRenderer.sendToHost('locateNode', id);
};
global.sendLog = (log) => {
  ipcRenderer.sendToHost('consoleLog', log);
};
global.sendError = (err) => {
  ipcRenderer.sendToHost('consoleError', err);
};
global.sendWarn = (warn) => {
  ipcRenderer.sendToHost('consoleWarn', warn);
};
global.sendTree = (tree) => {
  ipcRenderer.sendToHost('updateTree', tree);
};
global.showNodeDetail = (detail) => {
  ipcRenderer.sendToHost('showNodeDetail', detail);
};
global.sendStatistic = (stat) => {
  ipcRenderer.sendToHost('sendStatistic', stat);
};
global.canUpdateTree = () => {
  ipcRenderer.sendToHost('canUpdateTree', true);
};
global.switchFast3G = () => {
  ipcRenderer.sendToHost('switchFast3G');
};
global.switchSlow3G = () => {
  ipcRenderer.sendToHost('switchSlow3G');
};
global.switchOffline = () => {
  ipcRenderer.sendToHost('switchOffline');
};
global.switchOnline = () => {
  ipcRenderer.sendToHost('switchOnline');
};
