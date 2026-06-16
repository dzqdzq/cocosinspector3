var temp = document.createElement('script');
temp.setAttribute('type', 'text/javascript');
temp.src = chrome.runtime.getURL('src/inject.js');
temp.onload = function () {
  this.parentNode?.removeChild(this);
};
document.head.appendChild(temp);
window.addEventListener('message', (event) => {
  event.source === window && chrome.runtime.sendMessage(event.data);
});
