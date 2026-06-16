'use strict';

function fetchIcon(iconPath, defaultType) {
  const icon = new Editor.UI.Icon();
  icon.color = true;
  if (defaultType == 'component') {
    icon.default = defaultType;
    if (!Editor.UI.Icon.Map.component[iconPath]) {
      iconPath = 'component';
    }
  }
  icon.value = iconPath;
  const el = icon.shadowRoot?.querySelector('.container');
  if (iconPath.startsWith('cc.')) {
  } else if (iconPath != 'innerHTML') {
    return el?.innerHTML;
  }
  return el?.outerHTML;
}

async function savePrefab(changes) {
  const assetId = Object.keys(changes)[0];
  await Editor.Message.request('asset-db', 'open-asset', assetId);
  changes = Object.values(changes)[0];
  setTimeout(() => {
    syncNodeByFileId(null, changes);
    setTimeout(async () => {
      await Editor.Message.request('scene', 'save-scene');
      setTimeout(() => {
        Editor.Message.request('scene', 'close-scene');
      }, 500);
    }, 500);
  }, 500);
}

module.exports = {
  load() {},
  unload() {},
  methods: {
    load() {},
    unload() {},
    'fetch-icon': fetchIcon,
    'save-prefab-from-changes': savePrefab,
  },
};

function syncNodeByFileId(nodes, changesByFileId) {
  if (nodes == null) {
    nodes = cc.director.getScene().children;
  }
  for (const node of nodes) {
    const change = changesByFileId[node._prefab?.fileId];
    if (change) {
      delete changesByFileId[node._prefab?.fileId];
      for (const key in change) {
        if (key == 'nodeDetail') {
          for (const prop in change[key]) {
            __syncNode(node, prop, change[key][prop]);
          }
        } else {
          const compChanges = change[key];
          for (const compIndex in compChanges) {
            const comp = node.getComponents(key)[Number(compIndex)];
            const attrs = compChanges[compIndex];
            for (const attr in attrs) {
              __setComAttr(comp, attr, attrs[attr]);
            }
          }
        }
      }
    }
    syncNodeByFileId(node.children, changesByFileId);
  }
}

var __syncNode = function (node, path, value) {
  const parts = path.split('.');
  value = Number(value);
  const current =
    parts.length > 1 ? node[parts[0]][parts[1]] : node[path];
  if (current != value) {
    if (parts.length > 1) {
      node[parts[0]][parts[1]] = value;
      node[parts[0]] = node[parts[0]];
    } else {
      node[path] = value;
    }
  }
};

var __setComAttr = function (comp, attr, value, arrayIndex) {
  if (comp[attr] instanceof cc.Color) {
    value = cc.Color.BLACK.clone().fromHEX(value);
  }
  if (Array.isArray(comp[attr]) && typeof value == 'number') {
    comp[attr][value] = arrayIndex;
  } else {
    comp[attr] = value;
  }
};
