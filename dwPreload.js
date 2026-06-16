const { ipcRenderer } = require('electron');

setTimeout(async () => {
  try {
    let sdk;
    try {
      sdk = await import('devtools://devtools/bundled/core/sdk/sdk.js');
    } catch (_e) {
      if (!sdk) {
        sdk = await import('devtools://devtools/bundled/sdk/sdk.js');
      }
    }
    function onDebuggerPaused() {
      ipcRenderer.send('DebuggerPaused');
    }
    let targetManager = sdk.SDKModel.TargetManager.instance();
    targetManager.addModelListener(
      sdk.DebuggerModel.DebuggerModel,
      sdk.DebuggerModel.Events.DebuggerPaused,
      onDebuggerPaused
    );
  } catch (err) {
    console.error(err);
  }
}, 2000);
