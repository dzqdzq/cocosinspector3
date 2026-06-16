function inspectCode() {
  window.postMessage(
    {
      name: 'inspectCurrCode',
    },
    '*'
  );
}
