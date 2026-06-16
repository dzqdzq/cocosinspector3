let devPort;
chrome.runtime.onConnect.addListener(function (port) {
  port.name == 'cocos-inspector' &&
    ((devPort = port), console.log('accept a devtool conn'));
});
chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
  return (devPort.postMessage(message), true);
});
