if (!window.__initLogListeners) {
  const __nd = {};
  let __lastAtlasId = null;
  let __dc = false;
  const __showFps = false;
  const __toggleDC = () => {
    __dc = !__dc;
    __readyUpdateTree();
  };
  const __getGobjName = (_0x3aea71) => {
    let _0x1d1aa = _0x3aea71.name;
    if (!_0x1d1aa) {
      if (_0x3aea71.packageItem) {
        _0x1d1aa = _0x3aea71.packageItem.name;
      } else {
        if (_0x3aea71.constructor) {
          _0x1d1aa = _0x3aea71.constructor.name;
        }
      }
    }
    return _0x1d1aa;
  };
  let __et = null;
  let __nodeEvents = null;
  const __aa = (_0x1b6cb6, _0x3b5d2b, _0x4ffde5 = 1, _0x511f16 = true) => {
    if (!__et) {
      __et = cc.Node.EventType;
    }
    if (!__nodeEvents) {
      __nodeEvents = [
        __et.TRANSFORM_CHANGED,
        __et.SIZE_CHANGED,
        __et.COLOR_CHANGED,
      ];
    }
    let _0x139fd2 = _0x3b5d2b instanceof cc.Scene;
    _0x1b6cb6.name = _0x3b5d2b.name;
    _0x1b6cb6.id = _0x3b5d2b._id;
    _0x1b6cb6.isFairyCom = false;
    _0x1b6cb6.breaks = __breakPoints[_0x1b6cb6.id];
    _0x1b6cb6.autoUpdate = !__donotAutoUpdates[_0x1b6cb6.id];
    _0x1b6cb6.isPrefab = _0x3b5d2b._prefab != null;
    if (_0x1b6cb6.isPrefab && _0x3b5d2b._prefab.root) {
      _0x1b6cb6.isLinkedPrefab = _0x3b5d2b._prefab.root._prefab?.asset != null;
      try {
        _0x1b6cb6.isPrefabRoot = _0x3b5d2b._prefab.root == _0x3b5d2b;
      } catch (_0x1b568a) {}
      if (_0x1b6cb6.isPrefabRoot && __prefabModifyDict[_0x1b6cb6.id]) {
        _0x1b6cb6.prefabChanged = true;
      }
    }
    if (_0x3b5d2b.$gobj && window.fgui) {
      let _0x2b6fa9 = _0x3b5d2b.$gobj;
      _0x1b6cb6.gobjName = __getGobjName(_0x2b6fa9);
      _0x1b6cb6.isFairyCom = _0x2b6fa9 instanceof fgui.GComponent;
    }
    _0x1b6cb6.active = _0x139fd2 ? true : _0x3b5d2b.active;
    _0x1b6cb6.selected = false;
    let _0xeed120 = true;
    _0x1b6cb6.activeInHierarchy =
      _0x3b5d2b instanceof cc.Scene ? true : _0x3b5d2b.activeInHierarchy;
    let _0xce8286 = (_0x1b6cb6.opacityInHierarchy =
      Number(_0x4ffde5 * (_0x3b5d2b._uiProps?.opacity ?? 1)) ?? 1);
    _0x1b6cb6.opacity = _0x3b5d2b._uiProps?.opacity;
    if (!_0x139fd2) {
      _0x1b6cb6.isMeshRender =
        cc.js.getClassName(_0x3b5d2b.getComponent(cc.RenderableComponent)) ==
        "cc.MeshRenderer";
    }
    let _0x46898e =
      _0x3b5d2b.getComponent(cc.RenderableComponent) ??
      _0x3b5d2b.getComponent("cc.UIRenderer") ??
      _0x3b5d2b.getComponent("cc.Camera") ??
      _0x3b5d2b.getComponent("cc.Canvas");
    if (_0x46898e) {
      _0x1b6cb6.rc = _0x46898e.__cid__;
    } else {
      _0x1b6cb6.rc = _0x3b5d2b.getComponent(cc.UITransformComponent)
        ? "node-2d"
        : "node-3d";
    }
    if (
      !_0x139fd2 &&
      __dc &&
      _0x1b6cb6.activeInHierarchy &&
      _0x3b5d2b._uiProps.opacity &&
      !(_0x3b5d2b instanceof cc.Scene)
    ) {
      if (
        _0x46898e &&
        _0x46898e.enabled &&
        !(_0x46898e instanceof cc.Camera) &&
        !(_0x46898e instanceof cc.Canvas)
      ) {
        if (_0x46898e instanceof cc.SpriteComponent) {
          if (_0x46898e.spriteFrame) {
            let _0x2d3454 = _0x46898e.spriteFrame._texture;
            if (_0x2d3454) {
              _0x1b6cb6.atlasId = _0x2d3454._id;
            }
          }
        } else {
          if (_0x46898e instanceof cc.LabelComponent) {
            if (_0x46898e._texture && _0x46898e.string.length > 0) {
              let _0x3e87ce = _0x46898e._texture._texture ?? _0x46898e._texture;
              if (_0x3e87ce) {
                _0x1b6cb6.atlasId = _0x3e87ce._id;
              }
            }
          } else {
            if (_0x46898e instanceof cc.GraphicsComponent) {
              if (_0x46898e._impl || _0x46898e.impl) {
                _0x1b6cb6.rtype = {
                  gh: 1,
                };
                _0x1b6cb6.atlasId = _0x46898e._id;
                _0xeed120 = false;
              }
            } else {
              if (_0x46898e instanceof cc.Mask) {
                _0x1b6cb6.rtype = {
                  mk: 1,
                };
                _0x1b6cb6.atlasId = _0x46898e._id;
                _0xeed120 = false;
              } else {
                if (_0x46898e instanceof cc.js.getClassByName("sp.Skeleton")) {
                  const _0x33d806 = _0x46898e.drawList?.length ?? 0;
                  if (_0x33d806 == 1 && _0x46898e.enableBatch) {
                    _0x1b6cb6.atlasId = _0x46898e.skeletonData.uuid;
                  } else {
                    _0x1b6cb6.atlasId = _0x46898e.uuid;
                    _0x1b6cb6.rtype = {
                      dc: _0x33d806,
                    };
                  }
                } else {
                  _0x1b6cb6.rtype = {
                    ot: 1,
                  };
                }
              }
            }
          }
        }
      }
    }
    __checkNode(_0x3b5d2b);
    let _0x60907b = 0;
    if (__dc && _0xce8286 && _0x1b6cb6.activeInHierarchy) {
      if (_0x1b6cb6.atlasId && __lastAtlasId != _0x1b6cb6.atlasId) {
        if (_0xeed120) {
          _0x60907b += _0x1b6cb6.rtype?.dc ?? 1;
        }
        delete _0x1b6cb6.rtype?.dc;
        __lastAtlasId = _0x1b6cb6.atlasId;
      }
    }
    _0x1b6cb6.childCount = _0x3b5d2b.children.length;
    if (_0x511f16 || __dc || __checkAllOneTime) {
      let _0x3da712 = _0x139fd2 || __openedNodes[_0x1b6cb6.id] != undefined;
      if (!__checkAllOneTime && !__dc && !_0x3da712) {
        _0x1b6cb6.children = [];
      } else {
        _0x1b6cb6.children = _0x3b5d2b.children.map((_0x15820d) => {
          __nd[_0x15820d._id] = _0x15820d;
          return __aa({}, _0x15820d, _0xce8286, _0x3da712);
        });
      }
    } else {
      _0x1b6cb6.children = [];
    }
    __dc &&
      (_0xce8286 && _0x1b6cb6.activeInHierarchy
        ? (_0x1b6cb6.children.forEach((_0x5449a4) => {
            _0x60907b += _0x5449a4.dc;
          }),
          (_0x1b6cb6.dc = _0x60907b),
          (_0x1b6cb6.rtype = _0x1b6cb6.children.reduce(
            (_0x3427b1, _0x3a86d1) => {
              if (_0x3a86d1.rtype) {
                for (let _0x2d1bee in _0x3a86d1.rtype) {
                  _0x3427b1[_0x2d1bee] =
                    (_0x3427b1[_0x2d1bee] ?? 0) + _0x3a86d1.rtype[_0x2d1bee];
                }
              }
              return _0x3427b1;
            },
            _0x1b6cb6.rtype ?? {},
          )))
        : (_0x1b6cb6.dc = 0));
    if (!_0x511f16) {
      _0x1b6cb6.children = [];
    }
    return _0x1b6cb6;
  };
  const __isNodeChecked = (_0x3ab56b) =>
    !_0x3ab56b.__listened ||
    (_0x3ab56b._eventProcessor &&
      !_0x3ab56b._eventProcessor.hasEventListener("__haha__"));
  var __checkAllOneTime = false;
  const __getNodeByUuidPath = (_0x14cb1c, _0x20cd92 = false) => {
    let _0x4028b3;
    for (let _0xec4382 of _0x14cb1c) {
      let _0x344970 = __nd[_0xec4382];
      if (!_0x344970 && _0x4028b3) {
        _0x344970 = _0x4028b3.getChildByUuid(_0xec4382);
        __nd[_0xec4382] = _0x344970;
      }
      if (_0x344970) {
        _0x4028b3 = _0x344970;
        if (_0x20cd92) {
          __checkNode(_0x344970);
          __syncOpen(_0xec4382, true, false);
        }
      }
    }
    return _0x4028b3;
  };
  const __locateNode = (_0x426e10) => {
    let _0x18b9f2 = __getNodeByUuidPath(_0x426e10, true);
    if (_0x18b9f2) {
      __readyUpdateTree();
      __getNodeDetail(_0x18b9f2.uuid);
    }
  };
  var __checkNode = (_0x5c0df4) => {
    if (__isNodeChecked(_0x5c0df4)) {
      _0x5c0df4.off(__et.MOUSE_ENTER, __onHoverNode);
      _0x5c0df4.off(__et.MOUSE_LEAVE, __onHoverNode);
      if (
        (_0x5c0df4.getComponent(cc.RenderableComponent) ||
          _0x5c0df4.getComponent("cc.UIRenderer")) &&
        _0x5c0df4.getComponent(cc.UITransformComponent)
      ) {
        _0x5c0df4.on(__et.MOUSE_ENTER, __onHoverNode);
        _0x5c0df4.on(__et.MOUSE_LEAVE, __onHoverNode);
      }
      let _0x596365 = (_0x538794) => {
        if (__hasBreakPoint(_0x5c0df4._id, _0x538794)) {
          debugger;
        }
      };
      let _0x2c2376 = (_0xb2c0f7) => {
        _0x596365(_0xb2c0f7);
        if (__syncNodeDetail && _0x5c0df4 == __lastDetalNode) {
          __readyGetNodeDetail();
        }
      };
      __nodeEvents.forEach((_0x11755a) => {
        _0x5c0df4.on(_0x11755a, (_0x13fe84) => {
          _0x2c2376(
            _0x11755a == __et.TRANSFORM_CHANGED
              ? cc.Node.TransformBit[_0x13fe84]
              : _0x11755a,
          );
        });
      });
      _0x5c0df4.on(__et.CHILD_REMOVED, (_0x14bf87) => {
        __deleteFromDt(_0x14bf87);
        __readyUpdateTree(false, _0x5c0df4);
        _0x596365(__et.CHILD_REMOVED);
      });
      _0x5c0df4.on(__et.CHILD_ADDED, (_0x35d123) => {
        __readyUpdateTree(false, _0x5c0df4);
        _0x596365(__et.CHILD_ADDED);
      });
      _0x5c0df4.on(__et.LAYER_CHANGED, () => {
        _0x596365(__et.LAYER_CHANGED);
      });
      _0x5c0df4.on(__et.SIBLING_ORDER_CHANGED, (_0x41b7cb) => {
        __readyUpdateTree(false, _0x5c0df4);
        _0x596365(__et.SIBLING_ORDER_CHANGED);
      });
      _0x5c0df4.on("__haha__", __readyUpdateTree);
      _0x5c0df4.on("active-in-hierarchy-changed", (_0x45275d) => {
        if (_0x5c0df4.parent) {
          __readyUpdateTree(false, _0x5c0df4);
        }
        _0x2c2376("active-in-hierarchy-changed");
        if (__statistic) {
          __nodeLogs.push([Date.now(), [_0x45275d._id, _0x45275d.name]]);
        }
      });
      _0x5c0df4.__listened = true;
    }
  };
  const __statistic = false;
  const __nodeLogs = [];
  var __initLogListeners = () => {};
  let __lockDragNode = null;
  const __toggleDrag = (_0x4ddef5) => {
    __lockDragNode = _0x4ddef5;
  };
  var __donotAutoUpdates = {};
  const __donotAutoUpdate = (_0x454ec2) => {
    if (__donotAutoUpdates[_0x454ec2]) {
      delete __donotAutoUpdates[_0x454ec2];
    } else {
      __donotAutoUpdates[_0x454ec2] = true;
    }
    __readyUpdateTree();
  };
  var __breakPoints = {};
  const __setBreakPoint = (_0x5920e8, _0x1961ca, _0x46c9b9) => {
    if (!__breakPoints[_0x5920e8]) {
      __breakPoints[_0x5920e8] = {};
    }
    __breakPoints[_0x5920e8][_0x46c9b9 || _0x1961ca] = true;
    __readyUpdateTree();
  };
  const __hasBreakPoint = (_0x4d4178, _0x4ea679) => {
    if (!__breakPoints[_0x4d4178]) {
      return false;
    }
    return __breakPoints[_0x4d4178][_0x4ea679];
  };
  const __removeBreakPoint = (_0x1c51c1) => {
    delete __breakPoints[_0x1c51c1];
    __readyUpdateTree();
  };
  const __removeAllBreakPoint = () => {
    __breakPoints = {};
    __readyUpdateTree();
  };
  let retryTime = 0;
  const __initSf = (_0x26815d = false) => {
    if (!window.cc) {
      if (retryTime < 30) {
        setTimeout(() => {
          __initSf(true);
        }, 100);
        retryTime++;
        return;
      }
      if (_0x26815d) {
        console.error("maybe this is not a CocosCreator Game");
      }
      return;
    }
    cc.log = console.log;
    cc.warn = console.warn;
    cc.error = console.error;
    if (cc.ENGINE_VERSION.startsWith("3.")) {
      cc.Sprite = cc.SpriteComponent;
      cc.Label = cc.LabelComponent;
      cc.Widget = cc.WidgetComponent;
      cc.Layout = cc.LayoutComponent;
    }
    if (CC_PREVIEW && !cc.ENGINE_VERSION.startsWith("1.")) {
      window.addEventListener(
        "resize",
        (_0x4979b1) => {
          __resizeCvn();
        },
        {
          capture: true,
        },
      );
    }
    cc.director.on(cc.Director.EVENT_AFTER_SCENE_LAUNCH, () => {
      __checkHover();
      __removeOtherNodes();
      __readyUpdateTree(true);
      setTimeout(() => {
        let _0x27f3eb = cc.view.getDesignResolutionSize();
        cc.view.setDesignResolutionSize(
          _0x27f3eb.width,
          _0x27f3eb.height,
          cc.view.getResolutionPolicy(),
        );
      }, 0);
      sendGameState(cc.game.isPaused());
      __toggleFps(__showFps);
    });
    if (cc.director.getScene()) {
      __readyUpdateTree(true);
    }
    let _0x8b937f = cc.game.pause;
    cc.game.pause = () => {
      _0x8b937f.call(cc.game);
      sendGameState(cc.game.isPaused());
    };
    let _0x131b1f = cc.game.resume;
    cc.game.resume = () => {
      _0x131b1f.call(cc.game);
      sendGameState(cc.game.isPaused());
    };
    cc._isContextMenuEnable = true;
  };
  let __designMode = false;
  const __toggleDesignMode = (_0x52caa1) => {
    __designMode = _0x52caa1;
    __checkHover();
    if (!_0x52caa1) {
      __clearRect();
    }
  };
  const __setHover = (_0x5e4586) => {
    __hover = _0x5e4586;
    __checkHover();
    if (!_0x5e4586) {
      __clearRect();
    }
  };
  var __checkHover = () => {
    let _0x135e05 = cc.director.getScene();
    _0x135e05._uiProps = _0x135e05._uiProps ?? {
      uiTransformComp: {},
    };
    if (!_0x135e05._uiProps.uiTransformComp) {
      _0x135e05._uiProps.uiTransformComp = {};
    }
    __unRegisterHover(_0x135e05);
    __unRegisterHover(
      _0x135e05?.getComponentInChildren(cc.CanvasComponent)?.node,
    );
    if (__hover || __designMode) {
      __registerHover(_0x135e05);
      __registerHover(
        _0x135e05?.getComponentInChildren(cc.CanvasComponent)?.node,
      );
    }
    __checkAllOneTime = true;
    __readyUpdateTree();
  };
  const __moreThen3_6_0 = () => {
    let _0x479dbf = cc.ENGINE_VERSION.split(".");
    return _0x479dbf[0] >= 3 && _0x479dbf[1] >= 6;
  };
  const __moreThen3_4_0 = () => {
    let _0x550025 = cc.ENGINE_VERSION.split(".");
    return _0x550025[0] >= 3 && _0x550025[1] >= 4;
  };
  var __registerHover = (_0x1272da) => {
    const _0x3ee41f = "4|3|0|5|2|6|1".split("|");
    let _0x445c13 = 0;
    while (true) {
      switch (_0x3ee41f[_0x445c13++]) {
        case "0":
          _0x1272da.on(__et.TOUCH_CANCEL, __hoverF, null, true);
          continue;
        case "1":
          _0x1272da.on(__et.TOUCH_END, __touchHover, null, true);
          continue;
        case "2":
          _0x1272da.on(__et.TOUCH_START, __hoverF, null, true);
          continue;
        case "3":
          if (!__et) {
            __et = cc.Node.EventType;
          }
          continue;
        case "4":
          if (!_0x1272da) {
            return;
          }
          continue;
        case "5":
          _0x1272da.on(__et.TOUCH_MOVE, __hoverF, null, true);
          continue;
        case "6":
          _0x1272da.on(__et.MOUSE_MOVE, __mouseMove, null, true);
          continue;
      }
      break;
    }
  };
  var __unRegisterHover = (_0x308abd) => {
    const _0x4173ec = "2|6|5|3|4|0|1".split("|");
    let _0x396234 = 0;
    while (true) {
      switch (_0x4173ec[_0x396234++]) {
        case "0":
          _0x308abd.off(__et.MOUSE_MOVE, __mouseMove, null, true);
          continue;
        case "1":
          _0x308abd.off(__et.TOUCH_END, __touchHover, null, true);
          continue;
        case "2":
          if (!_0x308abd) {
            return;
          }
          continue;
        case "3":
          _0x308abd.off(__et.TOUCH_MOVE, __hoverF, null, true);
          continue;
        case "4":
          _0x308abd.off(__et.TOUCH_START, __hoverF, null, true);
          continue;
        case "5":
          _0x308abd.off(__et.TOUCH_CANCEL, __hoverF, null, true);
          continue;
        case "6":
          if (!__et) {
            __et = cc.Node.EventType;
          }
          continue;
      }
      break;
    }
  };
  var __onHoverNode = (_0x3a3e57) => {
    if (_0x3a3e57.type == cc.Node.EventType.MOUSE_LEAVE) {
      __clearRect();
      __lastHoverNode = null;
      return;
    }
    if (__hover == 1 || __designMode) {
      if (__designMode && __lastDesignNode) {
        return;
      }
      let _0x12b0eb = _0x3a3e57.target;
      if (__designMode) {
        _0x12b0eb = __nd[__lockDragNode] || _0x12b0eb;
      }
      __drawRect(_0x12b0eb.uuid);
      __lastHoverNode = _0x12b0eb;
      _0x3a3e57.propagationStopped = true;
      _0x3a3e57.propagationImmediateStopped = true;
      return;
    }
  };
  let __ray;
  var __mouseMove = (_0x33fec6) => {
    if (__hover == 2) {
      if (!__ray) {
        __ray = new cc.geometry.Ray();
      }
      let _0x1a4261 = cc.director
        .getScene()
        .getComponentInChildren(cc.CameraComponent);
      let _0x4aaae0 = _0x33fec6.getLocation();
      _0x1a4261.screenPointToRay(_0x4aaae0.x, _0x4aaae0.y, __ray);
      let _0x33e8c9 = cc.director
        .getScene()
        .getComponentsInChildren(cc.ModelComponent || "cc.MeshRenderer")
        .filter(
          (_0x2c1115) => _0x2c1115.model && _0x2c1115.node.activeInHierarchy,
        )
        .map((_0x896340) => [
          _0x896340,
          cc.geometry.intersect.rayModel(__ray, _0x896340.model),
        ])
        .filter((_0x4f23f7) => _0x4f23f7[1] > 0);
      let _0x54d005 = _0x33e8c9.sort(
        (_0x311c8f, _0x5d0198) => _0x311c8f[1] - _0x5d0198[1],
      )[0];
      if (_0x54d005) {
        __lastHoverNode = _0x54d005[0].node;
        __drawRect(__lastHoverNode.uuid);
      }
    }
  };
  var __touchHover = (_0x4e0643) => {
    if (__hover || __designMode) {
      if (__hover && __lastHoverNode) {
        let { uuidPath: _0x52c5e4 } = __getPath(__lastHoverNode);
        locateNode(_0x52c5e4);
      }
      if (__designMode && __lastDesignNode) {
        let { uuidPath: _0x2c6cef } = __getPath(__lastDesignNode);
        locateNode(_0x2c6cef);
        __drawRect(__lastDesignNode.uuid);
        __lastDesignNode = null;
      }
      if (_0x4e0643) {
        _0x4e0643.propagationStopped = true;
        _0x4e0643.propagationImmediateStopped = true;
      }
      return;
    }
  };
  var __lastHoverNode = null;
  var __lastDesignNode = null;
  var __hoverF = (_0x54efbe) => {
    if (__hover || __designMode) {
      _0x54efbe.propagationStopped = true;
      _0x54efbe.propagationImmediateStopped = true;
      if (__designMode) {
        if (!__et) {
          __et = cc.Node.EventType;
        }
        switch (_0x54efbe.type) {
          case __et.TOUCH_START:
            __lastDesignNode = __lastHoverNode;
            if (__lastDesignNode && __lastDesignNode.isValid) {
              if (__lastDesignNode.parent) {
                let _0x377bb1 = __lastDesignNode.parent.getComponent(
                  cc.LayoutComponent,
                );
                if (_0x377bb1) {
                  _0x377bb1.enabled = false;
                }
              }
              let _0x569b39 = __lastDesignNode.getComponent(cc.WidgetComponent);
              if (_0x569b39) {
                _0x569b39.enabled = false;
              }
            }
            break;
          case __et.TOUCH_MOVE:
            if (!__lastDesignNode.isValid) {
              return;
            }
            let _0x3f6964 = _0x54efbe.getUIDelta();
            let _0x3e6557 = __lastDesignNode?.position;
            if (!_0x3e6557) {
              break;
            }
            _0x3e6557.add3f(_0x3f6964.x, _0x3f6964.y, 0);
            __lastDesignNode?.setPosition(_0x3e6557);
            break;
          case __et.TOUCH_CANCEL:
            __touchHover();
            break;
        }
      }
      return;
    }
  };
  const __updateResize = () => {
    if (!CC_PREVIEW) {
      return;
    }
    let _0x116fb9 = cc.director.getScene();
    if (!_0x116fb9) {
      return;
    }
    cc.director
      .getScene()
      .getComponentsInChildren(cc.WidgetComponent)
      .forEach((_0x39f47d) => {
        if (_0x39f47d.isValid) {
          if (cc.WidgetComponent.AlignMode) {
            if (
              _0x39f47d.alignMode ==
              cc.WidgetComponent.AlignMode.ON_WINDOW_RESIZE
            ) {
              _0x39f47d.updateAlignment();
            }
          } else {
            if (_0x39f47d.enabledInHierarchy) {
              _0x39f47d.updateAlignment();
            }
          }
        }
      });
  };
  var __hover = 0;
  const __removeOtherNodes = () => {
    let _0x21693a = document.querySelector("#content");
    let _0x3a4e4d = _0x21693a?.querySelector(".footer");
    _0x3a4e4d?.remove();
    let _0x4a5d23 = _0x21693a?.querySelector(".error");
    _0x4a5d23?.remove();
    if (_0x21693a && _0x21693a.parentElement != document.body) {
      document.body.append(_0x21693a);
    }
    let _0x2f68d8 = document.querySelector(".wrapper");
    if (_0x2f68d8) {
      _0x2f68d8.style.border = "none";
    }
    let _0x317e6a = document.querySelector(".contentWrap");
    if (_0x317e6a) {
      _0x317e6a.style.overflow = "hidden";
      _0x317e6a.style.height = "100vh";
      _0x317e6a.style.width = "100vw";
    }
    let _0x367103 = document.createElement("div");
    _0x367103.style.display = "none";
    document.body.append(_0x367103);
    let _0x1e9b91 = Array.from(document.body.children);
    let _0x50fc76 = null;
    for (const _0x17d4fc of _0x1e9b91) {
      _0x17d4fc != _0x367103 &&
        (!_0x17d4fc.contains(cc.game.canvas)
          ? _0x367103.append(_0x17d4fc)
          : (_0x50fc76 = _0x17d4fc));
    }
    if (_0x50fc76) {
    }
    __resizeCvn();
  };
  var __resizeCvn = () => {
    if (CC_BUILD) {
      return;
    }
    let _0x1a82ea = cc.game.canvas;
    if (_0x1a82ea) {
      __needRelocateGraphics = true;
      if (__moreThen3_4_0()) {
        cc.screen.windowSize = cc.size(
          window.innerWidth * window.devicePixelRatio,
          window.innerHeight * window.devicePixelRatio,
        );
        return;
      }
      if (!cc.ENGINE_VERSION.startsWith("1.") && cc.view.setFrameSize) {
        cc.view.setFrameSize(window.innerWidth, window.innerHeight);
        let _0x5f0d77 = cc.view.getDesignResolutionSize();
        cc.view.setDesignResolutionSize(
          _0x5f0d77.width,
          _0x5f0d77.height,
          cc.view.getResolutionPolicy(),
        );
        __updateResize();
      } else {
        _0x1a82ea.style.height = `${window.innerHeight}px`;
        _0x1a82ea.style.width = `${window.innerWidth}px`;
      }
    }
  };
  const __reCompile = () => {
    let _0x5893a8 = `${window.location.href}update-db`;
    let _0xbc081c = new XMLHttpRequest();
    _0xbc081c.onreadystatechange = () => {
      if (_0xbc081c.readyState === 4 && _0xbc081c.status === 200) {
      }
    };
    _0xbc081c.open("GET", _0x5893a8, true);
    _0xbc081c.send(null);
  };
  const __deleteFromDt = (_0x48d362) => {
    delete __nd[_0x48d362._id];
    if (_0x48d362.children) {
      _0x48d362.children.forEach((_0x515818) => {
        __deleteFromDt(_0x515818);
      });
    }
  };
  const __toggleNode = (_0x4bda6a) => {
    let _0x5e03f6 = __nd[_0x4bda6a];
    if (_0x5e03f6) {
      _0x5e03f6.active = !_0x5e03f6.active;
    }
    if (_0x5e03f6._prefab && _0x5e03f6._prefab.root?._prefab?.asset) {
      __savePrefabInfo(_0x5e03f6, "active", _0x5e03f6.active);
    }
    __readyUpdateTree();
  };
  let stopSyncDetailOneTime = false;
  var __prefabModifyDict = {};
  const __getPrefabNode = ({ _prefab: _0x18ca3b }) => {
    let _0x1d424d = _0x18ca3b.root._id;
    if (!__prefabModifyDict[_0x1d424d]) {
      __prefabModifyDict[_0x1d424d] = {};
    }
    let _0x5630a3 = __prefabModifyDict[_0x1d424d];
    if (!_0x5630a3[_0x18ca3b.fileId]) {
      _0x5630a3[_0x18ca3b.fileId] = {};
    }
    let _0x857318 = _0x5630a3[_0x18ca3b.fileId];
    if (!_0x857318.nodeDetail) {
      _0x857318.nodeDetail = {};
    }
    return _0x857318;
  };
  var __savePrefabInfo = (_0x3dc1e5, _0xcda4de, _0x5a0f50) => {
    let _0x5d8214 = _0x3dc1e5._prefab.root;
    const _0x37af15 = !__prefabModifyDict[_0x5d8214.uuid];
    let _0x161be1 = __getPrefabNode(_0x3dc1e5);
    _0x161be1.nodeDetail[_0xcda4de] = _0x5a0f50;
    return _0x37af15;
  };
  const __getPrefabChanges = (_0x5bb6c9) => {
    let _0x138c2f = __nd[_0x5bb6c9];
    if (!_0x138c2f) {
      return {};
    }
    if (_0x138c2f._prefab && _0x138c2f._prefab.asset) {
      let _0x325db8 = _0x138c2f._prefab.asset.data;
      if (!__prefabModifyDict[_0x5bb6c9]) {
        return {};
      }
      let _0x3b6796 = {};
      let _0x197eb6 = _0x138c2f._prefab.asset._uuid;
      _0x3b6796[_0x197eb6] = __prefabModifyDict[_0x5bb6c9];
      return _0x3b6796;
    }
    return {};
  };
  const __savePrefabComp = (_0x5abd7c, _0x260ffe, _0x3b42f6) => {
    let _0x576647 = _0x5abd7c.node;
    if (!_0x576647) {
      return false;
    }
    let _0x23c5a3 = _0x576647._prefab.root;
    const _0x577f04 = !__prefabModifyDict[_0x23c5a3.uuid];
    let _0x1c6c17 = __getPrefabNode(_0x576647);
    let _0x2b1e9f = cc.js.getClassName(_0x5abd7c);
    if (!_0x1c6c17[_0x2b1e9f]) {
      _0x1c6c17[_0x2b1e9f] = {};
    }
    let _0x356951 = _0x1c6c17[_0x2b1e9f];
    let _0x2da7d8 = _0x576647
      .getComponents(_0x5abd7c.constructor)
      .indexOf(_0x5abd7c);
    if (!_0x356951[_0x2da7d8]) {
      _0x356951[_0x2da7d8] = {};
    }
    _0x356951[_0x2da7d8][_0x260ffe] = _0x3b42f6;
    return _0x577f04;
  };
  const __getPrefabUuid = (_0xb57bfb) => {
    let _0x3c4bf4 = __nd[_0xb57bfb];
    if (!_0x3c4bf4) {
      return null;
    }
    if (_0x3c4bf4._prefab && _0x3c4bf4._prefab.asset) {
      return _0x3c4bf4._prefab.asset._uuid;
    }
    return null;
  };
  const __syncNode = (_0x53f9a8, _0x9f3fbd, _0x25ca9e) => {
    let _0x597bc5 = __nd[_0x53f9a8];
    if (!_0x597bc5) {
      return;
    }
    stopSyncDetailOneTime = true;
    let _0x2f47b8 = _0x9f3fbd.split(".");
    _0x25ca9e = Number(_0x25ca9e);
    let _0x5057a2 =
      _0x2f47b8.length > 1
        ? _0x597bc5[_0x2f47b8[0]][_0x2f47b8[1]]
        : _0x597bc5[_0x9f3fbd];
    if (_0x5057a2 != _0x25ca9e) {
      let _0x10759f = false;
      if (_0x597bc5._prefab && _0x597bc5._prefab.root?._prefab?.asset) {
        _0x10759f = __savePrefabInfo(_0x597bc5, _0x9f3fbd, _0x25ca9e);
      }
      if (_0x2f47b8.length > 1) {
        _0x597bc5[_0x2f47b8[0]][_0x2f47b8[1]] = _0x25ca9e;
        _0x597bc5[_0x2f47b8[0]] = _0x597bc5[_0x2f47b8[0]];
      } else {
        _0x597bc5[_0x9f3fbd] = _0x25ca9e;
      }
      if (_0x10759f) {
        __readyUpdateTree(false, _0x597bc5);
      }
    }
    stopSyncDetailOneTime = false;
  };
  const __syncNodeColor = (_0x3e82a3, _0x154a66) => {
    let _0x19c64f = __nd[_0x3e82a3];
    _0x154a66 = _0x154a66.map((_0x158d90) => _0x158d90 * 255);
    if (_0x19c64f) {
      _0x19c64f.color = cc.color(..._0x154a66);
    }
  };
  const __toggleFps = (_0x2cafab) => {
    if (!cc.debug) {
      cc.director.setDisplayStats(_0x2cafab);
      return;
    }
    cc.debug.setDisplayStats(_0x2cafab);
  };
  const __removeNode = (_0x217a6b) => {
    let _0x210b34 = __nd[_0x217a6b];
    if (_0x210b34) {
      _0x210b34.removeFromParent();
    }
  };
  if (!window.fgui && window.System) {
    System.import("fairygui-cc", `${location.origin}/scripting/x/mods/`)
      .then((_0x2874a2) => {
        window.fgui = _0x2874a2;
      })
      .catch((_0x249055) => {});
  }
  let __fcom = null;
  if (!__fcom && window.fgui) {
    try {
      __fcom = new fgui.GComponent();
    } catch (_0x26bec7) {}
  }
  const getComponentMethodNames = (_0x3a848a) => {
    let _0x41d391 = Object.keys(_0x3a848a.__proto__);
    return _0x41d391.filter((_0x9fee19) => {
      if (
        _0x9fee19 in cc.RenderableComponent.prototype ||
        _0x9fee19.startsWith("_") ||
        _0x9fee19.startsWith("get")
      ) {
        return false;
      }
      let _0x49e185 = _0x3a848a[_0x9fee19];
      return (
        typeof _0x49e185 === "function" &&
        _0x49e185.length == 0 &&
        _0x49e185.name != "warn"
      );
    });
  };
  const __getSceneDetail = () => {
    __lastDesignNode = null;
    let _0x102548 = cc.director.getScene();
    if (!_0x102548) {
      return;
    }
    let _0x5a0f1a = {
      name: _0x102548.name,
      isScene: true,
    };
    let _0x3f8cc9 = Object.keys(_0x102548._globals);
    _0x5a0f1a.coms = _0x3f8cc9.map((_0x5e2e2c) => {
      let _0x37e99e = _0x102548._globals[_0x5e2e2c];
      if (typeof _0x37e99e === "object") {
        let _0x194412 = __getComDetail(_0x37e99e, true);
        _0x194412.name = _0x5e2e2c;
        _0x194412.isScene = true;
        return _0x194412;
      }
    });
    _0x5a0f1a.coms = _0x5a0f1a.coms.filter(
      (_0x4fc340) => _0x4fc340 != undefined,
    );
    _0x5a0f1a.includeComps = true;
    showNodeDetail(_0x5a0f1a);
  };
  const __getPropertyDetail = (
    _0x4b456c,
    _0x6f7b31,
    _0x1729f9,
    _0x1ec936 = false,
    _0x391a3a = "",
  ) => {
    let _0x508f35 = typeof _0x1729f9;
    let _0x1ddcf7 = _0x4b456c.constructor.__attrs__;
    if (
      _0x508f35 != "function" &&
      _0x508f35 != "object" &&
      _0x508f35 != "undefined"
    ) {
      if (
        _0x1ddcf7 &&
        (_0x1ddcf7[`${_0x6f7b31}\$_\$type`] == "Enum" ||
          _0x1ddcf7[`${_0x391a3a}\$_\$type`] == "Enum")
      ) {
        const _0x2d18b3 =
          _0x1ddcf7[`${_0x6f7b31}\$_\$enumList`] ||
          _0x1ddcf7[`${_0x391a3a}\$_\$enumList`];
        return {
          t: "enum",
          v: _0x2d18b3.find((_0x381f69) => _0x381f69.value == _0x1729f9),
          param: _0x2d18b3,
        };
      } else {
        return {
          v: _0x1729f9,
          t: _0x508f35,
        };
      }
    } else {
      if (_0x1729f9 == null || _0x1729f9 == undefined) {
        if (_0x1ddcf7) {
          if (
            cc.js.isChildClassOf(_0x1ddcf7[`${_0x6f7b31}\$_\$ctor`], cc.Asset)
          ) {
            return {
              t: "asset",
              st: cc.js
                .getClassName(_0x1ddcf7[`${_0x6f7b31}\$_\$ctor`])
                .slice(3),
              name: String(_0x1729f9),
              uuidPath: _0x1729f9,
            };
          }
          if (
            cc.js.isChildClassOf(_0x1ddcf7[`${_0x6f7b31}\$_\$ctor`], cc.Node)
          ) {
            return {
              t: "node",
              param: "node-3d",
              st: cc.js
                .getClassName(_0x1ddcf7[`${_0x6f7b31}\$_\$ctor`])
                .slice(3),
              name: String(_0x1729f9),
              uuidPath: _0x1729f9,
            };
          }
          if (
            cc.js.isChildClassOf(
              _0x1ddcf7[`${_0x6f7b31}\$_\$ctor`],
              cc.Component,
            )
          ) {
            return {
              t: "component",
              st: cc.js.getClassName(_0x1ddcf7[`${_0x6f7b31}\$_\$ctor`]),
              name: String(_0x1729f9),
              uuidPath: _0x1729f9,
            };
          }
        }
        return {
          t: "string",
          v: _0x1729f9,
        };
      }
      if (_0x1729f9 instanceof cc.Component) {
        if (!_0x1729f9.node) {
          return {
            t: "component",
            st: cc.js.getClassName(_0x1729f9),
            uuid: _0x1729f9.uuid,
          };
        }
        const { uuidPath: _0x501fb2 } = __getPath(_0x1729f9.node);
        return {
          t: "component",
          st: cc.js.getClassName(_0x1729f9),
          uuidPath: _0x501fb2,
          name: _0x1729f9.node ? _0x1729f9.node.name : `${_0x1729f9.node}`,
        };
      } else {
        if (_0x1729f9 instanceof cc.Asset) {
          let _0x312155 = _0x1729f9._uuid;
          let _0x3a483a = _0x1729f9.name;
          if (
            _0x1729f9 instanceof cc.Material &&
            _0x3a483a == "" &&
            _0x312155.length < 30
          ) {
            _0x3a483a = _0x312155;
            if (_0x3a483a == "" && _0x1729f9.parent) {
              _0x3a483a = _0x1729f9.parent._uuid;
            }
          }
          if (_0x1729f9 instanceof cc.Prefab && _0x3a483a == "") {
            _0x3a483a = _0x1729f9.data.name;
          }
          return {
            t: "asset",
            st: cc.js.getClassName(_0x1729f9).slice(3),
            uuid: _0x312155,
            name: _0x3a483a,
          };
        } else {
          if (_0x1729f9 instanceof cc.Color) {
            return {
              v: `#${_0x1729f9.toHEX("#rrggbb")}`,
              t: "color",
            };
          } else {
            if (_0x1729f9 instanceof cc.ValueType) {
              return {
                v: `${_0x1729f9.constructor.name}:${_0x1729f9.toString()}`,
                t: "value",
              };
            } else {
              if (_0x1729f9.constructor == cc.Node) {
                const { uuidPath: _0xba611 } = __getPath(_0x1729f9);
                const _0xe399ac = _0x1729f9.getComponent(
                  cc.UITransformComponent,
                )
                  ? "node-2d"
                  : "node-3d";
                if (_0x6f7b31 != "node") {
                  return {
                    t: "node",
                    name: _0x1729f9.name,
                    uuidPath: _0xba611,
                    param: _0xe399ac,
                  };
                }
              } else {
                if (!(_0x1729f9 instanceof Function)) {
                  if (window.fgui && _0x1729f9 instanceof fgui.GObject) {
                    const { uuidPath: _0x15995e } = __getPath(_0x1729f9.node);
                    const _0x5e967c = _0x1729f9.node.getComponent(
                      cc.UITransformComponent,
                    )
                      ? "node-2d"
                      : "node-3d";
                    if (_0x6f7b31 != "node") {
                      return {
                        t: "node",
                        name: __getGobjName(_0x1729f9),
                        param: _0x5e967c,
                      };
                    }
                  } else {
                    if (Array.isArray(_0x1729f9) && !_0x1ec936) {
                      return {
                        t: "array",
                        v: _0x1729f9.map((_0x117673, _0x204931) =>
                          __getPropertyDetail(
                            _0x4b456c,
                            _0x204931,
                            _0x117673,
                            true,
                          ),
                        ),
                      };
                    }
                    return {
                      t: "obj",
                      v: `\$${_0x1729f9.constructor ? _0x1729f9.constructor.name : "object"}`,
                    };
                  }
                } else {
                  return {
                    t: "obj",
                    v: `\$${_0x1729f9.constructor ? _0x1729f9.constructor.name : "object"}`,
                  };
                }
              }
            }
          }
        }
      }
    }
  };
  const __getComDetail = (_0x272b58, _0x3a7116 = false) => {
    let _0xce4525 = {};
    let _0x18b050 = _0x3a7116
      ? _0x272b58.constructor.__props__
      : Object.keys(_0x272b58);
    for (let _0x1edd29 of _0x18b050) {
      let _0x1795f3 = _0x1edd29;
      if (_0x3a7116) {
        if (CC_PREVIEW && _0x1edd29.startsWith("_")) {
          continue;
        }
        if (
          _0x1edd29.startsWith("_") &&
          _0x272b58[_0x1edd29] === _0x272b58[_0x1edd29.slice(1)]
        ) {
          _0x1edd29 = _0x1edd29.slice(1);
        }
        _0xce4525.isCC_COM = true;
      } else {
        _0xce4525.isCC_COM = false;
      }
      if (CC_BUILD && _0x1edd29 in __buildFilter) {
        continue;
      }
      if (
        !(
          _0x1edd29 in
          {
            name: "",
            uuid: "",
            enabled: "",
          }
        ) &&
        _0x1edd29 in cc.Component.prototype
      ) {
        continue;
      }
      const _0x1a9b65 = _0x272b58.constructor.__attrs__;
      let _0x20ae5b = _0x1a9b65?.[`${_0x1edd29}\$_\$visible`];
      if (typeof _0x20ae5b === "function") {
        _0x20ae5b = _0x20ae5b.call(_0x272b58);
      }
      if (typeof _0x20ae5b === "boolean" && !_0x20ae5b) {
        continue;
      }
      const _0x19e76e = __getPropertyDetail(
        _0x272b58,
        _0x1edd29,
        _0x272b58[_0x1edd29],
        false,
        _0x1795f3,
      );
      _0xce4525[_0x1edd29] = _0x19e76e;
    }
    return _0xce4525;
  };
  var __buildFilter = {
    _prefab: "",
    _visFlags: "",
    _editorExtras__: "",
    __prefab: "",
    _name: "",
    _objFlags: "",
    _scriptAsset: "",
  };
  let __lastDetalNode;
  var __getNodeDetail = (_0x404c4d, _0x297138 = true) => {
    if (!__fcom && window.fgui) {
      __fcom = new fgui.GComponent();
    }
    let _0xf22a75 = __nd[_0x404c4d];
    if (_0xf22a75) {
      __lastDetalNode = _0xf22a75;
      let { name: _0x4dbbff, active: _0x4b7bef } = _0xf22a75;
      let _0x43f6c6 = _0xf22a75.scale;
      let _0x2284e4 = {
        id: _0x404c4d,
        active: _0x4b7bef,
        isScene: false,
        name: _0x4dbbff,
        position: _0xf22a75.position,
        scale: _0x43f6c6,
        eulerAngles: _0xf22a75.eulerAngles,
        opacity: _0xf22a75._uiProps?.opacity ?? 1,
        layer: cc.Layers.Enum[_0xf22a75.layer] || _0xf22a75.layer,
      };
      if (_0x297138) {
        let _0x3e75ac = null;
        if (_0xf22a75.$gobj) {
          let _0x23134c = _0xf22a75.$gobj;
          let _0x99fe9b = {
            ..._0x23134c,
          };
          for (let _0x51e8f0 in __fcom) {
            delete _0x99fe9b[_0x51e8f0];
          }
          _0x99fe9b.name = _0x23134c.constructor.name;
          _0x3e75ac = _0x99fe9b;
          _0x2284e4.gobjName = __getGobjName(_0x23134c);
        }
        let _0x306e27 = _0xf22a75._components.concat();
        if (_0x3e75ac) {
          _0x306e27.unshift(_0x3e75ac);
        }
        _0x2284e4.coms = _0x306e27.map((_0x423b9a) => {
          let _0x5ed8ab = __getComDetail(
            _0x423b9a,
            _0x423b9a instanceof cc.Component,
          );
          if (_0x423b9a instanceof cc.UITransformComponent) {
            let {
              width: _0x341fde,
              height: _0x3a69a1,
              anchorX: _0x423da2,
              anchorY: _0xa73bb3,
              priority: _0x267c3d,
            } = _0x423b9a;
            delete _0x5ed8ab.anchorPoint;
            delete _0x5ed8ab.contentSize;
            const _0x203662 = {
              width: _0x341fde,
              height: _0x3a69a1,
              anchorX: _0x423da2,
              anchorY: _0xa73bb3,
              priority: _0x267c3d,
            };
            for (let _0x486c29 in _0x203662) {
              _0x5ed8ab[_0x486c29] = {
                v: _0x203662[_0x486c29],
                t: typeof _0x203662[_0x486c29],
              };
            }
          }
          _0x423b9a instanceof cc.ButtonComponent &&
            (_0x423b9a.transition != cc.ButtonComponent.Transition.SPRITE &&
              (delete _0x5ed8ab.hoverSprite,
              delete _0x5ed8ab.pressedSprite,
              delete _0x5ed8ab.disabledSprite,
              delete _0x5ed8ab.normalSprite),
            _0x423b9a.transition != cc.ButtonComponent.Transition.COLOR &&
              (delete _0x5ed8ab.hoverColor,
              delete _0x5ed8ab.pressedColor,
              delete _0x5ed8ab.disabledColor,
              delete _0x5ed8ab.normalColor),
            _0x423b9a.transition != cc.ButtonComponent.Transition.SCALE &&
              delete _0x5ed8ab.zoomScale);
          _0x423b9a instanceof cc.SpriteComponent &&
            _0x423b9a.type != cc.SpriteComponent.Type.FILLED &&
            (delete _0x5ed8ab.fillType,
            delete _0x5ed8ab.fillRange,
            delete _0x5ed8ab.fillStart,
            delete _0x5ed8ab.fillCenter);
          if (_0x423b9a instanceof cc.LayoutComponent) {
            if (_0x423b9a.type == cc.LayoutComponent.Type.NONE) {
              const _0x3ab0ea = "4|1|0|2|3|5|6".split("|");
              let _0x538538 = 0;
              while (true) {
                switch (_0x3ab0ea[_0x538538++]) {
                  case "0":
                    delete _0x5ed8ab.startAxis;
                    continue;
                  case "1":
                    delete _0x5ed8ab.verticalDirection;
                    continue;
                  case "2":
                    delete _0x5ed8ab.spacingX;
                    continue;
                  case "3":
                    delete _0x5ed8ab.spacingY;
                    continue;
                  case "4":
                    delete _0x5ed8ab.horizontalDirection;
                    continue;
                  case "5":
                    delete _0x5ed8ab.cellSize;
                    continue;
                  case "6":
                    _0x423b9a.resizeMode ==
                      cc.LayoutComponent.ResizeMode.NONE &&
                      (delete _0x5ed8ab.paddingBottom,
                      delete _0x5ed8ab.paddingTop,
                      delete _0x5ed8ab.paddingLeft,
                      delete _0x5ed8ab.paddingRight);
                    continue;
                }
                break;
              }
            }
            _0x423b9a.type == cc.LayoutComponent.Type.HORIZONTAL &&
              (delete _0x5ed8ab.spacingY,
              delete _0x5ed8ab.verticalDirection,
              delete _0x5ed8ab.paddingBottom,
              delete _0x5ed8ab.paddingTop);
            _0x423b9a.type == cc.LayoutComponent.Type.VERTICAL &&
              (delete _0x5ed8ab.spacingX,
              delete _0x5ed8ab.horizontalDirection,
              delete _0x5ed8ab.paddingLeft,
              delete _0x5ed8ab.paddingRight);
            _0x423b9a.resizeMode != cc.LayoutComponent.ResizeMode.CHILDREN &&
              delete _0x5ed8ab.cellSize;
            _0x423b9a.type != cc.LayoutComponent.Type.GRID &&
              delete _0x5ed8ab.startAxis;
          }
          if (_0x423b9a instanceof cc.WidgetComponent) {
            if (cc.WidgetComponent.AlignMode) {
            }
            delete _0x5ed8ab.isStretchHeight;
            delete _0x5ed8ab.isStretchWidth;
            delete _0x5ed8ab.isAbsoluteHorizontalCenter;
            delete _0x5ed8ab.isAbsoluteVerticalCenter;
            delete _0x5ed8ab.isAbsoluteTop;
            delete _0x5ed8ab.isAbsoluteBottom;
            delete _0x5ed8ab.isAbsoluteRight;
            delete _0x5ed8ab.isAbsoluteLeft;
            let _0x585cd1 = Object.keys(_0x5ed8ab);
            _0x585cd1.forEach((_0x299364) => {
              _0x299364.startsWith("editor") && delete _0x5ed8ab[_0x299364];
            });
          }
          if (_0x423b9a instanceof cc.LabelComponent) {
          }
          _0x5ed8ab.name = _0x423b9a.name;
          _0x5ed8ab.uuid = _0x423b9a.uuid;
          _0x5ed8ab.enabled = _0x423b9a.enabled;
          _0x5ed8ab.cid = _0x423b9a.__cid__;
          try {
            _0x5ed8ab.__methods___ = getComponentMethodNames(_0x423b9a);
          } catch (_0x274c41) {
            _0x5ed8ab.__methods___ = [];
          }
          return _0x5ed8ab;
        });
        _0x306e27.length = 0;
      }
      _0x2284e4.includeComps = _0x297138;
      showNodeDetail(_0x2284e4);
    }
  };
  const __setSceneComAttr = (_0x3fe843, _0x3084d6, _0x26c07f) => {
    let _0x5b507f = cc.director.getScene();
    if (!_0x5b507f) {
      return;
    }
    let _0x2ea00c = _0x5b507f._globals[_0x3fe843];
    if (_0x2ea00c) {
      if (_0x2ea00c[_0x3084d6] instanceof cc.Color) {
        _0x26c07f = cc.Color.BLACK.clone().fromHEX(_0x26c07f);
      }
      _0x2ea00c[_0x3084d6] = _0x26c07f;
    }
  };
  const __setComAttr = (
    _0x35cd61,
    _0x5478f9,
    _0x519db4,
    _0x484e5d,
    _0x433b0d,
  ) => {
    let _0x4b9871 = __nd[_0x35cd61];
    if (_0x4b9871) {
      let _0x55dca3 = _0x4b9871._components.find(
        (_0x502510) => _0x502510.uuid == _0x5478f9,
      );
      if (_0x55dca3) {
        if (_0x55dca3[_0x519db4] instanceof cc.Color) {
          _0x484e5d = cc.Color.BLACK.clone().fromHEX(_0x484e5d);
        }
        if (
          Array.isArray(_0x55dca3[_0x519db4]) &&
          typeof _0x484e5d === "number"
        ) {
          _0x55dca3[_0x519db4][_0x484e5d] = _0x433b0d;
        } else {
          _0x55dca3[_0x519db4] = _0x484e5d;
          if (_0x4b9871._prefab && _0x4b9871._prefab.root?._prefab?.asset) {
            __savePrefabComp(_0x55dca3, _0x519db4, _0x484e5d);
          }
        }
        if (__dc) {
          __readyUpdateTree();
        }
        const _0x5059c8 =
          _0x55dca3.constructor?.__attrs__?.[`${_0x519db4}\$_\$type`] == "Enum";
        if (_0x5059c8 || typeof _0x484e5d === "boolean") {
          __getNodeDetail(_0x35cd61);
        }
      }
    }
  };
  const __execCompMethod = (_0x148d07, _0x40e9b7, _0x24fb49) => {
    let _0x45de2e = __nd[_0x148d07];
    if (_0x45de2e) {
      let _0x236e05 = _0x45de2e._components.filter(
        (_0x101f2e) => _0x101f2e.uuid == _0x40e9b7,
      );
      if (_0x236e05[0] && _0x236e05[0][_0x24fb49]) {
        _0x236e05[0][_0x24fb49]();
      }
    }
  };
  const __toggleComp = (_0x5f1622, _0x1f83a0) => {
    let _0x32dd10 = __nd[_0x5f1622];
    if (_0x32dd10) {
      let _0x5527e8 = _0x32dd10._components.filter(
        (_0x304c58) => _0x304c58.uuid == _0x1f83a0,
      );
      if (_0x5527e8[0]) {
        _0x5527e8[0].enabled = !_0x5527e8[0].enabled;
        let _0x586944 = false;
        if (_0x32dd10._prefab && _0x32dd10._prefab.root?._prefab?.asset) {
          _0x586944 = __savePrefabComp(
            _0x5527e8[0],
            "enabled",
            _0x5527e8[0].enabled,
          );
        }
        __getNodeDetail(_0x5f1622);
        if (__dc || _0x586944) {
          __readyUpdateTree();
        }
      }
    }
  };
  const __swapPos = (_0x1b956e, _0x42f984) => {
    let _0x45bcfc = __nd[_0x1b956e];
    let _0x593a8e = __nd[_0x42f984];
    if (!_0x593a8e || !_0x45bcfc) {
      return;
    }
    let _0x232792 = _0x593a8e.parent;
    let _0x3a7018 = _0x593a8e.getSiblingIndex();
    _0x45bcfc.parent = _0x232792;
    _0x45bcfc.setSiblingIndex(_0x3a7018);
  };
  let __inspectFun;
  const __inspectComp = (_0x3552c3, _0x44f295) => {
    let _0x3efbaa = __nd[_0x3552c3];
    if (_0x3efbaa) {
      let _0x33ca2a = _0x3efbaa._components.filter(
        (_0x326498) => _0x326498.uuid == _0x44f295,
      );
      if (_0x33ca2a[0]) {
        __inspectFun = _0x33ca2a[0].constructor;
        inspectCode();
      }
    }
  };
  const inspectCurrCode = () => {
    if (__inspectFun) {
      window.inspect?.(__inspectFun);
      __inspectFun = null;
    }
  };
  const __removeComp = (_0x42edf6, _0x45004b) => {
    let _0x3529bd = __nd[_0x42edf6];
    if (_0x3529bd) {
      let _0x4c739a = _0x3529bd._components.filter(
        (_0xf50a27) => _0xf50a27.uuid == _0x45004b,
      );
      if (_0x4c739a[0]) {
        _0x3529bd.removeComponent(_0x4c739a[0]);
        getSchedule().scheduleOnce(() => {
          __getNodeDetail(_0x42edf6);
          if (__dc) {
            __readyUpdateTree();
          }
        });
      }
    }
  };
  let __inspectorScheduler;
  var getSchedule = () => {
    if (!__inspectorScheduler) {
      __inspectorScheduler = {
        id: "cocos-inspector",
        uuid: "cocos-inspector",
        scheduleOnce(_0xeb938b, _0x28ae32 = 0) {
          this.schedule(_0xeb938b, 0, 0, _0x28ae32);
        },
        schedule(
          _0xcf29c3,
          _0x31a4c7 = 0,
          _0x5bbb51 = cc.macro.REPEAT_FOREVER,
          _0x24f94d = 0,
        ) {
          _0x31a4c7 = _0x31a4c7 || 0;
          _0x5bbb51 = Number.isNaN(_0x5bbb51)
            ? cc.macro.REPEAT_FOREVER
            : _0x5bbb51;
          _0x24f94d = _0x24f94d || 0;
          const _0x3073e7 = cc.director.getScheduler();
          const _0x2324a6 = _0x3073e7.isTargetPaused(this);
          _0x3073e7.schedule(
            _0xcf29c3,
            this,
            _0x31a4c7,
            _0x5bbb51,
            _0x24f94d,
            _0x2324a6,
          );
        },
        unschedule(_0x3a53b7) {
          if (!_0x3a53b7) {
            return;
          }
          cc.director.getScheduler().unschedule(_0x3a53b7, this);
        },
      };
    }
    return __inspectorScheduler;
  };
  const __syncNodeDetail = false;
  let __getDetailFun;
  const __readyGetNodeDetail = () => {
    if (__getDetailFun) {
      return;
    }
    if (stopSyncDetailOneTime) {
      stopSyncDetailOneTime = false;
      return;
    }
    if (!__syncNodeDetail) {
      return;
    }
    __getDetailFun = () => {
      __getDetailFun = null;
      if (!__syncNodeDetail) {
        return;
      }
      __getNodeDetail(__lastDetalNode._id, false);
    };
    getSchedule().scheduleOnce(__getDetailFun);
  };
  var __openedNodes = {};
  var __syncOpen = (_0x5789fd, _0x21a2cc, _0x37049 = true) => {
    if (_0x21a2cc) {
      __openedNodes[_0x5789fd] = true;
      if (_0x37049) {
        __readyUpdateTree();
      }
    } else {
      delete __openedNodes[_0x5789fd];
    }
  };
  const __syncOpenFcom = (_0xb00d96) => {
    let _0x180775 = __nd[_0xb00d96];
    if (
      _0x180775.children.length == 1 &&
      _0x180775.children[0].name == "Container"
    ) {
      __syncOpen(_0x180775.children[0]._id, true, true);
    }
  };
  var __readyUpdateTree = (_0x2b51b6 = false, _0x2e9e1b = null) => {
    if (_0x2e9e1b && !__dc) {
      const _0x1fd5c9 = _0x2e9e1b._id;
      if (__donotAutoUpdates[_0x1fd5c9]) {
        return;
      }
      for (let _0x52fc17 in __donotAutoUpdates) {
        if (_0x2e9e1b.isChildOf(__nd[_0x52fc17])) {
          return;
        }
      }
    }
    if (!__autoUpdateTree && !_0x2b51b6) {
      canUpdateTree();
      return;
    }
    getSchedule()?.unschedule(__updateTree);
    if (Date.now() - __lastTreeTime > 2000) {
      getSchedule()?.scheduleOnce(__updateTree);
      return;
    }
    if (cc.game.isPaused()) {
      setTimeout(() => {
        __updateTree();
      }, 100);
    } else {
      getSchedule()?.scheduleOnce(__updateTree, 0.1);
    }
  };
  var __lastTreeTime = 0;
  var __updateTree = () => {
    let _0x4a5adb = cc.director.getScene();
    if (!_0x4a5adb) {
      return;
    }
    __lastAtlasId = null;
    __lastTreeTime = Date.now();
    sendTree(__aa({}, _0x4a5adb));
    __checkAllOneTime = false;
  };
  var __autoUpdateTree = true;
  __initLogListeners();
  __initSf();
  const __codeTip = (_0x4294c0) => {
    if (_0x4294c0.startsWith("__")) {
      return [];
    }
    let _0x47e569 = _0x4294c0.split(".");
    let _0x41108e = _0x47e569.pop();
    if (_0x41108e.includes("(")) {
      _0x41108e = _0x41108e.split("(")[0];
    }
    _0x41108e = _0x41108e.toLowerCase();
    let _0x2202b9 = window[_0x47e569.shift()] || window;
    if (!_0x2202b9) {
      return [];
    }
    while (_0x47e569.length > 0) {
      let _0x3b5558 = _0x47e569.shift();
      if (!_0x2202b9) {
        return [];
      }
      _0x2202b9 = _0x2202b9[_0x3b5558];
    }
    if (!_0x2202b9) {
      return [];
    }
    let _0x34bb51 = [];
    let _0x5e526c =
      _0x2202b9 == cc || _0x2202b9 == window
        ? []
        : Object.getOwnPropertyNames(_0x2202b9);
    if (_0x2202b9.constructor && _0x2202b9.constructor.__props__) {
      _0x5e526c.push(..._0x2202b9.constructor.__props__);
    }
    let _0x1fa04d = new Set(_0x5e526c);
    for (let _0x616916 in _0x2202b9) {
      _0x1fa04d.add(_0x616916);
    }
    _0x5e526c = Array.from(_0x1fa04d);
    for (let _0x5d3fb0 of _0x5e526c) {
      if (_0x5d3fb0.startsWith("__")) {
        continue;
      }
      let _0xd6a374 = _0x2202b9[_0x5d3fb0];
      if (_0x41108e != "" && !_0x5d3fb0.toLowerCase().includes(_0x41108e)) {
        continue;
      }
      if (typeof _0xd6a374 === "function") {
        let _0x26f3d2 = _0xd6a374;
        if (_0x26f3d2.length == 0) {
          _0x34bb51.push([_0x5d3fb0, "function()"]);
        } else {
          let _0x17ddb3 = _0x26f3d2.toString();
          let _0x4d9663 = _0x17ddb3.split("\x0a").shift();
          let _0x459df5 = _0x17ddb3.includes("[native code]");
          _0x4d9663 = _0x4d9663.replace(
            `function ${_0x26f3d2.name}`,
            "function",
          );
          if (!_0x4d9663.endsWith("{")) {
            let _0x3ea726 = _0x4d9663.indexOf("){");
            let _0x3f1447 = _0x4d9663.indexOf(") {");
            if (_0x3ea726 > _0x3f1447) {
              _0x4d9663 = _0x4d9663.slice(0, _0x3ea726 + 1);
            } else {
              _0x4d9663 = _0x4d9663.slice(0, 2 + 1);
            }
          } else {
            _0x4d9663 = _0x4d9663.replace("{", "");
          }
          if (_0x459df5 && _0x4d9663 == "function()") {
            _0x4d9663 = "function(";
            let _0x38bf70 = [];
            for (
              let _0x32cab8 = 1;
              _0x32cab8 <= _0x26f3d2.length;
              _0x32cab8++
            ) {
              _0x38bf70.push(`arg${_0x32cab8}`);
            }
            _0x4d9663 += `${_0x38bf70.join(",")})`;
          }
          _0x34bb51.push([_0x5d3fb0, _0x4d9663]);
        }
      } else {
        if (typeof _0xd6a374 === "object") {
          if (Array.isArray(_0xd6a374)) {
            _0x34bb51.push([_0x5d3fb0, `[](length:${_0xd6a374.length})`]);
          } else {
            _0x34bb51.push([
              _0x5d3fb0,
              _0xd6a374 == null
                ? "null"
                : _0xd6a374.constructor
                  ? _0xd6a374.constructor.name
                  : "object",
            ]);
          }
        } else {
          _0xd6a374 =
            typeof _0xd6a374 === "string" ? _0xd6a374 : String(_0xd6a374);
          if (_0xd6a374.length > 100) {
            _0xd6a374 = `${_0xd6a374.slice(0, 100)}...`;
          }
          _0x34bb51.push([_0x5d3fb0, `"${_0xd6a374}"`]);
        }
      }
    }
    _0x34bb51.sort();
    _0x34bb51.sort(
      (_0xd5abea, _0x5b6885) =>
        _0xd5abea[0].toLowerCase().indexOf(_0x41108e) -
        _0x5b6885[0].toLowerCase().indexOf(_0x41108e),
    );
    return _0x34bb51;
  };
  const __searchComs = (_0xa9b5dd, _0x34e3a7) => {
    let _0x9aeaaa = __nd[_0x34e3a7];
    if (!_0x9aeaaa) {
      _0x9aeaaa = cc.director.getScene();
    }
    _0xa9b5dd = _0xa9b5dd.toLowerCase();
    let _0x113c1c = _0x9aeaaa.getComponentsInChildren(cc.Component);
    _0x113c1c = _0x113c1c.filter((_0x519a93) =>
      cc.js.getClassName(_0x519a93).toLowerCase().includes(_0xa9b5dd),
    );
    return _0x113c1c.map((_0x2481cd) => {
      let { uuid: _0x54807f } = _0x2481cd;
      let _0x3ceb73 = cc.js.getClassName(_0x2481cd);
      let _0x35eea7 =
        _0x2481cd.node.activeInHierarchy &&
        (!_0x2481cd.getComponent("cc.UIOpacity") ||
          _0x2481cd.getComponent("cc.UIOpacity").opacity > 0);
      let { path: _0x385ca7, uuidPath: _0x1b981d } = __getPath(_0x2481cd.node);
      return {
        name: _0x3ceb73,
        uuid: _0x54807f,
        visible: _0x35eea7,
        path: _0x385ca7,
        uuidPath: _0x1b981d,
        nodeUuid: _0x2481cd.node.uuid,
      };
    });
  };
  const __printPath = (_0x173148) => {
    let _0x558dda = __getPathByid(_0x173148);
    console.log(_0x558dda);
    return _0x558dda;
  };
  var __getPathByid = (_0x5d678c) => {
    let _0x5e0097 = __nd[_0x5d678c];
    if (_0x5e0097) {
      let { path: _0x10ad4e } = __getPath(_0x5e0097);
      return _0x10ad4e;
    } else {
      return "";
    }
  };
  const __storeCompInGlobal = (_0x21c495, _0x3fc59d) => {
    let _0xf6a1f = __getComp(_0x21c495, _0x3fc59d);
    if (_0xf6a1f) {
      window.comp1 = _0xf6a1f;
      let _0x36ebb7 = `component: ${_0xf6a1f.name}, store in comp1 already!`;
      console.log(_0x36ebb7);
      return _0x36ebb7;
    }
    return "";
  };
  var __getComp = (_0x4b803c, _0x4fb98b) => {
    let _0x10a5f6 = __nd[_0x4b803c];
    if (!_0x10a5f6) {
      return null;
    }
    let _0x40a1d4 = _0x10a5f6._components.filter(
      (_0x4e0ec1) => _0x4e0ec1.uuid == _0x4fb98b,
    );
    return _0x40a1d4[0];
  };
  const __storeInGlobal = (_0x3ad601) => {
    let _0x1add6a = __nd[_0x3ad601];
    if (_0x1add6a) {
      window.temp1 = _0x1add6a;
      let _0x4b48b9 = `node: ${_0x1add6a.name}, store in temp1 already!`;
      console.log(_0x4b48b9);
      return _0x4b48b9;
    }
    return "";
  };
  const __getUuidPathByPath = (_0x15b279) => {
    let _0x1d57eb = cc.find(_0x15b279);
    if (_0x1d57eb) {
      let { uuidPath: _0x4fd01e } = __getPath(_0x1d57eb);
      return _0x4fd01e;
    }
    return [];
  };
  var __getPath = (_0x1cf1cb) => {
    let _0x3f68de = [_0x1cf1cb.name];
    let _0x4f4885 = [_0x1cf1cb.uuid];
    while (_0x1cf1cb.parent && !(_0x1cf1cb.parent instanceof cc.Scene)) {
      _0x3f68de.push(_0x1cf1cb.parent.name);
      _0x4f4885.push(_0x1cf1cb.parent.uuid);
      _0x1cf1cb = _0x1cf1cb.parent;
    }
    return {
      path: _0x3f68de.reverse().join("/"),
      uuidPath: _0x4f4885.reverse(),
    };
  };
  var __clearRect = () => {
    if (__g && __g.node) {
      __g.clear();
    }
  };
  const __lowElectron = false;
  var __g = null;
  let __v2 = null;
  var __needRelocateGraphics = true;
  const __getCanvas = (_0x5d5d57) => {
    if (_0x5d5d57.getComponent(cc.CanvasComponent)) {
      return _0x5d5d57;
    } else {
      if (_0x5d5d57.parent.uuid == cc.director.getScene().uuid) {
        return cc.director.getScene().getComponentInChildren(cc.CanvasComponent)
          ?.node;
      }
      return __getCanvas(_0x5d5d57.parent);
    }
  };
  var __drawRect = (_0xa154ea, _0x490145) => {
    if (!window.cc) {
      return;
    }
    if (!cc.director.getScene()) {
      return;
    }
    let _0x4ed099 = cc.director.getScene();
    if (!__v2) {
      __v2 = cc.v3();
    }
    let _0xacb183 = __nd[_0xa154ea];
    if (!_0xacb183 || !_0xacb183.isValid) {
      return;
    }
    let _0x4da019 = __getCanvas(_0xacb183);
    if (!_0x4da019) {
      return;
    }
    __clearRect();
    let _0x179b8c = _0x4da019.getChildByName("INSPECTOR-NODE");
    if (_0x179b8c) {
      __g = _0x179b8c.getComponent(cc.GraphicsComponent);
    } else {
      __g = null;
    }
    if (!__g || !__g.node) {
      let _0x88f065 = new cc.Node("INSPECTOR-NODE");
      _0x88f065.layer = cc.Layers.Enum.UI_2D;
      __g = _0x88f065.addComponent(cc.GraphicsComponent);
      let _0x3775eb = _0x88f065.getComponent(cc.UITransformComponent);
      _0x3775eb.setContentSize(cc.Size.ZERO);
      __g.strokeColor = cc.Color.WHITE.clone().fromHEX("#35b0fd");
    }
    if (!__g.node.parent) {
      _0x4da019.addChild(__g.node);
    }
    __g?.node?.setPosition(cc.Vec3.ZERO);
    let _0x1e03d0 = 1;
    if (
      __g.node.parent.children.slice(-1)[0]?.name == "PHYSICS_2D_DEBUG_DRAW"
    ) {
      _0x1e03d0 = 2;
    }
    __g.node.setSiblingIndex(__g.node.parent.children.length - _0x1e03d0 || 0);
    if (!_0xacb183 && _0x490145 && _0x490145.length > 0) {
      _0xacb183 = __getNodeByUuidPath(_0x490145);
      if (!_0xacb183 || _0xacb183.uuid != _0xa154ea) {
        return;
      }
    }
    if (_0xacb183 && _0xacb183.isValid) {
      __g.node.layer = _0x4da019.layer;
      _0xacb183.getWorldPosition(__v2);
      __v2.subtract(_0x4da019.position);
      let _0x1b1834 = _0xacb183.getComponent(cc.UITransformComponent);
      let _0x56f0d = 0;
      let _0x295071 = 0;
      let _0x2b8742 = 0.5;
      let _0x313053 = 0.5;
      if (_0x1b1834) {
        _0x56f0d = _0x1b1834.width;
        _0x295071 = _0x1b1834.height;
        _0x2b8742 = _0x1b1834.anchorX;
        _0x313053 = _0x1b1834.anchorY;
      } else {
        let _0xd8f224 = _0xacb183.getComponent(cc.RenderableComponent);
        if (_0xd8f224 && _0xd8f224.model?.modelBounds) {
          let _0x44e93a = _0xd8f224.model;
          let _0x2fc7f9 = _0x44e93a?.modelBounds;
          let _0xb45764 = cc.v3();
          let _0x4fdc57 = cc.v3();
          _0x2fc7f9.getBoundary(_0xb45764, _0x4fdc57);
          let _0x28ad62 = [
            _0xb45764,
            _0xb45764.clone().add(cc.v3(0, 0, _0x2fc7f9.halfExtents.z * 2)),
            _0x4fdc57.clone().add(cc.v3(0, -_0x2fc7f9.halfExtents.y * 2, 0)),
            _0xb45764.clone().add(cc.v3(_0x2fc7f9.halfExtents.x * 2, 0, 0)),
          ];
          let _0x4e71cd = [
            _0xb45764.clone().add(cc.v3(0, _0x2fc7f9.halfExtents.y * 2, 0)),
            _0x4fdc57.clone().add(cc.v3(-_0x2fc7f9.halfExtents.x * 2, 0, 0)),
            _0x4fdc57,
            _0x4fdc57.clone().add(cc.v3(0, 0, -_0x2fc7f9.halfExtents.z * 2)),
          ];
          let _0x5af465 = _0xacb183.worldMatrix;
          let _0x41515b = cc.director
            .getScene()
            .getComponentsInChildren(cc.Camera)
            .find((_0x2df34f) => _0x2df34f);
          _0x28ad62 = _0x28ad62.map((_0x5ade3f) =>
            _0x41515b.convertToUINode(
              _0x5ade3f.transformMat4(_0x5af465),
              __g.node,
            ),
          );
          _0x4e71cd = _0x4e71cd.map((_0x5c4e97) =>
            _0x41515b.convertToUINode(
              _0x5c4e97.transformMat4(_0x5af465),
              __g.node,
            ),
          );
          __g.clear();
          __g.lineWidth = 4;
          let _0xd2bdf0 = __g.strokeColor.clone();
          const _0x234fa2 = __g.strokeColor.clone();
          _0x234fa2.a = 180;
          __g.strokeColor = _0x234fa2;
          _0x28ad62.forEach((_0x3383f0, _0x4b86dc) => {
            if (_0x4b86dc == 0) {
              __g.moveTo(_0x3383f0.x, _0x3383f0.y);
            } else {
              __g.lineTo(_0x3383f0.x, _0x3383f0.y);
            }
          });
          let _0x39c168 = _0x28ad62[0];
          __g.lineTo(_0x39c168.x, _0x39c168.y);
          _0x4e71cd.forEach((_0x5207b4, _0x253930) => {
            if (_0x253930 == 0) {
              __g.moveTo(_0x5207b4.x, _0x5207b4.y);
            } else {
              __g.lineTo(_0x5207b4.x, _0x5207b4.y);
            }
          });
          _0x39c168 = _0x4e71cd[0];
          __g.lineTo(_0x39c168.x, _0x39c168.y);
          _0x4e71cd.forEach((_0x5cc83b, _0x59d858) => {
            let _0x419847 = _0x28ad62[_0x59d858];
            __g.moveTo(_0x5cc83b.x, _0x5cc83b.y);
            __g.lineTo(_0x419847.x, _0x419847.y);
          });
          __g.stroke();
          __g.strokeColor = _0xd2bdf0;
          return;
        } else {
          if (_0xd8f224 && _0xd8f224.model?.worldBounds) {
            let _0x4d91ee = _0xd8f224.model;
            let _0x58c503 = _0x4d91ee?.worldBounds;
            let _0x325dcd = cc.v3();
            let _0x290a75 = cc.v3();
            _0x58c503.getBoundary(_0x325dcd, _0x290a75);
            let _0x268479 = cc.director
              .getScene()
              .getComponentsInChildren(cc.Camera)
              .find((_0x29178a) => _0x29178a);
            _0x268479.convertToUINode(_0x325dcd, __g.node, _0x325dcd);
            _0x268479.convertToUINode(_0x290a75, __g.node, _0x290a75);
            __g.clear();
            __g.lineWidth = 4;
            let _0x46888c = __g.strokeColor.clone();
            const _0x11525c = __g.strokeColor.clone();
            _0x11525c.a = 200;
            __g.strokeColor = _0x11525c;
            __g.moveTo(_0x325dcd.x, _0x325dcd.y);
            __g.lineTo(_0x290a75.x, _0x290a75.y);
            __g.stroke();
            __g.strokeColor = _0x46888c;
            return;
          }
        }
        return;
      }
      __v2.multiplyScalar(0);
      let _0x2797e8 = __g.strokeColor.clone();
      __g.clear();
      __g.lineWidth = __moreThen3_4_0() ? 4 : cc.view.isRetinaEnabled() ? 3 : 5;
      let _0x5de9cf = _0x4da019.getComponent(cc.UITransformComponent);
      const _0x361a34 = cc.v3();
      _0x1b1834.convertToWorldSpaceAR(__v2, _0x361a34);
      _0x361a34.subtract(cc.v3(_0x5de9cf.width / 2, _0x5de9cf.height / 2));
      __g.strokeColor = cc.Color.BLACK;
      __g.circle(_0x361a34.x, _0x361a34.y, 13);
      __g.stroke();
      __g.strokeColor = _0x2797e8;
      __g.circle(_0x361a34.x, _0x361a34.y, 10);
      if (_0x2b8742 != 0.5) {
        __v2.x += _0x56f0d * (0.5 - _0x2b8742);
      }
      if (_0x313053 != 0.5) {
        __v2.y += _0x295071 * (0.5 - _0x313053);
      }
      if (_0x56f0d < 4 || _0x295071 < 4) {
      } else {
        let _0x35d2d6 = [
          cc.v3(__v2.x - _0x56f0d / 2, __v2.y - _0x295071 / 2),
          cc.v3(__v2.x + _0x56f0d / 2, __v2.y - _0x295071 / 2),
          cc.v3(__v2.x + _0x56f0d / 2, __v2.y + _0x295071 / 2),
          cc.v3(__v2.x - _0x56f0d / 2, __v2.y + _0x295071 / 2),
        ];
        _0x35d2d6.forEach((_0x1faa72) => {
          _0x1b1834.convertToWorldSpaceAR(_0x1faa72, _0x1faa72);
          _0x1faa72.subtract(cc.v3(_0x5de9cf.width / 2, _0x5de9cf.height / 2));
        });
        let _0xca6457 = _0x35d2d6.shift();
        _0x35d2d6.push(_0xca6457);
        __g.moveTo(_0xca6457.x, _0xca6457.y);
        __g.strokeColor = cc.Color.WHITE;
        _0x35d2d6.forEach((_0x43e0cf) => {
          __g.lineTo(_0x43e0cf.x, _0x43e0cf.y);
        });
      }
      let _0x5ddd1e = cc.Color.BLUE.clone();
      _0x5ddd1e.a = 20;
      __g.fillColor = _0x5ddd1e;
      __g.stroke();
      __g.fill();
    }
  };
}
