let fs = require('fs'),
  path = require('path'),
  _configPath = path.join(__dirname, 'config.json'),
  __parentConfig = path.join(__dirname, '../cocos-inspector-config.json');

global.readConfig = () => {
  let content = '';
  if (fs.existsSync(__parentConfig)) {
    content = fs.readFileSync(__parentConfig, { encoding: 'utf-8' });
  } else {
    content = fs.readFileSync(_configPath, { encoding: 'utf-8' });
  }
  return JSON.parse(content);
};

global.saveConfig = (config) => {
  fs.writeFileSync(__parentConfig, JSON.stringify(config), { encoding: 'utf-8' });
};
