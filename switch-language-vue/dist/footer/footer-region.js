var __defProp = Object.defineProperty;
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
/**
* @vue/shared v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
var _a, _b, _c, _d;
// @__NO_SIDE_EFFECTS__
function makeMap(str) {
  const map = /* @__PURE__ */ Object.create(null);
  for (const key of str.split(",")) map[key] = 1;
  return (val) => val in map;
}
const EMPTY_OBJ = {};
const EMPTY_ARR = [];
const NOOP = () => {
};
const NO = () => false;
const isOn = (key) => key.charCodeAt(0) === 111 && key.charCodeAt(1) === 110 && // uppercase letter
(key.charCodeAt(2) > 122 || key.charCodeAt(2) < 97);
const isModelListener = (key) => key.startsWith("onUpdate:");
const extend = Object.assign;
const remove = (arr, el2) => {
  const i8 = arr.indexOf(el2);
  if (i8 > -1) {
    arr.splice(i8, 1);
  }
};
const hasOwnProperty$1 = Object.prototype.hasOwnProperty;
const hasOwn = (val, key) => hasOwnProperty$1.call(val, key);
const isArray = Array.isArray;
const isMap = (val) => toTypeString(val) === "[object Map]";
const isSet = (val) => toTypeString(val) === "[object Set]";
const isDate = (val) => toTypeString(val) === "[object Date]";
const isFunction = (val) => typeof val === "function";
const isString = (val) => typeof val === "string";
const isSymbol = (val) => typeof val === "symbol";
const isObject = (val) => val !== null && typeof val === "object";
const isPromise = (val) => {
  return (isObject(val) || isFunction(val)) && isFunction(val.then) && isFunction(val.catch);
};
const objectToString = Object.prototype.toString;
const toTypeString = (value) => objectToString.call(value);
const toRawType = (value) => {
  return toTypeString(value).slice(8, -1);
};
const isPlainObject = (val) => toTypeString(val) === "[object Object]";
const isIntegerKey = (key) => isString(key) && key !== "NaN" && key[0] !== "-" && "" + parseInt(key, 10) === key;
const isReservedProp = /* @__PURE__ */ makeMap(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
);
const STRING_CACHE_MAX_SIZE = 1e4;
const cacheStringFunction = (fn2) => {
  let cache = /* @__PURE__ */ Object.create(null);
  let size = 0;
  return ((str) => {
    const hit = cache[str];
    if (hit !== void 0) return hit;
    if (++size > STRING_CACHE_MAX_SIZE) {
      cache = /* @__PURE__ */ Object.create(null);
      size = 1;
    }
    return cache[str] = fn2(str);
  });
};
const camelizeRE = /-\w/g;
const camelize = /* @__PURE__ */ cacheStringFunction((str) => {
  return str.replace(camelizeRE, (c5) => c5.slice(1).toUpperCase());
});
const hyphenateRE = /\B([A-Z])/g;
const hyphenate = /* @__PURE__ */ cacheStringFunction(
  (str) => str.replace(hyphenateRE, "-$1").toLowerCase()
);
const capitalize = /* @__PURE__ */ cacheStringFunction((str) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
});
const toHandlerKey = /* @__PURE__ */ cacheStringFunction((str) => {
  const s6 = str ? `on${capitalize(str)}` : ``;
  return s6;
});
const hasChanged = (value, oldValue) => !Object.is(value, oldValue);
const invokeArrayFns = (fns, ...arg) => {
  for (let i8 = 0; i8 < fns.length; i8++) {
    fns[i8](...arg);
  }
};
const def = (obj, key, value, writable = false) => {
  Object.defineProperty(obj, key, {
    configurable: true,
    enumerable: false,
    writable,
    value
  });
};
const looseToNumber = (val) => {
  const n8 = parseFloat(val);
  return isNaN(n8) ? val : n8;
};
let _globalThis;
const getGlobalThis = () => {
  return _globalThis || (_globalThis = typeof globalThis !== "undefined" ? globalThis : typeof self !== "undefined" ? self : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : {});
};
function normalizeStyle(value) {
  if (isArray(value)) {
    const res = {};
    for (let i8 = 0; i8 < value.length; i8++) {
      const item = value[i8];
      const normalized = isString(item) ? parseStringStyle(item) : normalizeStyle(item);
      if (normalized) {
        for (const key in normalized) {
          res[key] = normalized[key];
        }
      }
    }
    return res;
  } else if (isString(value) || isObject(value)) {
    return value;
  }
}
const listDelimiterRE = /;(?![^(]*\))/g;
const propertyDelimiterRE = /:([^]+)/;
const styleCommentRE = /"(?:[^"\\]|\\[^])*"|'(?:[^'\\]|\\[^])*'|\\[^]|\/\*[^]*?\*\//g;
function parseStringStyle(cssText) {
  const ret = {};
  cssText.replace(styleCommentRE, (match) => match.startsWith("/*") ? "" : match).split(listDelimiterRE).forEach((item) => {
    if (item) {
      const tmp = item.split(propertyDelimiterRE);
      tmp.length > 1 && (ret[tmp[0].trim()] = tmp[1].trim());
    }
  });
  return ret;
}
function normalizeClass(value) {
  let res = "";
  if (isString(value)) {
    res = value;
  } else if (isArray(value)) {
    for (let i8 = 0; i8 < value.length; i8++) {
      const normalized = normalizeClass(value[i8]);
      if (normalized) {
        res += normalized + " ";
      }
    }
  } else if (isObject(value)) {
    for (const name in value) {
      if (value[name]) {
        res += name + " ";
      }
    }
  }
  return res.trim();
}
const specialBooleanAttrs = `itemscope,allowfullscreen,disablepictureinpicture,disableremoteplayback,formnovalidate,ismap,nomodule,novalidate,playsinline,readonly`;
const isSpecialBooleanAttr = /* @__PURE__ */ makeMap(specialBooleanAttrs);
function includeBooleanAttr(value) {
  return !!value || value === "";
}
function looseCompareArrays(a2, b2, seen) {
  if (a2.length !== b2.length) return false;
  let equal = true;
  for (let i8 = 0; equal && i8 < a2.length; i8++) {
    equal = looseEqual(a2[i8], b2[i8], seen);
  }
  return equal;
}
function looseCompareCollections(a2, b2, seen) {
  if (a2.size !== b2.size) return false;
  const candidates = Array.from(b2);
  const matched = new Uint8Array(candidates.length);
  for (const item of a2) {
    let index = -1;
    for (let i8 = 0; i8 < candidates.length; i8++) {
      if (!matched[i8] && looseEqual(item, candidates[i8], seen)) {
        index = i8;
        break;
      }
    }
    if (index < 0) return false;
    matched[index] = 1;
  }
  return true;
}
function looseCompareObjects(a2, b2, seen) {
  let aValidType = isMap(a2);
  let bValidType = isMap(b2);
  if (aValidType || bValidType) {
    return aValidType && bValidType ? looseCompareCollections(a2, b2, seen) : false;
  }
  aValidType = isSet(a2);
  bValidType = isSet(b2);
  if (aValidType || bValidType) {
    return aValidType && bValidType ? looseCompareCollections(a2, b2, seen) : false;
  }
  const aKeysCount = Object.keys(a2).length;
  const bKeysCount = Object.keys(b2).length;
  if (aKeysCount !== bKeysCount) {
    return false;
  }
  for (const key in a2) {
    const aHasKey = hasOwn(a2, key);
    const bHasKey = hasOwn(b2, key);
    if (aHasKey && !bHasKey || !aHasKey && bHasKey || !looseEqual(a2[key], b2[key], seen)) {
      return false;
    }
  }
  return toComparableString(a2) === toComparableString(b2);
}
function looseCompareNested(a2, b2, seen, compare) {
  if (!seen) {
    seen = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
  }
  const [seenA, seenB] = seen;
  if (seenA.has(a2) || seenB.has(b2)) {
    return seenA.get(a2) === b2 && seenB.get(b2) === a2;
  }
  seenA.set(a2, b2);
  seenB.set(b2, a2);
  const equal = compare(a2, b2, seen);
  seenA.delete(a2);
  seenB.delete(b2);
  return equal;
}
function looseEqual(a2, b2, seen) {
  if (a2 === b2) return true;
  let aValidType = isDate(a2);
  let bValidType = isDate(b2);
  if (aValidType || bValidType) {
    return aValidType && bValidType ? a2.getTime() === b2.getTime() : false;
  }
  aValidType = isSymbol(a2);
  bValidType = isSymbol(b2);
  if (aValidType || bValidType) {
    return a2 === b2;
  }
  aValidType = isArray(a2);
  bValidType = isArray(b2);
  if (aValidType || bValidType) {
    return aValidType && bValidType ? looseCompareNested(a2, b2, seen, looseCompareArrays) : false;
  }
  aValidType = isObject(a2);
  bValidType = isObject(b2);
  if (aValidType || bValidType) {
    if (!aValidType || !bValidType) {
      return false;
    }
    return looseCompareNested(a2, b2, seen, looseCompareObjects);
  }
  return String(a2) === String(b2);
}
function toComparableString(value) {
  return Object.getPrototypeOf(value) === null && value[Symbol.toPrimitive] == null && typeof value.toString !== "function" && typeof value.valueOf !== "function" ? toTypeString(value) : String(value);
}
const isRef$1 = (val) => {
  return !!(val && val["__v_isRef"] === true);
};
const toDisplayString = (val) => {
  return isString(val) ? val : val == null ? "" : isArray(val) || isObject(val) && (val.toString === objectToString || !isFunction(val.toString)) ? isRef$1(val) ? toDisplayString(val.value) : JSON.stringify(val, replacer, 2) : String(val);
};
const replacer = (_key, val) => {
  if (isRef$1(val)) {
    return replacer(_key, val.value);
  } else if (isMap(val)) {
    return {
      [`Map(${val.size})`]: [...val.entries()].reduce(
        (entries, [key, val2], i8) => {
          entries[stringifySymbol(key, i8) + " =>"] = val2;
          return entries;
        },
        {}
      )
    };
  } else if (isSet(val)) {
    return {
      [`Set(${val.size})`]: [...val.values()].map((v3) => stringifySymbol(v3))
    };
  } else if (isSymbol(val)) {
    return stringifySymbol(val);
  } else if (isObject(val) && !isArray(val) && !isPlainObject(val)) {
    return String(val);
  }
  return val;
};
const stringifySymbol = (v3, i8 = "") => {
  var _a3;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    isSymbol(v3) ? `Symbol(${(_a3 = v3.description) != null ? _a3 : i8})` : v3
  );
};
/**
* @vue/reactivity v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let activeEffectScope;
class EffectScope {
  // TODO isolatedDeclarations "__v_skip"
  constructor(detached = false) {
    this.detached = detached;
    this._active = true;
    this._on = 0;
    this.effects = [];
    this.cleanups = [];
    this._isPaused = false;
    this._warnOnRun = true;
    this.__v_skip = true;
    if (!detached && activeEffectScope) {
      if (activeEffectScope.active) {
        this.parent = activeEffectScope;
        this.index = (activeEffectScope.scopes || (activeEffectScope.scopes = [])).push(
          this
        ) - 1;
      } else {
        this._active = false;
        this._warnOnRun = false;
      }
    }
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = true;
      let i8, l4;
      if (this.scopes) {
        const scopes = this.scopes.slice();
        for (i8 = 0, l4 = scopes.length; i8 < l4; i8++) {
          scopes[i8].pause();
        }
      }
      for (i8 = 0, l4 = this.effects.length; i8 < l4; i8++) {
        this.effects[i8].pause();
      }
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active) {
      if (this._isPaused) {
        this._isPaused = false;
        let i8, l4;
        if (this.scopes) {
          const scopes = this.scopes.slice();
          for (i8 = 0, l4 = scopes.length; i8 < l4; i8++) {
            scopes[i8].resume();
          }
        }
        const effects = this.effects.slice();
        for (i8 = 0, l4 = effects.length; i8 < l4; i8++) {
          effects[i8].resume();
        }
      }
    }
  }
  run(fn2) {
    if (this._active) {
      const currentEffectScope = activeEffectScope;
      try {
        activeEffectScope = this;
        return fn2();
      } finally {
        activeEffectScope = currentEffectScope;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    if (++this._on === 1) {
      this.prevScope = activeEffectScope;
      activeEffectScope = this;
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (activeEffectScope === this) {
        activeEffectScope = this.prevScope;
      } else {
        let current = activeEffectScope;
        while (current) {
          if (current.prevScope === this) {
            current.prevScope = this.prevScope;
            break;
          }
          current = current.prevScope;
        }
      }
      this.prevScope = void 0;
    }
  }
  stop(fromParent) {
    if (this._active) {
      this._active = false;
      let i8, l4;
      for (i8 = 0, l4 = this.effects.length; i8 < l4; i8++) {
        this.effects[i8].stop();
      }
      this.effects.length = 0;
      for (i8 = 0, l4 = this.cleanups.length; i8 < l4; i8++) {
        this.cleanups[i8]();
      }
      this.cleanups.length = 0;
      if (this.scopes) {
        const scopes = this.scopes.slice();
        for (i8 = 0, l4 = scopes.length; i8 < l4; i8++) {
          scopes[i8].stop(true);
        }
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !fromParent) {
        const last = this.parent.scopes.pop();
        if (last && last !== this) {
          this.parent.scopes[this.index] = last;
          last.index = this.index;
        }
      }
      this.parent = void 0;
    }
  }
}
function effectScope(detached) {
  return new EffectScope(detached);
}
function getCurrentScope() {
  return activeEffectScope;
}
function onScopeDispose(fn2, failSilently = false) {
  if (activeEffectScope) {
    if (activeEffectScope.active) {
      activeEffectScope.cleanups.push(fn2);
    } else {
      fn2();
    }
  }
}
let activeSub;
const pausedQueueEffects = /* @__PURE__ */ new WeakSet();
class ReactiveEffect {
  constructor(fn2) {
    this.fn = fn2;
    this.deps = void 0;
    this.depsTail = void 0;
    this.flags = 1 | 4;
    this.next = void 0;
    this.cleanup = void 0;
    this.scheduler = void 0;
    if (activeEffectScope) {
      if (activeEffectScope.active) {
        activeEffectScope.effects.push(this);
      } else {
        this.flags &= -2;
      }
    }
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    if (this.flags & 64) {
      this.flags &= -65;
      if (pausedQueueEffects.has(this)) {
        pausedQueueEffects.delete(this);
        this.trigger();
      }
    }
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags & 2 && !(this.flags & 32)) {
      return;
    }
    if (!(this.flags & 8)) {
      batch(this);
    }
  }
  run() {
    if (!(this.flags & 1)) {
      return this.fn();
    }
    this.flags |= 2;
    cleanupEffect(this);
    prepareDeps(this);
    const prevEffect = activeSub;
    const prevShouldTrack = shouldTrack;
    activeSub = this;
    shouldTrack = true;
    try {
      return this.fn();
    } finally {
      cleanupDeps(this);
      activeSub = prevEffect;
      shouldTrack = prevShouldTrack;
      this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let link = this.deps; link; link = link.nextDep) {
        removeSub(link);
      }
      this.deps = this.depsTail = void 0;
      cleanupEffect(this);
      this.onStop && this.onStop();
      this.flags &= -2;
    }
  }
  trigger() {
    if (this.flags & 64) {
      pausedQueueEffects.add(this);
    } else if (this.scheduler) {
      this.scheduler();
    } else {
      this.runIfDirty();
    }
  }
  /**
   * @internal
   */
  runIfDirty() {
    if (isDirty(this)) {
      this.run();
    }
  }
  get dirty() {
    return isDirty(this);
  }
}
let batchDepth = 0;
let batchedSub;
let batchedComputed;
function batch(sub, isComputed = false) {
  sub.flags |= 8;
  if (isComputed) {
    sub.next = batchedComputed;
    batchedComputed = sub;
    return;
  }
  sub.next = batchedSub;
  batchedSub = sub;
}
function startBatch() {
  batchDepth++;
}
function endBatch() {
  if (--batchDepth > 0) {
    return;
  }
  if (batchedComputed) {
    let e11 = batchedComputed;
    batchedComputed = void 0;
    while (e11) {
      const next = e11.next;
      e11.next = void 0;
      e11.flags &= -9;
      e11 = next;
    }
  }
  let error;
  while (batchedSub) {
    let e11 = batchedSub;
    batchedSub = void 0;
    while (e11) {
      const next = e11.next;
      e11.next = void 0;
      e11.flags &= -9;
      if (e11.flags & 1) {
        try {
          ;
          e11.trigger();
        } catch (err) {
          if (!error) error = err;
        }
      }
      e11 = next;
    }
  }
  if (error) throw error;
}
function prepareDeps(sub) {
  for (let link = sub.deps; link; link = link.nextDep) {
    link.version = -1;
    link.prevActiveLink = link.dep.activeLink;
    link.dep.activeLink = link;
  }
}
function cleanupDeps(sub) {
  let head;
  let tail = sub.depsTail;
  let link = tail;
  while (link) {
    const prev = link.prevDep;
    if (link.version === -1) {
      if (link === tail) tail = prev;
      removeSub(link);
      removeDep(link);
    } else {
      head = link;
    }
    link.dep.activeLink = link.prevActiveLink;
    link.prevActiveLink = void 0;
    link = prev;
  }
  sub.deps = head;
  sub.depsTail = tail;
}
function isDirty(sub) {
  for (let link = sub.deps; link; link = link.nextDep) {
    if (link.dep.version !== link.version || link.dep.computed && (refreshComputed(link.dep.computed) || link.dep.version !== link.version)) {
      return true;
    }
  }
  if (sub._dirty) {
    return true;
  }
  return false;
}
function refreshComputed(computed2) {
  if (computed2.flags & 4 && !(computed2.flags & 16)) {
    return;
  }
  computed2.flags &= -17;
  if (computed2.globalVersion === globalVersion) {
    return;
  }
  computed2.globalVersion = globalVersion;
  if (!computed2.isSSR && computed2.flags & 128 && (!computed2.deps && !computed2._dirty || !isDirty(computed2))) {
    return;
  }
  computed2.flags |= 2;
  const dep = computed2.dep;
  const prevSub = activeSub;
  const prevShouldTrack = shouldTrack;
  activeSub = computed2;
  shouldTrack = true;
  try {
    prepareDeps(computed2);
    const value = computed2.fn(computed2._value);
    if (dep.version === 0 || hasChanged(value, computed2._value)) {
      computed2.flags |= 128;
      computed2._value = value;
      dep.version++;
    }
  } catch (err) {
    dep.version++;
    throw err;
  } finally {
    activeSub = prevSub;
    shouldTrack = prevShouldTrack;
    cleanupDeps(computed2);
    computed2.flags &= -3;
  }
}
function removeSub(link, soft = false) {
  const { dep, prevSub, nextSub } = link;
  if (prevSub) {
    prevSub.nextSub = nextSub;
    link.prevSub = void 0;
  }
  if (nextSub) {
    nextSub.prevSub = prevSub;
    link.nextSub = void 0;
  }
  if (dep.subs === link) {
    dep.subs = prevSub;
    if (!prevSub && dep.computed) {
      dep.computed.flags &= -5;
      for (let l4 = dep.computed.deps; l4; l4 = l4.nextDep) {
        removeSub(l4, true);
      }
    }
  }
  if (!soft && !--dep.sc && dep.map) {
    dep.map.delete(dep.key);
  }
}
function removeDep(link) {
  const { prevDep, nextDep } = link;
  if (prevDep) {
    prevDep.nextDep = nextDep;
    link.prevDep = void 0;
  }
  if (nextDep) {
    nextDep.prevDep = prevDep;
    link.nextDep = void 0;
  }
}
let shouldTrack = true;
const trackStack = [];
function pauseTracking() {
  trackStack.push(shouldTrack);
  shouldTrack = false;
}
function resetTracking() {
  const last = trackStack.pop();
  shouldTrack = last === void 0 ? true : last;
}
function cleanupEffect(e11) {
  const { cleanup } = e11;
  e11.cleanup = void 0;
  if (cleanup) {
    const prevSub = activeSub;
    activeSub = void 0;
    try {
      cleanup();
    } finally {
      activeSub = prevSub;
    }
  }
}
let globalVersion = 0;
class Link {
  constructor(sub, dep) {
    this.sub = sub;
    this.dep = dep;
    this.version = dep.version;
    this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class Dep {
  // TODO isolatedDeclarations "__v_skip"
  constructor(computed2) {
    this.computed = computed2;
    this.version = 0;
    this.activeLink = void 0;
    this.subs = void 0;
    this.map = void 0;
    this.key = void 0;
    this.sc = 0;
    this.__v_skip = true;
  }
  track(debugInfo) {
    if (!activeSub || !shouldTrack || activeSub === this.computed) {
      return;
    }
    let link = this.activeLink;
    if (link === void 0 || link.sub !== activeSub) {
      link = this.activeLink = new Link(activeSub, this);
      if (!activeSub.deps) {
        activeSub.deps = activeSub.depsTail = link;
      } else {
        link.prevDep = activeSub.depsTail;
        activeSub.depsTail.nextDep = link;
        activeSub.depsTail = link;
      }
      addSub(link);
    } else if (link.version === -1) {
      link.version = this.version;
      if (link.nextDep) {
        const next = link.nextDep;
        next.prevDep = link.prevDep;
        if (link.prevDep) {
          link.prevDep.nextDep = next;
        }
        link.prevDep = activeSub.depsTail;
        link.nextDep = void 0;
        activeSub.depsTail.nextDep = link;
        activeSub.depsTail = link;
        if (activeSub.deps === link) {
          activeSub.deps = next;
        }
      }
    }
    return link;
  }
  trigger(debugInfo) {
    this.version++;
    globalVersion++;
    this.notify(debugInfo);
  }
  notify(debugInfo) {
    startBatch();
    try {
      if (false) ;
      for (let link = this.subs; link; link = link.prevSub) {
        if (link.sub.notify()) {
          ;
          link.sub.dep.notify();
        }
      }
    } finally {
      endBatch();
    }
  }
}
function addSub(link) {
  link.dep.sc++;
  if (link.sub.flags & 4) {
    const computed2 = link.dep.computed;
    if (computed2 && !link.dep.subs) {
      computed2.flags |= 4 | 16;
      for (let l4 = computed2.deps; l4; l4 = l4.nextDep) {
        addSub(l4);
      }
    }
    const currentTail = link.dep.subs;
    if (currentTail !== link) {
      link.prevSub = currentTail;
      if (currentTail) currentTail.nextSub = link;
    }
    link.dep.subs = link;
  }
}
const targetMap = /* @__PURE__ */ new WeakMap();
const ITERATE_KEY = /* @__PURE__ */ Symbol(
  ""
);
const MAP_KEY_ITERATE_KEY = /* @__PURE__ */ Symbol(
  ""
);
const ARRAY_ITERATE_KEY = /* @__PURE__ */ Symbol(
  ""
);
function track(target, type, key) {
  if (shouldTrack && activeSub) {
    let depsMap = targetMap.get(target);
    if (!depsMap) {
      targetMap.set(target, depsMap = /* @__PURE__ */ new Map());
    }
    let dep = depsMap.get(key);
    if (!dep) {
      depsMap.set(key, dep = new Dep());
      dep.map = depsMap;
      dep.key = key;
    }
    {
      dep.track();
    }
  }
}
function trigger(target, type, key, newValue, oldValue, oldTarget) {
  const depsMap = targetMap.get(target);
  if (!depsMap) {
    globalVersion++;
    return;
  }
  const run = (dep) => {
    if (dep) {
      {
        dep.trigger();
      }
    }
  };
  startBatch();
  if (type === "clear") {
    depsMap.forEach(run);
  } else {
    const targetIsArray = isArray(target);
    const isArrayIndex = targetIsArray && isIntegerKey(key);
    if (targetIsArray && key === "length") {
      const newLength = Number(newValue);
      depsMap.forEach((dep, key2) => {
        if (key2 === "length" || key2 === ARRAY_ITERATE_KEY || !isSymbol(key2) && key2 >= newLength) {
          run(dep);
        }
      });
    } else {
      if (key !== void 0 || depsMap.has(void 0)) {
        run(depsMap.get(key));
      }
      if (isArrayIndex) {
        run(depsMap.get(ARRAY_ITERATE_KEY));
      }
      switch (type) {
        case "add":
          if (!targetIsArray) {
            run(depsMap.get(ITERATE_KEY));
            if (isMap(target)) {
              run(depsMap.get(MAP_KEY_ITERATE_KEY));
            }
          } else if (isArrayIndex) {
            run(depsMap.get("length"));
          }
          break;
        case "delete":
          if (!targetIsArray) {
            run(depsMap.get(ITERATE_KEY));
            if (isMap(target)) {
              run(depsMap.get(MAP_KEY_ITERATE_KEY));
            }
          }
          break;
        case "set":
          if (isMap(target)) {
            run(depsMap.get(ITERATE_KEY));
          }
          break;
      }
    }
  }
  endBatch();
}
function getDepFromReactive(object, key) {
  const depMap = targetMap.get(object);
  return depMap && depMap.get(key);
}
function reactiveReadArray(array) {
  const raw = /* @__PURE__ */ toRaw(array);
  if (raw === array) return raw;
  track(raw, "iterate", ARRAY_ITERATE_KEY);
  if (/* @__PURE__ */ isShallow(array)) return raw;
  if (!/* @__PURE__ */ isReadonly(array)) return raw.map(toReactive);
  return /* @__PURE__ */ isReactive(array) ? raw.map((item) => toReadonly(toReactive(item))) : raw.map(toReadonly);
}
function shallowReadArray(arr) {
  track(arr = /* @__PURE__ */ toRaw(arr), "iterate", ARRAY_ITERATE_KEY);
  return arr;
}
const toReadonlyReactive = (item) => toReadonly(toReactive(item));
function getWrapper(target) {
  if (/* @__PURE__ */ isReadonly(target)) {
    return /* @__PURE__ */ isReactive(target) ? toReadonlyReactive : toReadonly;
  }
  return toReactive;
}
const arrayInstrumentations = {
  __proto__: null,
  [Symbol.iterator]() {
    return iterator(this, Symbol.iterator, getWrapper(this));
  },
  concat(...args) {
    return reactiveReadArray(this).concat(
      ...args.map((x2) => isArray(x2) ? reactiveReadArray(x2) : x2)
    );
  },
  entries() {
    const wrap = getWrapper(this);
    return iterator(this, "entries", (value) => {
      value[1] = wrap(value[1]);
      return value;
    });
  },
  every(fn2, thisArg) {
    return apply(this, "every", fn2, thisArg, void 0, arguments);
  },
  filter(fn2, thisArg) {
    return apply(
      this,
      "filter",
      fn2,
      thisArg,
      (v3) => v3.map(getWrapper(this)),
      arguments
    );
  },
  find(fn2, thisArg) {
    return apply(
      this,
      "find",
      fn2,
      thisArg,
      // only the found item is wrapped, so read the flags only then
      (item) => getWrapper(this)(item),
      arguments
    );
  },
  findIndex(fn2, thisArg) {
    return apply(this, "findIndex", fn2, thisArg, void 0, arguments);
  },
  findLast(fn2, thisArg) {
    return apply(
      this,
      "findLast",
      fn2,
      thisArg,
      // only the found item is wrapped, so read the flags only then
      (item) => getWrapper(this)(item),
      arguments
    );
  },
  findLastIndex(fn2, thisArg) {
    return apply(this, "findLastIndex", fn2, thisArg, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(fn2, thisArg) {
    return apply(this, "forEach", fn2, thisArg, void 0, arguments);
  },
  includes(...args) {
    return searchProxy(this, "includes", args);
  },
  indexOf(...args) {
    return searchProxy(this, "indexOf", args);
  },
  join(separator) {
    return reactiveReadArray(this).join(separator);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...args) {
    return searchProxy(this, "lastIndexOf", args);
  },
  map(fn2, thisArg) {
    return apply(this, "map", fn2, thisArg, void 0, arguments);
  },
  pop() {
    return noTracking(this, "pop");
  },
  push(...args) {
    return noTracking(this, "push", args);
  },
  reduce(fn2, ...args) {
    return reduce(this, "reduce", fn2, args);
  },
  reduceRight(fn2, ...args) {
    return reduce(this, "reduceRight", fn2, args);
  },
  shift() {
    return noTracking(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(fn2, thisArg) {
    return apply(this, "some", fn2, thisArg, void 0, arguments);
  },
  splice(...args) {
    return noTracking(this, "splice", args);
  },
  toReversed() {
    return reactiveReadArray(this).toReversed();
  },
  toSorted(comparer) {
    return reactiveReadArray(this).toSorted(comparer);
  },
  toSpliced(...args) {
    return reactiveReadArray(this).toSpliced(...args);
  },
  unshift(...args) {
    return noTracking(this, "unshift", args);
  },
  values() {
    return iterator(this, "values", getWrapper(this));
  }
};
function iterator(self2, method, wrapValue) {
  const arr = shallowReadArray(self2);
  const methodFn = arr[method];
  const iter = methodFn.call(arr);
  if (arr !== self2 && !/* @__PURE__ */ isShallow(self2)) {
    if (iter[Symbol.toStringTag] === "Array Iterator") {
      const wrapped = Object.create(Object.getPrototypeOf(iter));
      wrapped.next = () => wrapResult(iter.next(), wrapValue);
      if (methodFn !== arrayProto[method]) {
        Object.defineProperties(wrapped, {
          return: {
            get() {
              const fn2 = iter.return;
              return typeof fn2 === "function" ? fn2.bind(iter) : fn2;
            }
          },
          throw: {
            get() {
              const fn2 = iter.throw;
              return typeof fn2 === "function" ? fn2.bind(iter) : fn2;
            }
          }
        });
      }
      return wrapped;
    }
    iter._next = iter.next;
    iter.next = () => wrapResult(iter._next(), wrapValue);
  }
  return iter;
}
function wrapResult(result, wrapValue) {
  if (!result.done) {
    result.value = wrapValue(result.value);
  }
  return result;
}
const arrayProto = Array.prototype;
function apply(self2, method, fn2, thisArg, wrappedRetFn, args) {
  const arr = shallowReadArray(self2);
  const needsWrap = arr !== self2 && !/* @__PURE__ */ isShallow(self2);
  const methodFn = arr[method];
  if (methodFn !== arrayProto[method]) {
    const result2 = methodFn.apply(self2, args);
    return needsWrap ? toReactive(result2) : result2;
  }
  let wrappedFn = fn2;
  if (arr !== self2) {
    if (needsWrap) {
      const wrap = getWrapper(self2);
      wrappedFn = function(item, index) {
        return fn2.call(this, wrap(item), index, self2);
      };
    } else if (fn2.length > 2) {
      wrappedFn = function(item, index) {
        return fn2.call(this, item, index, self2);
      };
    }
  }
  const result = methodFn.call(arr, wrappedFn, thisArg);
  return needsWrap && wrappedRetFn ? wrappedRetFn(result) : result;
}
function reduce(self2, method, fn2, args) {
  const arr = shallowReadArray(self2);
  const needsWrap = arr !== self2 && !/* @__PURE__ */ isShallow(self2);
  let wrappedFn = fn2;
  let wrapInitialAccumulator = false;
  if (arr !== self2) {
    if (needsWrap) {
      const wrap = getWrapper(self2);
      wrapInitialAccumulator = args.length === 0;
      wrappedFn = function(acc, item, index) {
        if (wrapInitialAccumulator) {
          wrapInitialAccumulator = false;
          acc = wrap(acc);
        }
        return fn2.call(this, acc, wrap(item), index, self2);
      };
    } else if (fn2.length > 3) {
      wrappedFn = function(acc, item, index) {
        return fn2.call(this, acc, item, index, self2);
      };
    }
  }
  const result = arr[method](wrappedFn, ...args);
  return wrapInitialAccumulator ? getWrapper(self2)(result) : result;
}
function searchProxy(self2, method, args) {
  const arr = /* @__PURE__ */ toRaw(self2);
  track(arr, "iterate", ARRAY_ITERATE_KEY);
  const res = arr[method](...args);
  if ((res === -1 || res === false) && /* @__PURE__ */ isProxy(args[0])) {
    args[0] = /* @__PURE__ */ toRaw(args[0]);
    return arr[method](...args);
  }
  return res;
}
function noTracking(self2, method, args = []) {
  pauseTracking();
  startBatch();
  const res = (/* @__PURE__ */ toRaw(self2))[method].apply(self2, args);
  endBatch();
  resetTracking();
  return res;
}
const isNonTrackableKeys = /* @__PURE__ */ makeMap(`__proto__,__v_isRef,__isVue`);
const builtInSymbols = /* @__PURE__ */ new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((key) => key !== "arguments" && key !== "caller").map((key) => Symbol[key]).filter(isSymbol)
);
function hasOwnProperty(key) {
  if (!isSymbol(key)) key = String(key);
  const obj = /* @__PURE__ */ toRaw(this);
  track(obj, "has", key);
  return obj.hasOwnProperty(key);
}
class BaseReactiveHandler {
  constructor(_isReadonly = false, _isShallow = false) {
    this._isReadonly = _isReadonly;
    this._isShallow = _isShallow;
  }
  get(target, key, receiver) {
    if (key === "__v_skip") return target["__v_skip"];
    const isReadonly2 = this._isReadonly, isShallow2 = this._isShallow;
    if (key === "__v_isReactive") {
      return !isReadonly2;
    } else if (key === "__v_isReadonly") {
      return isReadonly2;
    } else if (key === "__v_isShallow") {
      return isShallow2;
    } else if (key === "__v_raw") {
      if (receiver === (isReadonly2 ? isShallow2 ? shallowReadonlyMap : readonlyMap : isShallow2 ? shallowReactiveMap : reactiveMap).get(target) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(target) === Object.getPrototypeOf(receiver)) {
        return target;
      }
      return;
    }
    const targetIsArray = isArray(target);
    if (!isReadonly2) {
      let fn2;
      if (targetIsArray && (fn2 = arrayInstrumentations[key])) {
        return fn2;
      }
      if (key === "hasOwnProperty") {
        return hasOwnProperty;
      }
    }
    const res = Reflect.get(
      target,
      key,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ isRef(target) ? target : receiver
    );
    if (isSymbol(key) ? builtInSymbols.has(key) : isNonTrackableKeys(key)) {
      return res;
    }
    if (!isReadonly2) {
      track(target, "get", key);
    }
    if (isShallow2) {
      return res;
    }
    if (/* @__PURE__ */ isRef(res)) {
      const value = targetIsArray && isIntegerKey(key) ? res : res.value;
      return isReadonly2 && isObject(value) ? /* @__PURE__ */ readonly(value) : value;
    }
    if (isObject(res)) {
      return isReadonly2 ? /* @__PURE__ */ readonly(res) : /* @__PURE__ */ reactive(res);
    }
    return res;
  }
}
class MutableReactiveHandler extends BaseReactiveHandler {
  constructor(isShallow2 = false) {
    super(false, isShallow2);
  }
  set(target, key, value, receiver) {
    let oldValue = target[key];
    const isArrayWithIntegerKey = isArray(target) && isIntegerKey(key);
    if (!this._isShallow) {
      const isOldValueReadonly = /* @__PURE__ */ isReadonly(oldValue);
      if (!/* @__PURE__ */ isShallow(value) && !/* @__PURE__ */ isReadonly(value)) {
        oldValue = /* @__PURE__ */ toRaw(oldValue);
        value = /* @__PURE__ */ toRaw(value);
      }
      if (!isArrayWithIntegerKey && /* @__PURE__ */ isRef(oldValue) && !/* @__PURE__ */ isRef(value)) {
        if (isOldValueReadonly) {
          return true;
        } else {
          oldValue.value = value;
          return true;
        }
      }
    }
    const hadKey = isArrayWithIntegerKey ? Number(key) < target.length : hasOwn(target, key);
    const result = Reflect.set(
      target,
      key,
      value,
      /* @__PURE__ */ isRef(target) ? target : receiver
    );
    if (target === /* @__PURE__ */ toRaw(receiver) && result) {
      if (!hadKey) {
        trigger(target, "add", key, value);
      } else if (hasChanged(value, oldValue)) {
        trigger(target, "set", key, value);
      }
    }
    return result;
  }
  deleteProperty(target, key) {
    const hadKey = hasOwn(target, key);
    target[key];
    const result = Reflect.deleteProperty(target, key);
    if (result && hadKey) {
      trigger(target, "delete", key, void 0);
    }
    return result;
  }
  has(target, key) {
    const result = Reflect.has(target, key);
    if (!isSymbol(key) || !builtInSymbols.has(key)) {
      track(target, "has", key);
    }
    return result;
  }
  ownKeys(target) {
    track(
      target,
      "iterate",
      isArray(target) ? "length" : ITERATE_KEY
    );
    return Reflect.ownKeys(target);
  }
}
class ReadonlyReactiveHandler extends BaseReactiveHandler {
  constructor(isShallow2 = false) {
    super(true, isShallow2);
  }
  set(target, key) {
    return true;
  }
  deleteProperty(target, key) {
    return true;
  }
}
const mutableHandlers = /* @__PURE__ */ new MutableReactiveHandler();
const readonlyHandlers = /* @__PURE__ */ new ReadonlyReactiveHandler();
const shallowReactiveHandlers = /* @__PURE__ */ new MutableReactiveHandler(true);
const shallowReadonlyHandlers = /* @__PURE__ */ new ReadonlyReactiveHandler(true);
const toShallow = (value) => value;
const getProto = (v3) => Reflect.getPrototypeOf(v3);
function createIterableMethod(method, isReadonly2, isShallow2) {
  return function(...args) {
    const target = this["__v_raw"];
    const rawTarget = /* @__PURE__ */ toRaw(target);
    const targetIsMap = isMap(rawTarget);
    const isPair = method === "entries" || method === Symbol.iterator && targetIsMap;
    const isKeyOnly = method === "keys" && targetIsMap;
    const innerIterator = target[method](...args);
    const wrap = isShallow2 ? toShallow : isReadonly2 ? toReadonly : toReactive;
    !isReadonly2 && track(
      rawTarget,
      "iterate",
      isKeyOnly ? MAP_KEY_ITERATE_KEY : ITERATE_KEY
    );
    return extend(
      // inheriting all iterator properties
      Object.create(innerIterator),
      {
        // iterator protocol
        next() {
          const { value, done } = innerIterator.next();
          return done ? { value, done } : {
            value: isPair ? [wrap(value[0]), wrap(value[1])] : wrap(value),
            done
          };
        }
      }
    );
  };
}
function createReadonlyMethod(type) {
  return function(...args) {
    return type === "delete" ? false : type === "clear" ? void 0 : this;
  };
}
function createInstrumentations(readonly2, shallow) {
  const instrumentations = {
    get(key) {
      const target = this["__v_raw"];
      const rawTarget = /* @__PURE__ */ toRaw(target);
      const rawKey = /* @__PURE__ */ toRaw(key);
      if (!readonly2) {
        if (hasChanged(key, rawKey)) {
          track(rawTarget, "get", key);
        }
        track(rawTarget, "get", rawKey);
      }
      const { has } = getProto(rawTarget);
      const wrap = shallow ? toShallow : readonly2 ? toReadonly : toReactive;
      if (has.call(rawTarget, key)) {
        return wrap(target.get(key));
      } else if (has.call(rawTarget, rawKey)) {
        return wrap(target.get(rawKey));
      } else if (target !== rawTarget) {
        target.get(key);
      }
    },
    get size() {
      const target = this["__v_raw"];
      !readonly2 && track(/* @__PURE__ */ toRaw(target), "iterate", ITERATE_KEY);
      return target.size;
    },
    has(key) {
      const target = this["__v_raw"];
      const rawTarget = /* @__PURE__ */ toRaw(target);
      const rawKey = /* @__PURE__ */ toRaw(key);
      if (!readonly2) {
        if (hasChanged(key, rawKey)) {
          track(rawTarget, "has", key);
        }
        track(rawTarget, "has", rawKey);
      }
      return key === rawKey ? target.has(key) : target.has(key) || target.has(rawKey);
    },
    forEach(callback, thisArg) {
      const observed = this;
      const target = observed["__v_raw"];
      const rawTarget = /* @__PURE__ */ toRaw(target);
      const wrap = shallow ? toShallow : readonly2 ? toReadonly : toReactive;
      !readonly2 && track(rawTarget, "iterate", ITERATE_KEY);
      return target.forEach((value, key) => {
        return callback.call(thisArg, wrap(value), wrap(key), observed);
      });
    }
  };
  extend(
    instrumentations,
    readonly2 ? {
      add: createReadonlyMethod("add"),
      set: createReadonlyMethod("set"),
      delete: createReadonlyMethod("delete"),
      clear: createReadonlyMethod("clear")
    } : {
      add(value) {
        const target = /* @__PURE__ */ toRaw(this);
        const proto = getProto(target);
        const rawValue = /* @__PURE__ */ toRaw(value);
        const valueToAdd = !shallow && !/* @__PURE__ */ isShallow(value) && !/* @__PURE__ */ isReadonly(value) ? rawValue : value;
        const hadKey = proto.has.call(target, valueToAdd) || hasChanged(value, valueToAdd) && proto.has.call(target, value) || hasChanged(rawValue, valueToAdd) && proto.has.call(target, rawValue);
        if (!hadKey) {
          target.add(valueToAdd);
          trigger(target, "add", valueToAdd, valueToAdd);
        }
        return this;
      },
      set(key, value) {
        if (!shallow && !/* @__PURE__ */ isShallow(value) && !/* @__PURE__ */ isReadonly(value)) {
          value = /* @__PURE__ */ toRaw(value);
        }
        const target = /* @__PURE__ */ toRaw(this);
        const { has, get } = getProto(target);
        let hadKey = has.call(target, key);
        if (!hadKey) {
          key = /* @__PURE__ */ toRaw(key);
          hadKey = has.call(target, key);
        }
        const oldValue = get.call(target, key);
        target.set(key, value);
        if (!hadKey) {
          trigger(target, "add", key, value);
        } else if (hasChanged(value, oldValue)) {
          trigger(target, "set", key, value);
        }
        return this;
      },
      delete(key) {
        const target = /* @__PURE__ */ toRaw(this);
        const { has, get } = getProto(target);
        let hadKey = has.call(target, key);
        if (!hadKey) {
          key = /* @__PURE__ */ toRaw(key);
          hadKey = has.call(target, key);
        }
        get ? get.call(target, key) : void 0;
        const result = target.delete(key);
        if (hadKey) {
          trigger(target, "delete", key, void 0);
        }
        return result;
      },
      clear() {
        const target = /* @__PURE__ */ toRaw(this);
        const hadItems = target.size !== 0;
        const result = target.clear();
        if (hadItems) {
          trigger(
            target,
            "clear",
            void 0,
            void 0
          );
        }
        return result;
      }
    }
  );
  const iteratorMethods = [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ];
  iteratorMethods.forEach((method) => {
    instrumentations[method] = createIterableMethod(method, readonly2, shallow);
  });
  return instrumentations;
}
function createInstrumentationGetter(isReadonly2, shallow) {
  const instrumentations = createInstrumentations(isReadonly2, shallow);
  return (target, key, receiver) => {
    if (key === "__v_isReactive") {
      return !isReadonly2;
    } else if (key === "__v_isReadonly") {
      return isReadonly2;
    } else if (key === "__v_isShallow") {
      return shallow;
    } else if (key === "__v_raw") {
      return target;
    }
    return Reflect.get(
      hasOwn(instrumentations, key) && key in target ? instrumentations : target,
      key,
      receiver
    );
  };
}
const mutableCollectionHandlers = {
  get: /* @__PURE__ */ createInstrumentationGetter(false, false)
};
const shallowCollectionHandlers = {
  get: /* @__PURE__ */ createInstrumentationGetter(false, true)
};
const readonlyCollectionHandlers = {
  get: /* @__PURE__ */ createInstrumentationGetter(true, false)
};
const shallowReadonlyCollectionHandlers = {
  get: /* @__PURE__ */ createInstrumentationGetter(true, true)
};
const reactiveMap = /* @__PURE__ */ new WeakMap();
const shallowReactiveMap = /* @__PURE__ */ new WeakMap();
const readonlyMap = /* @__PURE__ */ new WeakMap();
const shallowReadonlyMap = /* @__PURE__ */ new WeakMap();
function targetTypeMap(rawType) {
  switch (rawType) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
// @__NO_SIDE_EFFECTS__
function reactive(target) {
  if (/* @__PURE__ */ isReadonly(target)) {
    return target;
  }
  return createReactiveObject(
    target,
    false,
    mutableHandlers,
    mutableCollectionHandlers,
    reactiveMap
  );
}
// @__NO_SIDE_EFFECTS__
function shallowReactive(target) {
  return createReactiveObject(
    target,
    false,
    shallowReactiveHandlers,
    shallowCollectionHandlers,
    shallowReactiveMap
  );
}
// @__NO_SIDE_EFFECTS__
function readonly(target) {
  return createReactiveObject(
    target,
    true,
    readonlyHandlers,
    readonlyCollectionHandlers,
    readonlyMap
  );
}
// @__NO_SIDE_EFFECTS__
function shallowReadonly(target) {
  return createReactiveObject(
    target,
    true,
    shallowReadonlyHandlers,
    shallowReadonlyCollectionHandlers,
    shallowReadonlyMap
  );
}
function createReactiveObject(target, isReadonly2, baseHandlers, collectionHandlers, proxyMap) {
  if (!isObject(target)) {
    return target;
  }
  if (target["__v_raw"] && !(isReadonly2 && target["__v_isReactive"])) {
    return target;
  }
  if (target["__v_skip"] || !Object.isExtensible(target)) {
    return target;
  }
  const existingProxy = proxyMap.get(target);
  if (existingProxy) {
    return existingProxy;
  }
  const targetType = targetTypeMap(toRawType(target));
  if (targetType === 0) {
    return target;
  }
  const proxy = new Proxy(
    target,
    targetType === 2 ? collectionHandlers : baseHandlers
  );
  proxyMap.set(target, proxy);
  return proxy;
}
// @__NO_SIDE_EFFECTS__
function isReactive(value) {
  if (/* @__PURE__ */ isReadonly(value)) {
    return /* @__PURE__ */ isReactive(value["__v_raw"]);
  }
  return !!(value && value["__v_isReactive"]);
}
// @__NO_SIDE_EFFECTS__
function isReadonly(value) {
  return !!(value && value["__v_isReadonly"]);
}
// @__NO_SIDE_EFFECTS__
function isShallow(value) {
  return !!(value && value["__v_isShallow"]);
}
// @__NO_SIDE_EFFECTS__
function isProxy(value) {
  return value ? !!value["__v_raw"] : false;
}
// @__NO_SIDE_EFFECTS__
function toRaw(observed) {
  const raw = observed && observed["__v_raw"];
  return raw ? /* @__PURE__ */ toRaw(raw) : observed;
}
function markRaw(value) {
  if (!hasOwn(value, "__v_skip") && Object.isExtensible(value)) {
    def(value, "__v_skip", true);
  }
  return value;
}
const toReactive = (value) => isObject(value) ? /* @__PURE__ */ reactive(value) : value;
const toReadonly = (value) => isObject(value) ? /* @__PURE__ */ readonly(value) : value;
// @__NO_SIDE_EFFECTS__
function isRef(r4) {
  return r4 ? r4["__v_isRef"] === true : false;
}
// @__NO_SIDE_EFFECTS__
function ref(value) {
  return createRef(value, false);
}
// @__NO_SIDE_EFFECTS__
function shallowRef(value) {
  return createRef(value, true);
}
function createRef(rawValue, shallow) {
  if (/* @__PURE__ */ isRef(rawValue)) {
    return rawValue;
  }
  return new RefImpl(rawValue, shallow);
}
class RefImpl {
  constructor(value, isShallow2) {
    this.dep = new Dep();
    this["__v_isRef"] = true;
    this["__v_isShallow"] = false;
    this._rawValue = isShallow2 ? value : /* @__PURE__ */ toRaw(value);
    this._value = isShallow2 ? value : toReactive(value);
    this["__v_isShallow"] = isShallow2;
  }
  get value() {
    {
      this.dep.track();
    }
    return this._value;
  }
  set value(newValue) {
    const oldValue = this._rawValue;
    const useDirectValue = this["__v_isShallow"] || /* @__PURE__ */ isShallow(newValue) || /* @__PURE__ */ isReadonly(newValue);
    newValue = useDirectValue ? newValue : /* @__PURE__ */ toRaw(newValue);
    if (hasChanged(newValue, oldValue)) {
      this._rawValue = newValue;
      this._value = useDirectValue ? newValue : toReactive(newValue);
      {
        this.dep.trigger();
      }
    }
  }
}
function unref(ref2) {
  return /* @__PURE__ */ isRef(ref2) ? ref2.value : ref2;
}
const shallowUnwrapHandlers = {
  get: (target, key, receiver) => key === "__v_raw" ? target : unref(Reflect.get(target, key, receiver)),
  set: (target, key, value, receiver) => {
    const oldValue = target[key];
    if (/* @__PURE__ */ isRef(oldValue) && !/* @__PURE__ */ isRef(value)) {
      oldValue.value = value;
      return true;
    } else {
      return Reflect.set(target, key, value, receiver);
    }
  }
};
function proxyRefs(objectWithRefs) {
  return /* @__PURE__ */ isReactive(objectWithRefs) ? objectWithRefs : new Proxy(objectWithRefs, shallowUnwrapHandlers);
}
class ObjectRefImpl {
  constructor(_object, key, _defaultValue) {
    this._object = _object;
    this._defaultValue = _defaultValue;
    this["__v_isRef"] = true;
    this._value = void 0;
    this._key = isSymbol(key) ? key : String(key);
    this._raw = /* @__PURE__ */ toRaw(_object);
    let shallow = true;
    let obj = _object;
    if (!isArray(_object) || isSymbol(this._key) || !isIntegerKey(this._key)) {
      do {
        shallow = !/* @__PURE__ */ isProxy(obj) || /* @__PURE__ */ isShallow(obj);
      } while (shallow && (obj = obj["__v_raw"]));
    }
    this._shallow = shallow;
  }
  get value() {
    let val = this._object[this._key];
    if (this._shallow) {
      val = unref(val);
    }
    return this._value = val === void 0 ? this._defaultValue : val;
  }
  set value(newVal) {
    if (this._shallow && /* @__PURE__ */ isRef(this._raw[this._key])) {
      const nestedRef = this._object[this._key];
      if (/* @__PURE__ */ isRef(nestedRef)) {
        nestedRef.value = newVal;
        return;
      }
    }
    this._object[this._key] = newVal;
  }
  get dep() {
    return getDepFromReactive(this._raw, this._key);
  }
}
class GetterRefImpl {
  constructor(_getter) {
    this._getter = _getter;
    this["__v_isRef"] = true;
    this["__v_isReadonly"] = true;
    this._value = void 0;
  }
  get value() {
    return this._value = this._getter();
  }
}
// @__NO_SIDE_EFFECTS__
function toRef(source, key, defaultValue) {
  if (/* @__PURE__ */ isRef(source)) {
    return source;
  } else if (isFunction(source)) {
    return new GetterRefImpl(source);
  } else if (isObject(source) && arguments.length > 1) {
    return propertyToRef(source, key, defaultValue);
  } else {
    return /* @__PURE__ */ ref(source);
  }
}
function propertyToRef(source, key, defaultValue) {
  return new ObjectRefImpl(source, key, defaultValue);
}
class ComputedRefImpl {
  constructor(fn2, setter, isSSR) {
    this.fn = fn2;
    this.setter = setter;
    this._value = void 0;
    this.dep = new Dep(this);
    this.__v_isRef = true;
    this.deps = void 0;
    this.depsTail = void 0;
    this.flags = 16;
    this.globalVersion = globalVersion - 1;
    this.next = void 0;
    this.effect = this;
    this["__v_isReadonly"] = !setter;
    this.isSSR = isSSR;
  }
  /**
   * @internal
   */
  notify() {
    this.flags |= 16;
    if (!(this.flags & 8) && // avoid infinite self recursion
    activeSub !== this) {
      batch(this, true);
      return true;
    }
  }
  get value() {
    const link = this.dep.track();
    refreshComputed(this);
    if (link) {
      link.version = this.dep.version;
    }
    return this._value;
  }
  set value(newValue) {
    if (this.setter) {
      this.setter(newValue);
    }
  }
}
// @__NO_SIDE_EFFECTS__
function computed$1(getterOrOptions, debugOptions, isSSR = false) {
  let getter;
  let setter;
  if (isFunction(getterOrOptions)) {
    getter = getterOrOptions;
  } else {
    getter = getterOrOptions.get;
    setter = getterOrOptions.set;
  }
  const cRef = new ComputedRefImpl(getter, setter, isSSR);
  return cRef;
}
const INITIAL_WATCHER_VALUE = {};
const cleanupMap = /* @__PURE__ */ new WeakMap();
let activeWatcher = void 0;
function onWatcherCleanup(cleanupFn, failSilently = false, owner = activeWatcher) {
  if (owner) {
    let cleanups = cleanupMap.get(owner);
    if (!cleanups) cleanupMap.set(owner, cleanups = []);
    cleanups.push(cleanupFn);
  }
}
function watch$1(source, cb, options = EMPTY_OBJ) {
  const { immediate, deep, once, scheduler, augmentJob, call, onStop } = options;
  const reactiveGetter = (source2) => {
    if (deep) return source2;
    if (/* @__PURE__ */ isShallow(source2) || deep === false || deep === 0)
      return traverse(source2, 1);
    return traverse(source2);
  };
  let effect2;
  let getter;
  let cleanup;
  let boundCleanup;
  let forceTrigger = false;
  let isMultiSource = false;
  if (/* @__PURE__ */ isRef(source)) {
    getter = () => source.value;
    forceTrigger = /* @__PURE__ */ isShallow(source);
  } else if (/* @__PURE__ */ isReactive(source)) {
    getter = () => reactiveGetter(source);
    forceTrigger = true;
  } else if (isArray(source)) {
    isMultiSource = true;
    forceTrigger = source.some((s6) => /* @__PURE__ */ isReactive(s6) || /* @__PURE__ */ isShallow(s6));
    getter = () => source.map((s6) => {
      if (/* @__PURE__ */ isRef(s6)) {
        return s6.value;
      } else if (/* @__PURE__ */ isReactive(s6)) {
        return reactiveGetter(s6);
      } else if (isFunction(s6)) {
        return call ? call(s6, 2) : s6();
      } else ;
    });
  } else if (isFunction(source)) {
    if (cb) {
      getter = call ? () => call(source, 2) : source;
    } else {
      getter = () => {
        if (cleanup) {
          pauseTracking();
          try {
            cleanup();
          } finally {
            resetTracking();
          }
        }
        const currentEffect = activeWatcher;
        activeWatcher = effect2;
        try {
          return call ? call(source, 3, [boundCleanup]) : source(boundCleanup);
        } finally {
          activeWatcher = currentEffect;
        }
      };
    }
  } else {
    getter = NOOP;
  }
  if (cb && deep) {
    const baseGetter = getter;
    const depth = deep === true ? Infinity : deep;
    getter = () => traverse(baseGetter(), isMultiSource ? depth + 1 : depth);
  }
  const scope = getCurrentScope();
  const watchHandle = () => {
    effect2.stop();
    if (scope && scope.active) {
      remove(scope.effects, effect2);
    }
  };
  let onceCallbackInvoked = false;
  if (once && cb) {
    const _cb = cb;
    cb = (...args) => {
      onceCallbackInvoked = true;
      try {
        return _cb(...args);
      } finally {
        watchHandle();
      }
    };
  }
  let oldValue = isMultiSource ? new Array(source.length).fill(INITIAL_WATCHER_VALUE) : INITIAL_WATCHER_VALUE;
  const job = (immediateFirstRun) => {
    if (onceCallbackInvoked || !(effect2.flags & 1) || !effect2.dirty && !immediateFirstRun) {
      return;
    }
    if (cb) {
      const newValue = effect2.run();
      if (immediateFirstRun || deep || forceTrigger || (isMultiSource ? newValue.some((v3, i8) => hasChanged(v3, oldValue[i8])) : hasChanged(newValue, oldValue))) {
        const currentWatcher = activeWatcher;
        pauseTracking();
        try {
          if (cleanup) {
            cleanup();
          }
          activeWatcher = effect2;
          const args = [
            newValue,
            // pass undefined as the old value when it's changed for the first time
            oldValue === INITIAL_WATCHER_VALUE ? void 0 : isMultiSource && oldValue[0] === INITIAL_WATCHER_VALUE ? [] : oldValue,
            boundCleanup
          ];
          oldValue = newValue;
          call ? call(cb, 3, args) : (
            // @ts-expect-error
            cb(...args)
          );
        } finally {
          activeWatcher = currentWatcher;
          resetTracking();
        }
      }
    } else {
      effect2.run();
    }
  };
  if (augmentJob) {
    augmentJob(job);
  }
  effect2 = new ReactiveEffect(getter);
  effect2.scheduler = scheduler ? () => scheduler(job, false) : job;
  boundCleanup = (fn2) => onWatcherCleanup(fn2, false, effect2);
  cleanup = effect2.onStop = () => {
    const cleanups = cleanupMap.get(effect2);
    if (cleanups) {
      if (call) {
        call(cleanups, 4);
      } else {
        for (const cleanup2 of cleanups) cleanup2();
      }
      cleanupMap.delete(effect2);
    }
  };
  if (onStop) {
    effect2.onStop = () => {
      cleanup();
      onStop();
    };
  }
  if (cb) {
    if (immediate) {
      job(true);
    } else {
      oldValue = effect2.run();
    }
  } else if (scheduler) {
    scheduler(job.bind(null, true), true);
  } else {
    effect2.run();
  }
  watchHandle.pause = effect2.pause.bind(effect2);
  watchHandle.resume = effect2.resume.bind(effect2);
  watchHandle.stop = watchHandle;
  return watchHandle;
}
function traverse(value, depth = Infinity, seen) {
  if (depth <= 0 || !isObject(value) || value["__v_skip"]) {
    return value;
  }
  seen = seen || /* @__PURE__ */ new Map();
  if ((seen.get(value) || 0) >= depth) {
    return value;
  }
  seen.set(value, depth);
  depth--;
  if (/* @__PURE__ */ isRef(value)) {
    traverse(value.value, depth, seen);
  } else if (isArray(value)) {
    if (/* @__PURE__ */ isReactive(value) && !/* @__PURE__ */ isReadonly(value) && !/* @__PURE__ */ isShallow(value)) {
      const raw = /* @__PURE__ */ toRaw(value);
      track(raw, "iterate", ARRAY_ITERATE_KEY);
      for (let i8 = 0; i8 < raw.length; i8++) {
        const item = raw[i8];
        traverse(/* @__PURE__ */ isRef(item) ? item : toReactive(item), depth, seen);
      }
    } else {
      for (let i8 = 0; i8 < value.length; i8++) {
        traverse(value[i8], depth, seen);
      }
    }
  } else if (isSet(value) || isMap(value)) {
    value.forEach((v3) => {
      traverse(v3, depth, seen);
    });
  } else if (isPlainObject(value)) {
    for (const key in value) {
      traverse(value[key], depth, seen);
    }
    const raw = /* @__PURE__ */ toRaw(value);
    for (const key of Object.getOwnPropertySymbols(raw)) {
      if (Object.prototype.propertyIsEnumerable.call(raw, key)) {
        traverse(value[key], depth, seen);
      }
    }
  }
  return value;
}
/**
* @vue/runtime-core v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
const stack = [];
let isWarning = false;
function warn$1(msg, ...args) {
  if (isWarning) return;
  isWarning = true;
  pauseTracking();
  const instance = stack.length ? stack[stack.length - 1].component : null;
  const appWarnHandler = instance && instance.appContext.config.warnHandler;
  const trace = getComponentTrace();
  if (appWarnHandler) {
    callWithErrorHandling(
      appWarnHandler,
      instance,
      11,
      [
        // eslint-disable-next-line no-restricted-syntax
        msg + args.map((a2) => {
          var _a3, _b2;
          return (_b2 = (_a3 = a2.toString) == null ? void 0 : _a3.call(a2)) != null ? _b2 : JSON.stringify(a2);
        }).join(""),
        instance && instance.proxy,
        trace.map(
          ({ vnode }) => `at <${formatComponentName(instance, vnode.type)}>`
        ).join("\n"),
        trace
      ]
    );
  } else {
    const warnArgs = [`[Vue warn]: ${msg}`, ...args];
    if (trace.length && // avoid spamming console during tests
    true) {
      warnArgs.push(`
`, ...formatTrace(trace));
    }
    console.warn(...warnArgs);
  }
  resetTracking();
  isWarning = false;
}
function getComponentTrace() {
  let currentVNode = stack[stack.length - 1];
  if (!currentVNode) {
    return [];
  }
  const normalizedStack = [];
  while (currentVNode) {
    const last = normalizedStack[0];
    if (last && last.vnode === currentVNode) {
      last.recurseCount++;
    } else {
      normalizedStack.push({
        vnode: currentVNode,
        recurseCount: 0
      });
    }
    const parentInstance = currentVNode.component && currentVNode.component.parent;
    currentVNode = parentInstance && parentInstance.vnode;
  }
  return normalizedStack;
}
function formatTrace(trace) {
  const logs = [];
  trace.forEach((entry, i8) => {
    logs.push(...i8 === 0 ? [] : [`
`], ...formatTraceEntry(entry));
  });
  return logs;
}
function formatTraceEntry({ vnode, recurseCount }) {
  const postfix = recurseCount > 0 ? `... (${recurseCount} recursive calls)` : ``;
  const isRoot = vnode.component ? vnode.component.parent == null : false;
  const open = ` at <${formatComponentName(
    vnode.component,
    vnode.type,
    isRoot
  )}`;
  const close = `>` + postfix;
  return vnode.props ? [open, ...formatProps(vnode.props), close] : [open + close];
}
function formatProps(props) {
  const res = [];
  const keys = Object.keys(props);
  keys.slice(0, 3).forEach((key) => {
    res.push(...formatProp(key, props[key]));
  });
  if (keys.length > 3) {
    res.push(` ...`);
  }
  return res;
}
function formatProp(key, value, raw) {
  if (isString(value)) {
    value = JSON.stringify(value);
    return raw ? value : [`${key}=${value}`];
  } else if (typeof value === "number" || typeof value === "boolean" || value == null) {
    return raw ? value : [`${key}=${value}`];
  } else if (/* @__PURE__ */ isRef(value)) {
    value = formatProp(key, /* @__PURE__ */ toRaw(value.value), true);
    return raw ? value : [`${key}=Ref<`, value, `>`];
  } else if (isFunction(value)) {
    return [`${key}=fn${value.name ? `<${value.name}>` : ``}`];
  } else {
    value = /* @__PURE__ */ toRaw(value);
    return raw ? value : [`${key}=`, value];
  }
}
function callWithErrorHandling(fn2, instance, type, args) {
  try {
    return args ? fn2(...args) : fn2();
  } catch (err) {
    handleError(err, instance, type);
  }
}
function callWithAsyncErrorHandling(fn2, instance, type, args) {
  if (isFunction(fn2)) {
    const res = callWithErrorHandling(fn2, instance, type, args);
    if (res && isPromise(res)) {
      res.catch((err) => {
        handleError(err, instance, type, void 0, true);
      });
    }
    return res;
  }
  if (isArray(fn2)) {
    const values = [];
    for (let i8 = 0; i8 < fn2.length; i8++) {
      values.push(callWithAsyncErrorHandling(fn2[i8], instance, type, args));
    }
    return values;
  }
}
function handleError(err, instance, type, throwInDev = true, isAsyncError = false) {
  const contextVNode = instance ? instance.vnode : null;
  const { errorHandler, throwUnhandledErrorInProduction } = instance && instance.appContext.config || EMPTY_OBJ;
  if (instance) {
    let cur = instance.parent;
    const exposedInstance = instance.proxy;
    const errorInfo = `https://vuejs.org/error-reference/#runtime-${type}`;
    while (cur) {
      const errorCapturedHooks = cur.ec;
      if (errorCapturedHooks && !cur.isUnmounted && // Async failures may outlive stopped scopes whose unmount effects
      // are deferred or discarded by Suspense.
      (!isAsyncError || cur.scope.active)) {
        for (let i8 = 0; i8 < errorCapturedHooks.length; i8++) {
          if (errorCapturedHooks[i8](err, exposedInstance, errorInfo) === false) {
            return;
          }
        }
      }
      cur = cur.parent;
    }
    if (errorHandler) {
      pauseTracking();
      callWithErrorHandling(errorHandler, null, 10, [
        err,
        exposedInstance,
        errorInfo
      ]);
      resetTracking();
      return;
    }
  }
  logError(err, type, contextVNode, throwInDev, throwUnhandledErrorInProduction);
}
function logError(err, type, contextVNode, throwInDev = true, throwInProd = false) {
  if (throwInProd) {
    throw err;
  } else {
    console.error(err);
  }
}
const queue = [];
let flushIndex = -1;
const pendingPostFlushCbs = [];
let activePostFlushCbs = null;
let postFlushIndex = 0;
const resolvedPromise = /* @__PURE__ */ Promise.resolve();
let currentFlushPromise = null;
function nextTick(fn2) {
  const p5 = currentFlushPromise || resolvedPromise;
  return fn2 ? p5.then(this ? fn2.bind(this) : fn2) : p5;
}
function findInsertionIndex(id) {
  let start = flushIndex + 1;
  let end = queue.length;
  while (start < end) {
    const middle = start + end >>> 1;
    const middleJob = queue[middle];
    const middleJobId = getId(middleJob);
    if (middleJobId < id || middleJobId === id && middleJob.flags & 2) {
      start = middle + 1;
    } else {
      end = middle;
    }
  }
  return start;
}
function queueJob(job) {
  if (!(job.flags & 1)) {
    const jobId = getId(job);
    const lastJob = queue[queue.length - 1];
    if (!lastJob || // fast path when the job id is larger than the tail
    !(job.flags & 2) && jobId >= getId(lastJob)) {
      queue.push(job);
    } else {
      queue.splice(findInsertionIndex(jobId), 0, job);
    }
    job.flags |= 1;
    queueFlush();
  }
}
function queueFlush() {
  if (!currentFlushPromise) {
    currentFlushPromise = resolvedPromise.then(flushJobs);
  }
}
function queuePostFlushCb(cb) {
  if (!isArray(cb)) {
    if (activePostFlushCbs && cb.id === -1) {
      activePostFlushCbs.splice(postFlushIndex + 1, 0, cb);
    } else if (!(cb.flags & 1)) {
      pendingPostFlushCbs.push(cb);
      cb.flags |= 1;
    }
  } else {
    for (let i8 = 0; i8 < cb.length; i8++) {
      pendingPostFlushCbs.push(cb[i8]);
    }
  }
  queueFlush();
}
function flushPreFlushCbs(instance, minUid, seen, i8 = flushIndex + 1) {
  for (; i8 < queue.length; i8++) {
    const cb = queue[i8];
    if (cb && cb.flags & 2) {
      if (instance && cb.id !== instance.uid || minUid !== void 0 && !(cb.id >= minUid)) {
        continue;
      }
      queue.splice(i8, 1);
      i8 = instance ? i8 - 1 : flushIndex;
      if (cb.flags & 4) {
        cb.flags &= -2;
      }
      cb();
      if (!(cb.flags & 4)) {
        cb.flags &= -2;
      }
    }
  }
}
function flushPostFlushCbs(seen, skip, minUid = 0) {
  if (pendingPostFlushCbs.length) {
    let cbs = pendingPostFlushCbs;
    let kept = 0;
    if (skip) {
      cbs = [];
      for (let i8 = 0; i8 < pendingPostFlushCbs.length; i8++) {
        const cb = pendingPostFlushCbs[i8];
        if (cb.i !== void 0 ? !cb.i || cb.i.uid < minUid : skip.has(cb)) {
          pendingPostFlushCbs[kept++] = cb;
        } else {
          cbs.push(cb);
        }
      }
    }
    const deduped = [...new Set(cbs)].sort((a2, b2) => getId(a2) - getId(b2));
    pendingPostFlushCbs.length = kept;
    if (activePostFlushCbs) {
      for (let i8 = 0; i8 < deduped.length; i8++) {
        activePostFlushCbs.push(deduped[i8]);
      }
      return;
    }
    activePostFlushCbs = deduped;
    for (postFlushIndex = 0; postFlushIndex < activePostFlushCbs.length; postFlushIndex++) {
      const cb = activePostFlushCbs[postFlushIndex];
      if (cb.flags & 4) {
        cb.flags &= -2;
      }
      if (!(cb.flags & 8)) cb();
      cb.flags &= -2;
    }
    activePostFlushCbs = null;
    postFlushIndex = 0;
  }
}
let isFlushing = false;
function flushOnAppMount(fn2, minUid) {
  if (isFlushing) {
    fn2();
    return;
  }
  const queued = minUid === void 0 ? void 0 : new Set(pendingPostFlushCbs);
  fn2();
  isFlushing = true;
  try {
    flushPreFlushCbs(void 0, minUid);
    flushPostFlushCbs(void 0, queued, minUid);
  } finally {
    isFlushing = false;
  }
}
const getId = (job) => job.id == null ? job.flags & 2 ? -1 : Infinity : job.id;
function flushJobs(seen) {
  try {
    for (flushIndex = 0; flushIndex < queue.length; flushIndex++) {
      const job = queue[flushIndex];
      if (job && !(job.flags & 8)) {
        if (false) ;
        if (job.flags & 4) {
          job.flags &= ~1;
        }
        callWithErrorHandling(
          job,
          job.i,
          job.i ? 15 : 14
        );
        if (!(job.flags & 4)) {
          job.flags &= ~1;
        }
      }
    }
  } finally {
    for (; flushIndex < queue.length; flushIndex++) {
      const job = queue[flushIndex];
      if (job) {
        job.flags &= -2;
      }
    }
    flushIndex = -1;
    queue.length = 0;
    flushPostFlushCbs();
    currentFlushPromise = null;
    if (queue.length || pendingPostFlushCbs.length) {
      flushJobs();
    }
  }
}
let currentRenderingInstance = null;
let currentScopeId = null;
function setCurrentRenderingInstance(instance) {
  const prev = currentRenderingInstance;
  currentRenderingInstance = instance;
  currentScopeId = instance && instance.type.__scopeId || null;
  return prev;
}
function withCtx(fn2, ctx = currentRenderingInstance, isNonScopedSlot) {
  if (!ctx) return fn2;
  if (fn2._n) {
    return fn2;
  }
  const renderFnWithContext = (...args) => {
    if (renderFnWithContext._d) {
      setBlockTracking(-1);
    }
    const prevInstance = setCurrentRenderingInstance(ctx);
    const prevStackSize = blockStack.length;
    let res;
    try {
      res = fn2(...args);
    } finally {
      for (let i8 = blockStack.length; i8 > prevStackSize; i8--) closeBlock();
      setCurrentRenderingInstance(prevInstance);
      if (renderFnWithContext._d) {
        setBlockTracking(1);
      }
    }
    return res;
  };
  renderFnWithContext._n = true;
  renderFnWithContext._c = true;
  renderFnWithContext._d = true;
  return renderFnWithContext;
}
function withDirectives(vnode, directives) {
  if (currentRenderingInstance === null) {
    return vnode;
  }
  const instance = getComponentPublicInstance(currentRenderingInstance);
  const bindings = vnode.dirs || (vnode.dirs = []);
  for (let i8 = 0; i8 < directives.length; i8++) {
    const directive = directives[i8];
    let dir = directive[0];
    const value = directive[1];
    const arg = directive[2];
    const modifiers = directive[3] === void 0 ? EMPTY_OBJ : directive[3];
    if (dir) {
      if (isFunction(dir)) {
        dir = {
          mounted: dir,
          updated: dir
        };
      }
      if (dir.deep) {
        traverse(value);
      }
      bindings.push({
        dir,
        instance,
        value,
        oldValue: void 0,
        arg,
        modifiers
      });
    }
  }
  return vnode;
}
function invokeDirectiveHook(vnode, prevVNode, instance, name) {
  let hookVNode = vnode;
  if (name === "beforeMount") {
    vnode._mount = vnode;
  } else if (name === "beforeUpdate") {
    const mount = prevVNode && prevVNode._mount;
    if (mount) {
      mount._latest = vnode;
      vnode._mount = mount;
    }
  } else if (name === "mounted") {
    const latest = vnode._latest;
    vnode._mount = vnode._latest = void 0;
    if (latest) {
      hookVNode = latest;
      latest._mount = void 0;
    }
  }
  const bindings = hookVNode.dirs;
  const oldBindings = prevVNode && prevVNode.dirs;
  for (let i8 = 0; i8 < bindings.length; i8++) {
    let binding = bindings[i8];
    if (oldBindings) {
      binding.oldValue = oldBindings[i8].value;
    } else if (name === "mounted" && binding.oldValue !== void 0) {
      binding = extend({}, binding, { oldValue: void 0 });
    }
    let hook = binding.dir[name];
    if (hook) {
      pauseTracking();
      callWithAsyncErrorHandling(hook, instance, 8, [
        vnode.el,
        binding,
        hookVNode,
        prevVNode
      ]);
      resetTracking();
    }
  }
}
function provide(key, value) {
  if (currentInstance) {
    let provides = currentInstance.provides;
    const parentProvides = currentInstance.parent && currentInstance.parent.provides;
    if (parentProvides === provides) {
      provides = currentInstance.provides = Object.create(parentProvides);
    }
    provides[key] = value;
  }
}
function inject(key, defaultValue, treatDefaultAsFactory = false) {
  const instance = getCurrentInstance();
  if (instance || currentApp) {
    let provides = currentApp ? currentApp._context.provides : instance ? instance.parent == null || instance.ce ? instance.vnode.appContext && instance.vnode.appContext.provides : instance.parent.provides : void 0;
    if (provides && key in provides) {
      return provides[key];
    } else if (arguments.length > 1) {
      return treatDefaultAsFactory && isFunction(defaultValue) ? defaultValue.call(instance && instance.proxy) : defaultValue;
    } else ;
  }
}
const ssrContextKey = /* @__PURE__ */ Symbol.for("v-scx");
const useSSRContext = () => {
  {
    const ctx = inject(ssrContextKey);
    return ctx;
  }
};
function watchEffect(effect2, options) {
  return doWatch(effect2, null, options);
}
function watchPostEffect(effect2, options) {
  return doWatch(
    effect2,
    null,
    { flush: "post" }
  );
}
function watch(source, cb, options) {
  return doWatch(source, cb, options);
}
function doWatch(source, cb, options = EMPTY_OBJ) {
  const { immediate, deep, flush, once } = options;
  const baseWatchOptions = extend({}, options);
  const runsImmediately = cb && immediate || !cb && flush !== "post";
  let ssrCleanup;
  if (isInSSRComponentSetup) {
    if (flush === "sync") {
      const ctx = useSSRContext();
      ssrCleanup = ctx.__watcherHandles || (ctx.__watcherHandles = []);
    } else if (!runsImmediately) {
      const watchStopHandle = () => {
      };
      watchStopHandle.stop = NOOP;
      watchStopHandle.resume = NOOP;
      watchStopHandle.pause = NOOP;
      return watchStopHandle;
    }
  }
  let instance = currentInstance;
  let watcherJob;
  if (instance && getCurrentScope() !== instance.scope) {
    if (instance.scope.active) {
      const ownerScope = instance.scope.run(() => new EffectScope());
      ownerScope.run(
        () => onScopeDispose(
          () => (
            // deferred: the watchers this unmount stops still report to the owner
            Promise.resolve().then(() => {
              instance = null;
              if (watcherJob) watcherJob.i = null;
            })
          )
        )
      );
      baseWatchOptions.onStop = () => ownerScope.stop();
    } else {
      instance = null;
    }
  }
  baseWatchOptions.call = (fn2, type, args) => callWithAsyncErrorHandling(fn2, instance, type, args);
  let isPre = false;
  if (flush === "post") {
    baseWatchOptions.scheduler = (job) => {
      job.i = instance;
      queuePostRenderEffect(job, instance && instance.suspense);
    };
  } else if (flush !== "sync") {
    isPre = true;
    baseWatchOptions.scheduler = (job, isFirstRun) => {
      if (isFirstRun) {
        job();
      } else {
        queueJob(job);
      }
    };
  }
  baseWatchOptions.augmentJob = (job) => {
    watcherJob = job;
    if (cb) {
      job.flags |= 4;
    }
    if (isPre) {
      job.flags |= 2;
      if (instance) {
        job.id = instance.uid;
        job.i = instance;
      }
    }
  };
  const watchHandle = watch$1(source, cb, baseWatchOptions);
  if (isInSSRComponentSetup) {
    if (ssrCleanup) {
      ssrCleanup.push(watchHandle);
    } else if (runsImmediately) {
      watchHandle();
    }
  }
  return watchHandle;
}
function instanceWatch(source, value, options) {
  const publicThis = this.proxy;
  const getter = isString(source) ? source.includes(".") ? createPathGetter(publicThis, source) : () => publicThis[source] : source.bind(publicThis, publicThis);
  let cb;
  if (isFunction(value)) {
    cb = value;
  } else {
    cb = value.handler;
    options = value;
  }
  const reset = setCurrentInstance(this);
  const res = doWatch(getter, cb.bind(publicThis), options);
  reset();
  return res;
}
function createPathGetter(ctx, path) {
  const segments = path.split(".");
  return () => {
    let cur = ctx;
    for (let i8 = 0; i8 < segments.length && cur; i8++) {
      cur = cur[segments[i8]];
    }
    return cur;
  };
}
const pendingMounts = /* @__PURE__ */ new WeakMap();
const TeleportEndKey = /* @__PURE__ */ Symbol("_vte");
const isTeleport = (type) => type.__isTeleport;
const isTeleportDisabled = (props) => props && (props.disabled || props.disabled === "");
const isTeleportDeferred = (props) => props && (props.defer || props.defer === "");
const isTargetSVG = (target) => typeof SVGElement !== "undefined" && target instanceof SVGElement;
const isTargetMathML = (target) => typeof MathMLElement === "function" && target instanceof MathMLElement;
const resolveTarget = (props, select) => {
  const targetSelector = props && props.to;
  if (isString(targetSelector)) {
    if (!select) {
      return null;
    } else {
      const target = select(targetSelector);
      return target;
    }
  } else {
    return targetSelector;
  }
};
const TeleportImpl = {
  name: "Teleport",
  __isTeleport: true,
  process(n1, n22, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, internals) {
    const {
      mc: mountChildren,
      pc: patchChildren,
      pbc: patchBlockChildren,
      o: { insert, querySelector, createText, createComment, parentNode }
    } = internals;
    const disabled = isTeleportDisabled(n22.props);
    let { dynamicChildren } = n22;
    const mount = (vnode, container2, anchor2) => {
      if (vnode.shapeFlag & 16) {
        mountChildren(
          vnode.children,
          container2,
          anchor2,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
      }
    };
    const mountToTarget = (vnode = n22) => {
      const disabled2 = isTeleportDisabled(vnode.props);
      const target = vnode.target = resolveTarget(vnode.props, querySelector);
      const targetAnchor = prepareAnchor(target, vnode, createText, insert);
      if (target) {
        if (namespace !== "svg" && isTargetSVG(target)) {
          namespace = "svg";
        } else if (namespace !== "mathml" && isTargetMathML(target)) {
          namespace = "mathml";
        }
        if (parentComponent && parentComponent.isCE) {
          (parentComponent.ce._teleportTargets || (parentComponent.ce._teleportTargets = /* @__PURE__ */ new Set())).add(target);
        }
        if (!disabled2) {
          mount(vnode, target, targetAnchor);
          updateCssVars(vnode, false);
        }
      }
    };
    const queuePendingMount = (vnode) => {
      const mountJob = () => {
        if (pendingMounts.get(vnode) !== mountJob) return;
        pendingMounts.delete(vnode);
        if (isTeleportDisabled(vnode.props)) {
          const mountContainer = parentNode(vnode.el) || container;
          mount(vnode, mountContainer, vnode.anchor);
          updateCssVars(vnode, true);
        }
        mountToTarget(vnode);
      };
      pendingMounts.set(vnode, mountJob);
      queuePostRenderEffect(mountJob, parentSuspense);
    };
    if (n1 == null) {
      const placeholder = n22.el = createText("");
      const mainAnchor = n22.anchor = createText("");
      insert(placeholder, container, anchor);
      insert(mainAnchor, container, anchor);
      if (isTeleportDeferred(n22.props) || parentSuspense && parentSuspense.pendingBranch) {
        queuePendingMount(n22);
        return;
      }
      if (disabled) {
        mount(n22, container, mainAnchor);
        updateCssVars(n22, true);
      }
      mountToTarget();
    } else {
      n22.el = n1.el;
      const mainAnchor = n22.anchor = n1.anchor;
      const pendingMount = pendingMounts.get(n1);
      if (pendingMount) {
        pendingMount.flags |= 8;
        pendingMounts.delete(n1);
        queuePendingMount(n22);
        return;
      }
      n22.targetStart = n1.targetStart;
      const target = n22.target = n1.target;
      const targetAnchor = n22.targetAnchor = n1.targetAnchor;
      const wasDisabled = isTeleportDisabled(n1.props);
      const currentContainer = wasDisabled ? container : target;
      const currentAnchor = wasDisabled ? mainAnchor : targetAnchor;
      if (namespace === "svg" || isTargetSVG(target)) {
        namespace = "svg";
      } else if (namespace === "mathml" || isTargetMathML(target)) {
        namespace = "mathml";
      }
      if (dynamicChildren) {
        patchBlockChildren(
          n1.dynamicChildren,
          dynamicChildren,
          currentContainer,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds
        );
        traverseStaticChildren(n1, n22, true);
      } else if (!optimized) {
        patchChildren(
          n1,
          n22,
          currentContainer,
          currentAnchor,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          false
        );
      }
      if (disabled) {
        if (!wasDisabled) {
          moveTeleport(
            n22,
            container,
            mainAnchor,
            internals,
            1
          );
        } else {
          if (n22.props && n1.props && n22.props.to !== n1.props.to) {
            n22.props.to = n1.props.to;
          }
        }
      } else {
        if ((n22.props && n22.props.to) !== (n1.props && n1.props.to)) {
          const nextTarget = resolveTarget(n22.props, querySelector);
          if (nextTarget) {
            n22.target = nextTarget;
            moveTeleport(
              n22,
              nextTarget,
              null,
              internals,
              0
            );
          }
        } else if (wasDisabled) {
          moveTeleport(
            n22,
            target,
            targetAnchor,
            internals,
            1
          );
        }
      }
      updateCssVars(n22, disabled);
    }
  },
  remove(vnode, parentComponent, parentSuspense, { um: unmount, o: { remove: hostRemove } }, doRemove) {
    const {
      shapeFlag,
      children,
      anchor,
      targetStart,
      targetAnchor,
      target,
      props
    } = vnode;
    const disabled = isTeleportDisabled(props);
    const shouldRemove = doRemove || !disabled;
    const pendingMount = pendingMounts.get(vnode);
    if (pendingMount) {
      pendingMount.flags |= 8;
      pendingMounts.delete(vnode);
    }
    if (target) {
      hostRemove(targetStart);
      hostRemove(targetAnchor);
    }
    doRemove && hostRemove(anchor);
    if (!pendingMount && (disabled || target) && shapeFlag & 16) {
      for (let i8 = 0; i8 < children.length; i8++) {
        const child = children[i8];
        unmount(
          child,
          parentComponent,
          parentSuspense,
          shouldRemove,
          !!child.dynamicChildren
        );
      }
    }
  },
  move: moveTeleport,
  hydrate: hydrateTeleport
};
function moveTeleport(vnode, container, parentAnchor, { o: { insert }, m: move }, moveType = 2) {
  if (moveType === 0) {
    if (vnode.targetStart) {
      insert(vnode.targetStart, container, parentAnchor);
    }
    insert(vnode.targetAnchor, container, parentAnchor);
    parentAnchor = vnode.targetAnchor;
  }
  const { el: el2, anchor, shapeFlag, children, props } = vnode;
  const isReorder = moveType === 2;
  if (isReorder) {
    insert(el2, container, parentAnchor);
  }
  if (!pendingMounts.has(vnode) && (!isReorder || isTeleportDisabled(props))) {
    if (shapeFlag & 16) {
      for (let i8 = 0; i8 < children.length; i8++) {
        move(
          children[i8],
          container,
          parentAnchor,
          2
        );
      }
    }
  }
  if (isReorder) {
    insert(anchor, container, parentAnchor);
  }
}
function hydrateTeleport(node, vnode, parentComponent, parentSuspense, slotScopeIds, optimized, {
  o: { nextSibling, parentNode, querySelector, insert, createText }
}, hydrateChildren) {
  function hydrateAnchor(target2, targetNode) {
    let targetAnchor = targetNode;
    while (targetAnchor) {
      if (targetAnchor && targetAnchor.nodeType === 8) {
        if (targetAnchor.data === "teleport start anchor") {
          vnode.targetStart = targetAnchor;
        } else if (targetAnchor.data === "teleport anchor") {
          vnode.targetAnchor = targetAnchor;
          target2._lpa = vnode.targetAnchor && nextSibling(vnode.targetAnchor);
          break;
        }
      }
      targetAnchor = nextSibling(targetAnchor);
    }
  }
  function hydrateDisabledTeleport(node2, vnode2) {
    vnode2.anchor = hydrateChildren(
      nextSibling(node2),
      vnode2,
      parentNode(node2),
      parentComponent,
      parentSuspense,
      slotScopeIds,
      optimized
    );
  }
  const target = vnode.target = resolveTarget(
    vnode.props,
    querySelector
  );
  const disabled = isTeleportDisabled(vnode.props);
  if (target) {
    const targetNode = target._lpa || target.firstChild;
    if (vnode.shapeFlag & 16) {
      if (disabled) {
        hydrateAnchor(target, targetNode);
        hydrateDisabledTeleport(node, vnode);
        if (!vnode.targetAnchor) {
          prepareAnchor(
            target,
            vnode,
            createText,
            insert,
            // if target is the same as the main view, insert anchors before current node
            // to avoid hydrating mismatch
            parentNode(node) === target ? node : null
          );
        }
      } else {
        vnode.anchor = nextSibling(node);
        hydrateAnchor(target, targetNode);
        const hasSSRAnchor = !!vnode.targetAnchor;
        if (!hasSSRAnchor) {
          prepareAnchor(target, vnode, createText, insert);
        }
        hydrateChildren(
          // #15937 without SSR anchors, mount instead of hydrating unrelated nodes.
          hasSSRAnchor ? targetNode && nextSibling(targetNode) : null,
          vnode,
          target,
          parentComponent,
          parentSuspense,
          slotScopeIds,
          optimized,
          vnode.targetAnchor
        );
      }
    }
    updateCssVars(vnode, disabled);
  } else if (disabled) {
    if (vnode.shapeFlag & 16) {
      hydrateDisabledTeleport(node, vnode);
      vnode.targetStart = node;
      vnode.targetAnchor = nextSibling(node);
    }
  }
  return vnode.anchor && nextSibling(vnode.anchor);
}
const Teleport = TeleportImpl;
function updateCssVars(vnode, isDisabled) {
  const ctx = vnode.ctx;
  if (ctx && ctx.ut) {
    if (isDisabled) {
      ctx.ut(vnode.el, vnode.anchor);
    } else {
      ctx.ut(vnode.targetStart, vnode.targetAnchor);
    }
  }
}
function prepareAnchor(target, vnode, createText, insert, anchor = null) {
  const targetStart = vnode.targetStart = createText("");
  const targetAnchor = vnode.targetAnchor = createText("");
  targetStart[TeleportEndKey] = targetAnchor;
  if (target) {
    insert(targetStart, target, anchor);
    insert(targetAnchor, target, anchor);
  }
  return targetAnchor;
}
const leaveCbKey = /* @__PURE__ */ Symbol("_leaveCb");
function findNonCommentChild(children) {
  let child = children[0];
  if (children.length > 1) {
    for (const c5 of children) {
      if (c5.type !== Comment) {
        child = c5;
        break;
      }
    }
  }
  return child;
}
function getInnerChild$1(vnode) {
  if (!isKeepAlive(vnode)) {
    if (isTeleport(vnode.type) && vnode.children) {
      return findNonCommentChild(vnode.children);
    }
    return vnode;
  }
  if (vnode.component) {
    return vnode.component.subTree;
  }
  const { shapeFlag, children } = vnode;
  if (children) {
    if (shapeFlag & 16) {
      return children[0];
    }
    if (shapeFlag & 32 && isFunction(children.default)) {
      return children.default();
    }
  }
}
function setTransitionHooks(vnode, hooks) {
  if (vnode.shapeFlag & 6 && vnode.component) {
    vnode.transition = hooks;
    const subTree = vnode.component.subTree;
    setTransitionHooks(
      isTeleport(subTree.type) ? getInnerChild$1(subTree) || subTree : subTree,
      hooks
    );
  } else if (vnode.shapeFlag & 128) {
    const suspense = vnode.suspense;
    if (suspense) {
      const branch = suspense.isHydrating ? suspense.pendingBranch : suspense.activeBranch;
      if (branch) {
        setTransitionHooks(branch, hooks.clone(branch));
      }
    } else {
      vnode.ssContent.transition = hooks.clone(vnode.ssContent);
      vnode.ssFallback.transition = hooks.clone(vnode.ssFallback);
    }
  } else {
    vnode.transition = hooks;
    if (vnode.type === Fragment && isArray(vnode.children)) {
      const child = filterSingleRoot(vnode.children, false);
      if (child) {
        setTransitionHooks(child, hooks);
      }
    }
  }
}
function getTransitionRoot(vnode) {
  if (vnode.component) {
    return getTransitionRoot(vnode.component.subTree);
  }
  if (vnode.type === Fragment) {
    const child = isArray(vnode.children) && filterSingleRoot(vnode.children, false);
    return child ? getTransitionRoot(child) : void 0;
  }
  if (vnode.type !== Comment) {
    return vnode;
  }
}
// @__NO_SIDE_EFFECTS__
function defineComponent(options, extraOptions) {
  return isFunction(options) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    /* @__PURE__ */ (() => extend({ name: options.name }, extraOptions, { setup: options }))()
  ) : options;
}
function markAsyncBoundary(instance) {
  instance.ids = [instance.ids[0] + instance.ids[2]++ + "-", 0, 0];
}
function isTemplateRefKey(refs, key) {
  let desc;
  return !!((desc = Object.getOwnPropertyDescriptor(refs, key)) && !desc.configurable);
}
const pendingSetRefMap = /* @__PURE__ */ new WeakMap();
function setRef(rawRef, oldRawRef, parentSuspense, vnode, isUnmount = false) {
  if (isArray(rawRef)) {
    rawRef.forEach(
      (r4, i8) => setRef(
        r4,
        oldRawRef && (isArray(oldRawRef) ? oldRawRef[i8] : oldRawRef),
        parentSuspense,
        vnode,
        isUnmount
      )
    );
    return;
  }
  if (isAsyncWrapper(vnode) && !isUnmount) {
    if (vnode.shapeFlag & 512 && vnode.type.__asyncResolved && vnode.component.subTree.component) {
      setRef(rawRef, oldRawRef, parentSuspense, vnode.component.subTree);
    }
    return;
  }
  const refValue = vnode.shapeFlag & 4 ? getComponentPublicInstance(vnode.component) : vnode.el;
  const value = isUnmount ? null : refValue;
  const { i: owner, r: ref3 } = rawRef;
  const oldRef = oldRawRef && oldRawRef.r;
  const refs = owner.refs === EMPTY_OBJ ? owner.refs = {} : owner.refs;
  const setupState = owner.setupState;
  const rawSetupState = /* @__PURE__ */ toRaw(setupState);
  const canSetSetupRef = setupState === EMPTY_OBJ ? NO : (key) => {
    if (isTemplateRefKey(refs, key)) {
      return false;
    }
    return hasOwn(rawSetupState, key);
  };
  const canSetRef = (ref22, key) => {
    if (key && isTemplateRefKey(refs, key)) {
      return false;
    }
    return true;
  };
  if (oldRef != null && oldRef !== ref3) {
    invalidatePendingSetRef(oldRawRef);
    if (isString(oldRef)) {
      refs[oldRef] = null;
      if (canSetSetupRef(oldRef)) {
        setupState[oldRef] = null;
      }
    } else if (/* @__PURE__ */ isRef(oldRef)) {
      const oldRawRefAtom = oldRawRef;
      if (canSetRef(oldRef, oldRawRefAtom.k)) {
        oldRef.value = null;
      }
      if (oldRawRefAtom.k) refs[oldRawRefAtom.k] = null;
    }
  }
  if (isFunction(ref3)) {
    callWithErrorHandling(ref3, owner, 12, [value, refs]);
  } else {
    const _isString = isString(ref3);
    const _isRef = /* @__PURE__ */ isRef(ref3);
    if (_isString || _isRef) {
      const doSet = () => {
        if (rawRef.f) {
          const existing = _isString ? canSetSetupRef(ref3) ? setupState[ref3] : refs[ref3] : canSetRef() || !rawRef.k ? ref3.value : refs[rawRef.k];
          if (isUnmount) {
            isArray(existing) && remove(existing, refValue);
          } else {
            if (!isArray(existing)) {
              if (_isString) {
                refs[ref3] = [refValue];
                if (canSetSetupRef(ref3)) {
                  setupState[ref3] = refs[ref3];
                }
              } else {
                const newVal = [refValue];
                if (canSetRef(ref3, rawRef.k)) {
                  ref3.value = newVal;
                }
                if (rawRef.k) refs[rawRef.k] = newVal;
              }
            } else if (!existing.includes(refValue)) {
              existing.push(refValue);
            }
          }
        } else if (_isString) {
          refs[ref3] = value;
          if (canSetSetupRef(ref3)) {
            setupState[ref3] = value;
          }
        } else if (_isRef) {
          if (canSetRef(ref3, rawRef.k)) {
            ref3.value = value;
          }
          if (rawRef.k) refs[rawRef.k] = value;
        } else ;
      };
      if (value) {
        const job = () => {
          doSet();
          pendingSetRefMap.delete(rawRef);
        };
        job.id = -1;
        pendingSetRefMap.set(rawRef, job);
        queuePostRenderEffect(job, parentSuspense);
      } else {
        invalidatePendingSetRef(rawRef);
        doSet();
      }
    }
  }
}
function invalidatePendingSetRef(rawRef) {
  const pendingSetRef = pendingSetRefMap.get(rawRef);
  if (pendingSetRef) {
    pendingSetRef.flags |= 8;
    pendingSetRefMap.delete(rawRef);
  }
}
getGlobalThis().requestIdleCallback || ((cb) => setTimeout(cb, 1));
getGlobalThis().cancelIdleCallback || ((id) => clearTimeout(id));
const isAsyncWrapper = (i8) => !!i8.type.__asyncLoader;
const isKeepAlive = (vnode) => vnode.type.__isKeepAlive;
function onActivated(hook, target) {
  registerKeepAliveHook(hook, "a", target);
}
function onDeactivated(hook, target) {
  registerKeepAliveHook(hook, "da", target);
}
function registerKeepAliveHook(hook, type, target = currentInstance) {
  const wrappedHook = hook.__wdc || (hook.__wdc = () => {
    let current = target;
    while (current) {
      if (current.isDeactivated) {
        return;
      }
      current = current.parent;
    }
    return hook();
  });
  injectHook(type, wrappedHook, target);
  if (target) {
    let current = target.parent;
    while (current && current.parent) {
      if (isKeepAlive(current.parent.vnode)) {
        injectToKeepAliveRoot(wrappedHook, type, target, current);
      }
      current = current.parent;
    }
  }
}
function injectToKeepAliveRoot(hook, type, target, keepAliveRoot) {
  const injected = injectHook(
    type,
    hook,
    keepAliveRoot,
    true
    /* prepend */
  );
  const removal = injectHook(
    "um",
    () => remove(keepAliveRoot[type], injected),
    target
  );
  removal.flags = 16;
}
function injectHook(type, hook, target = currentInstance, prepend = false) {
  if (target) {
    const hooks = target[type] || (target[type] = []);
    const wrappedHook = hook.__weh || (hook.__weh = (...args) => {
      pauseTracking();
      const reset = setCurrentInstance(target);
      const res = callWithAsyncErrorHandling(hook, target, type, args);
      reset();
      resetTracking();
      return res;
    });
    if (prepend) {
      hooks.unshift(wrappedHook);
    } else {
      hooks.push(wrappedHook);
    }
    return wrappedHook;
  }
}
const createHook = (lifecycle) => (hook, target = currentInstance) => {
  if (!isInSSRComponentSetup || lifecycle === "sp") {
    injectHook(lifecycle, (...args) => hook(...args), target);
  }
};
const onBeforeMount = createHook("bm");
const onMounted = createHook("m");
const onBeforeUpdate = createHook(
  "bu"
);
const onUpdated = createHook("u");
const onBeforeUnmount = createHook(
  "bum"
);
const onUnmounted = createHook("um");
const onServerPrefetch = createHook(
  "sp"
);
const onRenderTriggered = createHook("rtg");
const onRenderTracked = createHook("rtc");
function onErrorCaptured(hook, target = currentInstance) {
  injectHook("ec", hook, target);
}
const NULL_DYNAMIC_COMPONENT = /* @__PURE__ */ Symbol.for("v-ndc");
function renderList(source, renderItem, cache, index) {
  let ret;
  const cached = cache;
  const sourceIsArray = isArray(source);
  if (sourceIsArray || isString(source)) {
    const sourceIsReactiveArray = sourceIsArray && /* @__PURE__ */ isReactive(source);
    let needsWrap = false;
    let isReadonlySource = false;
    if (sourceIsReactiveArray) {
      needsWrap = !/* @__PURE__ */ isShallow(source);
      isReadonlySource = /* @__PURE__ */ isReadonly(source);
      source = shallowReadArray(source);
    }
    ret = new Array(source.length);
    for (let i8 = 0, l4 = source.length; i8 < l4; i8++) {
      ret[i8] = renderItem(
        needsWrap ? isReadonlySource ? toReadonly(toReactive(source[i8])) : toReactive(source[i8]) : source[i8],
        i8,
        void 0,
        cached
      );
    }
  } else if (typeof source === "number") {
    if (!Number.isInteger(source) || source < 0) {
      ret = [];
    } else {
      ret = new Array(source);
      for (let i8 = 0; i8 < source; i8++) {
        ret[i8] = renderItem(i8 + 1, i8, void 0, cached);
      }
    }
  } else if (isObject(source)) {
    if (source[Symbol.iterator]) {
      ret = Array.from(
        source,
        (item, i8) => renderItem(item, i8, void 0, cached)
      );
    } else {
      const keys = Object.keys(source);
      ret = new Array(keys.length);
      for (let i8 = 0, l4 = keys.length; i8 < l4; i8++) {
        const key = keys[i8];
        ret[i8] = renderItem(source[key], key, i8, cached);
      }
    }
  } else {
    ret = [];
  }
  return ret;
}
function renderSlot(slots, name, props, fallback, noSlotted, branchKey) {
  if (props == null) props = {};
  if (currentRenderingInstance.ce || currentRenderingInstance.parent && isAsyncWrapper(currentRenderingInstance.parent) && currentRenderingInstance.parent.ce) {
    const slotProps = props;
    const hasProps = Object.keys(slotProps).length > 0;
    if (name !== "default") slotProps.name = name;
    return openBlock(), createBlock(
      Fragment,
      null,
      [createVNode("slot", slotProps, fallback)],
      hasProps ? -2 : 64
    );
  }
  let slot = slots[name];
  if (slot && slot._c) {
    slot._d = false;
  }
  const prevStackSize = blockStack.length;
  openBlock();
  let rendered;
  try {
    const validSlotContent = slot && ensureValidVNode(slot(props));
    const slotKey = props.key || branchKey || // slot content array of a dynamic conditional slot may have a branch
    // key attached in the `createSlots` helper, respect that
    validSlotContent && validSlotContent.key;
    rendered = createBlock(
      Fragment,
      {
        key: (slotKey && !isSymbol(slotKey) ? slotKey : `_${name}`) + // #7256 force differentiate fallback content from actual content
        (!validSlotContent && fallback ? "_fb" : "")
      },
      validSlotContent || (fallback ? fallback() : []),
      validSlotContent && slots._ === 1 ? 64 : -2
    );
  } catch (err) {
    for (let i8 = blockStack.length; i8 > prevStackSize; i8--) closeBlock();
    throw err;
  } finally {
    if (slot && slot._c) {
      slot._d = true;
    }
  }
  if (rendered.scopeId) {
    rendered.slotScopeIds = [rendered.scopeId + "-s"];
  }
  return rendered;
}
function ensureValidVNode(vnodes) {
  return vnodes.some((child) => {
    if (!isVNode(child)) return true;
    if (child.type === Comment) return false;
    if (child.type === Fragment && !ensureValidVNode(child.children))
      return false;
    return true;
  }) ? vnodes : null;
}
const getPublicInstance = (i8) => {
  if (!i8) return null;
  if (isStatefulComponent(i8)) return getComponentPublicInstance(i8);
  return getPublicInstance(i8.parent);
};
const publicPropertiesMap = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ extend(/* @__PURE__ */ Object.create(null), {
    $: (i8) => i8,
    $el: (i8) => i8.vnode.el,
    $data: (i8) => i8.data,
    $props: (i8) => i8.props,
    $attrs: (i8) => i8.attrs,
    $slots: (i8) => i8.slots,
    $refs: (i8) => i8.refs,
    $parent: (i8) => getPublicInstance(i8.parent),
    $root: (i8) => getPublicInstance(i8.root),
    $host: (i8) => i8.ce,
    $emit: (i8) => i8.emit,
    $options: (i8) => resolveMergedOptions(i8),
    $forceUpdate: (i8) => i8.f || (i8.f = () => {
      queueJob(i8.update);
    }),
    $nextTick: (i8) => i8.n || (i8.n = nextTick.bind(i8.proxy)),
    $watch: (i8) => instanceWatch.bind(i8)
  })
);
const hasSetupBinding = (state, key) => state !== EMPTY_OBJ && !state.__isScriptSetup && hasOwn(state, key);
const PublicInstanceProxyHandlers = {
  get({ _: instance }, key) {
    if (key === "__v_skip") {
      return true;
    }
    const { ctx, setupState, data, props, accessCache, type, appContext } = instance;
    if (key[0] !== "$") {
      const n8 = accessCache[key];
      if (n8 !== void 0) {
        switch (n8) {
          case 1:
            return setupState[key];
          case 2:
            return data[key];
          case 4:
            return ctx[key];
          case 3:
            return props[key];
        }
      } else if (hasSetupBinding(setupState, key)) {
        accessCache[key] = 1;
        return setupState[key];
      } else if (data !== EMPTY_OBJ && hasOwn(data, key)) {
        accessCache[key] = 2;
        return data[key];
      } else if (hasOwn(props, key)) {
        accessCache[key] = 3;
        return props[key];
      } else if (ctx !== EMPTY_OBJ && hasOwn(ctx, key)) {
        accessCache[key] = 4;
        return ctx[key];
      } else if (shouldCacheAccess) {
        accessCache[key] = 0;
      }
    }
    const publicGetter = publicPropertiesMap[key];
    let cssModule, globalProperties;
    if (publicGetter) {
      if (key === "$attrs") {
        track(instance.attrs, "get", "");
      }
      return publicGetter(instance);
    } else if (
      // css module (injected by vue-loader)
      (cssModule = type.__cssModules) && (cssModule = cssModule[key])
    ) {
      return cssModule;
    } else if (ctx !== EMPTY_OBJ && hasOwn(ctx, key)) {
      accessCache[key] = 4;
      return ctx[key];
    } else if (
      // global properties
      globalProperties = appContext.config.globalProperties, hasOwn(globalProperties, key)
    ) {
      {
        return globalProperties[key];
      }
    } else ;
  },
  set({ _: instance }, key, value) {
    const { data, setupState, ctx } = instance;
    if (hasSetupBinding(setupState, key)) {
      setupState[key] = value;
      return true;
    } else if (data !== EMPTY_OBJ && hasOwn(data, key)) {
      data[key] = value;
      return true;
    } else if (hasOwn(instance.props, key)) {
      return false;
    }
    if (key[0] === "$" && key.slice(1) in instance) {
      return false;
    } else {
      {
        ctx[key] = value;
      }
    }
    return true;
  },
  has({
    _: { data, setupState, accessCache, ctx, appContext, props, type }
  }, key) {
    let cssModules;
    return !!(accessCache[key] || data !== EMPTY_OBJ && key[0] !== "$" && hasOwn(data, key) || hasSetupBinding(setupState, key) || hasOwn(props, key) || hasOwn(ctx, key) || hasOwn(publicPropertiesMap, key) || hasOwn(appContext.config.globalProperties, key) || (cssModules = type.__cssModules) && cssModules[key]);
  },
  defineProperty(target, key, descriptor) {
    if (descriptor.get != null) {
      target._.accessCache[key] = 0;
    } else if (hasOwn(descriptor, "value")) {
      this.set(target, key, descriptor.value, null);
    }
    return Reflect.defineProperty(target, key, descriptor);
  }
};
function useSlots() {
  return getContext().slots;
}
function useAttrs() {
  return getContext().attrs;
}
function getContext(calledFunctionName) {
  const i8 = getCurrentInstance();
  return i8.setupContext || (i8.setupContext = createSetupContext(i8));
}
function normalizePropsOrEmits(props) {
  return isArray(props) ? props.reduce(
    (normalized, p5) => (normalized[p5] = null, normalized),
    {}
  ) : props;
}
function mergeDefaults(raw, defaults) {
  const props = normalizePropsOrEmits(raw);
  for (const key in defaults) {
    if (key.startsWith("__skip")) continue;
    let opt = props[key];
    if (opt) {
      if (isArray(opt) || isFunction(opt)) {
        opt = props[key] = { type: opt, default: defaults[key] };
      } else {
        opt.default = defaults[key];
      }
    } else if (opt === null) {
      opt = props[key] = { default: defaults[key] };
    } else ;
    if (opt && defaults[`__skip_${key}`]) {
      opt.skipFactory = true;
    }
  }
  return props;
}
let shouldCacheAccess = true;
function applyOptions(instance) {
  const options = resolveMergedOptions(instance);
  const publicThis = instance.proxy;
  const ctx = instance.ctx;
  shouldCacheAccess = false;
  if (options.beforeCreate) {
    callHook(options.beforeCreate, instance, "bc");
  }
  const {
    // state
    data: dataOptions,
    computed: computedOptions,
    methods,
    watch: watchOptions,
    provide: provideOptions,
    inject: injectOptions,
    // lifecycle
    created,
    beforeMount,
    mounted,
    beforeUpdate,
    updated,
    activated,
    deactivated,
    beforeDestroy,
    beforeUnmount,
    destroyed,
    unmounted,
    render,
    renderTracked,
    renderTriggered,
    errorCaptured,
    serverPrefetch,
    // public API
    expose,
    inheritAttrs,
    // assets
    components,
    directives,
    filters
  } = options;
  const checkDuplicateProperties = null;
  if (injectOptions) {
    resolveInjections(injectOptions, ctx, checkDuplicateProperties);
  }
  if (methods) {
    for (const key in methods) {
      const methodHandler = methods[key];
      if (isFunction(methodHandler)) {
        {
          ctx[key] = methodHandler.bind(publicThis);
        }
      }
    }
  }
  if (dataOptions) {
    const data = dataOptions.call(publicThis, publicThis);
    if (!isObject(data)) ;
    else {
      instance.data = /* @__PURE__ */ reactive(data);
    }
  }
  shouldCacheAccess = true;
  if (computedOptions) {
    for (const key in computedOptions) {
      const opt = computedOptions[key];
      const get = isFunction(opt) ? opt.bind(publicThis, publicThis) : isFunction(opt.get) ? opt.get.bind(publicThis, publicThis) : NOOP;
      const set = !isFunction(opt) && isFunction(opt.set) ? opt.set.bind(publicThis) : NOOP;
      const c5 = computed({
        get,
        set
      });
      Object.defineProperty(ctx, key, {
        enumerable: true,
        configurable: true,
        get: () => c5.value,
        set: (v3) => c5.value = v3
      });
    }
  }
  if (watchOptions) {
    for (const key in watchOptions) {
      createWatcher(watchOptions[key], ctx, publicThis, key);
    }
  }
  if (provideOptions) {
    const provides = isFunction(provideOptions) ? provideOptions.call(publicThis) : provideOptions;
    Reflect.ownKeys(provides).forEach((key) => {
      provide(key, provides[key]);
    });
  }
  if (created) {
    callHook(created, instance, "c");
  }
  function registerLifecycleHook(register, hook) {
    if (isArray(hook)) {
      hook.forEach((_hook) => register(_hook.bind(publicThis)));
    } else if (hook) {
      register(hook.bind(publicThis));
    }
  }
  registerLifecycleHook(onBeforeMount, beforeMount);
  registerLifecycleHook(onMounted, mounted);
  registerLifecycleHook(onBeforeUpdate, beforeUpdate);
  registerLifecycleHook(onUpdated, updated);
  registerLifecycleHook(onActivated, activated);
  registerLifecycleHook(onDeactivated, deactivated);
  registerLifecycleHook(onErrorCaptured, errorCaptured);
  registerLifecycleHook(onRenderTracked, renderTracked);
  registerLifecycleHook(onRenderTriggered, renderTriggered);
  registerLifecycleHook(onBeforeUnmount, beforeUnmount);
  registerLifecycleHook(onUnmounted, unmounted);
  registerLifecycleHook(onServerPrefetch, serverPrefetch);
  if (isArray(expose)) {
    if (expose.length) {
      const exposed = instance.exposed || (instance.exposed = {});
      expose.forEach((key) => {
        Object.defineProperty(exposed, key, {
          get: () => publicThis[key],
          set: (val) => publicThis[key] = val,
          enumerable: true
        });
      });
    } else if (!instance.exposed) {
      instance.exposed = {};
    }
  }
  if (render && instance.render === NOOP) {
    instance.render = render;
  }
  if (inheritAttrs != null) {
    instance.inheritAttrs = inheritAttrs;
  }
  if (components) instance.components = components;
  if (directives) instance.directives = directives;
  if (serverPrefetch) {
    markAsyncBoundary(instance);
  }
}
function resolveInjections(injectOptions, ctx, checkDuplicateProperties = NOOP) {
  if (isArray(injectOptions)) {
    injectOptions = normalizeInject(injectOptions);
  }
  for (const key in injectOptions) {
    const opt = injectOptions[key];
    let injected;
    if (isObject(opt)) {
      if ("default" in opt) {
        injected = inject(
          opt.from || key,
          opt.default,
          true
        );
      } else {
        injected = inject(opt.from || key);
      }
    } else {
      injected = inject(opt);
    }
    if (/* @__PURE__ */ isRef(injected)) {
      Object.defineProperty(ctx, key, {
        enumerable: true,
        configurable: true,
        get: () => injected.value,
        set: (v3) => injected.value = v3
      });
    } else {
      ctx[key] = injected;
    }
  }
}
function callHook(hook, instance, type) {
  callWithAsyncErrorHandling(
    isArray(hook) ? hook.map((h22) => h22.bind(instance.proxy)) : hook.bind(instance.proxy),
    instance,
    type
  );
}
function createWatcher(raw, ctx, publicThis, key) {
  let getter = key.includes(".") ? createPathGetter(publicThis, key) : () => publicThis[key];
  if (isString(raw)) {
    const handler = ctx[raw];
    if (isFunction(handler)) {
      {
        watch(getter, handler);
      }
    }
  } else if (isFunction(raw)) {
    {
      watch(getter, raw.bind(publicThis));
    }
  } else if (isObject(raw)) {
    if (isArray(raw)) {
      raw.forEach((r4) => createWatcher(r4, ctx, publicThis, key));
    } else {
      const handler = isFunction(raw.handler) ? raw.handler.bind(publicThis) : ctx[raw.handler];
      if (isFunction(handler)) {
        watch(getter, handler, raw);
      }
    }
  } else ;
}
function resolveMergedOptions(instance) {
  const base = instance.type;
  const { mixins, extends: extendsOptions } = base;
  const {
    mixins: globalMixins,
    optionsCache: cache,
    config: { optionMergeStrategies }
  } = instance.appContext;
  const cached = cache.get(base);
  let resolved;
  if (cached) {
    resolved = cached;
  } else if (!globalMixins.length && !mixins && !extendsOptions) {
    resolved = base;
  } else {
    resolved = {};
    if (globalMixins.length) {
      globalMixins.forEach(
        (m5) => mergeOptions(resolved, m5, optionMergeStrategies, true)
      );
    }
    mergeOptions(resolved, base, optionMergeStrategies);
  }
  if (isObject(base)) {
    cache.set(base, resolved);
  }
  return resolved;
}
function mergeOptions(to2, from, strats, asMixin = false) {
  const { mixins, extends: extendsOptions } = from;
  if (extendsOptions) {
    mergeOptions(to2, extendsOptions, strats, true);
  }
  if (mixins) {
    mixins.forEach(
      (m5) => mergeOptions(to2, m5, strats, true)
    );
  }
  for (const key in from) {
    if (asMixin && key === "expose") ;
    else {
      const strat = internalOptionMergeStrats[key] || strats && strats[key];
      to2[key] = strat ? strat(to2[key], from[key]) : from[key];
    }
  }
  return to2;
}
const internalOptionMergeStrats = {
  data: mergeDataFn,
  props: mergeEmitsOrPropsOptions,
  emits: mergeEmitsOrPropsOptions,
  // objects
  methods: mergeObjectOptions,
  computed: mergeObjectOptions,
  // lifecycle
  beforeCreate: mergeAsArray,
  created: mergeAsArray,
  beforeMount: mergeAsArray,
  mounted: mergeAsArray,
  beforeUpdate: mergeAsArray,
  updated: mergeAsArray,
  beforeDestroy: mergeAsArray,
  beforeUnmount: mergeAsArray,
  destroyed: mergeAsArray,
  unmounted: mergeAsArray,
  activated: mergeAsArray,
  deactivated: mergeAsArray,
  errorCaptured: mergeAsArray,
  serverPrefetch: mergeAsArray,
  // assets
  components: mergeObjectOptions,
  directives: mergeObjectOptions,
  // watch
  watch: mergeWatchOptions,
  // provide / inject
  provide: mergeDataFn,
  inject: mergeInject
};
function mergeDataFn(to2, from) {
  if (!from) {
    return to2;
  }
  if (!to2) {
    return from;
  }
  return function mergedDataFn() {
    return extend(
      isFunction(to2) ? to2.call(this, this) : to2,
      isFunction(from) ? from.call(this, this) : from
    );
  };
}
function mergeInject(to2, from) {
  return mergeObjectOptions(normalizeInject(to2), normalizeInject(from));
}
function normalizeInject(raw) {
  if (isArray(raw)) {
    const res = {};
    for (let i8 = 0; i8 < raw.length; i8++) {
      res[raw[i8]] = raw[i8];
    }
    return res;
  }
  return raw;
}
function mergeAsArray(to2, from) {
  return to2 ? [...new Set([].concat(to2, from))] : from;
}
function mergeObjectOptions(to2, from) {
  return to2 ? extend(/* @__PURE__ */ Object.create(null), to2, from) : from;
}
function mergeEmitsOrPropsOptions(to2, from) {
  if (to2) {
    if (isArray(to2) && isArray(from)) {
      return [.../* @__PURE__ */ new Set([...to2, ...from])];
    }
    return extend(
      /* @__PURE__ */ Object.create(null),
      normalizePropsOrEmits(to2),
      normalizePropsOrEmits(from != null ? from : {})
    );
  } else {
    return from;
  }
}
function mergeWatchOptions(to2, from) {
  if (!to2) return from;
  if (!from) return to2;
  const merged = extend(/* @__PURE__ */ Object.create(null), to2);
  for (const key in from) {
    merged[key] = mergeAsArray(to2[key], from[key]);
  }
  return merged;
}
function createAppContext() {
  return {
    app: null,
    config: {
      isNativeTag: NO,
      performance: false,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {}
    },
    mixins: [],
    components: {},
    directives: {},
    provides: /* @__PURE__ */ Object.create(null),
    optionsCache: /* @__PURE__ */ new WeakMap(),
    propsCache: /* @__PURE__ */ new WeakMap(),
    emitsCache: /* @__PURE__ */ new WeakMap()
  };
}
let uid$1 = 0;
function createAppAPI(render, hydrate) {
  return function createApp2(rootComponent, rootProps = null) {
    if (!isFunction(rootComponent)) {
      rootComponent = extend({}, rootComponent);
    }
    if (rootProps != null && !isObject(rootProps)) {
      rootProps = null;
    }
    const context = createAppContext();
    const installedPlugins = /* @__PURE__ */ new WeakSet();
    const pluginCleanupFns = [];
    let isMounted = false;
    const app2 = context.app = {
      _uid: uid$1++,
      _component: rootComponent,
      _props: rootProps,
      _container: null,
      _context: context,
      _instance: null,
      version,
      get config() {
        return context.config;
      },
      set config(v3) {
      },
      use(plugin, ...options) {
        if (installedPlugins.has(plugin)) ;
        else if (plugin && isFunction(plugin.install)) {
          installedPlugins.add(plugin);
          plugin.install(app2, ...options);
        } else if (isFunction(plugin)) {
          installedPlugins.add(plugin);
          plugin(app2, ...options);
        } else ;
        return app2;
      },
      mixin(mixin) {
        {
          if (!context.mixins.includes(mixin)) {
            context.mixins.push(mixin);
          }
        }
        return app2;
      },
      component(name, component) {
        if (!component) {
          return context.components[name];
        }
        context.components[name] = component;
        return app2;
      },
      directive(name, directive) {
        if (!directive) {
          return context.directives[name];
        }
        context.directives[name] = directive;
        return app2;
      },
      mount(rootContainer, isHydrate, namespace) {
        if (!isMounted) {
          const vnode = app2._ceVNode || createVNode(rootComponent, rootProps);
          vnode.appContext = context;
          if (namespace === true) {
            namespace = "svg";
          } else if (namespace === false) {
            namespace = void 0;
          }
          {
            render(vnode, rootContainer, namespace);
          }
          isMounted = true;
          app2._container = rootContainer;
          rootContainer.__vue_app__ = app2;
          return getComponentPublicInstance(vnode.component);
        }
      },
      onUnmount(cleanupFn) {
        pluginCleanupFns.push(cleanupFn);
      },
      unmount() {
        if (isMounted) {
          callWithAsyncErrorHandling(
            pluginCleanupFns,
            app2._instance,
            16
          );
          render(null, app2._container);
          delete app2._container.__vue_app__;
        }
      },
      provide(key, value) {
        context.provides[key] = value;
        return app2;
      },
      runWithContext(fn2) {
        const lastApp = currentApp;
        currentApp = app2;
        try {
          return fn2();
        } finally {
          currentApp = lastApp;
        }
      }
    };
    return app2;
  };
}
let currentApp = null;
const getModelModifiers = (props, modelName) => {
  return modelName === "modelValue" || modelName === "model-value" ? props.modelModifiers : props[`${modelName}Modifiers`] || props[`${camelize(modelName)}Modifiers`] || props[`${hyphenate(modelName)}Modifiers`];
};
function emit(instance, event, ...rawArgs) {
  if (instance.isUnmounted) return;
  const props = instance.vnode.props || EMPTY_OBJ;
  let args = rawArgs;
  const isModelListener2 = event.startsWith("update:");
  const modifiers = isModelListener2 && getModelModifiers(props, event.slice(7));
  if (modifiers) {
    if (modifiers.trim) {
      args = rawArgs.map((a2) => isString(a2) ? a2.trim() : a2);
    }
    if (modifiers.number) {
      args = args.map(looseToNumber);
    }
  }
  let handlerName;
  let handler = props[handlerName = toHandlerKey(event)] || // also try camelCase event handler (#2249)
  props[handlerName = toHandlerKey(camelize(event))];
  if (!handler && isModelListener2) {
    handler = props[handlerName = toHandlerKey(hyphenate(event))];
  }
  if (handler) {
    callWithAsyncErrorHandling(
      handler,
      instance,
      6,
      args
    );
  }
  const onceHandler = props[handlerName + `Once`];
  if (onceHandler) {
    if (!instance.emitted) {
      instance.emitted = {};
    } else if (instance.emitted[handlerName]) {
      return;
    }
    instance.emitted[handlerName] = true;
    callWithAsyncErrorHandling(
      onceHandler,
      instance,
      6,
      args
    );
  }
}
const mixinEmitsCache = /* @__PURE__ */ new WeakMap();
function normalizeEmitsOptions(comp, appContext, asMixin = false) {
  const cache = asMixin ? mixinEmitsCache : appContext.emitsCache;
  const cached = cache.get(comp);
  if (cached !== void 0) {
    return cached;
  }
  const raw = comp.emits;
  let normalized = {};
  let hasExtends = false;
  if (!isFunction(comp)) {
    const extendEmits = (raw2) => {
      const normalizedFromExtend = normalizeEmitsOptions(raw2, appContext, true);
      if (normalizedFromExtend) {
        hasExtends = true;
        extend(normalized, normalizedFromExtend);
      }
    };
    if (!asMixin && appContext.mixins.length) {
      appContext.mixins.forEach(extendEmits);
    }
    if (comp.extends) {
      extendEmits(comp.extends);
    }
    if (comp.mixins) {
      comp.mixins.forEach(extendEmits);
    }
  }
  if (!raw && !hasExtends) {
    if (isObject(comp)) {
      cache.set(comp, null);
    }
    return null;
  }
  if (isArray(raw)) {
    raw.forEach((key) => normalized[key] = null);
  } else {
    extend(normalized, raw);
  }
  if (isObject(comp)) {
    cache.set(comp, normalized);
  }
  return normalized;
}
function isEmitListener(options, key) {
  if (!options || !isOn(key)) {
    return false;
  }
  key = key.slice(2);
  key = key === "Once" ? key : key.replace(/Once$/, "");
  return hasOwn(options, key[0].toLowerCase() + key.slice(1)) || hasOwn(options, hyphenate(key)) || hasOwn(options, key);
}
function markAttrsAccessed() {
}
function renderComponentRoot(instance) {
  const {
    type: Component,
    vnode,
    proxy,
    withProxy,
    propsOptions: [propsOptions],
    slots,
    attrs,
    emit: emit2,
    render,
    renderCache,
    props,
    data,
    setupState,
    ctx,
    inheritAttrs
  } = instance;
  const prev = setCurrentRenderingInstance(instance);
  let result;
  let fallthroughAttrs;
  try {
    if (vnode.shapeFlag & 4) {
      const proxyToUse = withProxy || proxy;
      const thisProxy = false ? new Proxy(proxyToUse, {
        get(target, key, receiver) {
          warn$1(
            `Property '${String(
              key
            )}' was accessed via 'this'. Avoid using 'this' in templates.`
          );
          return Reflect.get(target, key, receiver);
        }
      }) : proxyToUse;
      result = normalizeVNode(
        render.call(
          thisProxy,
          proxyToUse,
          renderCache,
          false ? /* @__PURE__ */ shallowReadonly(props) : props,
          setupState,
          data,
          ctx
        )
      );
      fallthroughAttrs = attrs;
    } else {
      const render2 = Component;
      if (false) ;
      result = normalizeVNode(
        render2.length > 1 ? render2(
          false ? /* @__PURE__ */ shallowReadonly(props) : props,
          false ? {
            get attrs() {
              markAttrsAccessed();
              return /* @__PURE__ */ shallowReadonly(attrs);
            },
            slots,
            emit: emit2
          } : { attrs, slots, emit: emit2 }
        ) : render2(
          false ? /* @__PURE__ */ shallowReadonly(props) : props,
          null
        )
      );
      fallthroughAttrs = Component.props ? attrs : getFunctionalFallthrough(attrs);
    }
  } catch (err) {
    blockStack.length = 0;
    handleError(err, instance, 1);
    result = createVNode(Comment);
  }
  let root = result;
  if (fallthroughAttrs && inheritAttrs !== false) {
    const keys = Object.keys(fallthroughAttrs);
    const { shapeFlag } = root;
    if (keys.length) {
      if (shapeFlag & (1 | 6)) {
        if (propsOptions && keys.some(isModelListener)) {
          fallthroughAttrs = filterModelListeners(
            fallthroughAttrs,
            propsOptions
          );
        }
        root = cloneVNode(root, fallthroughAttrs, false, true);
      }
    }
  }
  if (vnode.dirs) {
    root = cloneVNode(root, null, false, true);
    root.dirs = root.dirs ? root.dirs.concat(vnode.dirs) : vnode.dirs;
  }
  if (vnode.transition) {
    const child = isTeleport(root.type) ? getInnerChild$1(root) || root : root;
    setTransitionHooks(child, vnode.transition);
  }
  {
    result = root;
  }
  setCurrentRenderingInstance(prev);
  return result;
}
function filterSingleRoot(children, recurse = true) {
  let singleRoot;
  for (let i8 = 0; i8 < children.length; i8++) {
    const child = children[i8];
    if (isVNode(child)) {
      if (child.type !== Comment || child.children === "v-if") {
        if (singleRoot) {
          return;
        } else {
          singleRoot = child;
        }
      }
    } else {
      return;
    }
  }
  return singleRoot;
}
const getFunctionalFallthrough = (attrs) => {
  let res;
  for (const key in attrs) {
    if (key === "class" || key === "style" || isOn(key)) {
      (res || (res = {}))[key] = attrs[key];
    }
  }
  return res;
};
const filterModelListeners = (attrs, props) => {
  const res = {};
  for (const key in attrs) {
    if (!isModelListener(key) || !(key.slice(9) in props)) {
      res[key] = attrs[key];
    }
  }
  return res;
};
function shouldUpdateComponent(prevVNode, nextVNode, optimized) {
  const { props: prevProps, children: prevChildren, component } = prevVNode;
  const { props: nextProps, children: nextChildren, patchFlag } = nextVNode;
  const emits = component.emitsOptions;
  if (nextVNode.dirs || nextVNode.transition) {
    return true;
  }
  if (optimized && patchFlag >= 0) {
    if (patchFlag & 1024) {
      return true;
    }
    if (patchFlag & 16) {
      if (!prevProps) {
        return !!nextProps;
      }
      return hasPropsChanged(prevProps, nextProps, emits);
    } else if (patchFlag & 8) {
      const dynamicProps = nextVNode.dynamicProps;
      for (let i8 = 0; i8 < dynamicProps.length; i8++) {
        const key = dynamicProps[i8];
        if (hasPropValueChanged(nextProps, prevProps, key) && !isEmitListener(emits, key)) {
          return true;
        }
      }
    }
  } else {
    if (prevChildren || nextChildren) {
      if (!nextChildren || !nextChildren.$stable) {
        return true;
      }
    }
    if (prevProps === nextProps) {
      return false;
    }
    if (!prevProps) {
      return !!nextProps;
    }
    if (!nextProps) {
      return true;
    }
    return hasPropsChanged(prevProps, nextProps, emits);
  }
  return false;
}
function hasPropsChanged(prevProps, nextProps, emitsOptions) {
  const nextKeys = Object.keys(nextProps);
  if (nextKeys.length !== Object.keys(prevProps).length) {
    return true;
  }
  for (let i8 = 0; i8 < nextKeys.length; i8++) {
    const key = nextKeys[i8];
    if (!hasOwn(prevProps, key) || hasPropValueChanged(nextProps, prevProps, key) && !isEmitListener(emitsOptions, key)) {
      return true;
    }
  }
  return false;
}
function hasPropValueChanged(nextProps, prevProps, key) {
  const nextProp = nextProps[key];
  const prevProp = prevProps[key];
  if (key === "style" && isObject(nextProp) && isObject(prevProp)) {
    return !looseEqual(nextProp, prevProp);
  }
  return nextProp !== prevProp;
}
function updateHOCHostEl({ vnode, parent: parent2, suspense }, el2) {
  while (parent2) {
    const root = parent2.subTree;
    if (root.suspense && root.suspense.activeBranch === vnode) {
      root.suspense.vnode.el = root.el = el2;
      vnode = root;
    }
    if (root === vnode) {
      (vnode = parent2.vnode).el = el2;
      parent2 = parent2.parent;
    } else {
      break;
    }
  }
  if (suspense && suspense.activeBranch === vnode) {
    suspense.vnode.el = el2;
  }
}
const internalObjectProto = {};
const createInternalObject = () => Object.create(internalObjectProto);
const isInternalObject = (obj) => Object.getPrototypeOf(obj) === internalObjectProto;
function initProps(instance, rawProps, isStateful, isSSR = false) {
  const props = {};
  const attrs = createInternalObject();
  instance.propsDefaults = /* @__PURE__ */ Object.create(null);
  setFullProps(instance, rawProps, props, attrs);
  for (const key in instance.propsOptions[0]) {
    if (!(key in props)) {
      props[key] = void 0;
    }
  }
  if (isStateful) {
    instance.props = isSSR ? props : /* @__PURE__ */ shallowReactive(props);
  } else {
    if (!instance.type.props) {
      instance.props = attrs;
    } else {
      instance.props = props;
    }
  }
  instance.attrs = attrs;
}
function updateProps(instance, rawProps, rawPrevProps, optimized) {
  const {
    props,
    attrs,
    vnode: { patchFlag }
  } = instance;
  const rawCurrentProps = /* @__PURE__ */ toRaw(props);
  const [options] = instance.propsOptions;
  let hasAttrsChanged = false;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (optimized || patchFlag > 0) && !(patchFlag & 16) && // In compat mode, native and ordinary listeners can share an attr key.
    // Use raw prop order when either listener is dynamic.
    true
  ) {
    if (patchFlag & 8) {
      const propsToUpdate = instance.vnode.dynamicProps;
      for (let i8 = 0; i8 < propsToUpdate.length; i8++) {
        let key = propsToUpdate[i8];
        if (isEmitListener(instance.emitsOptions, key)) {
          continue;
        }
        const value = rawProps[key];
        if (options) {
          if (hasOwn(attrs, key)) {
            if (value !== attrs[key]) {
              attrs[key] = value;
              hasAttrsChanged = true;
            }
          } else {
            const camelizedKey = camelize(key);
            props[camelizedKey] = resolvePropValue(
              options,
              rawCurrentProps,
              camelizedKey,
              value,
              instance,
              false
            );
          }
        } else {
          if (value !== attrs[key]) {
            attrs[key] = value;
            hasAttrsChanged = true;
          }
        }
      }
    }
  } else {
    if (setFullProps(instance, rawProps, props, attrs)) {
      hasAttrsChanged = true;
    }
    let kebabKey;
    for (const key in rawCurrentProps) {
      if (!rawProps || // for camelCase
      !hasOwn(rawProps, key) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((kebabKey = hyphenate(key)) === key || !hasOwn(rawProps, kebabKey))) {
        if (options) {
          if (rawPrevProps && // for camelCase
          (rawPrevProps[key] !== void 0 || // for kebab-case
          rawPrevProps[kebabKey] !== void 0)) {
            props[key] = resolvePropValue(
              options,
              rawCurrentProps,
              key,
              void 0,
              instance,
              true
            );
          }
        } else {
          delete props[key];
        }
      }
    }
    if (attrs !== rawCurrentProps) {
      for (const key in attrs) {
        if (!rawProps || !hasOwn(rawProps, key) && true) {
          delete attrs[key];
          hasAttrsChanged = true;
        }
      }
    }
  }
  if (hasAttrsChanged) {
    trigger(instance.attrs, "set", "");
  }
}
function setFullProps(instance, rawProps, props, attrs) {
  const [options, needCastKeys] = instance.propsOptions;
  let hasAttrsChanged = false;
  let rawCastValues;
  if (rawProps) {
    for (let key in rawProps) {
      if (isReservedProp(key)) {
        continue;
      }
      const value = rawProps[key];
      let camelKey;
      if (options && hasOwn(options, camelKey = camelize(key))) {
        if (!needCastKeys || !needCastKeys.includes(camelKey)) {
          props[camelKey] = value;
        } else {
          (rawCastValues || (rawCastValues = {}))[camelKey] = value;
        }
      } else if (!isEmitListener(instance.emitsOptions, key)) {
        if (!(key in attrs) || value !== attrs[key]) {
          attrs[key] = value;
          hasAttrsChanged = true;
        }
      }
    }
  }
  if (needCastKeys) {
    const rawCurrentProps = /* @__PURE__ */ toRaw(props);
    const castValues = rawCastValues || EMPTY_OBJ;
    for (let i8 = 0; i8 < needCastKeys.length; i8++) {
      const key = needCastKeys[i8];
      props[key] = resolvePropValue(
        options,
        rawCurrentProps,
        key,
        castValues[key],
        instance,
        !hasOwn(castValues, key)
      );
    }
  }
  return hasAttrsChanged;
}
function resolvePropValue(options, props, key, value, instance, isAbsent) {
  const opt = options[key];
  if (opt != null) {
    const hasDefault = hasOwn(opt, "default");
    if (hasDefault && value === void 0) {
      const defaultValue = opt.default;
      if (opt.type !== Function && !opt.skipFactory && isFunction(defaultValue)) {
        const { propsDefaults } = instance;
        if (key in propsDefaults) {
          value = propsDefaults[key];
        } else {
          const reset = setCurrentInstance(instance);
          value = propsDefaults[key] = defaultValue.call(
            null,
            props
          );
          reset();
        }
      } else {
        value = defaultValue;
      }
      if (instance.ce) {
        instance.ce._setProp(key, value);
      }
    }
    if (opt[
      0
      /* shouldCast */
    ]) {
      if (isAbsent && !hasDefault) {
        value = false;
      } else if (opt[
        1
        /* shouldCastTrue */
      ] && (value === "" || value === hyphenate(key))) {
        value = true;
      }
    }
  }
  return value;
}
const mixinPropsCache = /* @__PURE__ */ new WeakMap();
function normalizePropsOptions(comp, appContext, asMixin = false) {
  const cache = asMixin ? mixinPropsCache : appContext.propsCache;
  const cached = cache.get(comp);
  if (cached) {
    return cached;
  }
  const raw = comp.props;
  const normalized = {};
  const needCastKeys = [];
  let hasExtends = false;
  if (!isFunction(comp)) {
    const extendProps = (raw2) => {
      hasExtends = true;
      const [props, keys] = normalizePropsOptions(raw2, appContext, true);
      extend(normalized, props);
      if (keys) needCastKeys.push(...keys);
    };
    if (!asMixin && appContext.mixins.length) {
      appContext.mixins.forEach(extendProps);
    }
    if (comp.extends) {
      extendProps(comp.extends);
    }
    if (comp.mixins) {
      comp.mixins.forEach(extendProps);
    }
  }
  if (!raw && !hasExtends) {
    if (isObject(comp)) {
      cache.set(comp, EMPTY_ARR);
    }
    return EMPTY_ARR;
  }
  if (isArray(raw)) {
    for (let i8 = 0; i8 < raw.length; i8++) {
      const normalizedKey = camelize(raw[i8]);
      if (validatePropName(normalizedKey)) {
        normalized[normalizedKey] = EMPTY_OBJ;
      }
    }
  } else if (raw) {
    for (const key in raw) {
      const normalizedKey = camelize(key);
      if (validatePropName(normalizedKey)) {
        const opt = raw[key];
        const prop = normalized[normalizedKey] = isArray(opt) || isFunction(opt) ? { type: opt } : extend({}, opt);
        const propType = prop.type;
        let shouldCast = false;
        let shouldCastTrue = true;
        if (isArray(propType)) {
          for (let index = 0; index < propType.length; ++index) {
            const type = propType[index];
            const typeName = isFunction(type) && type.name;
            if (typeName === "Boolean") {
              shouldCast = true;
              break;
            } else if (typeName === "String") {
              shouldCastTrue = false;
            }
          }
        } else {
          shouldCast = isFunction(propType) && propType.name === "Boolean";
        }
        prop[
          0
          /* shouldCast */
        ] = shouldCast;
        prop[
          1
          /* shouldCastTrue */
        ] = shouldCastTrue;
        if (shouldCast || hasOwn(prop, "default")) {
          needCastKeys.push(normalizedKey);
        }
      }
    }
  }
  const res = [normalized, needCastKeys];
  if (isObject(comp)) {
    cache.set(comp, res);
  }
  return res;
}
function validatePropName(key) {
  if (key[0] !== "$" && !isReservedProp(key)) {
    return true;
  }
  return false;
}
const isInternalKey = (key) => key === "_" || key === "_ctx" || key === "$stable";
const normalizeSlotValue = (value) => isArray(value) ? value.map(normalizeVNode) : [normalizeVNode(value)];
const normalizeSlot = (key, rawSlot, ctx) => {
  if (rawSlot._n) {
    return rawSlot;
  }
  const normalized = withCtx((...args) => {
    if (false) ;
    return normalizeSlotValue(rawSlot(...args));
  }, ctx);
  normalized._c = false;
  return normalized;
};
const normalizeObjectSlots = (rawSlots, slots, instance) => {
  const ctx = rawSlots._ctx;
  for (const key in rawSlots) {
    if (isInternalKey(key)) continue;
    const value = rawSlots[key];
    if (isFunction(value)) {
      slots[key] = normalizeSlot(key, value, ctx);
    } else if (value != null) {
      const normalized = normalizeSlotValue(value);
      slots[key] = () => normalized;
    }
  }
};
const normalizeVNodeSlots = (instance, children) => {
  const normalized = normalizeSlotValue(children);
  instance.slots.default = () => normalized;
};
const assignSlots = (slots, children, optimized) => {
  for (const key in children) {
    if (optimized || !isInternalKey(key)) {
      slots[key] = children[key];
    }
  }
};
const initSlots = (instance, children, optimized) => {
  const slots = instance.slots = createInternalObject();
  if (instance.vnode.shapeFlag & 32) {
    const type = children._;
    if (type) {
      assignSlots(slots, children, optimized);
      if (optimized) {
        def(slots, "_", type, true);
      }
    } else {
      normalizeObjectSlots(children, slots);
    }
  } else if (children) {
    normalizeVNodeSlots(instance, children);
  }
};
const updateSlots = (instance, children, optimized) => {
  const { vnode, slots } = instance;
  let needDeletionCheck = true;
  let deletionComparisonTarget = EMPTY_OBJ;
  if (vnode.shapeFlag & 32) {
    const type = children._;
    if (type) {
      if (optimized && type === 1) {
        needDeletionCheck = false;
      } else {
        assignSlots(slots, children, optimized);
      }
    } else {
      needDeletionCheck = !children.$stable;
      normalizeObjectSlots(children, slots);
    }
    deletionComparisonTarget = children;
  } else if (children) {
    normalizeVNodeSlots(instance, children);
    deletionComparisonTarget = { default: 1 };
  }
  if (needDeletionCheck) {
    for (const key in slots) {
      if (!isInternalKey(key) && deletionComparisonTarget[key] == null) {
        delete slots[key];
      }
    }
  }
};
const queuePostRenderEffect = queueEffectWithSuspense;
function createRenderer(options) {
  return baseCreateRenderer(options);
}
function baseCreateRenderer(options, createHydrationFns) {
  const target = getGlobalThis();
  target.__VUE__ = true;
  const {
    insert: hostInsert,
    remove: hostRemove,
    patchProp: hostPatchProp,
    createElement: hostCreateElement,
    createText: hostCreateText,
    createComment: hostCreateComment,
    setText: hostSetText,
    setElementText: hostSetElementText,
    parentNode: hostParentNode,
    nextSibling: hostNextSibling,
    setScopeId: hostSetScopeId = NOOP,
    insertStaticContent: hostInsertStaticContent
  } = options;
  const patch = (n1, n22, container, anchor = null, parentComponent = null, parentSuspense = null, namespace = void 0, slotScopeIds = null, optimized = !!n22.dynamicChildren) => {
    if (n1 === n22) {
      return;
    }
    if (n1 && !isSameVNodeType(n1, n22)) {
      anchor = getNextHostNode(n1);
      unmount(n1, parentComponent, parentSuspense, true);
      n1 = null;
    }
    if (n22.patchFlag === -2) {
      optimized = false;
      n22.dynamicChildren = null;
    }
    if (n22.dynamicChildren && n1 && n1.dynamicChildren && n1.dynamicChildren.hasOnce) {
      if (n22.dynamicChildren === EMPTY_ARR) {
        n22.dynamicChildren = [];
      }
      n22.dynamicChildren.hasOnce = true;
    }
    const { type, ref: ref3, shapeFlag } = n22;
    switch (type) {
      case Text:
        processText(n1, n22, container, anchor);
        break;
      case Comment:
        processCommentNode(n1, n22, container, anchor);
        break;
      case Static:
        if (n1 == null) {
          mountStaticNode(n22, container, anchor, namespace);
        }
        break;
      case Fragment:
        processFragment(
          n1,
          n22,
          container,
          anchor,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
        break;
      default:
        if (shapeFlag & 1) {
          processElement(
            n1,
            n22,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
        } else if (shapeFlag & 6) {
          processComponent(
            n1,
            n22,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
        } else if (shapeFlag & 64) {
          type.process(
            n1,
            n22,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized,
            internals
          );
        } else if (shapeFlag & 128) {
          type.process(
            n1,
            n22,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized,
            internals
          );
        } else ;
    }
    if (ref3 != null && parentComponent) {
      setRef(ref3, n1 && n1.ref, parentSuspense, n22 || n1, !n22);
    } else if (ref3 == null && n1 && n1.ref != null) {
      setRef(n1.ref, null, parentSuspense, n1, true);
    }
  };
  const processText = (n1, n22, container, anchor) => {
    if (n1 == null) {
      hostInsert(
        n22.el = hostCreateText(n22.children),
        container,
        anchor
      );
    } else {
      const el2 = n22.el = n1.el;
      if (n22.children !== n1.children) {
        hostSetText(el2, n22.children);
      }
    }
  };
  const processCommentNode = (n1, n22, container, anchor) => {
    if (n1 == null) {
      hostInsert(
        n22.el = hostCreateComment(n22.children || ""),
        container,
        anchor
      );
    } else {
      n22.el = n1.el;
    }
  };
  const mountStaticNode = (n22, container, anchor, namespace) => {
    [n22.el, n22.anchor] = hostInsertStaticContent(
      n22.children,
      container,
      anchor,
      namespace,
      n22.el,
      n22.anchor
    );
  };
  const moveStaticNode = ({ el: el2, anchor }, container, nextSibling) => {
    let next;
    while (el2 && el2 !== anchor) {
      next = hostNextSibling(el2);
      hostInsert(el2, container, nextSibling);
      el2 = next;
    }
    hostInsert(anchor, container, nextSibling);
  };
  const removeStaticNode = ({ el: el2, anchor }) => {
    let next;
    while (el2 && el2 !== anchor) {
      next = hostNextSibling(el2);
      hostRemove(el2);
      el2 = next;
    }
    hostRemove(anchor);
  };
  const processElement = (n1, n22, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
    if (n22.type === "svg") {
      namespace = "svg";
    } else if (n22.type === "math") {
      namespace = "mathml";
    }
    if (n1 == null) {
      mountElement(
        n22,
        container,
        anchor,
        parentComponent,
        parentSuspense,
        namespace,
        slotScopeIds,
        optimized
      );
    } else {
      const customElement = n1.el && n1.el._isVueCE ? n1.el : null;
      try {
        if (customElement) {
          customElement._beginPatch();
        }
        patchElement(
          n1,
          n22,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
      } finally {
        if (customElement) {
          customElement._endPatch();
        }
      }
    }
  };
  const mountElement = (vnode, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
    let el2;
    let vnodeHook;
    const { props, shapeFlag, transition, dirs } = vnode;
    el2 = vnode.el = hostCreateElement(
      vnode.type,
      namespace,
      props && props.is,
      props
    );
    if (shapeFlag & 8) {
      hostSetElementText(el2, vnode.children);
    } else if (shapeFlag & 16) {
      mountChildren(
        vnode.children,
        el2,
        null,
        parentComponent,
        parentSuspense,
        resolveChildrenNamespace(vnode, namespace),
        slotScopeIds,
        optimized
      );
    }
    if (dirs) {
      invokeDirectiveHook(vnode, null, parentComponent, "created");
    }
    setScopeId(el2, vnode, vnode.scopeId, slotScopeIds, parentComponent);
    if (props) {
      for (const key in props) {
        if (key !== "value" && !isReservedProp(key)) {
          hostPatchProp(el2, key, null, props[key], namespace, parentComponent);
        }
      }
      if ("value" in props) {
        hostPatchProp(el2, "value", null, props.value, namespace);
      }
      if (vnodeHook = props.onVnodeBeforeMount) {
        invokeVNodeHook(vnodeHook, parentComponent, vnode);
      }
    }
    if (dirs) {
      invokeDirectiveHook(vnode, null, parentComponent, "beforeMount");
    }
    const needCallTransitionHooks = needTransition(parentSuspense, transition);
    if (needCallTransitionHooks) {
      transition.beforeEnter(el2);
    } else if (transition && !transition.persisted) {
      el2[deferredEnterKey] = true;
    }
    hostInsert(el2, container, anchor);
    if ((vnodeHook = props && props.onVnodeMounted) || needCallTransitionHooks || dirs) {
      queuePostRenderEffect(() => {
        try {
          vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, vnode);
          needCallTransitionHooks && transition.enter(el2);
          dirs && invokeDirectiveHook(vnode, null, parentComponent, "mounted");
        } finally {
        }
      }, parentSuspense);
    }
  };
  const setScopeId = (el2, vnode, scopeId, slotScopeIds, parentComponent) => {
    if (scopeId) {
      hostSetScopeId(el2, scopeId);
    }
    if (slotScopeIds) {
      for (let i8 = 0; i8 < slotScopeIds.length; i8++) {
        hostSetScopeId(el2, slotScopeIds[i8]);
      }
    }
    if (parentComponent) {
      let subTree = parentComponent.subTree;
      if (vnode === subTree || isSuspense(subTree.type) && (subTree.ssContent === vnode || subTree.ssFallback === vnode)) {
        const parentVNode = parentComponent.vnode;
        setScopeId(
          el2,
          parentVNode,
          parentVNode.scopeId,
          parentVNode.slotScopeIds,
          parentComponent.parent
        );
      }
    }
  };
  const mountChildren = (children, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized, start = 0) => {
    for (let i8 = start; i8 < children.length; i8++) {
      const child = children[i8] = optimized ? cloneIfMounted(children[i8]) : normalizeVNode(children[i8]);
      patch(
        null,
        child,
        container,
        anchor,
        parentComponent,
        parentSuspense,
        namespace,
        slotScopeIds,
        optimized
      );
    }
  };
  const patchElement = (n1, n22, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
    const el2 = n22.el = n1.el;
    let { patchFlag, dynamicChildren, dirs } = n22;
    patchFlag |= n1.patchFlag & 16;
    const oldProps = n1.props || EMPTY_OBJ;
    const newProps = n22.props || EMPTY_OBJ;
    let vnodeHook;
    parentComponent && toggleRecurse(parentComponent, false);
    if (vnodeHook = newProps.onVnodeBeforeUpdate) {
      invokeVNodeHook(vnodeHook, parentComponent, n22, n1);
    }
    if (dirs) {
      invokeDirectiveHook(n22, n1, parentComponent, "beforeUpdate");
    }
    parentComponent && toggleRecurse(parentComponent, true);
    if (
      // #6385 the old vnode may be a user-wrapped non-isomorphic block
      // Force full diff when block metadata is unstable.
      dynamicChildren && (!n1.dynamicChildren || n1.dynamicChildren.length !== dynamicChildren.length)
    ) {
      patchFlag = 0;
      optimized = false;
      dynamicChildren = null;
    }
    if (oldProps.innerHTML && newProps.innerHTML == null || oldProps.textContent && newProps.textContent == null) {
      hostSetElementText(el2, "");
    }
    if (dynamicChildren) {
      patchBlockChildren(
        n1.dynamicChildren,
        dynamicChildren,
        el2,
        parentComponent,
        parentSuspense,
        resolveChildrenNamespace(n22, namespace),
        slotScopeIds
      );
    } else if (!optimized) {
      patchChildren(
        n1,
        n22,
        el2,
        null,
        parentComponent,
        parentSuspense,
        resolveChildrenNamespace(n22, namespace),
        slotScopeIds,
        false
      );
    }
    if (patchFlag > 0) {
      if (patchFlag & 16) {
        patchProps(el2, oldProps, newProps, parentComponent, namespace);
      } else {
        if (patchFlag & 2) {
          if (oldProps.class !== newProps.class) {
            hostPatchProp(el2, "class", null, newProps.class, namespace);
          }
        }
        if (patchFlag & 4) {
          hostPatchProp(el2, "style", oldProps.style, newProps.style, namespace);
        }
        if (patchFlag & 8) {
          const propsToUpdate = n22.dynamicProps;
          for (let i8 = 0; i8 < propsToUpdate.length; i8++) {
            const key = propsToUpdate[i8];
            const prev = oldProps[key];
            const next = newProps[key];
            if (next !== prev || key === "value") {
              hostPatchProp(el2, key, prev, next, namespace, parentComponent);
            }
          }
        }
      }
      if (patchFlag & 1) {
        if (n1.children !== n22.children) {
          hostSetElementText(el2, n22.children);
        }
      }
    } else if (!optimized && dynamicChildren == null) {
      patchProps(el2, oldProps, newProps, parentComponent, namespace);
    }
    if ((vnodeHook = newProps.onVnodeUpdated) || dirs) {
      queuePostRenderEffect(() => {
        vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, n22, n1);
        dirs && invokeDirectiveHook(n22, n1, parentComponent, "updated");
      }, parentSuspense);
    }
  };
  const patchBlockChildren = (oldChildren, newChildren, fallbackContainer, parentComponent, parentSuspense, namespace, slotScopeIds) => {
    for (let i8 = 0; i8 < newChildren.length; i8++) {
      const oldVNode = oldChildren[i8];
      const newVNode = newChildren[i8];
      const oldEl = oldVNode.el || resolveAsyncComponentPlaceholder(oldVNode);
      const container = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        oldEl && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (oldVNode.type === Fragment || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !isSameVNodeType(oldVNode, newVNode) || // - In the case of a component, it could contain anything.
        oldVNode.shapeFlag & (6 | 64 | 128)) ? hostParentNode(oldEl) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          fallbackContainer
        )
      );
      patch(
        oldVNode,
        newVNode,
        container,
        null,
        parentComponent,
        parentSuspense,
        namespace,
        slotScopeIds,
        true
      );
    }
  };
  const patchProps = (el2, oldProps, newProps, parentComponent, namespace) => {
    if (oldProps !== newProps) {
      if (oldProps !== EMPTY_OBJ) {
        for (const key in oldProps) {
          if (!isReservedProp(key) && !(key in newProps)) {
            hostPatchProp(
              el2,
              key,
              oldProps[key],
              null,
              namespace,
              parentComponent
            );
          }
        }
      }
      for (const key in newProps) {
        if (isReservedProp(key)) continue;
        const next = newProps[key];
        const prev = oldProps[key];
        if (next !== prev && key !== "value") {
          hostPatchProp(el2, key, prev, next, namespace, parentComponent);
        }
      }
      if ("value" in newProps) {
        hostPatchProp(el2, "value", oldProps.value, newProps.value, namespace);
      }
    }
  };
  const processFragment = (n1, n22, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
    const fragmentStartAnchor = n22.el = n1 ? n1.el : hostCreateText("");
    const fragmentEndAnchor = n22.anchor = n1 ? n1.anchor : hostCreateText("");
    let { patchFlag, dynamicChildren, slotScopeIds: fragmentSlotScopeIds } = n22;
    if (fragmentSlotScopeIds) {
      slotScopeIds = slotScopeIds ? slotScopeIds.concat(fragmentSlotScopeIds) : fragmentSlotScopeIds;
    }
    if (n1 == null) {
      hostInsert(fragmentStartAnchor, container, anchor);
      hostInsert(fragmentEndAnchor, container, anchor);
      mountChildren(
        // #10007
        // such fragment like `<></>` will be compiled into
        // a fragment which doesn't have a children.
        // In this case fallback to an empty array
        n22.children || [],
        container,
        fragmentEndAnchor,
        parentComponent,
        parentSuspense,
        namespace,
        slotScopeIds,
        optimized
      );
    } else {
      if (patchFlag > 0 && patchFlag & 64 && dynamicChildren && // #2715 the previous fragment could've been a BAILed one as a result
      // of renderSlot() with no valid children
      n1.dynamicChildren && n1.dynamicChildren.length === dynamicChildren.length) {
        patchBlockChildren(
          n1.dynamicChildren,
          dynamicChildren,
          container,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds
        );
        if (
          // #2080 if the stable fragment has a key, it's a <template v-for> that may
          //  get moved around. Make sure all root level vnodes inherit el.
          // #2134 or if it's a component root, it may also get moved around
          // as the component is being moved.
          n22.key != null || parentComponent && n22 === parentComponent.subTree
        ) {
          traverseStaticChildren(
            n1,
            n22,
            true
            /* shallow */
          );
        }
      } else {
        patchChildren(
          n1,
          n22,
          container,
          fragmentEndAnchor,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
      }
    }
  };
  const processComponent = (n1, n22, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
    n22.slotScopeIds = slotScopeIds;
    if (n1 == null) {
      if (n22.shapeFlag & 512) {
        parentComponent.ctx.activate(
          n22,
          container,
          anchor,
          namespace,
          optimized
        );
      } else {
        mountComponent(
          n22,
          container,
          anchor,
          parentComponent,
          parentSuspense,
          namespace,
          optimized
        );
      }
    } else {
      updateComponent(n1, n22, optimized);
    }
  };
  const mountComponent = (initialVNode, container, anchor, parentComponent, parentSuspense, namespace, optimized) => {
    const instance = initialVNode.component = createComponentInstance(
      initialVNode,
      parentComponent,
      parentSuspense
    );
    if (isKeepAlive(initialVNode)) {
      instance.ctx.renderer = internals;
    }
    {
      setupComponent(instance, false, optimized);
    }
    if (instance.asyncDep) {
      parentSuspense && parentSuspense.registerDep(
        instance,
        setupRenderEffect,
        optimized,
        namespace
      );
      if (!initialVNode.el) {
        const placeholder = instance.subTree = createVNode(Comment);
        processCommentNode(null, placeholder, container, anchor);
        initialVNode.placeholder = placeholder.el;
      }
    } else {
      setupRenderEffect(
        instance,
        initialVNode,
        container,
        anchor,
        parentSuspense,
        namespace,
        optimized
      );
    }
  };
  const updateComponent = (n1, n22, optimized) => {
    const instance = n22.component = n1.component;
    if (shouldUpdateComponent(n1, n22, optimized)) {
      if (instance.asyncDep && !instance.asyncResolved) {
        n22.el = n1.el;
        n22.placeholder = n1.placeholder;
        updateComponentPreRender(instance, n22, optimized);
        return;
      } else {
        instance.next = n22;
        instance.update();
      }
    } else {
      n22.el = n1.el;
      n22.placeholder = n1.placeholder;
      instance.vnode = n22;
    }
  };
  const setupRenderEffect = (instance, initialVNode, container, anchor, parentSuspense, namespace, optimized) => {
    const componentUpdateFn = () => {
      if (!instance.isMounted) {
        let vnodeHook;
        const { el: el2, props } = initialVNode;
        const { bm, m: m5, parent: parent2, root, type } = instance;
        const isAsyncWrapperVNode = isAsyncWrapper(initialVNode);
        toggleRecurse(instance, false);
        if (bm) {
          invokeArrayFns(bm);
        }
        if (!isAsyncWrapperVNode && (vnodeHook = props && props.onVnodeBeforeMount)) {
          invokeVNodeHook(vnodeHook, parent2, initialVNode);
        }
        toggleRecurse(instance, true);
        {
          if (root.ce && root.ce._hasShadowRoot()) {
            root.ce._injectChildStyle(
              type,
              instance.parent ? instance.parent.type : void 0
            );
          }
          const subTree = instance.subTree = renderComponentRoot(instance);
          patch(
            null,
            subTree,
            container,
            anchor,
            instance,
            parentSuspense,
            namespace
          );
          initialVNode.el = subTree.el;
        }
        if (m5) {
          queuePostRenderEffect(m5, parentSuspense);
        }
        if (!isAsyncWrapperVNode && (vnodeHook = props && props.onVnodeMounted)) {
          const scopedInitialVNode = initialVNode;
          queuePostRenderEffect(
            () => invokeVNodeHook(vnodeHook, parent2, scopedInitialVNode),
            parentSuspense
          );
        }
        if (initialVNode.shapeFlag & 256 || parent2 && isAsyncWrapper(parent2.vnode) && parent2.vnode.shapeFlag & 256) {
          instance.a && queuePostRenderEffect(instance.a, parentSuspense);
        }
        instance.isMounted = true;
        initialVNode = container = anchor = null;
      } else {
        let { next, bu, u: u2, parent: parent2, vnode } = instance;
        {
          const unresolvedAsyncRoot = locateUnresolvedAsyncRoot(instance);
          if (unresolvedAsyncRoot) {
            if (next) {
              next.el = vnode.el;
              updateComponentPreRender(instance, next, optimized);
            }
            unresolvedAsyncRoot.asyncDep.then(() => {
              const retry = () => {
                if (instance.job.flags & 8) return;
                if (parentSuspense && parentSuspense.pendingBranch) {
                  queuePostRenderEffect(retry, parentSuspense);
                } else {
                  update();
                }
              };
              retry.flags = 16 | 32;
              queuePostRenderEffect(retry, parentSuspense);
            });
            return;
          }
        }
        let originNext = next;
        let vnodeHook;
        toggleRecurse(instance, false);
        if (next) {
          next.el = vnode.el;
          updateComponentPreRender(instance, next, optimized);
        } else {
          next = vnode;
        }
        if (bu) {
          invokeArrayFns(bu);
        }
        if (vnodeHook = next.props && next.props.onVnodeBeforeUpdate) {
          invokeVNodeHook(vnodeHook, parent2, next, vnode);
        }
        toggleRecurse(instance, true);
        const nextTree = renderComponentRoot(instance);
        const prevTree = instance.subTree;
        instance.subTree = nextTree;
        patch(
          prevTree,
          nextTree,
          // parent may have changed if it's in a teleport. a root that is a
          // pending async component only has its placeholder comment
          hostParentNode(
            prevTree.el || resolveAsyncComponentPlaceholder(prevTree)
          ),
          // anchor may have changed if it's in a fragment
          getNextHostNode(prevTree),
          instance,
          parentSuspense,
          namespace
        );
        next.el = nextTree.el;
        if (originNext === null) {
          updateHOCHostEl(instance, nextTree.el);
        }
        if (u2) {
          queuePostRenderEffect(u2, parentSuspense);
        }
        if (vnodeHook = next.props && next.props.onVnodeUpdated) {
          queuePostRenderEffect(
            () => invokeVNodeHook(vnodeHook, parent2, next, vnode),
            parentSuspense
          );
        }
      }
    };
    instance.scope.on();
    const effect2 = instance.effect = new ReactiveEffect(componentUpdateFn);
    instance.scope.off();
    const update = instance.update = effect2.run.bind(effect2);
    const job = instance.job = effect2.runIfDirty.bind(effect2);
    job.i = instance;
    job.id = instance.uid;
    effect2.scheduler = () => queueJob(job);
    toggleRecurse(instance, true);
    update();
  };
  const updateComponentPreRender = (instance, nextVNode, optimized) => {
    nextVNode.component = instance;
    const prevProps = instance.vnode.props;
    instance.vnode = nextVNode;
    instance.next = null;
    updateProps(instance, nextVNode.props, prevProps, optimized);
    updateSlots(instance, nextVNode.children, optimized);
    pauseTracking();
    flushPreFlushCbs(instance);
    resetTracking();
  };
  const patchChildren = (n1, n22, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized = false) => {
    const c1 = n1 && n1.children;
    const prevShapeFlag = n1 ? n1.shapeFlag : 0;
    const c22 = n22.children;
    const { patchFlag, shapeFlag } = n22;
    if (patchFlag > 0) {
      if (patchFlag & 128) {
        patchKeyedChildren(
          c1,
          c22,
          container,
          anchor,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
        return;
      } else if (patchFlag & 256) {
        patchUnkeyedChildren(
          c1,
          c22,
          container,
          anchor,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
        return;
      }
    }
    if (shapeFlag & 8) {
      if (prevShapeFlag & 16) {
        unmountChildren(c1, parentComponent, parentSuspense);
      }
      if (c22 !== c1) {
        hostSetElementText(container, c22);
      }
    } else {
      if (prevShapeFlag & 16) {
        if (shapeFlag & 16) {
          patchKeyedChildren(
            c1,
            c22,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
        } else {
          unmountChildren(c1, parentComponent, parentSuspense, true);
        }
      } else {
        if (prevShapeFlag & 8) {
          hostSetElementText(container, "");
        }
        if (shapeFlag & 16) {
          mountChildren(
            c22,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
        }
      }
    }
  };
  const patchUnkeyedChildren = (c1, c22, container, anchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
    c1 = c1 || EMPTY_ARR;
    c22 = c22 || EMPTY_ARR;
    const oldLength = c1.length;
    const newLength = c22.length;
    const commonLength = Math.min(oldLength, newLength);
    let i8;
    for (i8 = 0; i8 < commonLength; i8++) {
      const nextChild = c22[i8] = optimized ? cloneIfMounted(c22[i8]) : normalizeVNode(c22[i8]);
      patch(
        c1[i8],
        nextChild,
        container,
        null,
        parentComponent,
        parentSuspense,
        namespace,
        slotScopeIds,
        optimized
      );
    }
    if (oldLength > newLength) {
      unmountChildren(
        c1,
        parentComponent,
        parentSuspense,
        true,
        false,
        commonLength
      );
    } else {
      mountChildren(
        c22,
        container,
        anchor,
        parentComponent,
        parentSuspense,
        namespace,
        slotScopeIds,
        optimized,
        commonLength
      );
    }
  };
  const patchKeyedChildren = (c1, c22, container, parentAnchor, parentComponent, parentSuspense, namespace, slotScopeIds, optimized) => {
    let i8 = 0;
    const l22 = c22.length;
    let e1 = c1.length - 1;
    let e22 = l22 - 1;
    while (i8 <= e1 && i8 <= e22) {
      const n1 = c1[i8];
      const n22 = c22[i8] = optimized ? cloneIfMounted(c22[i8]) : normalizeVNode(c22[i8]);
      if (isSameVNodeType(n1, n22)) {
        patch(
          n1,
          n22,
          container,
          null,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
      } else {
        break;
      }
      i8++;
    }
    while (i8 <= e1 && i8 <= e22) {
      const n1 = c1[e1];
      const n22 = c22[e22] = optimized ? cloneIfMounted(c22[e22]) : normalizeVNode(c22[e22]);
      if (isSameVNodeType(n1, n22)) {
        patch(
          n1,
          n22,
          container,
          null,
          parentComponent,
          parentSuspense,
          namespace,
          slotScopeIds,
          optimized
        );
      } else {
        break;
      }
      e1--;
      e22--;
    }
    if (i8 > e1) {
      if (i8 <= e22) {
        const nextPos = e22 + 1;
        const anchor = nextPos < l22 ? c22[nextPos].el : parentAnchor;
        while (i8 <= e22) {
          patch(
            null,
            c22[i8] = optimized ? cloneIfMounted(c22[i8]) : normalizeVNode(c22[i8]),
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
          i8++;
        }
      }
    } else if (i8 > e22) {
      while (i8 <= e1) {
        unmount(c1[i8], parentComponent, parentSuspense, true);
        i8++;
      }
    } else {
      const s1 = i8;
      const s22 = i8;
      const keyToNewIndexMap = /* @__PURE__ */ new Map();
      for (i8 = s22; i8 <= e22; i8++) {
        const nextChild = c22[i8] = optimized ? cloneIfMounted(c22[i8]) : normalizeVNode(c22[i8]);
        if (nextChild.key != null) {
          keyToNewIndexMap.set(nextChild.key, i8);
        }
      }
      let j2;
      let patched = 0;
      const toBePatched = e22 - s22 + 1;
      let moved = false;
      let maxNewIndexSoFar = 0;
      const newIndexToOldIndexMap = new Array(toBePatched);
      for (i8 = 0; i8 < toBePatched; i8++) newIndexToOldIndexMap[i8] = 0;
      for (i8 = s1; i8 <= e1; i8++) {
        const prevChild = c1[i8];
        if (patched >= toBePatched) {
          unmount(prevChild, parentComponent, parentSuspense, true);
          continue;
        }
        let newIndex;
        if (prevChild.key != null) {
          newIndex = keyToNewIndexMap.get(prevChild.key);
        } else {
          for (j2 = s22; j2 <= e22; j2++) {
            if (newIndexToOldIndexMap[j2 - s22] === 0 && isSameVNodeType(prevChild, c22[j2])) {
              newIndex = j2;
              break;
            }
          }
        }
        if (newIndex === void 0) {
          unmount(prevChild, parentComponent, parentSuspense, true);
        } else {
          newIndexToOldIndexMap[newIndex - s22] = i8 + 1;
          if (newIndex >= maxNewIndexSoFar) {
            maxNewIndexSoFar = newIndex;
          } else {
            moved = true;
          }
          patch(
            prevChild,
            c22[newIndex],
            container,
            null,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
          patched++;
        }
      }
      const increasingNewIndexSequence = moved ? getSequence(newIndexToOldIndexMap) : EMPTY_ARR;
      j2 = increasingNewIndexSequence.length - 1;
      for (i8 = toBePatched - 1; i8 >= 0; i8--) {
        const nextIndex = s22 + i8;
        const nextChild = c22[nextIndex];
        const anchorVNode = c22[nextIndex + 1];
        const anchor = nextIndex + 1 < l22 ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          anchorVNode.el || resolveAsyncComponentPlaceholder(anchorVNode)
        ) : parentAnchor;
        if (newIndexToOldIndexMap[i8] === 0) {
          patch(
            null,
            nextChild,
            container,
            anchor,
            parentComponent,
            parentSuspense,
            namespace,
            slotScopeIds,
            optimized
          );
        } else if (moved) {
          if (j2 < 0 || i8 !== increasingNewIndexSequence[j2]) {
            move(nextChild, container, anchor, 2);
          } else {
            j2--;
          }
        }
      }
    }
  };
  const move = (vnode, container, anchor, moveType, parentSuspense = null) => {
    const { el: el2, type, transition, children, shapeFlag } = vnode;
    if (shapeFlag & 6) {
      move(vnode.component.subTree, container, anchor, moveType);
      return;
    }
    if (shapeFlag & 128) {
      vnode.suspense.move(container, anchor, moveType);
      return;
    }
    if (shapeFlag & 64) {
      type.move(vnode, container, anchor, internals);
      return;
    }
    if (type === Fragment) {
      hostInsert(el2, container, anchor);
      for (let i8 = 0; i8 < children.length; i8++) {
        move(children[i8], container, anchor, moveType);
      }
      hostInsert(vnode.anchor, container, anchor);
      return;
    }
    if (type === Static) {
      moveStaticNode(vnode, container, anchor);
      return;
    }
    const needTransition2 = moveType !== 2 && shapeFlag & 1 && transition;
    if (needTransition2) {
      if (moveType === 0) {
        if (transition.persisted && !el2[leaveCbKey]) {
          hostInsert(el2, container, anchor);
        } else {
          transition.beforeEnter(el2);
          hostInsert(el2, container, anchor);
          queuePostRenderEffect(() => transition.enter(el2), parentSuspense);
        }
      } else {
        const { leave, delayLeave, afterLeave } = transition;
        const remove22 = () => {
          if (vnode.ctx.isUnmounted) {
            hostRemove(el2);
          } else {
            hostInsert(el2, container, anchor);
          }
        };
        const performLeave = () => {
          const wasLeaving = el2._isLeaving || !!el2[leaveCbKey];
          if (el2._isLeaving) {
            el2[leaveCbKey](
              true
              /* cancelled */
            );
          }
          if (transition.persisted && !wasLeaving) {
            remove22();
          } else {
            leave(el2, () => {
              remove22();
              afterLeave && afterLeave();
            });
          }
        };
        if (delayLeave) {
          delayLeave(el2, remove22, performLeave);
        } else {
          performLeave();
        }
      }
    } else {
      hostInsert(el2, container, anchor);
    }
  };
  const unmount = (vnode, parentComponent, parentSuspense, doRemove = false, optimized = false) => {
    const {
      type,
      props,
      ref: ref3,
      children,
      dynamicChildren,
      shapeFlag,
      patchFlag,
      dirs,
      cacheIndex,
      memo
    } = vnode;
    if (patchFlag === -2 || dynamicChildren && dynamicChildren.hasOnce) {
      optimized = false;
    }
    if (ref3 != null) {
      pauseTracking();
      setRef(ref3, null, parentSuspense, vnode, true);
      resetTracking();
    }
    if (cacheIndex != null && (!vnode.ctx || vnode.ctx === parentComponent)) {
      parentComponent.renderCache[cacheIndex] = void 0;
    }
    if (shapeFlag & 256 && parentComponent.ctx.deactivate(vnode)) {
      return;
    }
    const shouldInvokeDirs = shapeFlag & 1 && dirs;
    const shouldInvokeVnodeHook = !isAsyncWrapper(vnode);
    let vnodeHook;
    if (shouldInvokeVnodeHook && (vnodeHook = props && props.onVnodeBeforeUnmount)) {
      invokeVNodeHook(vnodeHook, parentComponent, vnode);
    }
    if (shapeFlag & 6) {
      unmountComponent(vnode.component, parentSuspense, doRemove);
    } else {
      if (shapeFlag & 128) {
        vnode.suspense.unmount(parentSuspense, doRemove);
        return;
      }
      if (shouldInvokeDirs) {
        invokeDirectiveHook(vnode, null, parentComponent, "beforeUnmount");
      }
      if (shapeFlag & 64) {
        vnode.type.remove(
          vnode,
          parentComponent,
          parentSuspense,
          internals,
          doRemove
        );
      } else if (dynamicChildren && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !dynamicChildren.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (type !== Fragment || patchFlag > 0 && patchFlag & 64)) {
        unmountChildren(
          dynamicChildren,
          parentComponent,
          parentSuspense,
          false,
          true
        );
      } else if (type === Fragment && patchFlag & (128 | 256) || !optimized && shapeFlag & 16) {
        unmountChildren(children, parentComponent, parentSuspense);
      }
      if (doRemove) {
        remove2(vnode);
      }
    }
    const shouldInvalidateMemo = memo != null && cacheIndex == null;
    if (shouldInvokeVnodeHook && (vnodeHook = props && props.onVnodeUnmounted) || shouldInvokeDirs || shouldInvalidateMemo) {
      queuePostRenderEffect(() => {
        vnodeHook && invokeVNodeHook(vnodeHook, parentComponent, vnode);
        shouldInvokeDirs && invokeDirectiveHook(vnode, null, parentComponent, "unmounted");
        if (shouldInvalidateMemo) {
          vnode.el = null;
        }
      }, parentSuspense);
    }
  };
  const remove2 = (vnode) => {
    const { type, el: el2, anchor, transition } = vnode;
    const isFragment = type === Fragment;
    if (isFragment && !transition) {
      removeFragment(el2, anchor);
      return;
    }
    if (type === Static) {
      removeStaticNode(vnode);
      if (transition && !transition.persisted && transition.afterLeave) {
        transition.afterLeave();
      }
      return;
    }
    const leavingNode = isFragment ? getTransitionRoot(vnode) : vnode;
    const performRemove = () => {
      if (isFragment) {
        if (hostParentNode(el2)) {
          removeFragment(el2, anchor);
        }
      } else {
        hostRemove(el2);
      }
      if (transition && !transition.persisted && transition.afterLeave) {
        transition.afterLeave();
      }
    };
    if (leavingNode && leavingNode.shapeFlag & 1 && transition && !transition.persisted) {
      const { leave, delayLeave } = transition;
      const leavingEl = leavingNode.el;
      const performLeave = () => leave(leavingEl, performRemove);
      if (delayLeave) {
        delayLeave(leavingEl, performRemove, performLeave);
      } else {
        performLeave();
      }
    } else {
      performRemove();
    }
  };
  const removeFragment = (cur, end) => {
    let next;
    while (cur !== end) {
      next = hostNextSibling(cur);
      hostRemove(cur);
      cur = next;
    }
    hostRemove(end);
  };
  const unmountComponent = (instance, parentSuspense, doRemove) => {
    const { bum, scope, job, subTree, um, m: m5, a: a2 } = instance;
    invalidateMount(m5);
    invalidateMount(a2);
    if (bum) {
      invokeArrayFns(bum);
    }
    scope.stop();
    if (job) {
      job.flags |= 8;
      unmount(subTree, instance, parentSuspense, doRemove);
    } else if (subTree) {
      subTree.transition = instance.vnode.transition;
      unmount(subTree, instance, parentSuspense, doRemove);
    }
    if (um) {
      queuePostRenderEffect(um, parentSuspense);
    }
    const markUnmounted = () => {
      instance.isUnmounted = true;
    };
    markUnmounted.flags = 16;
    queuePostRenderEffect(markUnmounted, parentSuspense);
  };
  const unmountChildren = (children, parentComponent, parentSuspense, doRemove = false, optimized = false, start = 0) => {
    for (let i8 = start; i8 < children.length; i8++) {
      unmount(children[i8], parentComponent, parentSuspense, doRemove, optimized);
    }
  };
  const getNextHostNode = (vnode) => {
    if (vnode.shapeFlag & 6) {
      return getNextHostNode(vnode.component.subTree);
    }
    if (vnode.shapeFlag & 128) {
      return vnode.suspense.next();
    }
    const el2 = hostNextSibling(vnode.anchor || vnode.el);
    const teleportEnd = el2 && el2[TeleportEndKey];
    return teleportEnd ? hostNextSibling(teleportEnd) : el2;
  };
  const render = (vnode, container, namespace) => {
    const minUid = vnode && container._vnode ? void 0 : vnode && vnode.component ? vnode.component.uid : getNextUid();
    flushOnAppMount(() => {
      if (vnode == null) {
        if (container._vnode) {
          unmount(container._vnode, null, null, true);
        }
      } else {
        patch(
          container._vnode || null,
          vnode,
          container,
          null,
          null,
          null,
          namespace
        );
      }
      container._vnode = vnode;
    }, minUid);
  };
  const internals = {
    p: patch,
    um: unmount,
    m: move,
    r: remove2,
    mt: mountComponent,
    mc: mountChildren,
    pc: patchChildren,
    pbc: patchBlockChildren,
    n: getNextHostNode,
    o: options
  };
  let hydrate;
  return {
    render,
    hydrate,
    createApp: createAppAPI(render)
  };
}
function resolveChildrenNamespace({ type, props }, currentNamespace) {
  return currentNamespace === "svg" && type === "foreignObject" || currentNamespace === "mathml" && type === "annotation-xml" && props && props.encoding && props.encoding.includes("html") ? void 0 : currentNamespace;
}
function toggleRecurse({ effect: effect2, job }, allowed) {
  if (allowed) {
    effect2.flags |= 32;
    job.flags |= 4;
  } else {
    effect2.flags &= -33;
    job.flags &= -5;
  }
}
function needTransition(parentSuspense, transition) {
  return (!parentSuspense || parentSuspense && !parentSuspense.pendingBranch) && transition && !transition.persisted;
}
function traverseStaticChildren(n1, n22, shallow = false) {
  const ch1 = n1.children;
  const ch2 = n22.children;
  if (isArray(ch1) && isArray(ch2)) {
    for (let i8 = 0; i8 < ch1.length; i8++) {
      const c1 = ch1[i8];
      let c22 = ch2[i8];
      if (c22.shapeFlag & 1 && !c22.dynamicChildren) {
        if (c22.patchFlag <= 0 || c22.patchFlag === 32) {
          c22 = ch2[i8] = cloneIfMounted(ch2[i8]);
          c22.el = c1.el;
        }
        if (!shallow && c22.patchFlag !== -2)
          traverseStaticChildren(c1, c22);
      }
      if (c22.type === Text) {
        if (c22.patchFlag === -1) {
          c22 = ch2[i8] = cloneIfMounted(c22);
        }
        c22.el = c1.el;
      }
      if (c22.type === Static) {
        c22 = ch2[i8] = cloneIfMounted(c22);
        c22.el = c1.el;
        c22.anchor = c1.anchor;
      }
      if (c22.type === Comment && !c22.el) {
        c22.el = c1.el;
      }
    }
  }
}
function getSequence(arr) {
  const p5 = arr.slice();
  const result = [0];
  let i8, j2, u2, v3, c5;
  const len = arr.length;
  for (i8 = 0; i8 < len; i8++) {
    const arrI = arr[i8];
    if (arrI !== 0) {
      j2 = result[result.length - 1];
      if (arr[j2] < arrI) {
        p5[i8] = j2;
        result.push(i8);
        continue;
      }
      u2 = 0;
      v3 = result.length - 1;
      while (u2 < v3) {
        c5 = u2 + v3 >> 1;
        if (arr[result[c5]] < arrI) {
          u2 = c5 + 1;
        } else {
          v3 = c5;
        }
      }
      if (arrI < arr[result[u2]]) {
        if (u2 > 0) {
          p5[i8] = result[u2 - 1];
        }
        result[u2] = i8;
      }
    }
  }
  u2 = result.length;
  v3 = result[u2 - 1];
  while (u2-- > 0) {
    result[u2] = v3;
    v3 = p5[v3];
  }
  return result;
}
function locateUnresolvedAsyncRoot(instance) {
  const subComponent = instance.subTree.component;
  if (subComponent) {
    if (subComponent.asyncDep && !subComponent.asyncResolved) {
      return subComponent;
    } else {
      return locateUnresolvedAsyncRoot(subComponent);
    }
  }
}
function invalidateMount(hooks) {
  if (hooks) {
    for (let i8 = 0; i8 < hooks.length; i8++)
      hooks[i8].flags |= 8;
  }
}
function resolveAsyncComponentPlaceholder(anchorVnode) {
  if (anchorVnode.placeholder) {
    return anchorVnode.placeholder;
  }
  const instance = anchorVnode.component;
  if (instance) {
    return resolveAsyncComponentPlaceholder(instance.subTree);
  }
  const suspense = anchorVnode.suspense;
  if (suspense && suspense.activeBranch) {
    return resolveAsyncComponentPlaceholder(suspense.activeBranch);
  }
  return null;
}
const isSuspense = (type) => type.__isSuspense;
const deferredEnterKey = /* @__PURE__ */ Symbol("_deferredEnter");
function queueEffectWithSuspense(fn2, suspense) {
  if (suspense && suspense.pendingBranch) {
    if (isArray(fn2)) {
      suspense.effects.push(...fn2);
    } else {
      suspense.effects.push(fn2);
    }
  } else {
    queuePostFlushCb(fn2);
  }
}
const Fragment = /* @__PURE__ */ Symbol.for("v-fgt");
const Text = /* @__PURE__ */ Symbol.for("v-txt");
const Comment = /* @__PURE__ */ Symbol.for("v-cmt");
const Static = /* @__PURE__ */ Symbol.for("v-stc");
const blockStack = [];
let currentBlock = null;
function openBlock(disableTracking = false) {
  blockStack.push(currentBlock = disableTracking ? null : []);
}
function closeBlock() {
  blockStack.pop();
  currentBlock = blockStack[blockStack.length - 1] || null;
}
let isBlockTreeEnabled = 1;
function setBlockTracking(value, inVOnce = false) {
  isBlockTreeEnabled += value;
  if (value < 0 && currentBlock && inVOnce) {
    currentBlock.hasOnce = true;
  }
}
function setupBlock(vnode) {
  vnode.dynamicChildren = isBlockTreeEnabled > 0 ? currentBlock || EMPTY_ARR : null;
  closeBlock();
  if (isBlockTreeEnabled > 0 && currentBlock) {
    currentBlock.push(vnode);
  }
  return vnode;
}
function createElementBlock(type, props, children, patchFlag, dynamicProps, shapeFlag) {
  return setupBlock(
    createBaseVNode(
      type,
      props,
      children,
      patchFlag,
      dynamicProps,
      shapeFlag,
      true
    )
  );
}
function createBlock(type, props, children, patchFlag, dynamicProps) {
  return setupBlock(
    createVNode(
      type,
      props,
      children,
      patchFlag,
      dynamicProps,
      true
    )
  );
}
function isVNode(value) {
  return value ? value.__v_isVNode === true : false;
}
function isSameVNodeType(n1, n22) {
  return n1.type === n22.type && n1.key === n22.key;
}
const normalizeKey = ({ key }) => key != null ? key : null;
const normalizeRef = ({
  ref: ref3,
  ref_key,
  ref_for
}) => {
  if (typeof ref3 === "number") {
    ref3 = "" + ref3;
  }
  return ref3 != null ? isString(ref3) || /* @__PURE__ */ isRef(ref3) || isFunction(ref3) ? { i: currentRenderingInstance, r: ref3, k: ref_key, f: !!ref_for } : ref3 : null;
};
function createBaseVNode(type, props = null, children = null, patchFlag = 0, dynamicProps = null, shapeFlag = type === Fragment ? 0 : 1, isBlockNode = false, needFullChildrenNormalization = false) {
  const vnode = {
    __v_isVNode: true,
    __v_skip: true,
    type,
    props,
    key: props && normalizeKey(props),
    ref: props && normalizeRef(props),
    scopeId: currentScopeId,
    slotScopeIds: null,
    children,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag,
    patchFlag,
    dynamicProps,
    dynamicChildren: null,
    appContext: null,
    ctx: currentRenderingInstance
  };
  if (needFullChildrenNormalization) {
    normalizeChildren(vnode, children);
    if (shapeFlag & 128) {
      type.normalize(vnode);
    }
  } else if (children) {
    vnode.shapeFlag |= isString(children) ? 8 : 16;
  }
  if (isBlockTreeEnabled > 0 && // avoid a block node from tracking itself
  !isBlockNode && // has current parent block
  currentBlock && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (vnode.patchFlag > 0 || shapeFlag & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  vnode.patchFlag !== 32) {
    currentBlock.push(vnode);
  }
  return vnode;
}
const createVNode = _createVNode;
function _createVNode(type, props = null, children = null, patchFlag = 0, dynamicProps = null, isBlockNode = false) {
  if (!type || type === NULL_DYNAMIC_COMPONENT) {
    type = Comment;
  }
  if (isVNode(type)) {
    const cloned = cloneVNode(
      type,
      props,
      true
      /* mergeRef: true */
    );
    if (children) {
      normalizeChildren(cloned, children);
    }
    if (isBlockTreeEnabled > 0 && !isBlockNode && currentBlock) {
      const index = cloned.shapeFlag & 6 ? currentBlock.indexOf(type) : -1;
      if (index > -1) {
        currentBlock[index] = cloned;
      } else {
        currentBlock.push(cloned);
      }
    }
    cloned.patchFlag = -2;
    return cloned;
  }
  if (isClassComponent(type)) {
    type = type.__vccOpts;
  }
  if (props) {
    props = guardReactiveProps(props);
    let { class: klass, style } = props;
    if (klass && !isString(klass)) {
      props.class = normalizeClass(klass);
    }
    if (isObject(style)) {
      if (/* @__PURE__ */ isProxy(style) && !isArray(style)) {
        style = extend({}, style);
      }
      props.style = normalizeStyle(style);
    }
  }
  const shapeFlag = isString(type) ? 1 : isSuspense(type) ? 128 : isTeleport(type) ? 64 : isObject(type) ? 4 : isFunction(type) ? 2 : 0;
  return createBaseVNode(
    type,
    props,
    children,
    patchFlag,
    dynamicProps,
    shapeFlag,
    isBlockNode,
    true
  );
}
function guardReactiveProps(props) {
  if (!props) return null;
  if (/* @__PURE__ */ isProxy(props)) return extend({}, props);
  return isInternalObject(props) ? extend({}, props[rawAttrsKey] || props) : props;
}
function cloneVNode(vnode, extraProps, mergeRef = false, cloneTransition = false) {
  const { props, ref: ref3, patchFlag, children, transition } = vnode;
  const mergedProps = extraProps ? mergeProps(props || {}, extraProps) : props;
  const cloned = {
    __v_isVNode: true,
    __v_skip: true,
    type: vnode.type,
    props: mergedProps,
    key: mergedProps && normalizeKey(mergedProps),
    ref: extraProps && extraProps.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      mergeRef && ref3 ? isArray(ref3) ? ref3.concat(normalizeRef(extraProps)) : [ref3, normalizeRef(extraProps)] : normalizeRef(extraProps)
    ) : ref3,
    scopeId: vnode.scopeId,
    slotScopeIds: vnode.slotScopeIds,
    children,
    target: vnode.target,
    targetStart: vnode.targetStart,
    targetAnchor: vnode.targetAnchor,
    staticCount: vnode.staticCount,
    shapeFlag: vnode.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: extraProps && vnode.type !== Fragment ? patchFlag === -1 ? 16 : patchFlag | 16 : patchFlag,
    dynamicProps: vnode.dynamicProps,
    dynamicChildren: vnode.dynamicChildren,
    appContext: vnode.appContext,
    dirs: vnode.dirs,
    transition,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: vnode.component,
    suspense: vnode.suspense,
    ssContent: vnode.ssContent && cloneVNode(vnode.ssContent),
    ssFallback: vnode.ssFallback && cloneVNode(vnode.ssFallback),
    placeholder: vnode.placeholder,
    el: vnode.el,
    anchor: vnode.anchor,
    ctx: vnode.ctx,
    ce: vnode.ce,
    cacheIndex: vnode.cacheIndex
  };
  if (transition && cloneTransition) {
    setTransitionHooks(
      cloned,
      transition.clone(cloned)
    );
  }
  return cloned;
}
function createTextVNode(text = " ", flag = 0) {
  return createVNode(Text, null, text, flag);
}
function createCommentVNode(text = "", asBlock = false) {
  return asBlock ? (openBlock(), createBlock(Comment, null, text)) : createVNode(Comment, null, text);
}
function normalizeVNode(child) {
  if (child == null || typeof child === "boolean") {
    return createVNode(Comment);
  } else if (isArray(child)) {
    return createVNode(
      Fragment,
      null,
      // #3666, avoid reference pollution when reusing vnode
      child.slice()
    );
  } else if (isVNode(child)) {
    return cloneIfMounted(child);
  } else {
    return createVNode(Text, null, String(child));
  }
}
function cloneIfMounted(child) {
  return child.el === null && child.patchFlag !== -1 || child.memo ? child : cloneVNode(child);
}
function normalizeChildren(vnode, children) {
  let type = 0;
  const { shapeFlag } = vnode;
  if (children == null) {
    children = null;
  } else if (isArray(children)) {
    type = 16;
  } else if (typeof children === "object") {
    if (shapeFlag & (1 | 64)) {
      const slot = children.default;
      if (slot) {
        slot._c && (slot._d = false);
        normalizeChildren(vnode, slot());
        slot._c && (slot._d = true);
      }
      return;
    } else {
      type = 32;
      const slotFlag = children._;
      if (!slotFlag && !isInternalObject(children)) {
        children._ctx = currentRenderingInstance;
      } else if (slotFlag === 3 && currentRenderingInstance) {
        if (currentRenderingInstance.slots._ === 1) {
          children._ = 1;
        } else {
          children._ = 2;
          vnode.patchFlag |= 1024;
        }
      }
    }
  } else if (isFunction(children)) {
    if (shapeFlag & (1 | 64)) {
      normalizeChildren(vnode, { default: children });
      return;
    }
    children = { default: children, _ctx: currentRenderingInstance };
    type = 32;
  } else {
    children = String(children);
    if (shapeFlag & 64) {
      type = 16;
      children = [createTextVNode(children)];
    } else {
      type = 8;
    }
  }
  vnode.children = children;
  vnode.shapeFlag |= type;
}
function mergeProps(...args) {
  const ret = {};
  for (let i8 = 0; i8 < args.length; i8++) {
    const toMerge = args[i8];
    for (const key in toMerge) {
      if (key === "class") {
        if (ret.class !== toMerge.class) {
          ret.class = normalizeClass([ret.class, toMerge.class]);
        }
      } else if (key === "style") {
        ret.style = normalizeStyle([ret.style, toMerge.style]);
      } else if (isOn(key)) {
        const existing = ret[key];
        const incoming = toMerge[key];
        if (incoming && existing !== incoming && !(isArray(existing) && existing.includes(incoming))) {
          ret[key] = existing ? [].concat(existing, incoming) : incoming;
        } else if (incoming == null && existing == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !isModelListener(key)) {
          ret[key] = incoming;
        }
      } else if (key !== "") {
        ret[key] = toMerge[key];
      }
    }
  }
  return ret;
}
function invokeVNodeHook(hook, instance, vnode, prevVNode = null) {
  callWithAsyncErrorHandling(hook, instance, 7, [
    vnode,
    prevVNode
  ]);
}
const emptyAppContext = /* @__PURE__ */ createAppContext();
let uid = 0;
function getNextUid() {
  return uid;
}
function createComponentInstance(vnode, parent2, suspense) {
  const type = vnode.type;
  const appContext = (parent2 ? parent2.appContext : vnode.appContext) || emptyAppContext;
  const instance = {
    uid: uid++,
    vnode,
    type,
    parent: parent2,
    appContext,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new EffectScope(
      true
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: parent2 ? parent2.provides : Object.create(appContext.provides),
    ids: parent2 ? parent2.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: normalizePropsOptions(type, appContext),
    emitsOptions: normalizeEmitsOptions(type, appContext),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: EMPTY_OBJ,
    // inheritAttrs
    inheritAttrs: type.inheritAttrs,
    // state
    ctx: EMPTY_OBJ,
    data: EMPTY_OBJ,
    props: EMPTY_OBJ,
    attrs: EMPTY_OBJ,
    slots: EMPTY_OBJ,
    refs: EMPTY_OBJ,
    setupState: EMPTY_OBJ,
    setupContext: null,
    // suspense related
    suspense,
    suspenseId: suspense ? suspense.pendingId : 0,
    asyncDep: null,
    asyncResolved: false,
    // lifecycle hooks
    // not using enums here because it results in computed properties
    isMounted: false,
    isUnmounted: false,
    isDeactivated: false,
    bc: null,
    c: null,
    bm: null,
    m: null,
    bu: null,
    u: null,
    um: null,
    bum: null,
    da: null,
    a: null,
    rtg: null,
    rtc: null,
    ec: null,
    sp: null
  };
  {
    instance.ctx = { _: instance };
  }
  instance.root = parent2 ? parent2.root : instance;
  instance.emit = emit.bind(null, instance);
  if (vnode.ce) {
    vnode.ce(instance);
  }
  return instance;
}
let currentInstance = null;
const getCurrentInstance = () => currentInstance || currentRenderingInstance;
let internalSetCurrentInstance;
let setInSSRSetupState;
{
  const g2 = getGlobalThis();
  const registerGlobalSetter = (key, setter) => {
    let setters;
    if (!(setters = g2[key])) setters = g2[key] = [];
    setters.push(setter);
    return (v3) => {
      if (setters.length > 1) setters.forEach((set) => set(v3));
      else setters[0](v3);
    };
  };
  internalSetCurrentInstance = registerGlobalSetter(
    `__VUE_INSTANCE_SETTERS__`,
    (v3) => currentInstance = v3
  );
  setInSSRSetupState = registerGlobalSetter(
    `__VUE_SSR_SETTERS__`,
    (v3) => isInSSRComponentSetup = v3
  );
}
const setCurrentInstance = (instance) => {
  const prev = currentInstance;
  internalSetCurrentInstance(instance);
  instance.scope.on();
  return () => {
    instance.scope.off();
    internalSetCurrentInstance(prev);
  };
};
const unsetCurrentInstance = () => {
  currentInstance && currentInstance.scope.off();
  internalSetCurrentInstance(null);
};
function isStatefulComponent(instance) {
  return instance.vnode.shapeFlag & 4;
}
let isInSSRComponentSetup = false;
function setupComponent(instance, isSSR = false, optimized = false) {
  isSSR && setInSSRSetupState(isSSR);
  const { props, children } = instance.vnode;
  const isStateful = isStatefulComponent(instance);
  initProps(instance, props, isStateful, isSSR);
  initSlots(instance, children, optimized || isSSR);
  const setupResult = isStateful ? setupStatefulComponent(instance, isSSR) : void 0;
  isSSR && setInSSRSetupState(false);
  return setupResult;
}
function setupStatefulComponent(instance, isSSR) {
  const Component = instance.type;
  instance.accessCache = /* @__PURE__ */ Object.create(null);
  instance.proxy = new Proxy(instance.ctx, PublicInstanceProxyHandlers);
  const { setup } = Component;
  if (setup) {
    pauseTracking();
    const setupContext = instance.setupContext = setup.length > 1 ? createSetupContext(instance) : null;
    const reset = setCurrentInstance(instance);
    const setupResult = callWithErrorHandling(
      setup,
      instance,
      0,
      [
        instance.props,
        setupContext
      ]
    );
    const isAsyncSetup = isPromise(setupResult);
    resetTracking();
    reset();
    if ((isAsyncSetup || instance.sp) && !isAsyncWrapper(instance)) {
      markAsyncBoundary(instance);
    }
    if (isAsyncSetup) {
      setupResult.then(unsetCurrentInstance, unsetCurrentInstance);
      if (isSSR) {
        return setupResult.then((resolvedResult) => {
          setInSSRSetupState(true);
          try {
            handleSetupResult(instance, resolvedResult, isSSR);
          } finally {
            setInSSRSetupState(false);
          }
        }).catch((e11) => {
          handleError(e11, instance, 0, void 0, true);
          instance.ssrRender = (_2, push) => push("<!---->");
        });
      } else {
        instance.asyncDep = setupResult;
      }
    } else {
      handleSetupResult(instance, setupResult);
    }
  } else {
    finishComponentSetup(instance);
  }
}
function handleSetupResult(instance, setupResult, isSSR) {
  if (isFunction(setupResult)) {
    if (instance.type.__ssrInlineRender) {
      instance.ssrRender = setupResult;
    } else {
      instance.render = setupResult;
    }
  } else if (isObject(setupResult)) {
    instance.setupState = proxyRefs(setupResult);
  } else ;
  finishComponentSetup(instance);
}
function finishComponentSetup(instance, isSSR, skipOptions) {
  const Component = instance.type;
  if (!instance.render) {
    instance.render = Component.render || NOOP;
  }
  {
    const reset = setCurrentInstance(instance);
    pauseTracking();
    try {
      applyOptions(instance);
    } finally {
      resetTracking();
      reset();
    }
  }
}
const rawAttrsKey = /* @__PURE__ */ Symbol();
const attrsProxyHandlers = {
  get(target, key) {
    track(target, "get", "");
    return key === rawAttrsKey ? target : target[key];
  }
};
function createSetupContext(instance) {
  const expose = (exposed) => {
    instance.exposed = exposed || {};
  };
  {
    return {
      attrs: new Proxy(instance.attrs, attrsProxyHandlers),
      slots: instance.slots,
      emit: instance.emit,
      expose
    };
  }
}
function getComponentPublicInstance(instance) {
  if (instance.exposed) {
    return instance.exposeProxy || (instance.exposeProxy = new Proxy(proxyRefs(markRaw(instance.exposed)), {
      get(target, key) {
        if (key in target) {
          return target[key];
        } else if (key in publicPropertiesMap) {
          return publicPropertiesMap[key](instance);
        }
      },
      has(target, key) {
        return key in target || key in publicPropertiesMap;
      }
    }));
  } else {
    return instance.proxy;
  }
}
const classifyRE = /(?:^|[-_])\w/g;
const classify = (str) => str.replace(classifyRE, (c5) => c5.toUpperCase()).replace(/[-_]/g, "");
function getComponentName(Component, includeInferred = true) {
  return isFunction(Component) ? Component.displayName || Component.name : Component.name || includeInferred && Component.__name;
}
function formatComponentName(instance, Component, isRoot = false) {
  let name = getComponentName(Component);
  if (!name && Component.__file) {
    const match = Component.__file.match(/([^/\\]+)\.\w+$/);
    if (match) {
      name = match[1];
    }
  }
  if (!name && instance) {
    const inferFromRegistry = (registry) => {
      for (const key in registry) {
        if (registry[key] === Component) {
          return key;
        }
      }
    };
    name = inferFromRegistry(instance.components) || instance.parent && inferFromRegistry(
      instance.parent.type.components
    ) || inferFromRegistry(instance.appContext.components);
  }
  return name ? classify(name) : isRoot ? `App` : `Anonymous`;
}
function isClassComponent(value) {
  return isFunction(value) && "__vccOpts" in value;
}
const computed = (getterOrOptions, debugOptions) => {
  const c5 = /* @__PURE__ */ computed$1(getterOrOptions, debugOptions, isInSSRComponentSetup);
  return c5;
};
function h$4(type, propsOrChildren, children) {
  try {
    setBlockTracking(-1);
    const l4 = arguments.length;
    if (l4 === 2) {
      if (isObject(propsOrChildren) && !isArray(propsOrChildren)) {
        if (isVNode(propsOrChildren)) {
          return createVNode(type, null, [propsOrChildren]);
        }
        return createVNode(type, propsOrChildren);
      } else {
        return createVNode(type, null, propsOrChildren);
      }
    } else {
      if (l4 > 3) {
        children = Array.prototype.slice.call(arguments, 2);
      } else if (l4 === 3 && isVNode(children)) {
        children = [children];
      }
      return createVNode(type, propsOrChildren, children);
    }
  } finally {
    setBlockTracking(1);
  }
}
const version = "3.5.48";
/**
* @vue/runtime-dom v3.5.48
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let policy = void 0;
const tt$1 = typeof window !== "undefined" && window.trustedTypes;
if (tt$1) {
  try {
    policy = /* @__PURE__ */ tt$1.createPolicy("vue", {
      createHTML: (val) => val
    });
  } catch (e11) {
  }
}
const unsafeToTrustedHTML = policy ? (val) => policy.createHTML(val) : (val) => val;
const svgNS = "http://www.w3.org/2000/svg";
const mathmlNS = "http://www.w3.org/1998/Math/MathML";
const doc = typeof document !== "undefined" ? document : null;
const templateContainer = doc && /* @__PURE__ */ doc.createElement("template");
const nodeOps = {
  insert: (child, parent2, anchor) => {
    parent2.insertBefore(child, anchor || null);
  },
  remove: (child) => {
    const parent2 = child.parentNode;
    if (parent2) {
      parent2.removeChild(child);
    }
  },
  createElement: (tag, namespace, is, props) => {
    const el2 = namespace === "svg" ? doc.createElementNS(svgNS, tag) : namespace === "mathml" ? doc.createElementNS(mathmlNS, tag) : is ? doc.createElement(tag, { is }) : doc.createElement(tag);
    if (tag === "select" && props && props.multiple != null) {
      el2.setAttribute("multiple", props.multiple);
    }
    return el2;
  },
  createText: (text) => doc.createTextNode(text),
  createComment: (text) => doc.createComment(text),
  setText: (node, text) => {
    node.nodeValue = text;
  },
  setElementText: (el2, text) => {
    el2.textContent = text;
  },
  parentNode: (node) => node.parentNode,
  nextSibling: (node) => node.nextSibling,
  querySelector: (selector) => doc.querySelector(selector),
  setScopeId(el2, id) {
    el2.setAttribute(id, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(content, parent2, anchor, namespace, start, end) {
    const before = anchor ? anchor.previousSibling : parent2.lastChild;
    if (start && (start === end || start.nextSibling)) {
      while (true) {
        parent2.insertBefore(start.cloneNode(true), anchor);
        if (start === end || !(start = start.nextSibling)) break;
      }
    } else {
      templateContainer.innerHTML = unsafeToTrustedHTML(
        namespace === "svg" ? `<svg>${content}</svg>` : namespace === "mathml" ? `<math>${content}</math>` : content
      );
      const template = templateContainer.content;
      if (namespace === "svg" || namespace === "mathml") {
        const wrapper = template.firstChild;
        while (wrapper.firstChild) {
          template.appendChild(wrapper.firstChild);
        }
        template.removeChild(wrapper);
      }
      parent2.insertBefore(template, anchor);
    }
    return [
      // first
      before ? before.nextSibling : parent2.firstChild,
      // last
      anchor ? anchor.previousSibling : parent2.lastChild
    ];
  }
};
const vtcKey = /* @__PURE__ */ Symbol("_vtc");
function patchClass(el2, value, isSVG) {
  const transitionClasses = el2[vtcKey];
  if (transitionClasses) {
    value = (value ? [value, ...transitionClasses] : [...transitionClasses]).join(" ");
  }
  if (value == null) {
    el2.removeAttribute("class");
  } else if (isSVG) {
    el2.setAttribute("class", value);
  } else {
    el2.className = value;
  }
}
const vShowOriginalDisplay = /* @__PURE__ */ Symbol("_vod");
const vShowHidden = /* @__PURE__ */ Symbol("_vsh");
const vShow = {
  // used for prop mismatch check during hydration
  name: "show",
  beforeMount(el2, { value }, vnode) {
    el2[vShowOriginalDisplay] = resolveOriginalDisplay(el2, vnode);
    const { transition } = vnode;
    if (transition && value) {
      transition.beforeEnter(el2);
    } else {
      setDisplay(el2, value);
    }
  },
  mounted(el2, { value }, { transition }) {
    if (transition && value) {
      transition.enter(el2);
    }
  },
  updated(el2, { value, oldValue }, { transition }) {
    if (!value === !oldValue) return;
    if (transition) {
      if (value) {
        transition.beforeEnter(el2);
        setDisplay(el2, true);
        transition.enter(el2);
      } else {
        transition.leave(el2, () => {
          setDisplay(el2, false);
        });
      }
    } else {
      setDisplay(el2, value);
    }
  },
  beforeUnmount(el2, { value }) {
    setDisplay(el2, value);
  }
};
function setDisplay(el2, value) {
  el2.style.display = value ? el2[vShowOriginalDisplay] : "none";
  el2[vShowHidden] = !value;
}
let scratch;
function resolveOriginalDisplay(el2, { props }) {
  let display = el2.style.display;
  const style = props && props.style;
  if (display === "none" && style) {
    patchStyle(scratch || (scratch = document.createElement("div")), null, style);
    display = scratch.style.display;
    scratch.style.cssText = "";
  }
  return display === "none" ? "" : display;
}
const CSS_VAR_TEXT = /* @__PURE__ */ Symbol("");
const displayRE = /(?:^|;)\s*display\s*:/;
function patchStyle(el2, prev, next) {
  const style = el2.style;
  const isCssString = isString(next);
  let hasControlledDisplay = false;
  if (next && !isCssString) {
    if (prev) {
      if (!isString(prev)) {
        for (const key in prev) {
          if (next[key] == null) {
            setStyle(style, key, "");
          }
        }
      } else {
        for (const prevStyle of prev.split(";")) {
          const key = prevStyle.slice(0, prevStyle.indexOf(":")).trim();
          if (next[key] == null) {
            setStyle(style, key, "");
          }
        }
      }
    }
    for (const key in next) {
      if (key === "display") {
        hasControlledDisplay = true;
      }
      const value = next[key];
      if (value != null) {
        if (!shouldPreserveTextareaResizeStyle(
          el2,
          key,
          !isString(prev) && prev ? prev[key] : void 0,
          value
        )) {
          setStyle(style, key, value);
        }
      } else {
        setStyle(style, key, "");
      }
    }
  } else {
    if (isCssString) {
      if (prev !== next) {
        const cssVarText = style[CSS_VAR_TEXT];
        if (cssVarText) {
          next += ";" + cssVarText;
        }
        style.cssText = next;
        hasControlledDisplay = displayRE.test(next);
      }
    } else if (prev) {
      el2.removeAttribute("style");
    }
  }
  if (vShowOriginalDisplay in el2) {
    if (!isCssString || prev !== next) {
      el2[vShowOriginalDisplay] = hasControlledDisplay ? style.display : "";
    }
    if (el2[vShowHidden]) {
      style.display = "none";
    }
  }
}
const importantRE = /\s*!important$/;
function setStyle(style, name, val) {
  if (isArray(val)) {
    val.forEach((v3) => setStyle(style, name, v3));
  } else {
    if (val == null) val = "";
    if (name.startsWith("--")) {
      if (importantRE.test(val)) {
        style.setProperty(name, val.replace(importantRE, ""), "important");
      } else {
        style.setProperty(name, val);
      }
    } else {
      const prefixed = autoPrefix(style, name);
      if (importantRE.test(val)) {
        style.setProperty(
          hyphenate(prefixed),
          val.replace(importantRE, ""),
          "important"
        );
      } else {
        style[prefixed] = val;
      }
    }
  }
}
const prefixes = ["Webkit", "Moz", "ms"];
const prefixCache = {};
function autoPrefix(style, rawName) {
  const cached = prefixCache[rawName];
  if (cached) {
    return cached;
  }
  let name = camelize(rawName);
  if (name !== "filter" && name in style) {
    return prefixCache[rawName] = name;
  }
  name = capitalize(name);
  for (let i8 = 0; i8 < prefixes.length; i8++) {
    const prefixed = prefixes[i8] + name;
    if (prefixed in style) {
      return prefixCache[rawName] = prefixed;
    }
  }
  return rawName;
}
function shouldPreserveTextareaResizeStyle(el2, key, prev, next) {
  return el2.tagName === "TEXTAREA" && (key === "width" || key === "height") && isString(next) && prev === next;
}
const xlinkNS = "http://www.w3.org/1999/xlink";
function patchAttr(el2, key, value, isSVG, instance, isBoolean = isSpecialBooleanAttr(key)) {
  if (isSVG && key.startsWith("xlink:")) {
    if (value == null) {
      el2.removeAttributeNS(xlinkNS, key.slice(6, key.length));
    } else {
      el2.setAttributeNS(xlinkNS, key, value);
    }
  } else {
    if (value == null || isBoolean && !includeBooleanAttr(value)) {
      el2.removeAttribute(key);
    } else {
      el2.setAttribute(
        key,
        isBoolean ? "" : isSymbol(value) ? String(value) : value
      );
    }
  }
}
function patchDOMProp(el2, key, value, parentComponent, attrName) {
  if (key === "innerHTML" || key === "textContent") {
    if (value != null) {
      el2[key] = key === "innerHTML" ? unsafeToTrustedHTML(value) : value;
    }
    return;
  }
  const tag = el2.tagName;
  if (key === "value" && tag !== "PROGRESS" && // custom elements may use _value internally
  !tag.includes("-")) {
    const oldValue = tag === "OPTION" ? el2.getAttribute("value") || "" : el2.value;
    const newValue = value == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      el2.type === "checkbox" ? "on" : ""
    ) : String(value);
    if (oldValue !== newValue || !("_value" in el2)) {
      el2.value = newValue;
    }
    if (value == null) {
      el2.removeAttribute(key);
    }
    el2._value = value;
    return;
  }
  let needRemove = false;
  if (value === "" || value == null) {
    const type = typeof el2[key];
    if (type === "boolean") {
      value = includeBooleanAttr(value);
    } else if (value == null && type === "string") {
      value = "";
      needRemove = true;
    } else if (type === "number") {
      value = 0;
      needRemove = true;
    }
  }
  try {
    el2[key] = value;
  } catch (e11) {
  }
  needRemove && el2.removeAttribute(attrName || key);
}
function addEventListener$1(el2, event, handler, options) {
  el2.addEventListener(event, handler, options);
}
function removeEventListener$1(el2, event, handler, options) {
  el2.removeEventListener(event, handler, options);
}
const veiKey = /* @__PURE__ */ Symbol("_vei");
function patchEvent(el2, rawName, prevValue, nextValue, instance = null) {
  const invokers = el2[veiKey] || (el2[veiKey] = {});
  const existingInvoker = invokers[rawName];
  if (nextValue && existingInvoker) {
    existingInvoker.value = nextValue;
  } else {
    const [name, options] = parseName(rawName);
    if (nextValue) {
      const invoker = invokers[rawName] = createInvoker(
        nextValue,
        instance
      );
      addEventListener$1(el2, name, invoker, options);
    } else if (existingInvoker) {
      removeEventListener$1(el2, name, existingInvoker, options);
      invokers[rawName] = void 0;
    }
  }
}
const optionsModifierRE = /(Once|Passive|Capture)$/;
const optionsModifierEventRE = /^on:?(?:Once|Passive|Capture)$/;
function parseName(name) {
  let options;
  let m5;
  while ((m5 = name.match(optionsModifierRE)) && !optionsModifierEventRE.test(name)) {
    if (!options) options = {};
    name = name.slice(0, name.length - m5[1].length);
    options[m5[1].toLowerCase()] = true;
  }
  const event = name[2] === ":" ? name.slice(3) : hyphenate(name.slice(2));
  return [event, options];
}
let cachedNow = 0;
const p$7 = /* @__PURE__ */ Promise.resolve();
const getNow = () => cachedNow || (p$7.then(() => cachedNow = 0), cachedNow = Date.now());
function createInvoker(initialValue, instance) {
  const invoker = (e11) => {
    if (!e11._vts) {
      e11._vts = Date.now();
    } else if (e11._vts <= invoker.attached) {
      return;
    }
    const value = invoker.value;
    if (isArray(value)) {
      const originalStop = e11.stopImmediatePropagation;
      e11.stopImmediatePropagation = () => {
        originalStop.call(e11);
        e11._stopped = true;
      };
      const handlers = value.slice();
      const args = [e11];
      for (let i8 = 0; i8 < handlers.length; i8++) {
        if (e11._stopped) {
          break;
        }
        const handler = handlers[i8];
        if (handler) {
          callWithAsyncErrorHandling(
            handler,
            instance,
            5,
            args
          );
        }
      }
    } else {
      callWithAsyncErrorHandling(
        value,
        instance,
        5,
        [e11]
      );
    }
  };
  invoker.value = initialValue;
  invoker.attached = getNow();
  return invoker;
}
const isNativeOn = (key) => key.charCodeAt(0) === 111 && key.charCodeAt(1) === 110 && // lowercase letter
key.charCodeAt(2) > 96 && key.charCodeAt(2) < 123;
const patchProp = (el2, key, prevValue, nextValue, namespace, parentComponent) => {
  const isSVG = namespace === "svg";
  if (key === "class") {
    patchClass(el2, nextValue, isSVG);
  } else if (key === "style") {
    patchStyle(el2, prevValue, nextValue);
  } else if (isOn(key)) {
    if (!isModelListener(key)) {
      patchEvent(el2, key, prevValue, nextValue, parentComponent);
    }
  } else if (key[0] === "." ? (key = key.slice(1), true) : key[0] === "^" ? (key = key.slice(1), false) : shouldSetAsProp(el2, key, nextValue, isSVG)) {
    patchDOMProp(el2, key, nextValue);
    if (!el2.tagName.includes("-") && (key === "value" || key === "checked" || key === "selected")) {
      patchAttr(el2, key, nextValue, isSVG, parentComponent, key !== "value");
    }
  } else if (
    // #11081 force set props for possible async custom element
    el2._isVueCE && // #12408 check if it's declared prop or it's async custom element
    (shouldSetAsPropForVueCE(el2, key) || // @ts-expect-error _def is private
    el2._def.__asyncLoader && (/[A-Z]/.test(key) || !isString(nextValue)))
  ) {
    patchDOMProp(el2, camelize(key), nextValue, parentComponent, key);
  } else {
    if (key === "true-value") {
      el2._trueValue = nextValue;
    } else if (key === "false-value") {
      el2._falseValue = nextValue;
    }
    patchAttr(el2, key, nextValue, isSVG);
  }
};
function shouldSetAsProp(el2, key, value, isSVG) {
  if (isSVG) {
    if (key === "innerHTML" || key === "textContent") {
      return true;
    }
    if (key in el2 && isNativeOn(key) && isFunction(value)) {
      return true;
    }
    return false;
  }
  if (key === "spellcheck" || key === "draggable" || key === "translate" || key === "autocorrect") {
    return false;
  }
  if (key === "sandbox" && el2.tagName === "IFRAME") {
    return false;
  }
  if (key === "form") {
    return false;
  }
  if (key === "list" && el2.tagName === "INPUT") {
    return false;
  }
  if (key === "type" && el2.tagName === "TEXTAREA") {
    return false;
  }
  if (key === "width" || key === "height") {
    const tag = el2.tagName;
    if (tag === "IMG" || tag === "VIDEO" || tag === "CANVAS" || tag === "SOURCE") {
      return false;
    }
  }
  if (isNativeOn(key) && isString(value)) {
    return false;
  }
  return key in el2;
}
function shouldSetAsPropForVueCE(el2, key) {
  const props = (
    // @ts-expect-error _def is private
    el2._def.props
  );
  if (!props) {
    return false;
  }
  const camelKey = camelize(key);
  return Array.isArray(props) ? props.some((prop) => camelize(prop) === camelKey) : Object.keys(props).some((prop) => camelize(prop) === camelKey);
}
const systemModifiers = ["ctrl", "shift", "alt", "meta"];
const modifierGuards = {
  stop: (e11) => e11.stopPropagation(),
  prevent: (e11) => e11.preventDefault(),
  self: (e11) => e11.target !== e11.currentTarget,
  ctrl: (e11) => !e11.ctrlKey,
  shift: (e11) => !e11.shiftKey,
  alt: (e11) => !e11.altKey,
  meta: (e11) => !e11.metaKey,
  left: (e11) => "button" in e11 && e11.button !== 0,
  middle: (e11) => "button" in e11 && e11.button !== 1,
  right: (e11) => "button" in e11 && e11.button !== 2,
  exact: (e11, modifiers) => systemModifiers.some((m5) => e11[`${m5}Key`] && !modifiers.includes(m5))
};
const withModifiers = (fn2, modifiers) => {
  if (!fn2) return fn2;
  const cache = fn2._withMods || (fn2._withMods = {});
  const cacheKey = modifiers.join(".");
  return cache[cacheKey] || (cache[cacheKey] = ((event, ...args) => {
    for (let i8 = 0; i8 < modifiers.length; i8++) {
      const guard = modifierGuards[modifiers[i8]];
      if (guard && guard(event, modifiers)) return;
    }
    return fn2(event, ...args);
  }));
};
const keyNames = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
};
const withKeys = (fn2, modifiers) => {
  const cache = fn2._withKeys || (fn2._withKeys = {});
  const cacheKey = modifiers.join(".");
  const cached = cache[cacheKey];
  if (cached) return cached;
  const hasButtonModifier = modifiers.some((m5) => m5 === "left" || m5 === "right");
  return cache[cacheKey] = ((event) => {
    if (!("key" in event)) {
      if (hasButtonModifier) {
        return fn2(event);
      }
      return;
    }
    const eventKey = hyphenate(event.key);
    if (modifiers.some(
      (k4) => k4 === eventKey || keyNames[k4] === eventKey
    )) {
      return fn2(event);
    }
  });
};
const rendererOptions = /* @__PURE__ */ extend({ patchProp }, nodeOps);
let renderer;
function ensureRenderer() {
  return renderer || (renderer = createRenderer(rendererOptions));
}
const createApp = ((...args) => {
  const app2 = ensureRenderer().createApp(...args);
  const { mount } = app2;
  app2.mount = (containerOrSelector) => {
    const container = normalizeContainer(containerOrSelector);
    if (!container) return;
    const component = app2._component;
    if (!isFunction(component) && !component.render && !component.template) {
      component.template = container.innerHTML;
    }
    if (container.nodeType === 1) {
      container.textContent = "";
    }
    const proxy = mount(container, false, resolveRootNamespace(container));
    if (container instanceof Element) {
      container.removeAttribute("v-cloak");
      container.setAttribute("data-v-app", "");
    }
    return proxy;
  };
  return app2;
});
function resolveRootNamespace(container) {
  if (container instanceof SVGElement) {
    return "svg";
  }
  if (typeof MathMLElement === "function" && container instanceof MathMLElement) {
    return "mathml";
  }
}
function normalizeContainer(container) {
  if (isString(container)) {
    const res = document.querySelector(container);
    return res;
  }
  return container;
}
var n$d = /* @__PURE__ */ JSON.parse('[{"country":"US","countryAlternative":["EN"],"language":"en","languageAlternative":["us"],"firstDay":"Su","zone":"America/New_York","phoneCode":"1","phoneMask":"+1-***-***-****","unit":{"millimeter":"inch","centimeter":"inch","meter":"foot","kilometer":"mile","square-meter":"square-foot","hectare":"acre","gram":"ounce","kilogram":"pound","tonne":"ton","milliliter":"fluid-ounce","liter":"gallon","celsius":"fahrenheit","kilometer-per-hour":"mile-per-hour"}},{"country":"AD","language":"ca","firstDay":"Mo","zone":"Europe/Andorra","phoneCode":"376","phoneMask":"+376-***-***"},{"country":"AL","language":"sq","firstDay":"Mo","zone":"Europe/Tirane","phoneCode":"355","phoneWithin":"0","phoneMask":["+355-**-***-***","+355-***-***-***"]},{"country":"AM","language":"hy","firstDay":"Mo","zone":"Asia/Yerevan","phoneCode":"374","phoneWithin":"0","phoneMask":"+374-**-***-***"},{"country":"AZ","language":"az","firstDay":"Mo","zone":"Asia/Baku","phoneCode":"994","phoneWithin":"0","phoneMask":"+994-**-***-**-**"},{"country":"BA","language":"bs","firstDay":"Mo","zone":"Europe/Sarajevo","phoneCode":"387","phoneWithin":"0","phoneMask":["+387-**-***-***","+387-**-***-****"]},{"country":"BD","language":"bn","firstDay":"Su","zone":"Asia/Dhaka","phoneCode":"880","phoneWithin":"0","phoneMask":["+880-**-***-***","+880-**-***-****","+880-**-****-****"]},{"country":"BG","language":"bg","firstDay":"Mo","zone":"Europe/Sofia","phoneCode":"359","phoneWithin":"0","phoneMask":["+359-**-***-***","+359-***-***-***"]},{"country":"BT","language":"dz","firstDay":"Su","zone":"Asia/Thimphu","phoneCode":"975","phoneMask":["+975-*-***-***","+975-**-***-***"]},{"country":"BY","countryAlternative":["BY_BY"],"language":"be","firstDay":"Mo","zone":"Europe/Minsk","phoneCode":"375","phoneWithin":"8","phoneMask":"+375-**-***-**-**","nameFormat":"lsf"},{"country":"CN","language":"zh","firstDay":"Mo","zone":"Asia/Shanghai","phoneCode":"86","phoneWithin":"0","phoneMask":["+86-***-****-***","+86-***-****-****","+86-**-*****-*****"],"nameFormat":"lf"},{"country":"CZ","language":"cs","languageAlternative":["cz"],"firstDay":"Mo","zone":"Europe/Prague","phoneCode":"420","phoneMask":"+420-***-***-***"},{"country":"DE","language":"de","firstDay":"Mo","zone":"Europe/Berlin","phoneCode":"49","phoneWithin":"0","phoneMask":["+49-***-***","+49-***-****","+49-**-***-***","+49-***-***-***","+49-***-***-****","+49-****-***-****","+49-****-***-*****"]},{"country":"DK","language":"da","firstDay":"Mo","zone":"Europe/Copenhagen","phoneCode":"45","phoneMask":"+45-**-**-**-**"},{"country":"EE","language":"et","firstDay":"Mo","zone":"Europe/Tallinn","phoneCode":"372","phoneMask":["+372-***-****","+372-****-****"]},{"country":"ER","language":"ti","languageAlternative":["aa"],"firstDay":"Mo","zone":"Africa/Asmara","phoneCode":"291","phoneWithin":"0","phoneMask":"+291-*-***-***"},{"country":"ES","countryAlternative":["IC"],"language":"es","firstDay":"Mo","zone":"Europe/Madrid","phoneCode":"34","phoneMask":"+34-***-***-***"},{"country":"ET","language":"am","firstDay":"Su","zone":"Africa/Addis_Ababa","phoneCode":"251","phoneWithin":"0","phoneMask":"+251-**-***-****"},{"country":"FI","language":"fi","firstDay":"Mo","zone":"Europe/Helsinki","phoneCode":"358","phoneWithin":"0","phoneMask":["+358-**-***-**","+358-**-***-***","+358-***-***-**-*","+358-***-***-**-**"]},{"country":"FO","language":"fo","firstDay":"Mo","zone":"Atlantic/Faroe","phoneCode":"298","phoneMask":"+298-***-***"},{"country":"FR","language":"fr","firstDay":"Mo","zone":"Europe/Paris","phoneCode":"33","phoneWithin":"0","phoneMask":"+33-***-***-***"},{"country":"GB","countryAlternative":["UK"],"language":"en","firstDay":"Mo","zone":"Europe/London","phoneCode":"44","phoneWithin":"0","phoneMask":"+44-**-****-****","unit":{"kilometer":"mile","kilometer-per-hour":"mile-per-hour"}},{"country":"GE","language":"ka","firstDay":"Mo","zone":"Asia/Tbilisi","phoneCode":"995","phoneWithin":"0","phoneMask":"+995-***-***-***"},{"country":"GL","language":"kl","firstDay":"Mo","zone":"America/Nuuk","phoneCode":"299","phoneMask":"+299-**-**-**"},{"country":"GR","language":"el","firstDay":"Mo","zone":"Europe/Athens","phoneCode":"30","phoneMask":"+30-***-***-****"},{"country":"HR","language":"hr","firstDay":"Mo","zone":"Europe/Zagreb","phoneCode":"385","phoneWithin":"0","phoneMask":["+385-**-***-***","+385-**-***-****"]},{"country":"HT","language":"ht","firstDay":"Mo","zone":"America/Port-au-Prince","phoneCode":"509","phoneMask":"+509-**-**-****"},{"country":"HU","language":"hu","firstDay":"Mo","zone":"Europe/Budapest","phoneCode":"36","phoneWithin":"06","phoneMask":["+36-*-***-****","+36-***-***-***"],"nameFormat":"lf"},{"country":"ID","language":"id","languageAlternative":["in"],"firstDay":"Su","zone":"Asia/Jakarta","phoneCode":"62","phoneWithin":"0","phoneMask":["+62-**-***-**","+62-**-***-***","+62-**-***-****","+62-***-***-****","+62-***-****-****","+62-***-****-*****"]},{"country":"IL","language":"he","languageAlternative":["il","iw"],"firstDay":"Su","zone":"Asia/Jerusalem","phoneCode":"972","phoneWithin":"0","phoneMask":["+972-*-***-****","+972-**-***-****"]},{"country":"IN","language":"hi","firstDay":"Su","zone":"Asia/Kolkata","phoneCode":"91","phoneWithin":"0","phoneMask":"+91-****-***-***"},{"country":"IR","language":"fa","firstDay":"Sa","zone":"Asia/Tehran","phoneCode":"98","phoneWithin":"0","phoneMask":"+98-***-***-****"},{"country":"IS","language":"is","firstDay":"Mo","zone":"Atlantic/Reykjavik","phoneCode":"354","phoneMask":"+354-***-****"},{"country":"IT","language":"it","firstDay":"Mo","zone":"Europe/Rome","phoneCode":"39","phoneMask":["+39-**-***-***","+39-***-***-***","+39-***-****-***","+39-***-****-****"]},{"country":"JP","language":"ja","firstDay":"Su","zone":"Asia/Tokyo","phoneCode":"81","phoneWithin":"0","phoneMask":["+81-***-***-***","+81-**-****-****"],"nameFormat":"lf"},{"country":"KG","language":"ky","firstDay":"Mo","zone":"Asia/Bishkek","phoneCode":"996","phoneWithin":"0","phoneMask":"+996-***-***-***"},{"country":"KH","language":"km","firstDay":"Su","zone":"Asia/Phnom_Penh","phoneCode":"855","phoneWithin":"0","phoneMask":["+855-**-***-***","+855-**-***-****"],"nameFormat":"lf"},{"country":"KR","language":"ko","firstDay":"Su","zone":"Asia/Seoul","phoneCode":"82","phoneWithin":"0","phoneMask":["+82-*-***-****","+82-**-***-****","+82-**-****-****"],"nameFormat":"lf"},{"country":"KP","language":"ko","firstDay":"Mo","zone":"Asia/Pyongyang","phoneCode":"850","phoneWithin":"0","phoneMask":["+850-***-***","+850-**-***-***","+850-***-****-***"],"nameFormat":"lf"},{"country":"KZ","language":"kk","firstDay":"Mo","zone":"Asia/Almaty","phoneCode":"7","phoneWithin":"8","phoneWithinSkip":true,"phoneMask":["+7-6-**-***-**-**","+7-7-**-***-**-**"],"nameFormat":"lsf"},{"country":"LA","language":"lo","firstDay":"Su","zone":"Asia/Vientiane","phoneCode":"856","phoneWithin":"0","phoneMask":["+856-**-***-***","+856-**-***-****","+856-**-**-***-***"]},{"country":"LK","language":"si","firstDay":"Mo","zone":"Asia/Colombo","phoneCode":"94","phoneWithin":"0","phoneMask":"+94-**-***-****"},{"country":"LT","language":"lt","firstDay":"Mo","zone":"Europe/Vilnius","phoneCode":"370","phoneWithin":"0","phoneMask":"+370-***-**-***"},{"country":"LU","language":"lb","firstDay":"Mo","zone":"Europe/Luxembourg","phoneCode":"352","phoneMask":["+352-**-**-**","+352-***-****","+352-**-***-***","+352-***-***-***","+352-***-***-****","+352-***-****-****"]},{"country":"LV","language":"lv","firstDay":"Mo","zone":"Europe/Riga","phoneCode":"371","phoneMask":"+371-**-***-***"},{"country":"MH","language":"mh","firstDay":"Su","zone":"Pacific/Majuro","phoneCode":"692","phoneMask":"+692-***-****"},{"country":"MK","language":"mk","firstDay":"Mo","zone":"Europe/Skopje","phoneCode":"389","phoneWithin":"0","phoneMask":"+389-**-***-***"},{"country":"MM","language":"my","firstDay":"Su","zone":"Asia/Yangon","phoneCode":"95","phoneWithin":"0","phoneMask":["+95-***-***","+95-*-***-***","+95-**-***-***","+95-*-****-****","+95-*-***-***-***"],"unit":{"millimeter":"inch","centimeter":"inch","meter":"foot","kilometer":"mile","square-meter":"square-foot","hectare":"acre","gram":"ounce","kilogram":"pound","tonne":"ton","milliliter":"fluid-ounce","liter":"gallon","kilometer-per-hour":"mile-per-hour"}},{"country":"MN","language":"mn","firstDay":"Mo","zone":"Asia/Ulaanbaatar","phoneCode":"976","phoneWithin":"0","phoneMask":"+976-**-**-****","nameFormat":"lf"},{"country":"MT","language":"mt","firstDay":"Su","zone":"Europe/Malta","phoneCode":"356","phoneMask":"+356-****-****"},{"country":"MV","language":"dv","firstDay":"Su","zone":"Indian/Maldives","phoneCode":"960","phoneMask":"+960-***-****"},{"country":"MW","language":"ny","firstDay":"Mo","zone":"Africa/Blantyre","phoneCode":"265","phoneWithin":"0","phoneMask":["+265-*-***-***","+265-*-****-****"]},{"country":"MY","language":"ms","firstDay":"Mo","zone":"Asia/Kuala_Lumpur","phoneCode":"60","phoneWithin":"0","phoneMask":["+60-*-***-****","+60-**-***-****","+60-**-****-****"]},{"country":"NL","language":"nl","firstDay":"Mo","zone":"Europe/Amsterdam","phoneCode":"31","phoneWithin":"0","phoneMask":"+31-**-***-****"},{"country":"NO","language":"no","languageAlternative":["nb","nn"],"firstDay":"Mo","zone":"Europe/Oslo","phoneCode":"47","phoneMask":"+47-***-**-***"},{"country":"NP","language":"ne","firstDay":"Su","zone":"Asia/Kathmandu","phoneCode":"977","phoneWithin":"0","phoneMask":["+977-**-***-***","+977-***-***-****"]},{"country":"NR","language":"na","firstDay":"Mo","zone":"Pacific/Nauru","phoneCode":"674","phoneWithin":"0","phoneMask":"+674-***-****"},{"country":"PH","language":"tl","languageAlternative":["fil"],"firstDay":"Su","zone":"Asia/Manila","phoneCode":"63","phoneWithin":"0","phoneMask":["+63-**-***-***","+63-*-****-****","+63-***-***-****"]},{"country":"PK","language":"ur","firstDay":"Su","zone":"Asia/Karachi","phoneCode":"92","phoneWithin":"0","phoneMask":"+92-***-***-****"},{"country":"PL","language":"pl","firstDay":"Mo","zone":"Europe/Warsaw","phoneCode":"48","phoneMask":"+48-***-***-***"},{"country":"PT","language":"pt","firstDay":"Su","zone":"Europe/Lisbon","phoneCode":"351","phoneMask":"+351-**-***-****"},{"country":"RO","language":"ro","firstDay":"Mo","zone":"Europe/Bucharest","phoneCode":"40","phoneWithin":"0","phoneMask":"+40-**-***-****"},{"country":"RS","language":"sr","firstDay":"Mo","zone":"Europe/Belgrade","phoneCode":"381","phoneWithin":"0","phoneMask":["+381-**-***-***","+381-**-***-****"]},{"country":"RU","language":"ru","firstDay":"Mo","zone":"Europe/Moscow","phoneCode":"7","phoneWithin":"8","phoneMask":"+7-***-***-**-**","nameFormat":"lsf"},{"country":"RW","language":"rw","firstDay":"Mo","zone":"Africa/Kigali","phoneCode":"250","phoneWithin":"0","phoneMask":"+250-***-***-***"},{"country":"SA","language":"ar","firstDay":"Su","zone":"Asia/Riyadh","phoneCode":"966","phoneWithin":"0","phoneMask":["+966-*-***-****","+966-**-***-****"]},{"country":"SE","language":"sv","firstDay":"Mo","zone":"Europe/Stockholm","phoneCode":"46","phoneWithin":"0","phoneMask":["+46-**-***-**","+46-*-***-****","+46-**-***-****","+46-**-****-****"]},{"country":"SI","language":"sl","firstDay":"Mo","zone":"Europe/Ljubljana","phoneCode":"386","phoneWithin":"0","phoneMask":"+386-**-***-***"},{"country":"SK","language":"sk","firstDay":"Mo","zone":"Europe/Bratislava","phoneCode":"421","phoneWithin":"0","phoneMask":"+421-***-***-***"},{"country":"SO","language":"so","firstDay":"Mo","zone":"Africa/Mogadishu","phoneCode":"252","phoneWithin":"0","phoneMask":["+252-*-***-***","+252-**-***-***","+252-**-***-****"]},{"country":"TH","language":"th","firstDay":"Su","zone":"Asia/Bangkok","phoneCode":"66","phoneWithin":"0","phoneMask":["+66-*-***-****","+66-**-***-****"]},{"country":"TJ","language":"tg","firstDay":"Mo","zone":"Asia/Dushanbe","phoneCode":"992","phoneWithin":"8","phoneMask":"+992-**-***-****"},{"country":"TM","language":"tk","firstDay":"Mo","zone":"Asia/Ashgabat","phoneCode":"993","phoneWithin":"8","phoneMask":"+993-*-***-****"},{"country":"TO","language":"to","firstDay":"Mo","zone":"Pacific/Tongatapu","phoneCode":"676","phoneMask":["+676-*****","+676-***-****"]},{"country":"TR","language":"tr","firstDay":"Mo","zone":"Europe/Istanbul","phoneCode":"90","phoneWithin":"0","phoneMask":"+90-***-***-****"},{"country":"TZ","language":"sw","firstDay":"Mo","zone":"Africa/Dar_es_Salaam","phoneCode":"255","phoneWithin":"0","phoneMask":"+255-**-***-****"},{"country":"UA","language":"uk","languageAlternative":["ua"],"firstDay":"Mo","zone":"Europe/Kyiv","phoneCode":"380","phoneWithin":"0","phoneMask":"+380-**-***-**-**","nameFormat":"lsf"},{"country":"UZ","language":"uz","firstDay":"Mo","zone":"Asia/Tashkent","phoneCode":"998","phoneMask":"+998-**-***-****"},{"country":"VA","language":"it","languageAlternative":["la"],"firstDay":"Mo","zone":"Europe/Vatican","phoneCode":"379","phoneMask":["+379-*****","+39-06-698-*****"]},{"country":"VN","language":"vi","firstDay":"Mo","zone":"Asia/Ho_Chi_Minh","phoneCode":"84","phoneWithin":"0","phoneMask":["+84-**-****-***","+84-***-****-***"],"nameFormat":"lsf"},{"country":"VU","language":"bi","firstDay":"Mo","zone":"Pacific/Efate","phoneCode":"678","phoneMask":["+678-*****","+678-**-*****"]},{"country":"WS","language":"sm","firstDay":"Su","zone":"Pacific/Apia","phoneCode":"685","phoneMask":["+685-*****","+685-**-****","+685-**-*****"]},{"country":"ZA","language":"en","languageAlternative":["zu","af","xh"],"firstDay":"Su","zone":"Africa/Johannesburg","phoneCode":"27","phoneWithin":"0","phoneMask":"+27-**-***-****"},{"country":"AE","language":"ar","firstDay":"Mo","zone":"Asia/Dubai","phoneCode":"971","phoneWithin":"0","phoneMask":["+971-*-***-****","+971-**-***-****"]},{"country":"AF","language":"fa","firstDay":"Sa","zone":"Asia/Kabul","phoneCode":"93","phoneWithin":"0","phoneMask":"+93-**-***-****"},{"country":"AG","language":"en","firstDay":"Su","zone":"America/Antigua","phoneCode":"1-268","phoneMask":"+1-268-***-****"},{"country":"AI","language":"en","firstDay":"Mo","zone":"America/Anguilla","phoneCode":"1-264","phoneMask":"+1-264-***-****"},{"country":"AO","language":"pt","firstDay":"Mo","zone":"Africa/Luanda","phoneCode":"244","phoneMask":"+244-***-***-***"},{"country":"AQ","language":"en","firstDay":"Mo","zone":"Antarctica/Troll","phoneCode":"672","phoneMask":"+672-*-**-***"},{"country":"AR","language":"es","firstDay":"Mo","zone":"America/Argentina/Buenos_Aires","phoneCode":"54","phoneWithin":"0","phoneMask":"+54-***-***-****"},{"country":"AS","language":"en","firstDay":"Su","zone":"Pacific/Pago_Pago","phoneCode":"1-684","phoneMask":"+1-684-***-****"},{"country":"AT","language":"de","firstDay":"Mo","zone":"Europe/Vienna","phoneCode":"43","phoneWithin":"0","phoneMask":["+43-***-***","+43-***-****","+43-**-***-***","+43-***-***-***","+43-***-***-****","+43-***-***-*****","+43-****-***-*****","+43-****-****-*****"]},{"country":"AU","language":"en","firstDay":"Mo","zone":"Australia/Sydney","phoneCode":"61","phoneWithin":"0","phoneMask":"+61-*-****-****"},{"country":"AW","language":"nl","firstDay":"Mo","zone":"America/Aruba","phoneCode":"297","phoneMask":"+297-***-****"},{"country":"AX","language":"sv","firstDay":"Mo","zone":"Europe/Mariehamn","phoneCode":"358-18","phoneWithin":"0","phoneWithinSkip":true,"phoneMask":["+358-18-*****","+358-18-******"]},{"country":"BB","language":"en","firstDay":"Mo","zone":"America/Barbados","phoneCode":"1-246","phoneMask":"+1-246-***-****"},{"country":"BE","language":"nl","firstDay":"Mo","zone":"Europe/Brussels","phoneCode":"32","phoneWithin":"0","phoneMask":["+32-*-***-**-**","+32-***-***-***"]},{"country":"BF","language":"fr","firstDay":"Mo","zone":"Africa/Ouagadougou","phoneCode":"226","phoneMask":"+226-**-**-****"},{"country":"BH","language":"ar","firstDay":"Sa","zone":"Asia/Bahrain","phoneCode":"973","phoneMask":"+973-****-****"},{"country":"BI","language":"fr","firstDay":"Mo","zone":"Africa/Bujumbura","phoneCode":"257","phoneMask":"+257-**-**-****"},{"country":"BJ","language":"fr","firstDay":"Mo","zone":"Africa/Porto-Novo","phoneCode":"229","phoneMask":["+229-**-**-****","+229-**-**-**-**-**"]},{"country":"GP","language":"fr","firstDay":"Mo","zone":"America/Guadeloupe","phoneCode":"590","phoneWithin":"0","phoneMask":"+590-***-**-**-**"},{"country":"BL","language":"fr","firstDay":"Mo","zone":"America/St_Barthelemy","phoneCode":"590","phoneWithin":"0","phoneMask":"+590-***-**-**-**"},{"country":"BM","language":"en","firstDay":"Mo","zone":"Atlantic/Bermuda","phoneCode":"1-441","phoneMask":"+1-441-***-****"},{"country":"BN","language":"ms","firstDay":"Mo","zone":"Asia/Brunei","phoneCode":"673","phoneMask":"+673-***-****"},{"country":"BO","language":"es","firstDay":"Mo","zone":"America/La_Paz","phoneCode":"591","phoneWithin":"0","phoneMask":"+591-*-***-****"},{"country":"BQ","language":"nl","firstDay":"Mo","zone":"America/Kralendijk","phoneCode":"599-7","phoneWithin":"0","phoneWithinSkip":true,"phoneMask":["+599-3-***-****","+599-4-***-****","+599-7-***-****"]},{"country":"BR","language":"pt","firstDay":"Su","zone":"America/Sao_Paulo","phoneCode":"55","phoneWithin":"0","phoneMask":["+55-**-****-****","+55-**-*****-****"]},{"country":"BS","language":"en","firstDay":"Su","zone":"America/Nassau","phoneCode":"1-242","phoneMask":"+1-242-***-****"},{"country":"BV","language":"no","firstDay":"Mo","zone":"Europe/Oslo","phoneCode":"47","phoneMask":"+47-***-**-***"},{"country":"BW","language":"en","firstDay":"Su","zone":"Africa/Gaborone","phoneCode":"267","phoneMask":["+267-***-****","+267-**-***-***"]},{"country":"BZ","language":"en","firstDay":"Su","zone":"America/Belize","phoneCode":"501","phoneWithin":"0","phoneMask":"+501-***-****"},{"country":"CA","language":"en","firstDay":"Su","zone":"America/Toronto","phoneCode":"1","phoneMask":["+1-204-***-****","+1-226-***-****","+1-236-***-****","+1-249-***-****","+1-250-***-****","+1-257-***-****","+1-263-***-****","+1-289-***-****","+1-306-***-****","+1-343-***-****","+1-354-***-****","+1-365-***-****","+1-367-***-****","+1-368-***-****","+1-382-***-****","+1-403-***-****","+1-416-***-****","+1-418-***-****","+1-428-***-****","+1-431-***-****","+1-437-***-****","+1-438-***-****","+1-450-***-****","+1-468-***-****","+1-474-***-****","+1-506-***-****","+1-514-***-****","+1-519-***-****","+1-548-***-****","+1-579-***-****","+1-581-***-****","+1-584-***-****","+1-587-***-****","+1-604-***-****","+1-613-***-****","+1-622-***-****","+1-639-***-****","+1-647-***-****","+1-672-***-****","+1-683-***-****","+1-705-***-****","+1-709-***-****","+1-742-***-****","+1-753-***-****","+1-778-***-****","+1-780-***-****","+1-782-***-****","+1-807-***-****","+1-819-***-****","+1-825-***-****","+1-867-***-****","+1-873-***-****","+1-879-***-****","+1-902-***-****","+1-905-***-****","+1-942-***-****"]},{"country":"CC","language":"en","firstDay":"Mo","zone":"Indian/Cocos","phoneCode":"61","phoneWithin":"0","phoneMask":"+61-*-****-****"},{"country":"CD","language":"fr","firstDay":"Mo","zone":"Africa/Kinshasa","phoneCode":"243","phoneWithin":"0","phoneMask":"+243-***-***-***"},{"country":"CF","language":"fr","firstDay":"Mo","zone":"Africa/Bangui","phoneCode":"236","phoneMask":"+236-**-**-****"},{"country":"CG","language":"fr","firstDay":"Mo","zone":"Africa/Brazzaville","phoneCode":"242","phoneMask":"+242-**-***-****"},{"country":"CH","language":"de","firstDay":"Mo","zone":"Europe/Zurich","phoneCode":"41","phoneWithin":"0","phoneMask":"+41-**-***-****"},{"country":"CI","language":"fr","firstDay":"Mo","zone":"Africa/Abidjan","phoneCode":"225","phoneMask":"+225-**-**-**-****"},{"country":"CK","language":"en","firstDay":"Mo","zone":"Pacific/Rarotonga","phoneCode":"682","phoneMask":"+682-**-***"},{"country":"CL","language":"es","firstDay":"Mo","zone":"America/Santiago","phoneCode":"56","phoneMask":"+56-*-****-****"},{"country":"CM","language":"fr","firstDay":"Mo","zone":"Africa/Douala","phoneCode":"237","phoneMask":"+237-***-***-***"},{"country":"CO","language":"es","firstDay":"Su","zone":"America/Bogota","phoneCode":"57","phoneMask":"+57-***-***-****"},{"country":"CR","language":"es","firstDay":"Mo","zone":"America/Costa_Rica","phoneCode":"506","phoneMask":"+506-****-****"},{"country":"CU","language":"es","firstDay":"Mo","zone":"America/Havana","phoneCode":"53","phoneWithin":"0","phoneMask":"+53-*-***-****"},{"country":"CV","language":"pt","firstDay":"Mo","zone":"Atlantic/Cape_Verde","phoneCode":"238","phoneMask":"+238-***-**-**"},{"country":"CW","countryAlternative":["AN"],"language":"nl","firstDay":"Mo","zone":"America/Curacao","phoneCode":"599","phoneWithin":"0","phoneMask":["+599-***-****","+599-*-***-****"]},{"country":"CX","language":"en","firstDay":"Mo","zone":"Indian/Christmas","phoneCode":"61","phoneWithin":"0","phoneMask":"+61-*-****-****"},{"country":"CY","language":"el","firstDay":"Mo","zone":"Asia/Nicosia","phoneCode":"357","phoneMask":"+357-**-***-***"},{"country":"DJ","language":"fr","firstDay":"Sa","zone":"Africa/Djibouti","phoneCode":"253","phoneMask":"+253-**-**-**-**"},{"country":"DM","language":"en","firstDay":"Su","zone":"America/Dominica","phoneCode":"1-767","phoneMask":"+1-767-***-****"},{"country":"DO","language":"es","firstDay":"Su","zone":"America/Santo_Domingo","phoneCode":"1-809","phoneMask":["+1-809-***-****","+1-829-***-****","+1-849-***-****"]},{"country":"DZ","language":"ar","firstDay":"Sa","zone":"Africa/Algiers","phoneCode":"213","phoneWithin":"0","phoneMask":["+213-**-***-***","+213-**-***-****"]},{"country":"EC","language":"es","firstDay":"Mo","zone":"America/Guayaquil","phoneCode":"593","phoneWithin":"0","phoneMask":["+593-*-***-****","+593-**-***-****"]},{"country":"EG","language":"ar","firstDay":"Sa","zone":"Africa/Cairo","phoneCode":"20","phoneWithin":"0","phoneMask":["+20-*-****-****","+20-***-***-****"]},{"country":"MA","language":"ar","firstDay":"Mo","zone":"Africa/Casablanca","phoneCode":"212","phoneWithin":"0","phoneMask":"+212-**-****-***"},{"country":"EH","language":"ar","firstDay":"Mo","zone":"Africa/El_Aaiun","phoneCode":"212","phoneWithin":"0","phoneMask":"+212-**-****-***"},{"country":"FJ","language":"en","firstDay":"Mo","zone":"Pacific/Fiji","phoneCode":"679","phoneMask":"+679-**-*****"},{"country":"FK","language":"en","firstDay":"Mo","zone":"Atlantic/Stanley","phoneCode":"500","phoneMask":"+500-*****"},{"country":"FM","language":"en","firstDay":"Mo","zone":"Pacific/Pohnpei","phoneCode":"691","phoneMask":"+691-***-****"},{"country":"GA","language":"fr","firstDay":"Mo","zone":"Africa/Libreville","phoneCode":"241","phoneWithin":"0","phoneMask":["+241-*-**-**-**","+241-**-**-**-**"]},{"country":"GD","language":"en","firstDay":"Mo","zone":"America/Grenada","phoneCode":"1-473","phoneMask":"+1-473-***-****"},{"country":"GF","language":"fr","firstDay":"Mo","zone":"America/Cayenne","phoneCode":"594","phoneWithin":"0","phoneMask":"+594-*****-****"},{"country":"GG","language":"en","firstDay":"Mo","zone":"Europe/Guernsey","phoneCode":"44-1481","phoneWithin":"0","phoneWithinSkip":true,"phoneMask":["+44-1481-******","+44-7781-******","+44-7839-******","+44-7911-******"]},{"country":"GH","language":"en","firstDay":"Mo","zone":"Africa/Accra","phoneCode":"233","phoneWithin":"0","phoneMask":"+233-***-***-***"},{"country":"GI","language":"en","firstDay":"Mo","zone":"Europe/Gibraltar","phoneCode":"350","phoneMask":"+350-***-*****"},{"country":"GM","language":"en","firstDay":"Mo","zone":"Africa/Banjul","phoneCode":"220","phoneMask":"+220-***-**-**"},{"country":"GN","language":"fr","firstDay":"Mo","zone":"Africa/Conakry","phoneCode":"224","phoneMask":"+224-***-**-**-**"},{"country":"GQ","language":"es","firstDay":"Mo","zone":"Africa/Malabo","phoneCode":"240","phoneMask":"+240-**-***-****"},{"country":"GT","language":"es","firstDay":"Su","zone":"America/Guatemala","phoneCode":"502","phoneMask":"+502-*-***-****"},{"country":"GU","language":"en","firstDay":"Su","zone":"Pacific/Guam","phoneCode":"1-671","phoneMask":"+1-671-***-****"},{"country":"GW","language":"pt","firstDay":"Mo","zone":"Africa/Bissau","phoneCode":"245","phoneMask":["+245-*-******","+245-***-***-***"]},{"country":"GY","language":"en","firstDay":"Mo","zone":"America/Guyana","phoneCode":"592","phoneWithin":"0","phoneMask":"+592-***-****"},{"country":"HK","language":"zh","firstDay":"Su","zone":"Asia/Hong_Kong","phoneCode":"852","phoneMask":"+852-****-****","nameFormat":"lf"},{"country":"HM","language":"en","firstDay":"Mo","zone":"Indian/Kerguelen","phoneCode":"672","phoneMask":"+672-*-**-***"},{"country":"HN","language":"es","firstDay":"Su","zone":"America/Tegucigalpa","phoneCode":"504","phoneMask":"+504-****-****"},{"country":"IE","language":"en","firstDay":"Mo","zone":"Europe/Dublin","phoneCode":"353","phoneWithin":"0","phoneMask":["+353-**-***-**","+353-**-***-***","+353-***-***-***"]},{"country":"IM","language":"en","firstDay":"Mo","zone":"Europe/Isle_of_Man","phoneCode":"44-1624","phoneWithin":"0","phoneWithinSkip":true,"phoneMask":["+44-1624-******","+44-7524-******","+44-7624-******","+44-7924-******"]},{"country":"IO","language":"en","firstDay":"Mo","zone":"Indian/Chagos","phoneCode":"246","phoneMask":"+246-***-****"},{"country":"IQ","language":"ar","firstDay":"Sa","zone":"Asia/Baghdad","phoneCode":"964","phoneWithin":"0","phoneMask":["+964-*-***-****","+964-**-***-****","+964-***-***-****"]},{"country":"JE","language":"en","firstDay":"Mo","zone":"Europe/Jersey","phoneCode":"44-1534","phoneWithin":"0","phoneWithinSkip":true,"phoneMask":["+44-1534-******","+44-7700-******","+44-7797-******","+44-7829-******"]},{"country":"JM","language":"en","firstDay":"Su","zone":"America/Jamaica","phoneCode":"1-876","phoneMask":["+1-876-***-****","+1-658-***-****"]},{"country":"JO","language":"ar","firstDay":"Sa","zone":"Asia/Amman","phoneCode":"962","phoneWithin":"0","phoneMask":["+962-*-***-****","+962-*-****-****"]},{"country":"KE","language":"en","firstDay":"Su","zone":"Africa/Nairobi","phoneCode":"254","phoneWithin":"0","phoneMask":"+254-***-******"},{"country":"KI","language":"en","firstDay":"Mo","zone":"Pacific/Tarawa","phoneCode":"686","phoneWithin":"0","phoneMask":["+686-**-***","+686-****-****"]},{"country":"KM","language":"ar","firstDay":"Mo","zone":"Indian/Comoro","phoneCode":"269","phoneMask":"+269-**-*****"},{"country":"KN","language":"en","firstDay":"Mo","zone":"America/St_Kitts","phoneCode":"1-869","phoneMask":"+1-869-***-****"},{"country":"KW","language":"ar","firstDay":"Sa","zone":"Asia/Kuwait","phoneCode":"965","phoneMask":"+965-****-****"},{"country":"KY","language":"en","firstDay":"Mo","zone":"America/Cayman","phoneCode":"1-345","phoneMask":"+1-345-***-****"},{"country":"LB","language":"ar","firstDay":"Mo","zone":"Asia/Beirut","phoneCode":"961","phoneWithin":"0","phoneMask":["+961-*-***-***","+961-**-***-***"]},{"country":"LC","language":"en","firstDay":"Mo","zone":"America/St_Lucia","phoneCode":"1-758","phoneMask":"+1-758-***-****"},{"country":"LI","language":"de","firstDay":"Mo","zone":"Europe/Vaduz","phoneCode":"423","phoneMask":["+423-***-**-**","+423-***-***-***"]},{"country":"LR","language":"en","firstDay":"Mo","zone":"Africa/Monrovia","phoneCode":"231","phoneWithin":"0","phoneMask":["+231-**-***-**","+231-**-***-***","+231-**-***-****"],"unit":{"millimeter":"inch","centimeter":"inch","meter":"foot","kilometer":"mile","square-meter":"square-foot","hectare":"acre","gram":"ounce","kilogram":"pound","tonne":"ton","milliliter":"fluid-ounce","liter":"gallon","kilometer-per-hour":"mile-per-hour"}},{"country":"LS","language":"en","firstDay":"Mo","zone":"Africa/Maseru","phoneCode":"266","phoneMask":"+266-*-***-****"},{"country":"LY","language":"ar","firstDay":"Sa","zone":"Africa/Tripoli","phoneCode":"218","phoneWithin":"0","phoneMask":["+218-**-***-***","+218-**-***-****"]},{"country":"MC","language":"fr","firstDay":"Mo","zone":"Europe/Monaco","phoneCode":"377","phoneMask":["+377-**-***-***","+377-***-***-***"]},{"country":"MD","language":"ro","firstDay":"Mo","zone":"Europe/Chisinau","phoneCode":"373","phoneWithin":"0","phoneMask":"+373-****-****"},{"country":"ME","language":"sr","firstDay":"Mo","zone":"Europe/Podgorica","phoneCode":"382","phoneWithin":"0","phoneMask":"+382-**-***-***"},{"country":"MF","language":"fr","firstDay":"Mo","zone":"America/Marigot","phoneCode":"590","phoneWithin":"0","phoneMask":"+590-***-**-**-**"},{"country":"MG","language":"fr","firstDay":"Mo","zone":"Indian/Antananarivo","phoneCode":"261","phoneWithin":"0","phoneMask":"+261-**-**-*****"},{"country":"ML","language":"fr","firstDay":"Mo","zone":"Africa/Bamako","phoneCode":"223","phoneMask":"+223-**-**-****"},{"country":"MO","language":"zh","firstDay":"Su","zone":"Asia/Macau","phoneCode":"853","phoneMask":"+853-****-****","nameFormat":"lf"},{"country":"MP","language":"en","firstDay":"Mo","zone":"Pacific/Saipan","phoneCode":"1-670","phoneMask":"+1-670-***-****"},{"country":"MQ","language":"fr","firstDay":"Mo","zone":"America/Martinique","phoneCode":"596","phoneWithin":"0","phoneMask":"+596-***-**-**-**"},{"country":"MR","language":"ar","firstDay":"Mo","zone":"Africa/Nouakchott","phoneCode":"222","phoneMask":"+222-**-**-****"},{"country":"MS","language":"en","firstDay":"Mo","zone":"America/Montserrat","phoneCode":"1-664","phoneMask":"+1-664-***-****"},{"country":"MU","language":"en","firstDay":"Mo","zone":"Indian/Mauritius","phoneCode":"230","phoneMask":["+230-***-****","+230-****-****"]},{"country":"MX","language":"es","firstDay":"Su","zone":"America/Mexico_City","phoneCode":"52","phoneMask":"+52-***-***-****"},{"country":"MZ","language":"pt","firstDay":"Su","zone":"Africa/Maputo","phoneCode":"258","phoneMask":["+258-**-***-***","+258-**-***-****"]},{"country":"NA","language":"en","firstDay":"Mo","zone":"Africa/Windhoek","phoneCode":"264","phoneWithin":"0","phoneMask":["+264-**-***-***","+264-**-***-****"]},{"country":"NC","language":"fr","firstDay":"Mo","zone":"Pacific/Noumea","phoneCode":"687","phoneMask":"+687-**-****"},{"country":"NE","language":"fr","firstDay":"Mo","zone":"Africa/Niamey","phoneCode":"227","phoneMask":"+227-**-**-****"},{"country":"NF","language":"en","firstDay":"Mo","zone":"Pacific/Norfolk","phoneCode":"672-3","phoneMask":"+672-3-**-***"},{"country":"NG","language":"en","firstDay":"Mo","zone":"Africa/Lagos","phoneCode":"234","phoneWithin":"0","phoneMask":["+234-**-***-**","+234-**-***-***","+234-***-***-****"]},{"country":"NI","language":"es","firstDay":"Su","zone":"America/Managua","phoneCode":"505","phoneMask":"+505-****-****"},{"country":"NU","language":"en","firstDay":"Mo","zone":"Pacific/Niue","phoneCode":"683","phoneMask":["+683-****","+683-***-****"]},{"country":"NZ","language":"en","firstDay":"Mo","zone":"Pacific/Auckland","phoneCode":"64","phoneWithin":"0","phoneMask":["+64-**-***-***","+64-***-***-***","+64-***-***-****"]},{"country":"OM","language":"ar","firstDay":"Su","zone":"Asia/Muscat","phoneCode":"968","phoneMask":"+968-**-***-***"},{"country":"PA","language":"es","firstDay":"Su","zone":"America/Panama","phoneCode":"507","phoneMask":["+507-***-****","+507-****-****"]},{"country":"PE","language":"es","firstDay":"Su","zone":"America/Lima","phoneCode":"51","phoneWithin":"0","phoneMask":["+51-*-***-****","+51-***-***-***"]},{"country":"PF","language":"fr","firstDay":"Mo","zone":"Pacific/Tahiti","phoneCode":"689","phoneMask":"+689-**-**-**-**"},{"country":"PG","language":"en","firstDay":"Mo","zone":"Pacific/Port_Moresby","phoneCode":"675","phoneMask":["+675-***-****","+675-***-**-***"]},{"country":"PM","language":"fr","firstDay":"Mo","zone":"America/Miquelon","phoneCode":"508","phoneMask":"+508-**-**-**"},{"country":"PN","language":"en","firstDay":"Mo","zone":"Pacific/Pitcairn","phoneCode":"64","phoneWithin":"0","phoneMask":"+64-**-***-***"},{"country":"PR","language":"es","firstDay":"Su","zone":"America/Puerto_Rico","phoneCode":"1-787","phoneMask":["+1-787-***-****","+1-939-***-****"]},{"country":"PS","language":"ar","firstDay":"Sa","zone":"Asia/Hebron","phoneCode":"970","phoneWithin":"0","phoneMask":["+970-*-***-****","+970-**-***-****"]},{"country":"PW","language":"en","firstDay":"Mo","zone":"Pacific/Palau","phoneCode":"680","phoneMask":"+680-***-****"},{"country":"PY","language":"es","firstDay":"Su","zone":"America/Asuncion","phoneCode":"595","phoneWithin":"0","phoneMask":["+595-**-***-***","+595-***-***-***"]},{"country":"QA","language":"ar","firstDay":"Sa","zone":"Asia/Qatar","phoneCode":"974","phoneMask":"+974-****-****"},{"country":"RE","language":"fr","firstDay":"Mo","zone":"Indian/Reunion","phoneCode":"262","phoneWithin":"0","phoneMask":"+262-*****-****"},{"country":"SB","language":"en","firstDay":"Mo","zone":"Pacific/Guadalcanal","phoneCode":"677","phoneMask":["+677-*****","+677-***-****"]},{"country":"SC","language":"en","firstDay":"Mo","zone":"Indian/Mahe","phoneCode":"248","phoneMask":"+248-*-***-***"},{"country":"SD","language":"ar","firstDay":"Sa","zone":"Africa/Khartoum","phoneCode":"249","phoneWithin":"0","phoneMask":"+249-**-***-****"},{"country":"SG","language":"en","firstDay":"Su","zone":"Asia/Singapore","phoneCode":"65","phoneMask":"+65-****-****"},{"country":"SH","language":"en","firstDay":"Mo","zone":"Atlantic/St_Helena","phoneCode":"290","phoneMask":["+290-****","+290-*****"]},{"country":"SJ","language":"no","firstDay":"Mo","zone":"Arctic/Longyearbyen","phoneCode":"47","phoneMask":"+47-***-**-***"},{"country":"SL","language":"en","firstDay":"Mo","zone":"Africa/Freetown","phoneCode":"232","phoneWithin":"0","phoneMask":"+232-**-******"},{"country":"SM","language":"it","firstDay":"Mo","zone":"Europe/San_Marino","phoneCode":"378","phoneMask":"+378-****-******"},{"country":"SN","language":"fr","firstDay":"Mo","zone":"Africa/Dakar","phoneCode":"221","phoneMask":"+221-**-***-****"},{"country":"SR","language":"nl","firstDay":"Mo","zone":"America/Paramaribo","phoneCode":"597","phoneWithin":"0","phoneMask":["+597-***-***","+597-***-****"]},{"country":"SS","language":"en","firstDay":"Mo","zone":"Africa/Juba","phoneCode":"211","phoneWithin":"0","phoneMask":"+211-**-***-****"},{"country":"ST","language":"pt","firstDay":"Mo","zone":"Africa/Sao_Tome","phoneCode":"239","phoneMask":"+239-**-*****"},{"country":"SV","language":"es","firstDay":"Su","zone":"America/El_Salvador","phoneCode":"503","phoneMask":"+503-**-**-****"},{"country":"SX","language":"en","firstDay":"Mo","zone":"America/Lower_Princes","phoneCode":"1-721","phoneMask":"+1-721-***-****"},{"country":"SY","language":"ar","firstDay":"Sa","zone":"Asia/Damascus","phoneCode":"963","phoneWithin":"0","phoneMask":["+963-**-***-***","+963-**-****-***"]},{"country":"SZ","language":"en","firstDay":"Mo","zone":"Africa/Mbabane","phoneCode":"268","phoneMask":"+268-**-**-****"},{"country":"TC","language":"en","firstDay":"Mo","zone":"America/Grand_Turk","phoneCode":"1-649","phoneMask":"+1-649-***-****"},{"country":"TD","language":"fr","firstDay":"Mo","zone":"Africa/Ndjamena","phoneCode":"235","phoneMask":"+235-**-**-**-**"},{"country":"TG","language":"fr","firstDay":"Mo","zone":"Africa/Lome","phoneCode":"228","phoneMask":"+228-**-***-***"},{"country":"TK","language":"en","firstDay":"Mo","zone":"Pacific/Fakaofo","phoneCode":"690","phoneMask":["+690-****","+690-*****"]},{"country":"TL","language":"pt","firstDay":"Mo","zone":"Asia/Dili","phoneCode":"670","phoneMask":["+670-***-****","+670-****-****"]},{"country":"TN","language":"ar","firstDay":"Mo","zone":"Africa/Tunis","phoneCode":"216","phoneMask":"+216-**-***-***"},{"country":"TT","language":"en","firstDay":"Su","zone":"America/Port_of_Spain","phoneCode":"1-868","phoneMask":"+1-868-***-****"},{"country":"TV","language":"en","firstDay":"Mo","zone":"Pacific/Funafuti","phoneCode":"688","phoneMask":["+688-*****","+688-**-****"]},{"country":"TW","language":"zh","firstDay":"Su","zone":"Asia/Taipei","phoneCode":"886","phoneWithin":"0","phoneMask":["+886-****-****","+886-*-****-****"],"nameFormat":"lf"},{"country":"UG","language":"en","firstDay":"Mo","zone":"Africa/Kampala","phoneCode":"256","phoneWithin":"0","phoneMask":"+256-***-***-***"},{"country":"UY","language":"es","firstDay":"Mo","zone":"America/Montevideo","phoneCode":"598","phoneWithin":"0","phoneMask":"+598-*-***-**-**"},{"country":"VC","language":"en","firstDay":"Mo","zone":"America/St_Vincent","phoneCode":"1-784","phoneMask":"+1-784-***-****"},{"country":"VE","language":"es","firstDay":"Su","zone":"America/Caracas","phoneCode":"58","phoneWithin":"0","phoneMask":"+58-***-***-****"},{"country":"VG","language":"en","firstDay":"Mo","zone":"America/Tortola","phoneCode":"1-284","phoneMask":"+1-284-***-****"},{"country":"VI","language":"en","firstDay":"Su","zone":"America/St_Thomas","phoneCode":"1-340","phoneMask":"+1-340-***-****"},{"country":"WF","language":"fr","firstDay":"Mo","zone":"Pacific/Wallis","phoneCode":"681","phoneMask":"+681-**-****"},{"country":"XK","language":"sq","firstDay":"Mo","zone":"Europe/Belgrade","phoneCode":"383","phoneWithin":"0","phoneMask":["+383-**-***-***","+383-**-***-****"]},{"country":"YE","language":"ar","firstDay":"Su","zone":"Asia/Aden","phoneCode":"967","phoneWithin":"0","phoneMask":["+967-*-***-***","+967-**-***-***","+967-***-***-***"]},{"country":"YT","language":"fr","firstDay":"Mo","zone":"Indian/Mayotte","phoneCode":"262","phoneWithin":"0","phoneMask":"+262-*****-****"},{"country":"ZM","language":"en","firstDay":"Mo","zone":"Africa/Lusaka","phoneCode":"260","phoneWithin":"0","phoneMask":"+260-**-***-****"},{"country":"ZW","language":"en","firstDay":"Su","zone":"Africa/Harare","phoneCode":"263","phoneWithin":"0","phoneMask":["+263-*-******","+263-**-***-***","+263-**-***-****"]}]');
function t$y(e11) {
  return Array.isArray(e11);
}
function r$3(e11) {
  return !!(e11 && typeof e11 == "object");
}
function i$6(e11) {
  return r$3(e11) && !t$y(e11);
}
function a$2(e11, t6, n8) {
  (n8 || t6 !== void 0) && e11.push(t6);
}
function o$4(e11, n8, i8) {
  if (!r$3(e11)) return [];
  let o5 = [];
  if (t$y(e11)) {
    let t6 = e11.length;
    if (t6 === 0) return o5;
    for (let r4 = 0; r4 < t6; r4++) a$2(o5, n8(e11[r4], r4, e11), i8);
  } else if (e11 instanceof Map) {
    if (e11.size === 0) return o5;
    for (let [t6, r4] of e11) a$2(o5, n8(r4, t6, e11), i8);
  } else if (e11 instanceof Set) {
    if (e11.size === 0) return o5;
    for (let t6 of e11) a$2(o5, n8(t6, t6, e11), i8);
  } else for (let t6 in e11) Object.hasOwn(e11, t6) && a$2(o5, n8(e11[t6], t6, e11), i8);
  return o5;
}
function s$6(e11) {
  return String(e11 ?? "");
}
function l$3() {
  return typeof window < "u" && !!window.document;
}
function u$9(e11) {
  return typeof e11 == "function";
}
function d$4(e11, t6) {
  return !!((r$3(e11) || u$9(e11)) && Object.hasOwn(e11, t6));
}
function f$5(e11) {
  return e11 == null;
}
var ee = [
  "",
  "undefined",
  "null",
  "0",
  "false",
  "[]"
];
function p$6(e11, n8) {
  if (e11) switch (typeof e11) {
    case "function":
    case "symbol":
      return true;
    case "object":
      if (t$y(e11)) return e11.length > 0;
      if (e11 instanceof RegExp) return true;
      if (e11 instanceof Date) return !Number.isNaN(e11.getTime());
      if (e11 instanceof Map || e11 instanceof Set) return e11.size > 0;
      for (let t6 in e11) if (d$4(e11, t6) && !f$5(e11[t6])) return true;
      return false;
    case "string":
      return !ee.includes(e11.trim());
    default:
      return !!e11;
  }
  return false;
}
function h$3(e11) {
  return typeof e11 == "string";
}
function _$2(e11) {
  if (u$9(globalThis.structuredClone)) try {
    return globalThis.structuredClone(e11);
  } catch {
  }
  try {
    let t6 = JSON.stringify(e11);
    return t6 === void 0 ? e11 : JSON.parse(t6);
  } catch {
    return e11;
  }
}
var re = 45, ie = 2, ae = 5, v$2 = (_a = class {
  constructor() {
  }
  static get() {
    return this.list ?? (this.list = _$2(n$d));
  }
  static getByCodeFull(e11) {
    if (!h$3(e11) || e11.length !== ae || e11.charCodeAt(ie) !== re) return;
    let t6 = e11.slice(0, ie), n8 = e11.slice(3), r4 = this.get(), i8 = r4.length;
    if (i8 !== 0) for (let e12 = 0; e12 < i8; e12++) {
      let i9 = r4[e12];
      if (i9.language === t6 && i9.country === n8 || i9.country === t6 && i9.language === n8) return i9;
    }
  }
  static getByCountry(e11) {
    var _a3;
    if (!e11) return;
    let t6 = this.get(), n8 = t6.length;
    if (n8 !== 0) for (let r4 = 0; r4 < n8; r4++) {
      let n9 = t6[r4];
      if (n9.country === e11 || ((_a3 = n9.countryAlternative) == null ? void 0 : _a3.includes(e11))) return n9;
    }
  }
  static getByLanguage(e11) {
    var _a3;
    if (!e11) return;
    let t6 = this.get(), n8 = t6.length;
    if (n8 !== 0) for (let r4 = 0; r4 < n8; r4++) {
      let n9 = t6[r4];
      if (n9.language === e11 || ((_a3 = n9.languageAlternative) == null ? void 0 : _a3.includes(e11))) return n9;
    }
  }
  static add(e11, t6) {
    let n8 = this.getIndex(e11), r4 = this.get();
    if (n8 !== -1) {
      let e12 = r4[n8];
      return r4[n8] = {
        ...e12,
        ...t6,
        country: e12.country,
        language: (t6 == null ? void 0 : t6.language) ?? e12.language,
        ...this.getUnit(e12.unit, t6 == null ? void 0 : t6.unit)
      };
    }
    let i8 = {
      ...t6,
      language: (t6 == null ? void 0 : t6.language) ?? "en",
      country: e11
    };
    return r4.push(i8), i8;
  }
  static addList(e11) {
    e11 && o$4(e11, (e12, t6) => {
      this.add(t6, e12);
    });
  }
  static reset() {
    this.list = void 0;
  }
  static getIndex(e11) {
    if (!e11) return -1;
    let t6 = this.get(), n8 = t6.length;
    if (n8 === 0) return -1;
    for (let r4 = 0; r4 < n8; r4++) if (t6[r4].country === e11) return r4;
    return -1;
  }
  static getUnit(e11, t6) {
    return e11 || t6 ? { unit: {
      ...e11,
      ...t6
    } } : {};
  }
}, __publicField(_a, "list"), _a), oe = /^[A-Z]{2}(?:_[A-Z]{2})?$/, se = /^(?:([A-Z]{2}(?:_[A-Z]{2})?)[-_][a-z]{2,3}$|[a-zA-Z]{2,3}(?:[-_][a-zA-Z]{3,4})*[-_]([a-zA-Z]{2}(?:_[a-zA-Z]{2})?)(?:$|[-_]))/;
function y$2(e11, t6) {
  var _a3, _b2, _c2;
  if (!h$3(e11)) return "";
  let n8 = e11.trim();
  if (!n8) return "";
  if (oe.test(n8)) return t6 ? n8 : ((_a3 = v$2.getByCountry(n8)) == null ? void 0 : _a3.country) ?? "";
  let r4 = n8.match(se), i8 = (r4 == null ? void 0 : r4[1]) ?? ((_b2 = r4 == null ? void 0 : r4[2]) == null ? void 0 : _b2.toUpperCase());
  return t6 && i8 ? i8 : ((_c2 = v$2.getByCountry(i8 ?? n8)) == null ? void 0 : _c2.country) ?? "";
}
var ce = /^[a-z]{2,3}$/, le$1 = /^(?![A-Z]{2}_[A-Z]{2}$)(?:[A-Z]{2}(?:_[A-Z]{2})?[-_]([a-z]{2,3})$|([a-zA-Z]{2,3})(?:[-_][a-zA-Z0-9]{1,8})+$)/;
function b(e11, t6) {
  var _a3, _b2;
  if (!h$3(e11)) return "";
  let n8 = e11.trim();
  if (!n8) return "";
  let r4 = n8.match(le$1), i8 = (r4 == null ? void 0 : r4[1]) ?? ((_a3 = r4 == null ? void 0 : r4[2]) == null ? void 0 : _a3.toLowerCase());
  if (t6) {
    if (i8) return i8;
    if (ce.test(n8)) return n8;
  }
  return ((_b2 = v$2.getByLanguage(i8 ?? n8)) == null ? void 0 : _b2.language) ?? "";
}
function ue$1(e11) {
  let t6 = y$2(e11);
  if (!t6) return "";
  let n8 = b(e11);
  return n8 ? `${n8}-${t6}` : "";
}
var de$1 = /[a-zA-Z]{2,3}[-_][a-zA-Z0-9]/;
function fe(e11) {
  if (!h$3(e11)) return;
  if (de$1.test(e11)) {
    let t7 = v$2.getByCodeFull(ue$1(e11));
    if (t7) return t7;
  }
  let t6 = y$2(e11);
  if (t6) {
    let e12 = v$2.getByCountry(t6);
    if (e12) return e12;
  }
  let n8 = b(e11);
  if (n8) return v$2.getByLanguage(n8);
}
var pe = 64, me = /^[a-zA-Z]{2,3}(?:[-_][a-zA-Z0-9]{1,8})*$/;
function x$1(e11) {
  if (!h$3(e11)) return;
  let t6 = e11.trim();
  if (!(!t6 || t6.length > pe || !me.test(t6))) return t6;
}
function he(e11, t6, n8) {
  if (!e11) return "";
  if (t6) {
    if (n8) return `${t6}-${e11.country}`;
    let r4 = b(t6);
    if (r4) return `${r4}-${e11.country}`;
  }
  return `${e11.language}-${e11.country}`;
}
function ge(e11, t6) {
  let n8 = t6 && b(t6) || e11.language, r4 = he(e11, n8, true);
  return {
    ...e11,
    standard: r4,
    firstDay: e11.firstDay || "Mo",
    location: x$1(t6) ?? r4,
    locationCountry: t6 && y$2(t6) || e11.country,
    locationLanguage: n8
  };
}
function S$1(e11, ...t6) {
  return u$9(e11) ? e11(...t6) : e11;
}
function C$1(e11, n8 = {}) {
  let { isArrayString: i8 = true, isBooleanString: a2 = false, trim: o5 = true } = n8;
  if (h$3(e11)) return o5 ? e11.trim() : e11;
  if (f$5(e11)) return "";
  if (i8 && t$y(e11) && !e11.some((e12) => r$3(e12))) return e11.join(",");
  if (r$3(e11)) try {
    return JSON.stringify(e11);
  } catch {
    try {
      return String(e11);
    } catch {
      return Object.prototype.toString.call(e11);
    }
  }
  return e11 === true ? a2 ? "true" : "1" : e11 === false ? a2 ? "false" : "0" : (e11 == null ? void 0 : e11.toString()) ?? "";
}
function _e() {
  return l$3() && location.href.startsWith("data:");
}
function et$1(e11, t6 = "", n8) {
  let r4 = C$1(e11);
  if (!n8 || n8 <= 0) return r4.split(t6);
  if (n8 === 1) return [r4];
  let i8 = r4.split(t6);
  return i8.length <= n8 ? i8 : [...i8.slice(0, n8 - 1), i8.slice(n8 - 1).join(t6)];
}
var tt = class {
  constructor(e11, t6 = true) {
    __publicField(this, "handlers", []);
    __publicField(this, "callbacks", []);
    __publicField(this, "isConsole", true);
    this.isConsole = t6, e11 && this.addList(e11);
  }
  get(e11) {
    return this.handlers.find((t6) => t6.group === e11);
  }
  has(e11) {
    return !!this.get(e11);
  }
  setIsConsole(e11) {
    return this.isConsole = e11, this;
  }
  add(e11, t6) {
    let n8 = this.get(e11);
    return n8 ? n8.handlers.push(t6) : this.handlers.push({
      group: e11,
      handlers: [t6]
    }), this;
  }
  addCallback(e11) {
    return this.callbacks.push(e11), this;
  }
  addList(e11) {
    return e11.forEach((e12) => e12.handlers.forEach((t6) => this.add(e12.group, t6))), this;
  }
  remove(e11, t6) {
    if (t6) {
      let n8 = this.get(e11);
      n8 && (n8.handlers = n8.handlers.filter((e12) => e12 !== t6), n8.handlers.length === 0 && (this.handlers = this.handlers.filter((e12) => e12 !== n8)));
    } else this.handlers = this.handlers.filter((t7) => t7.group !== e11);
    return this;
  }
  removeCallback(e11) {
    return this.callbacks = this.callbacks.filter((t6) => t6 !== e11), this;
  }
  reset() {
    return this.handlers = [], this.callbacks = [], this;
  }
  on(e11) {
    let t6 = this.get(e11.group) ?? this.get(void 0);
    return t6 && t6.handlers.forEach((t7) => void this.notifySubscriber(t7, e11)), this.callbacks.forEach((t7) => void this.notifySubscriber(t7, e11)), this.toConsole(e11), this;
  }
  toConsole(e11) {
    if (S$1(this.isConsole, e11) && (console.error(`Error Center: ${e11.code}`), console.error("Error Center/message: ", e11.message), console.error("Error Center/details: ", e11.details), !l$3())) {
      let e12 = (/* @__PURE__ */ Error()).stack;
      console.error("Error Center/trace: ", e12);
    }
    return this;
  }
  async notifySubscriber(e11, t6) {
    try {
      await e11(t6);
    } catch {
      try {
        this.toConsole({
          group: "error-center",
          code: "subscriberFailed"
        });
      } catch {
      }
    }
  }
};
function w$1(e11) {
  return e11 === "__proto__" || e11 === "constructor" || e11 === "prototype";
}
function nt$1(e11, t6 = void 0) {
  let n8 = {};
  if (r$3(e11)) for (let [r4, i8] of Object.entries(e11)) !w$1(r4) && !Object.is(i8, t6) && i8 !== t6 && (n8[r4] = i8);
  return n8;
}
var rt$1 = 500, it$1 = class it {
  constructor(e11, t6 = new tt()) {
    __publicField(this, "handler");
    __publicField(this, "causes", []);
    this.handler = t6, e11 && this.addList(e11);
  }
  get(e11, t6) {
    return this.causes.find((n8) => n8.group === t6 && n8.code === e11);
  }
  has(e11, t6) {
    return !!this.get(e11, t6);
  }
  getHandler() {
    return this.handler;
  }
  setIsConsole(e11) {
    return this.handler.setIsConsole(e11), this;
  }
  add(e11) {
    return this.causes.unshift(e11), this;
  }
  addCallback(e11) {
    return this.handler.addCallback(e11), this;
  }
  addHandler(e11, t6) {
    return this.handler.add(e11, t6), this;
  }
  addHandlerList(e11) {
    return this.handler.addList(e11), this;
  }
  addList(e11) {
    return this.causes.unshift(...e11), this;
  }
  remove(e11, t6) {
    return this.causes = this.causes.filter((n8) => n8.code !== e11 || n8.group !== t6), this;
  }
  removeCallback(e11) {
    return this.handler.removeCallback(e11), this;
  }
  removeHandler(e11, t6) {
    return this.handler.remove(e11, t6), this;
  }
  reset() {
    return this.handler.reset(), this;
  }
  assign(e11) {
    let t6 = this.get(e11.code, e11.group);
    return t6 ? (t6.priority ?? rt$1) > (e11.priority ?? rt$1) ? {
      ...nt$1(e11),
      ...nt$1(t6)
    } : {
      ...nt$1(t6),
      ...nt$1(e11)
    } : e11;
  }
  on(e11) {
    return this.handler.on(this.assign(e11)), this;
  }
}, at$1 = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
}, ot$1 = /[&<>"']/, st$1 = /[&<>"']/g;
function T$2(e11) {
  let t6 = s$6(e11);
  return t6.length === 0 || !ot$1.test(t6) ? t6 : t6.replace(st$1, (e12) => at$1[e12] ?? e12);
}
var ct$1 = /<\/(script)/gi, lt$1 = /<!--/g;
function ut$1(e11, t6) {
  let n8 = T$2(e11), r4 = JSON.stringify(t6);
  return r4 = r4 ? r4.replace(ct$1, "<\\/$1").replace(lt$1, "\\u003c!--") : "null", `<script id="${n8}" type="application/json">${r4}<\/script>`;
}
function dt(e11, t6, n8 = true) {
  if (l$3()) {
    let t7 = document.getElementById(String(e11));
    if (t7 && t7.tagName === "SCRIPT") try {
      return JSON.parse(t7.textContent ?? "");
    } catch (t8) {
      O$2.on({
        group: "hydration",
        code: "error",
        details: {
          id: e11,
          error: t8
        }
      });
    } finally {
      n8 && t7.remove();
    }
  }
  return t6;
}
function E$2(e11) {
  let t6 = /* @__PURE__ */ Object.create(null);
  return i$6(e11) ? Object.assign(t6, e11) : t6;
}
var ft = "__ui:server-storage__", pt = "__ui:server:storage:id__", D$2 = (_b = class {
  static get(e11, t6, n8 = false, r4 = true) {
    let i8 = this.getStorage(t6 !== void 0, `get:${e11}`, r4);
    if (e11 in i8) return i8[e11].value;
    if (t6 !== void 0) return this.set(e11, t6, n8, i8);
  }
  static set(e11, t6, n8 = false, r4) {
    let i8 = r4 ?? this.getStorage(true, `set:${e11}`), a2 = S$1(t6);
    return i8[e11] = {
      value: a2,
      hydration: n8
    }, a2;
  }
  static has(e11) {
    return e11 in this.getStorage(false, `has:${e11}`);
  }
  static setErrorStatus(e11) {
    this.hideError = e11;
  }
  static remove(e11) {
    let t6 = this.getStorage(false, `remove:${e11}`);
    e11 in t6 && delete t6[e11];
  }
  static reset() {
    this.storage = void 0, this.listener = void 0;
  }
  static init(e11) {
    return this.listener || (this.listener = e11), this;
  }
  static toString() {
    return ut$1(pt, this.getDataForHydration());
  }
  static getDataForHydration() {
    let e11 = this.getStorage(false, "hydration"), t6 = E$2();
    for (let n8 in e11) e11[n8].hydration && (t6[n8] = e11[n8].value);
    return t6;
  }
  static getStorage(e11 = true, t6, n8 = true) {
    if (l$3()) return this.getStorageDom();
    let r4, i8;
    if (this.listener) try {
      r4 = this.listener();
    } catch (e12) {
      i8 = e12;
    }
    if (!r4) return n8 && !this.hideError && O$2.on({
      group: "storage",
      code: "context",
      details: {
        status: t6,
        error: i8
      }
    }), e11 && !this.storage && (this.storage = E$2()), this.storage ?? E$2();
    if (!(ft in r4)) {
      if (!e11) return E$2();
      r4[ft] = E$2();
    }
    return r4[ft];
  }
  static getStorageDom() {
    if (!this.storage) {
      let e11 = E$2();
      this.storage = e11;
      let t6 = dt(pt, {});
      if (i$6(t6)) for (let n8 in t6) Object.hasOwn(t6, n8) && (e11[n8] = {
        value: t6[n8],
        hydration: true
      });
    }
    return this.storage;
  }
}, __publicField(_b, "storage"), __publicField(_b, "listener"), __publicField(_b, "hideError"), _b), mt = [
  {
    group: "api",
    code: "cacheClear",
    label: "Cache Clearing Error",
    message: "An error occurred during background cache cleaning."
  },
  {
    group: "api",
    code: "cacheGet",
    label: "Cache Get Error",
    message: "Failed to retrieve data from the cache."
  },
  {
    group: "api",
    code: "cacheRemove",
    label: "Cache Remove Error",
    message: "Failed to remove data from the cache."
  },
  {
    group: "api",
    code: "cacheSet",
    label: "Cache Set Error",
    message: "Failed to save data to cache."
  },
  {
    group: "api",
    code: "forbidden",
    label: "Forbidden",
    message: "You do not have the necessary permissions to access this resource."
  },
  {
    group: "api",
    code: "notFound",
    label: "Resource Not Found",
    message: "The requested resource could not be found on the server."
  },
  {
    group: "api",
    code: "offline",
    label: "No Internet Connection",
    message: "Your device is currently offline. Please check your network settings."
  },
  {
    group: "api",
    code: "server",
    label: "Internal Server Error",
    message: "Something went wrong on our end. We are working to fix it."
  },
  {
    group: "api",
    code: "timeout",
    label: "Request Timeout",
    message: "The request took too long to complete. Please check your connection."
  },
  {
    group: "api",
    code: "unauthorized",
    label: "Unauthorized access",
    message: "Your session has expired, or you do not have permission to access this resource."
  },
  {
    group: "api",
    code: "unknown",
    label: "Unknown Error",
    message: "An unexpected error occurred. Please try again later."
  },
  {
    group: "broadcast",
    code: "error",
    label: "Broadcast Error",
    message: "An unexpected error occurred. Please try again later."
  },
  {
    group: "clipboard",
    code: "error",
    label: "Clipboard Error",
    message: "An unexpected error occurred while accessing the clipboard."
  },
  {
    group: "hydration",
    code: "error",
    label: "Hydration Error",
    message: "An error occurred during data hydration."
  },
  {
    group: "intl",
    code: "datetime",
    label: "Intl Datetime Error",
    message: "An unexpected error occurred. Please try again later."
  },
  {
    group: "intl",
    code: "invalid",
    label: "Invalid Date",
    message: "The provided date is invalid or in an incorrect format."
  },
  {
    group: "intl",
    code: "display",
    label: "Intl Display Error",
    message: "An unexpected error occurred. Please try again later."
  },
  {
    group: "intl",
    code: "number",
    label: "Intl Number Error",
    message: "An unexpected error occurred. Please try again later."
  },
  {
    group: "intl",
    code: "plural",
    label: "Intl Plural Error",
    message: "An unexpected error occurred. Please try again later."
  },
  {
    group: "intl",
    code: "relative",
    label: "Intl Relative Error",
    message: "An unexpected error occurred. Please try again later."
  },
  {
    group: "share",
    code: "error",
    label: "Share Error",
    message: "An unexpected error occurred during sharing."
  },
  {
    group: "storage",
    code: "context",
    label: "Context Missing Error",
    message: "Storage context is missing (is init() called?). Isolation failed: data will not be saved for this request."
  },
  {
    group: "storage",
    code: "error",
    label: "Storage Error",
    message: "An unexpected error occurred. Please try again later."
  },
  {
    group: "transformation",
    code: "error",
    label: "Transformation Error",
    message: "An error occurred during data transformation."
  },
  {
    group: "translate",
    code: "error",
    label: "Translate Error",
    message: "An error occurred while loading translations."
  }
], ht = "__ui:error-center-instance__", O$2 = class O {
  static get(e11, t6) {
    return this.getItem().get(e11, t6);
  }
  static has(e11, t6) {
    return this.getItem().has(e11, t6);
  }
  static getHandler() {
    return this.getItem().getHandler();
  }
  static getItem() {
    return D$2.get(ht, () => new it$1(mt), false, false);
  }
  static setIsConsole(e11) {
    this.getItem().setIsConsole(e11);
  }
  static add(e11) {
    this.getItem().add(e11);
  }
  static addCallback(e11) {
    this.getItem().addCallback(e11);
  }
  static addHandler(e11, t6) {
    this.getItem().addHandler(e11, t6);
  }
  static addHandlerList(e11) {
    this.getItem().addHandlerList(e11);
  }
  static addList(e11) {
    this.getItem().addList(e11);
  }
  static remove(e11, t6) {
    this.getItem().remove(e11, t6);
  }
  static removeCallback(e11) {
    this.getItem().removeCallback(e11);
  }
  static removeHandler(e11, t6) {
    this.getItem().removeHandler(e11, t6);
  }
  static reset() {
    this.getItem().reset();
  }
  static assign(e11) {
    return this.getItem().assign(e11);
  }
  static on(e11) {
    this.getItem().on(e11);
  }
}, gt = /^[+-]?(?:0|[1-9]\d*)\.\d+$/, _t = /^[+-]?(?:0|[1-9]\d*)$/;
function en(e11, t6 = false) {
  if (h$3(e11)) {
    let n8 = e11.trim();
    switch (n8) {
      case "":
        return e11;
      case "undefined":
        return;
      case "null":
        return null;
      case "true":
        return true;
      case "false":
        return false;
      default:
        if (n8.startsWith("{") && n8.endsWith("}") || n8.startsWith("[") && n8.endsWith("]")) try {
          return JSON.parse(n8);
        } catch (e12) {
          O$2.on({
            group: "transformation",
            code: "error",
            details: e12
          });
        }
        else if (gt.test(n8)) {
          let e12 = parseFloat(n8);
          if (Number.isFinite(e12)) return e12;
        } else if (_t.test(n8)) {
          let e12 = parseInt(n8, 10);
          if (Number.isSafeInteger(e12)) return e12;
        } else if (t6 && l$3()) {
          let e12 = window;
          if (d$4(e12, n8) && u$9(e12[n8])) return e12[n8];
        }
    }
  }
  return e11;
}
var tn = "ui-storage", nn = () => D$2.get("__ui:data-storage__", () => ({})), k$2 = class k {
  constructor(e11, t6 = false, n8 = O$2.getItem()) {
    __publicField(this, "name");
    __publicField(this, "isSession");
    __publicField(this, "errorCenter");
    __publicField(this, "value");
    __publicField(this, "age");
    this.name = e11, this.isSession = t6, this.errorCenter = n8;
    let r4 = `${t6 ? "session" : "storage"}#${e11}`, i8 = nn();
    if (r4 in i8) return i8[r4];
    this.make(), i8[r4] = this;
  }
  get(e11, t6) {
    if (!f$5(this.value) && this.isCache(t6)) return this.value;
    if (e11 !== void 0) return this.set(e11);
  }
  set(e11) {
    var _a3;
    if (this.value = S$1(e11), this.age = Date.now(), f$5(this.value)) this.remove();
    else try {
      (_a3 = this.getMethod()) == null ? void 0 : _a3.setItem(this.getIndex(), JSON.stringify({
        value: this.value,
        age: this.age
      }));
    } catch (e12) {
      this.errorCenter.on({
        group: "storage",
        code: "error",
        details: e12
      });
    }
    return this.value;
  }
  getIndex() {
    return `${tn}__${this.name}`;
  }
  static setPrefix(e11) {
    tn = e11;
  }
  remove() {
    var _a3;
    this.value = void 0, this.age = void 0;
    try {
      (_a3 = this.getMethod()) == null ? void 0 : _a3.removeItem(this.getIndex());
    } catch (e11) {
      this.errorCenter.on({
        group: "storage",
        code: "error",
        details: e11
      });
    }
    return this;
  }
  update() {
    return this.make(), this;
  }
  isCache(e11) {
    return f$5(e11) || this.age !== void 0 && this.age + e11 * 1e3 >= Date.now();
  }
  getMethod() {
    if (l$3() && !_e()) try {
      let e11 = this.isSession ? window.sessionStorage : window.localStorage;
      if (e11) return e11;
    } catch (e11) {
      this.errorCenter.on({
        group: "storage",
        code: "error",
        details: e11
      });
    }
  }
  getValue() {
    var _a3;
    try {
      let e11 = (_a3 = this.getMethod()) == null ? void 0 : _a3.getItem(this.getIndex());
      if (e11) {
        let t6 = JSON.parse(e11);
        if (i$6(t6)) return t6;
      }
    } catch (e11) {
      this.errorCenter.on({
        group: "storage",
        code: "error",
        details: e11
      });
    }
  }
  make() {
    let e11 = this.getValue();
    return e11 ? (this.value = e11.value, this.age = e11.age) : (this.value = void 0, this.age = void 0), this;
  }
}, rn$1 = class rn {
  constructor() {
    __publicField(this, "storage", new k$2("__ui:cookie-block__"));
  }
  get() {
    return this.storage.get() ?? false;
  }
  set(e11 = true) {
    this.storage.set(e11);
  }
}, an$1 = "__ui:cookie-block__", on = class {
  static get() {
    return this.getItem().get();
  }
  static set(e11 = true) {
    this.getItem().set(e11);
  }
  static getItem() {
    return D$2.get(an$1, () => new rn$1());
  }
}, sn = "__ui:cookie-storage__", cn$1 = 604800, ln = /[;\r\n]/g, un$1 = (_c = class {
  static get(e11, t6, n8) {
    var _a3;
    let r4 = ((_a3 = this.getListener) == null ? void 0 : _a3.call(this, e11)) ?? this.initItems()[e11];
    return r4 === void 0 && t6 !== void 0 ? this.setItem(e11, S$1(t6), n8, false) : en(r4);
  }
  static set(e11, t6, n8) {
    return this.setItem(e11, S$1(t6), n8);
  }
  static remove(e11, t6) {
    this.set(e11, "", {
      ...t6,
      age: -1
    });
  }
  static update() {
    this.hasDom() && (D$2.remove(sn), this.initItems());
  }
  static reset() {
    this.getListener = void 0, this.getListenerRaw = void 0, this.setListener = void 0, D$2.remove(sn);
  }
  static init(e11, t6, n8) {
    this.getListener = e11, this.getListenerRaw = t6, this.setListener = n8;
  }
  static hasDom() {
    return l$3() && !_e();
  }
  static setItem(e11, t6, n8, r4 = true) {
    if (on.get()) return t6;
    let i8 = C$1(t6, {
      isArrayString: false,
      isBooleanString: true
    });
    if (!r4 && i8 === "") return t6;
    if (this.initItems()[e11] = i8 === "" ? void 0 : t6, this.setListener) this.setListener(e11, i8, this.format(e11, i8, n8), n8);
    else if (this.hasDom()) try {
      document.cookie = this.format(e11, i8, n8);
    } catch {
    }
    return t6;
  }
  static decode(e11) {
    try {
      return decodeURIComponent(e11);
    } catch {
      return e11;
    }
  }
  static format(e11, t6, n8) {
    return [
      `${encodeURIComponent(e11)}=${encodeURIComponent(t6)}`,
      this.toMaxAge(t6, n8 == null ? void 0 : n8.age),
      this.toSameSite(n8 == null ? void 0 : n8.sameSite),
      this.toPath(n8 == null ? void 0 : n8.path),
      this.toDomain(n8 == null ? void 0 : n8.domain),
      this.toSecure(n8 == null ? void 0 : n8.secure, n8 == null ? void 0 : n8.sameSite, n8 == null ? void 0 : n8.partitioned),
      this.toHttpOnly(n8 == null ? void 0 : n8.httpOnly),
      this.toPartitioned(n8 == null ? void 0 : n8.partitioned),
      ...this.toArguments(n8 == null ? void 0 : n8.arguments)
    ].filter(Boolean).join("; ");
  }
  static initItems() {
    return D$2.get(sn, () => {
      var _a3;
      if (this.hasDom()) try {
        return this.parse(document.cookie);
      } catch {
        return /* @__PURE__ */ Object.create(null);
      }
      let e11 = (_a3 = this.getListenerRaw) == null ? void 0 : _a3.call(this);
      return p$6(e11) ? this.parse(e11) : /* @__PURE__ */ Object.create(null);
    });
  }
  static parse(e11) {
    let t6 = /* @__PURE__ */ Object.create(null);
    if (!p$6(e11)) return t6;
    let n8 = et$1(e11, ";"), r4 = n8.length;
    for (let e12 = 0; e12 < r4; e12++) {
      let [r5, i8] = et$1(n8[e12].trim(), "=", 2);
      if (r5 && i8) {
        let e13 = this.decode(r5);
        Object.hasOwn(t6, e13) || (t6[e13] = this.decode(i8));
      }
    }
    return t6;
  }
  static toArguments(e11) {
    return e11 === void 0 ? [] : t$y(e11) ? e11.map((e12) => e12.replace(ln, "")) : Object.entries(e11).map(([e12, t6]) => `${e12}=${C$1(t6)}`.replace(ln, ""));
  }
  static toDomain(e11) {
    let t6 = e11 == null ? void 0 : e11.replace(ln, "");
    return t6 ? `Domain=${encodeURIComponent(t6)}` : void 0;
  }
  static toHttpOnly(e11) {
    return e11 ? "HttpOnly" : void 0;
  }
  static toMaxAge(e11, t6) {
    return `Max-Age=${encodeURIComponent(e11 === "" ? -1 : t6 ?? cn$1)}`;
  }
  static toPartitioned(e11) {
    return e11 ? "Partitioned" : void 0;
  }
  static toPath(e11) {
    return `Path=${(e11 == null ? void 0 : e11.replace(ln, "")) || "/"}`;
  }
  static toSameSite(e11) {
    return `SameSite=${encodeURIComponent(e11 ?? "Strict")}`;
  }
  static toSecure(e11, t6, n8) {
    return e11 || (t6 == null ? void 0 : t6.toLowerCase()) === "none" || n8 ? "Secure" : void 0;
  }
}, __publicField(_c, "getListener"), __publicField(_c, "getListenerRaw"), __publicField(_c, "setListener"), _c), dn$1 = () => D$2.get("__ui:cookie-items__", () => ({})), fn = class e {
  constructor(e11) {
    __publicField(this, "name");
    __publicField(this, "value");
    __publicField(this, "options", {});
    this.name = e11;
    let t6 = dn$1();
    if (e11 in t6) return t6[e11];
    this.value = un$1.get(this.name), t6[e11] = this;
  }
  get(e11, t6) {
    return this.value === void 0 && e11 !== void 0 && this.set(e11, t6), this.value;
  }
  set(e11, t6) {
    this.value = S$1(e11), Object.assign(this.options, t6), this.update();
  }
  static getInstance(t6) {
    return dn$1()[t6] ?? new e(t6);
  }
  remove(e11) {
    this.set(void 0, e11);
  }
  update() {
    un$1.set(this.name, this.value, this.options);
  }
}, pn = "ui-geo-code", mn = "en-GB", hn = class {
  constructor(e11) {
    __publicField(this, "valueDefault");
    __publicField(this, "storage", new k$2("__ui:geo-code__"));
    __publicField(this, "location");
    this.valueDefault = e11, this.location = this.findLocation();
  }
  get() {
    return this.location;
  }
  set(e11, t6) {
    return this.location = x$1(e11) ?? mn, t6 && (this.storage.set(this.location), this.getCookie().set(this.location)), this;
  }
  getCountry() {
    return y$2(this.location, true);
  }
  getLanguage() {
    return b(this.location, true);
  }
  setValueDefault(e11) {
    return this.valueDefault = e11, this.location = this.findLocation(), this;
  }
  getCookie() {
    return fn.getInstance(pn);
  }
  findLocation() {
    return x$1(this.getCookie().get()) ?? this.findLocationDom() ?? x$1(S$1(this.valueDefault)) ?? mn;
  }
  findLocationDocument() {
    var _a3;
    if (typeof document < "u") return x$1((_a3 = document.documentElement) == null ? void 0 : _a3.lang);
  }
  findLocationDom() {
    if (l$3()) return x$1(this.storage.get()) ?? this.findLocationDocument() ?? this.findLocationNavigator();
  }
  findLocationNavigator() {
    var _a3;
    if (typeof navigator < "u") return x$1(navigator.language || ((_a3 = navigator.languages) == null ? void 0 : _a3[0]));
  }
}, gn = 60, _n = 2, er$1 = "0", tr$1 = class tr {
  constructor(e11) {
    __publicField(this, "value");
    __publicField(this, "configured");
    this.configured = e11 !== void 0, this.value = this.normalize(e11 === void 0 ? (/* @__PURE__ */ new Date()).getTimezoneOffset() : e11);
  }
  get() {
    return this.value;
  }
  set(e11) {
    return this.value = this.normalize(e11), this.configured = true, this;
  }
  getFormat(e11 = false) {
    if (e11 && !this.configured) return "";
    let t6 = Math.abs(this.value), n8 = Math.trunc(t6 / gn).toString().padStart(_n, er$1), r4 = (t6 % gn).toString().padStart(_n, er$1);
    return this.value > 0 ? `-${n8}:${r4}` : `+${n8}:${r4}`;
  }
  normalize(e11) {
    return Number.isFinite(e11) && Math.trunc(e11) || 0;
  }
}, nr$1 = class nr {
  constructor() {
    __publicField(this, "location", new hn());
    __publicField(this, "timezone");
    __publicField(this, "item");
    this.updateItem();
  }
  get() {
    return this.item;
  }
  set(e11, t6) {
    return this.location.set(e11, t6), this.updateItem(), this;
  }
  getByCode(e11) {
    return ge(fe(e11) ?? this.getList()[0], e11);
  }
  getByCodeFull(e11) {
    return v$2.getByCodeFull(e11);
  }
  getByCountry(e11) {
    return v$2.getByCountry(e11);
  }
  getByLanguage(e11) {
    return v$2.getByLanguage(e11);
  }
  getCountry() {
    return this.item.country;
  }
  getFirstDay() {
    return this.item.firstDay;
  }
  getItem() {
    return this.item;
  }
  getLanguage() {
    return this.item.language;
  }
  getList() {
    return v$2.get();
  }
  getLocation() {
    return this.item.location;
  }
  getLocationCountry() {
    return this.item.locationCountry;
  }
  getLocationLanguage() {
    return this.item.locationLanguage;
  }
  getStandard() {
    return this.item.standard;
  }
  getTimezone() {
    return this.getTimezoneObject().get();
  }
  getTimezoneFormat(e11 = false) {
    return this.getTimezoneObject().getFormat(e11);
  }
  setTimezone(e11) {
    return this.getTimezoneObject().set(e11), this;
  }
  setValueDefault(e11) {
    return this.location.setValueDefault(e11), this.updateItem(), this;
  }
  add(e11, t6) {
    return v$2.add(e11, t6), this.updateItem(), this;
  }
  addList(e11) {
    return e11 && (v$2.addList(e11), this.updateItem()), this;
  }
  find(e11) {
    return this.getByCode(e11);
  }
  toStandard(e11, t6, n8) {
    return he(e11, t6, n8);
  }
  getTimezoneObject() {
    return this.timezone ?? (this.timezone = new tr$1());
  }
  updateItem() {
    this.item = this.getByCode(this.location.get());
  }
}, rr$1 = "__ui:geo-instance__", A$2 = class A {
  constructor() {
  }
  static get() {
    return this.getObject().get();
  }
  static set(e11, t6) {
    this.getObject().set(e11, t6);
  }
  static getByCode(e11) {
    return this.getObject().getByCode(e11);
  }
  static getByCodeFull(e11) {
    return this.getObject().getByCodeFull(e11);
  }
  static getByCountry(e11) {
    return this.getObject().getByCountry(e11);
  }
  static getByLanguage(e11) {
    return this.getObject().getByLanguage(e11);
  }
  static getCountry() {
    return this.getObject().getCountry();
  }
  static getFirstDay() {
    return this.getObject().getFirstDay();
  }
  static getItem() {
    return this.getObject().getItem();
  }
  static getLanguage() {
    return this.getObject().getLanguage();
  }
  static getList() {
    return this.getObject().getList();
  }
  static getLocation() {
    return this.getObject().getLocation();
  }
  static getLocationCountry() {
    return this.getObject().getLocationCountry();
  }
  static getLocationLanguage() {
    return this.getObject().getLocationLanguage();
  }
  static getObject() {
    return D$2.get(rr$1, () => new nr$1());
  }
  static getStandard() {
    return this.getObject().getStandard();
  }
  static getTimezone() {
    return this.getObject().getTimezone();
  }
  static getTimezoneFormat(e11 = false) {
    return this.getObject().getTimezoneFormat(e11);
  }
  static setTimezone(e11) {
    this.getObject().setTimezone(e11);
  }
  static setValueDefault(e11) {
    this.getObject().setValueDefault(e11);
  }
  static add(e11, t6) {
    return this.getObject().add(e11, t6);
  }
  static addList(e11) {
    return this.getObject().addList(e11);
  }
  static find(e11) {
    return this.getObject().find(e11);
  }
  static toStandard(e11, t6, n8) {
    return this.getObject().toStandard(e11, t6, n8);
  }
};
function ir(e11) {
  return l$3() && e11 === window;
}
function j$2(e11) {
  if (!f$5(e11)) return l$3() ? h$3(e11) ? document.querySelector(e11) ?? void 0 : ir(e11) ? document.body ?? void 0 : e11 : h$3(e11) ? void 0 : e11;
}
function ar$1(e11) {
  return ir(e11) ? e11 : j$2(e11);
}
function or(e11) {
  var _a3;
  return (e11 == null ? void 0 : e11.isConnected) || !!((_a3 = j$2(e11)) == null ? void 0 : _a3.closest("html"));
}
function M$2(e11) {
  return t$y(e11) ? e11 : [e11];
}
var sr = class {
  constructor(e11, t6 = ["click"], n8, r4, i8) {
    __publicField(this, "listener");
    __publicField(this, "options");
    __publicField(this, "detail");
    __publicField(this, "element");
    __publicField(this, "elementControl");
    __publicField(this, "elementControlEdit");
    __publicField(this, "type");
    __publicField(this, "listenerRecent", (e11) => {
      var _a3;
      or(this.elementControl) ? ((_a3 = this.listener) == null ? void 0 : _a3.call(this.element, e11, this.detail), r$3(this.options) && this.options.once && this.stop()) : this.stop();
    });
    __publicField(this, "activity", false);
    __publicField(this, "activityItems", []);
    this.listener = n8, this.options = r4, this.detail = i8, this.element = ar$1(e11), this.elementControl = j$2(e11), this.type = M$2(t6);
  }
  isActive() {
    return this.activity;
  }
  getElement() {
    return this.element;
  }
  setDetail(e11) {
    return this.detail = e11, this;
  }
  setElement(e11) {
    let t6 = ar$1(e11);
    return this.elementControlEdit || (this.elementControl = j$2(e11)), this.element = t6, this.reset(), this;
  }
  setElementControl(e11) {
    return this.elementControl = j$2(e11), this.elementControlEdit = !f$5(this.elementControl), this.elementControlEdit || (this.elementControl = j$2(this.element)), this;
  }
  setListener(e11) {
    return this.listener = e11, this;
  }
  setOptions(e11) {
    return this.activity ? (this.stop(), this.options = e11, this.start()) : this.options = e11, this;
  }
  setType(e11) {
    return this.type = M$2(e11), this.reset(), this;
  }
  reset() {
    return this.activity && (this.stop(), this.start()), this;
  }
  dispatch(e11 = this.detail) {
    return this.type.forEach((t6) => {
      var _a3;
      return (_a3 = this.element) == null ? void 0 : _a3.dispatchEvent(new CustomEvent(t6, { detail: e11 }));
    }), this;
  }
  start() {
    return !this.activity && l$3() && (this.activity = true, this.activityItems = [], this.type.forEach((e11) => {
      this.element && !(e11 === "resize" && this.makeResize()) && !(e11 === "scroll-sync" && this.makeScroll()) && (this.element.addEventListener(e11, this.listenerRecent, this.options), this.activityItems.push({
        element: this.element,
        type: e11
      }));
    })), this;
  }
  stop() {
    return this.activity && (this.activity = false, this.activityItems.forEach(({ element: e11, type: t6, listener: n8, observer: r4 }) => {
      r4 ? r4.disconnect() : n8 ? e11 == null ? void 0 : e11.removeEventListener(t6, n8, this.options) : e11 == null ? void 0 : e11.removeEventListener(t6, this.listenerRecent, this.options);
    }), this.activityItems = []), this;
  }
  toggle(e11) {
    return e11 ? this.start() : this.stop();
  }
  isObserver() {
    return l$3() && "ResizeObserver" in window;
  }
  makeResize() {
    if (this.element instanceof HTMLElement && this.isObserver()) {
      let e11 = new ResizeObserver((e12) => this.listenerRecent(e12[0]));
      return e11.observe(this.element), this.activityItems.push({
        element: this.element,
        type: "resize",
        observer: e11
      }), true;
    }
    return false;
  }
  makeScroll() {
    if (this.element) {
      let e11 = false, t6 = this.activityItems, n8 = (n9) => {
        e11 || (e11 = true, requestAnimationFrame(() => {
          this.activity && this.activityItems === t6 && this.listenerRecent(n9), e11 = false;
        }));
      };
      return this.element.addEventListener("scroll", n8, this.options), this.element.addEventListener("resize", n8, this.options), this.activityItems.push({
        element: this.element,
        type: "scroll",
        listener: n8
      }, {
        element: this.element,
        type: "resize",
        listener: n8
      }), true;
    }
    return false;
  }
}, ei$1 = /^[+-]?[0-9]+(\.[0-9]+)?$/;
function N$2(e11) {
  switch (typeof e11) {
    case "number":
      return Number.isFinite(e11);
    case "bigint":
      return true;
    case "string":
      return ei$1.test(e11.trim());
    default:
      return false;
  }
}
async function F$2(...[e11, ...t6]) {
  return await S$1(e11, ...t6);
}
function I$2(e11, t6) {
  return e11.includes(t6);
}
function R$2(e11, t6) {
  if (r$3(e11) && t6) {
    for (let n8 in e11) if (Object.hasOwn(e11, n8) && !w$1(n8) && t6(e11[n8], n8, e11) === false) break;
  }
}
var oa = /^([\s\S]+)([-+]\d{2}:?\d{2}|Z)$/i, sa = /^(\d{4})(\d{2})(\d{2})$/, ca = /^(\d{4})(\d{2})$/, la = /^(\d{4})(\d{2})(\d{2}) (\d{2}):(\d{2}):(\d{2})$/, ua = /^\d{4}-\d{2}-\d{2}$/, da = /^\d{4}-\d{2}$/, fa = /^\d{4}$/, pa = /^\d{2}:\d{2}$/, ma = /^\d{2}:\d{2}:\d{2}$/;
function z$2(e11) {
  if (e11 instanceof Date) return e11;
  if (f$5(e11)) return /* @__PURE__ */ new Date();
  if (typeof e11 == "number") return new Date(e11);
  let t6 = e11.trim();
  if (t6 === "") return /* @__PURE__ */ new Date(NaN);
  let n8 = oa.exec(t6), r4, i8, a2, o5;
  return n8 ? (r4 = n8[1].trim(), i8 = n8[2]) : (r4 = t6, i8 = A$2.getTimezoneFormat(true)), a2 = (o5 = sa.exec(r4)) ? `${o5[1]}-${o5[2]}-${o5[3]}T00:00:00` : (o5 = ca.exec(r4)) ? `${o5[1]}-${o5[2]}-01T00:00:00` : (o5 = la.exec(r4)) ? `${o5[1]}-${o5[2]}-${o5[3]}T${o5[4]}:${o5[5]}:${o5[6]}` : ua.test(r4) ? `${r4}T00:00:00` : da.test(r4) ? `${r4}-01T00:00:00` : fa.test(r4) ? `${r4}-01-01T00:00:00` : pa.test(r4) ? `2000-01-01T${r4}:00` : ma.test(r4) ? `2000-01-01T${r4}` : r4.replace(" ", "T"), /* @__PURE__ */ new Date(`${a2.trim()}${i8}`);
}
function ha(e11, t6) {
  return e11 ? o$4(e11, (e12) => e12 == null ? void 0 : e12[t6], true) : [];
}
var ga = /[^-+\d., ]+/g, _a2 = /( [0-9]{3}[ ,.]|[0-9] [0-9])/, eo = / /g, to = /,/g, no$1 = /,[0-9]{3}[,.]/, ro$1 = /[.][0-9]{3}[,.]/, io$1 = /[.]/g;
function B$2(e11) {
  if (typeof e11 == "bigint") return e11;
  if (typeof e11 == "number") return Number.isFinite(e11) && e11 || 0;
  if (h$3(e11) && p$6(e11)) {
    let t6 = e11.replace(ga, "");
    return t6 = _a2.test(t6) ? t6.replace(eo, "").replace(to, ".") : no$1.test(t6) ? t6.replace(to, "") : ro$1.test(t6) ? t6.replace(io$1, "").replace(to, ".") : t6.replace(to, "."), parseFloat(t6) || 0;
  }
  return 0;
}
var ao$1 = /^([\S\s]+[\d ])([a-zA-Z]{3})$/i, oo = /^([\S\s]+[\d ])([a-zA-Z]+)$/i, so = /^./, co = ["literal", "currency"], lo = [
  "full",
  "datetime",
  "date",
  void 0,
  "year-month",
  "year"
], uo = [
  "full",
  "datetime",
  "date",
  void 0,
  "year-month",
  "month",
  "day-month"
], fo = [
  "full",
  "datetime",
  "date",
  void 0,
  "day",
  "day-month"
], po = [
  "full",
  "datetime",
  "time",
  "hour-minute",
  "hour"
], mo = [
  "full",
  "datetime",
  "time",
  "hour-minute",
  "minute"
], ho = [
  "full",
  "time",
  "second"
], go = 32, V$2 = class e2 {
  constructor(t6 = A$2.getLocation(), n8) {
    __publicField(this, "geo");
    __publicField(this, "errorCenter");
    this.geo = A$2.find(t6);
    let r4 = this.getLocation();
    if (r4 in W$1) return W$1[r4];
    this.errorCenter = n8 ?? (l$3() ? O$2.getItem() : void 0), e2.setLocationItem(t6, r4), e2.setItem(r4, this);
  }
  static isItem(e11 = A$2.getLocation()) {
    return this.getLocation(e11) in W$1;
  }
  static getInstance(t6 = A$2.getLocation()) {
    let n8 = this.getLocation(t6);
    return n8 in W$1 ? W$1[n8] : new e2(t6);
  }
  static getLocation(e11 = A$2.getLocation()) {
    if (e11 in U$1) return U$1[e11];
    let t6 = A$2.find(e11);
    return this.setLocationItem(e11, t6.standard), t6.standard;
  }
  getFirstDay() {
    return this.geo.firstDay;
  }
  getLocation() {
    return this.geo.standard;
  }
  setErrorCenter(e11) {
    return this.errorCenter = e11, this;
  }
  static setMaxItems(e11 = go) {
    H$1 = e11, Object.keys(U$1).length > H$1 && (U$1 = /* @__PURE__ */ Object.create(null)), Object.keys(W$1).length > H$1 && (W$1 = /* @__PURE__ */ Object.create(null));
  }
  display(e11, t6) {
    var _a3;
    let n8 = { type: "language" }, r4;
    t6 && (h$3(t6) ? n8.type = t6 : n8 = {
      ...n8,
      ...t6
    });
    try {
      this.hasIntl() && Intl.DisplayNames !== void 0 && (e11 ? r4 = new Intl.DisplayNames(this.getLocation(), n8).of(e11) : n8.type === "language" ? r4 = new Intl.DisplayNames(this.getLocation(), n8).of(this.geo.language) : n8.type === "region" && (r4 = new Intl.DisplayNames(this.getLocation(), n8).of(this.geo.country)));
    } catch (e12) {
      (_a3 = this.errorCenter) == null ? void 0 : _a3.on({
        group: "intl",
        code: "display",
        details: e12
      });
    }
    return r4 ?? e11 ?? "";
  }
  languageName(e11, t6) {
    let n8 = {
      type: "language",
      style: t6
    };
    return this.display(A$2.getByCode(e11).language, n8);
  }
  countryName(e11, t6) {
    let n8 = {
      type: "region",
      style: t6
    };
    return this.display(e11, n8);
  }
  fullName(e11, t6, n8, r4) {
    var _a3;
    let i8 = ((_a3 = this.geo) == null ? void 0 : _a3.nameFormat) ?? "fl", a2 = r4 && t6 ? `${t6[0].toUpperCase()}.` : t6, o5 = r4 && n8 ? `${n8[0].toUpperCase()}.` : n8, s6;
    switch (i8) {
      case "fsl":
        s6 = `${a2}${o5 ? ` ${o5}` : ""} ${e11}`;
        break;
      case "lf":
        s6 = `${e11} ${a2}`;
        break;
      case "lsf":
        s6 = `${e11}${o5 ? ` ${o5}` : ""} ${a2}`;
        break;
      default:
        s6 = `${a2} ${e11}`;
    }
    return s6;
  }
  number(e11, t6) {
    var _a3;
    return ((_a3 = this.numberObject(t6)) == null ? void 0 : _a3.format(B$2(e11))) || e11.toString();
  }
  decimal() {
    var _a3, _b2;
    return ((_b2 = (_a3 = this.numberObject()) == null ? void 0 : _a3.formatToParts(1.2).find((e11) => e11.type === "decimal")) == null ? void 0 : _b2.value) || ".";
  }
  currency(e11, t6, n8 = false) {
    let r4 = {
      style: "currency",
      currencyDisplay: "symbol",
      ...h$3(t6) ? { currency: t6 } : t6 || {}
    }, i8 = e11.toString().replace(ao$1, (...e12) => (r4.currency = String(e12[2]).toUpperCase(), String(e12[1])));
    if (n8) {
      let t7 = this.numberObject(r4);
      return t7 ? ha(t7.formatToParts(B$2(e11)).filter((e12) => !I$2(co, e12.type)), "value").join("") : e11.toString();
    }
    return "currency" in r4 ? this.number(typeof e11 == "number" ? e11 : i8, r4) : this.number(typeof e11 == "number" ? e11 : i8, {
      ...r4,
      style: "decimal"
    });
  }
  currencySymbol(e11, t6 = "symbol") {
    var _a3, _b2;
    return ((_b2 = (_a3 = this.numberObject({
      style: "currency",
      currencyDisplay: t6,
      currency: e11
    })) == null ? void 0 : _a3.formatToParts(100).find((e12) => e12.type === "currency")) == null ? void 0 : _b2.value) || e11;
  }
  unit(e11, t6) {
    let n8 = {
      style: "unit",
      ...h$3(t6) ? { unit: t6 } : t6 || {}
    }, r4 = e11.toString().replace(oo, (...e12) => (n8.unit = String(e12[2]).toLowerCase(), String(e12[1])));
    return this.number(r4, n8);
  }
  sizeFile(e11, t6 = "byte") {
    let n8 = B$2(e11);
    if (n8 > 1024 && h$3(t6)) switch (t6) {
      case "byte":
        return this.sizeFile(n8 / 1024, "kilobyte");
      case "kilobyte":
        return this.sizeFile(n8 / 1024, "megabyte");
      case "megabyte":
        return this.sizeFile(n8 / 1024, "gigabyte");
      case "gigabyte":
        return this.sizeFile(n8 / 1024, "terabyte");
      case "terabyte":
        return this.sizeFile(n8 / 1024, "petabyte");
    }
    return this.unit(e11, t6);
  }
  percent(e11, t6) {
    return this.number(e11, {
      style: "percent",
      ...t6 || {}
    });
  }
  percentBy100(e11, t6) {
    return this.percent(B$2(e11) / 100, t6);
  }
  plural(e11, t6, n8, r4) {
    var _a3;
    let i8 = B$2(e11), a2 = t6.split("|");
    if (a2.length > 1) try {
      if (this.hasIntl() && Intl.PluralRules !== void 0) {
        let e12 = new Intl.PluralRules(this.getLocation(), n8).select(i8), t7;
        switch (e12) {
          case "zero":
            t7 = a2[a2.length - 1];
            break;
          case "one":
            t7 = a2[0];
            break;
          case "two":
            t7 = a2[1];
            break;
          case "few":
            t7 = a2[3] ? a2[2] : a2[1];
            break;
          case "many":
            t7 = a2[3] || a2[2] || a2[1];
            break;
          case "other":
            t7 = a2.length === 6 ? a2[a2.length - 2] : a2[a2.length - 1];
        }
        return `${this.number(i8, r4)} ${t7 ?? ""}`.trim();
      }
    } catch (e12) {
      (_a3 = this.errorCenter) == null ? void 0 : _a3.on({
        group: "intl",
        code: "plural",
        details: e12
      });
    }
    return `${this.number(i8, r4)} ${a2[0] ?? ""}`.trim();
  }
  date(e11, t6, n8, r4) {
    let i8 = z$2(e11), a2 = h$3(n8), o5 = this.dateOptions(t6, a2 ? n8 : "short");
    return r4 && (o5.hour12 = false), a2 || Object.assign(o5, n8), i8.toLocaleString(this.getLocation(), o5);
  }
  relative(e11, t6, n8) {
    let r4 = z$2(e11), i8 = n8 || /* @__PURE__ */ new Date(), a2 = {
      numeric: "auto",
      ...h$3(t6) ? { style: t6 } : t6 || {}
    }, o5 = "second", s6 = (r4.getTime() - i8.getTime()) / 1e3;
    return Math.abs(s6) >= 60 && (o5 = "minute", s6 /= 60, Math.abs(s6) >= 60 && (o5 = "hour", s6 /= 60, Math.abs(s6) >= 24 && (o5 = "day", s6 /= 24, Math.abs(s6) >= 30 && (o5 = "month", s6 /= 30, Math.abs(s6) >= 12 && (o5 = "year", s6 /= 12))))), this.relativeByValue(s6, o5, a2);
  }
  relativeLimit(e11, t6, n8, r4, i8, a2, o5) {
    let s6 = z$2(e11), c5 = n8 || /* @__PURE__ */ new Date(), l4 = new Date(c5), u2 = new Date(c5);
    return l4.setDate(c5.getDate() - t6), u2.setDate(c5.getDate() + t6), s6 >= l4 && s6 <= u2 ? this.relative(s6, r4, c5) : this.date(s6, a2, i8, o5);
  }
  relativeByValue(e11, t6, n8) {
    var _a3;
    let r4 = {
      numeric: "auto",
      ...h$3(n8) ? { style: n8 } : n8 || {}
    };
    try {
      if (this.hasIntl() && Intl.RelativeTimeFormat !== void 0) return new Intl.RelativeTimeFormat(this.getLocation(), r4).format(Math.round(B$2(e11)), t6);
    } catch (e12) {
      (_a3 = this.errorCenter) == null ? void 0 : _a3.on({
        group: "intl",
        code: "relative",
        details: e12
      });
    }
    return "";
  }
  month(e11, t6) {
    var _a3;
    try {
      if (this.hasIntlDateTimeFormat()) return new Intl.DateTimeFormat(this.getLocation(), { month: t6 || "long" }).format(z$2(e11));
    } catch (e12) {
      (_a3 = this.errorCenter) == null ? void 0 : _a3.on({
        group: "intl",
        code: "datetime",
        details: e12
      });
    }
    return "";
  }
  months(e11) {
    var _a3;
    let t6 = [{
      label: "",
      value: void 0
    }];
    try {
      if (this.hasIntlDateTimeFormat()) {
        let n8 = new Date(2e3, 0, 1), r4 = new Intl.DateTimeFormat(this.getLocation(), { month: e11 || "long" });
        for (let e12 = 0; e12 < 12; e12++) n8.setMonth(e12), t6.push({
          label: r4.format(n8).replace(so, (e13) => e13.toUpperCase()),
          value: e12 + 1
        });
      }
    } catch (e12) {
      (_a3 = this.errorCenter) == null ? void 0 : _a3.on({
        group: "intl",
        code: "datetime",
        details: e12
      });
    }
    return t6;
  }
  weekday(e11, t6) {
    var _a3;
    try {
      if (this.hasIntlDateTimeFormat()) return new Intl.DateTimeFormat(this.getLocation(), { weekday: t6 || "long" }).format(z$2(e11));
    } catch (e12) {
      (_a3 = this.errorCenter) == null ? void 0 : _a3.on({
        group: "intl",
        code: "datetime",
        details: e12
      });
    }
    return "";
  }
  weekdays(e11) {
    var _a3;
    let t6 = [{
      label: "",
      value: void 0
    }];
    try {
      if (this.hasIntlDateTimeFormat()) {
        let n8 = new Date(2e3, 0, 2), r4 = new Intl.DateTimeFormat(this.getLocation(), { weekday: e11 || "long" }), i8 = this.geo.firstDay === "Mo" ? 1 : this.geo.firstDay === "Sa" ? -1 : this.geo.firstDay === "Fr" ? -2 : 0;
        n8.setDate(n8.getDate() + i8);
        for (let e12 = 0; e12 < 7; e12++) t6.push({
          label: r4.format(n8).replace(so, (e13) => e13.toUpperCase()),
          value: n8.getDay()
        }), n8.setDate(n8.getDate() + 1);
      }
    } catch (e12) {
      (_a3 = this.errorCenter) == null ? void 0 : _a3.on({
        group: "intl",
        code: "datetime",
        details: e12
      });
    }
    return t6;
  }
  time(e11) {
    return this.date(e11, "time");
  }
  hoursType() {
    var _a3;
    try {
      if (this.hasIntlDateTimeFormat()) {
        let { hour12: e11 } = new Intl.DateTimeFormat(this.getLocation(), { hour: "2-digit" }).resolvedOptions();
        return e11 === false ? "24" : "12";
      }
    } catch (e11) {
      (_a3 = this.errorCenter) == null ? void 0 : _a3.on({
        group: "intl",
        code: "datetime",
        details: e11
      });
    }
    return "12";
  }
  sort(e11, t6 = (e12, t7) => [e12, t7]) {
    if (this.hasIntl() && Intl.Collator !== void 0) {
      let n8 = new Intl.Collator(this.getLocation());
      return [...e11].sort((e12, r4) => n8.compare(...t6(e12, r4)));
    }
    return [...e11];
  }
  hasIntl() {
    return typeof Intl < "u";
  }
  hasIntlDateTimeFormat() {
    return this.hasIntl() && Intl.DateTimeFormat !== void 0;
  }
  static setItem(e11, t6) {
    e11 in W$1 || (Object.keys(W$1).length >= H$1 && (W$1 = /* @__PURE__ */ Object.create(null)), H$1 > 0 && (W$1[e11] = t6));
  }
  static setLocationItem(e11, t6) {
    e11 in U$1 || (Object.keys(U$1).length >= H$1 && (U$1 = /* @__PURE__ */ Object.create(null)), H$1 > 0 && (U$1[e11] = t6));
  }
  dateOptions(e11, t6 = "short") {
    let n8 = {};
    return I$2(lo, e11) && (n8.year = "numeric"), I$2(uo, e11) && (n8.month = t6), I$2(fo, e11) && (n8.day = "2-digit"), I$2(po, e11) && (n8.hour = "2-digit"), I$2(mo, e11) && (n8.minute = "2-digit"), I$2(ho, e11) && (n8.second = "2-digit"), n8;
  }
  numberObject(e11) {
    var _a3;
    try {
      if (this.hasIntl() && Intl.NumberFormat !== void 0) return new Intl.NumberFormat(this.getLocation(), e11);
    } catch (e12) {
      (_a3 = this.errorCenter) == null ? void 0 : _a3.on({
        group: "intl",
        code: "number",
        details: e12
      });
    }
  }
}, H$1 = go, U$1 = /* @__PURE__ */ Object.create(null), W$1 = /* @__PURE__ */ Object.create(null);
var ds = /[^\w-. ]+/g, fs = /[ ._]+/g, ps = new RegExp("(?<=[A-Z])[A-Z]", "g"), ms = /-+([a-zA-Z0-9])/g, hs = /^[A-Z]/, gs = /-+$/;
function K$2(e11) {
  if (!e11) return "";
  let t6 = e11.trim();
  return t6 ? t6.replace(ds, "").replace(fs, "-").replace(ps, (e12) => e12.toLowerCase()).replace(ms, (e12, t7) => t7.toUpperCase()).replace(hs, (e12) => e12.toLowerCase()).replace(gs, "") : "";
}
var el = 120, tl$1 = "--LOAD--", nl = /^@/, rl = (_d = class {
  static is(e11) {
    return e11 in this.icons || this.getName(e11) in this.icons;
  }
  static async get(e11, t6 = "", n8 = 18e4) {
    let r4 = this.getRaw(e11, t6);
    if (h$3(r4)) return r4 === tl$1 && n8 > 0 ? (await this.wait(), this.get(e11, t6, n8 - el)) : r4 === tl$1 ? "" : r4;
    try {
      let t7 = await S$1(r4), n9 = i$6(t7) ? t7.default : t7;
      if (!h$3(n9)) {
        let e12 = /* @__PURE__ */ TypeError("Icon loader must resolve to a string or a module with a string default export");
        return O$2.on({
          group: "icons",
          code: "invalid",
          details: e12
        }), "";
      }
      return this.add(e11, n9), n9;
    } catch (e12) {
      return O$2.on({
        group: "icons",
        code: "error",
        details: e12
      }), "";
    }
  }
  static getAsync(e11, t6 = "") {
    let n8 = this.getRaw(e11, t6);
    return h$3(n8) && n8 !== tl$1 ? n8 : "";
  }
  static getNameList() {
    return o$4(this.icons, (e11, t6) => t6.replace(nl, ""));
  }
  static getUrlGlobal() {
    return this.url;
  }
  static setConfig(e11) {
    e11.url && this.setUrl(e11.url), e11.list && this.addByList(e11.list);
  }
  static setUrl(e11) {
    this.url = e11;
  }
  static add(e11, t6) {
    this.icons[this.getName(e11)] = t6;
  }
  static addByList(e11) {
    o$4(e11, (e12, t6) => this.add(t6, e12));
  }
  static addGlobal(e11, t6) {
    this.icons[this.getName(e11)] = `${this.getUrlGlobal()}${t6}`;
  }
  static addLoad(e11) {
    this.icons[this.getName(e11)] = tl$1;
  }
  static reset() {
    this.icons = /* @__PURE__ */ Object.create(null), this.url = "/icons/";
  }
  static getName(e11) {
    return `@${e11}`;
  }
  static getRaw(e11, t6 = "") {
    return this.icons[this.getName(e11)] ?? this.icons[e11] ?? `${e11.replace(nl, t6 || this.url)}.svg`;
  }
  static wait() {
    return new Promise((e11) => setTimeout(() => e11(), el));
  }
}, __publicField(_d, "icons", /* @__PURE__ */ Object.create(null)), __publicField(_d, "url", "/icons/"), _d), il = /[^\w-. ]+/g, al = /[ ._]+/g, ol = new RegExp("(?<=[A-Z])([A-Z])", "g"), sl = /^[A-Z]/, cl = new RegExp("(?<=[\\w ])[A-Z]", "g"), ll = /[A-Z]/g;
function ul(e11) {
  return e11 ? e11.trim().replace(il, "").replace(al, "-").replace(ol, (e12) => e12.toLowerCase()).replace(sl, (e12) => e12.toLowerCase()).replace(cl, (e12) => `-${e12.toLowerCase()}`).replace(ll, (e12) => e12.toLowerCase()) : "";
}
function dl(e11, t6, n8) {
  let r4 = j$2(e11), i8 = ul(t6);
  if (!r4 || !("setAttribute" in r4) || !i8) return false;
  let a2 = S$1(n8);
  return f$5(a2) ? (r4.removeAttribute(i8), true) : typeof a2 == "boolean" ? ((function(e12, t7, n9) {
    t7.startsWith("aria-") ? e12.setAttribute(t7, n9 ? "true" : "false") : n9 ? e12.setAttribute(t7, "") : e12.removeAttribute(t7);
  })(r4, i8, a2), true) : h$3(a2) || typeof a2 == "number" && Number.isFinite(a2) || typeof a2 == "bigint" ? (r4.setAttribute(i8, a2.toString()), true) : false;
}
function fl(e11, t6, n8) {
  if (f$5(t6) || w$1(t6)) return false;
  let r4 = j$2(e11);
  if (!r4) return false;
  let a2 = Reflect.get(r4, t6), s6 = S$1(n8);
  return i$6(a2) && i$6(s6) ? ((function(e12, t7) {
    o$4(t7, (t8, n9) => {
      w$1(n9) || (e12[n9] = S$1(t8));
    });
  })(a2, s6), true) : Reflect.set(r4, t6, s6);
}
var pl = /\s*!important\s*$/i;
function ml(e11, t6) {
  let n8 = j$2(e11);
  if (!n8 || !("style" in n8) || !n8.style) return false;
  let r4 = n8.style, a2 = S$1(t6);
  return h$3(a2) ? (r4.cssText = a2, true) : i$6(a2) ? (R$2(a2, (e12, t7) => {
    let n9 = S$1(e12), i8 = t7.startsWith("--") ? t7 : ul(t7);
    f$5(n9) ? r4.removeProperty(i8) : r4.setProperty(i8, ...(function(e13) {
      let t8 = String(e13);
      return pl.test(t8) ? [t8.replace(pl, ""), "important"] : [t8, void 0];
    })(n9));
  }), true) : false;
}
function hl(e11, t6, n8) {
  if (!t6 || w$1(t6)) return false;
  let r4 = j$2(e11);
  return r4 ? t6 === "style" && ml(r4, n8) || !(t6 in r4) && dl(r4, t6.toString(), n8) ? true : fl(r4, t6, n8) : false;
}
function J$2(e11, t6 = "div", n8, r4) {
  if (!l$3()) return;
  let a2 = document.createElement(t6);
  return u$9(n8) ? n8(a2) : i$6(n8) && o$4(n8, (e12, t7) => {
    hl(a2, t7, e12);
  }), a2;
}
var rd = /[-.*+?^${}()|[\]\\/]/g;
function Q$1(e11) {
  return s$6(e11).replace(rd, (e12) => e12 === "-" ? "\\x2d" : `\\${e12}`);
}
function tp(e11, t6 = "ig", n8 = ":value") {
  let r4 = Q$1(e11);
  return new RegExp(n8.replace(/:value/g, () => r4), t6);
}
function gm(e11) {
  return typeof File == "function" && e11 instanceof File;
}
function rh(e11) {
  if (l$3()) return document.querySelector(e11) ?? void 0;
}
function ah(e11, t6, n8) {
  if (h$3(e11)) {
    let r4 = J$2(void 0, "img");
    return r4 && (r4.src = e11), r4;
  }
  if (typeof HTMLImageElement < "u" && e11 instanceof HTMLImageElement) return e11;
}
function oh(e11, t6 = "auto") {
  switch (t6) {
    case "auto":
      return e11.naturalWidth >= e11.naturalHeight;
    case "width":
      return true;
    case "height":
      return false;
  }
}
function sh(e11, t6 = 0, n8 = "auto", r4, i8) {
  if (!l$3() || !(t6 > 0)) return;
  let a2 = ah(e11);
  if (a2) {
    let { naturalWidth: e12, naturalHeight: o5 } = a2;
    if (e12 > 0 && o5 > 0 && (e12 > t6 && (n8 === "auto" || n8 === "width") || o5 > t6 && (n8 === "auto" || n8 === "height"))) {
      let s6 = oh(a2, n8), c5 = document.createElement("canvas"), l4 = c5.getContext("2d");
      if (l4) {
        c5.width = Math.max(1, Math.round(s6 ? t6 : e12 / o5 * t6)), c5.height = Math.max(1, Math.round(s6 ? o5 / e12 * t6 : t6)), l4.imageSmoothingEnabled = true, l4.imageSmoothingQuality = "high", l4.drawImage(a2, 0, 0, c5.width, c5.height);
        try {
          return i8 === void 0 ? c5.toDataURL(r4) : c5.toDataURL(r4, i8);
        } catch {
        }
      }
    }
  }
}
var lh = /* @__PURE__ */ new WeakSet();
function uh(e11) {
  e11 == null ? void 0 : e11.preventDefault(), e11 == null ? void 0 : e11.stopPropagation(), r$3(e11) && lh.add(e11);
}
var ng = "__ui:getElementId__", rg, ig = () => {
  let e11 = rg == null ? void 0 : rg();
  if (!f$5(e11) && e11 !== "") return String(e11);
  let t6 = D$2.get(ng, () => ({ id: 1e5 }));
  return `id-${t6.id++}`;
};
function ag(e11, t6) {
  if (e11) {
    let n8 = j$2(e11);
    if (n8) return p$6(n8.id) || n8.setAttribute("id", ig()), t6 ? `#${CSS.escape(n8.id)}${t6}`.trim() : n8.id;
  }
  return ig();
}
function lg(e11) {
  return r$3(e11) ? (t$y(e11) ? e11 : Object.values(e11))[0] : e11;
}
function h_(e11, t6) {
  return t6 in e11 && typeof e11[t6] == "number" ? e11[t6] : 0;
}
function g_(e11, t6, n8 = "smooth") {
  if (!l$3() || !r$3(e11) || !r$3(t6) || !u$9(e11.getBoundingClientRect) || !u$9(t6.getBoundingClientRect)) return;
  let i8 = e11.getBoundingClientRect(), a2 = t6.getBoundingClientRect(), o5 = h_(e11, "clientTop"), s6 = h_(e11, "clientLeft"), c5 = a2.top - (i8.top + o5), d4 = a2.left - (i8.left + s6);
  u$9(e11.scrollBy) ? e11.scrollBy({
    top: c5,
    left: d4,
    behavior: n8
  }) : "scrollTop" in e11 && "scrollLeft" in e11 && (e11.scrollTop += c5, e11.scrollLeft += d4);
}
function d1(e11) {
  if (!l$3()) return false;
  let t6 = j$2(e11);
  if (!t6 || "isConnected" in t6 && t6.isConnected === false) return false;
  if (u$9(t6.checkVisibility)) return t6.checkVisibility({
    checkOpacity: true,
    checkVisibilityCSS: true
  });
  let n8 = window.getComputedStyle(t6);
  if (!n8 || n8.display === "none" || n8.visibility === "hidden" || n8.visibility === "collapse" || n8.opacity === "0" || "offsetWidth" in t6 && "offsetHeight" in t6 && t6.offsetWidth === 0 && t6.offsetHeight === 0) return false;
  let r4 = t6.parentElement;
  for (; r4; ) {
    if (window.getComputedStyle(r4).opacity === "0") return false;
    r4 = r4.parentElement;
  }
  return true;
}
function p1(e11, t6) {
  if (!l$3() || !(e11 instanceof HTMLElement)) return false;
  let n8 = e11.tagName.toLowerCase();
  return !!(n8 === "input" || n8 === "textarea" || n8 === "select" || e11.isContentEditable || e11.contentEditable === "true" || e11.getAttribute("contenteditable") === "true" || e11.getAttribute("contenteditable") === "") && (!e11.readOnly && !e11.disabled);
}
function m1(e11, t6) {
  if (!e11 || e11.isComposing) return false;
  let n8 = e11;
  return n8.key !== "Enter" && n8.key !== " " && n8.key !== "Spacebar" && n8.code !== "Enter" && n8.code !== "NumpadEnter" && n8.code !== "Space" && n8.keyCode !== 13 && n8.keyCode !== 32 ? false : t6 === void 0 ? !p1(e11.target) : !t6;
}
function g1(e11) {
  return p$6(e11) || N$2(e11);
}
function a0(e11, n8) {
  if (f$5(e11)) return false;
  if (t$y(n8)) {
    let t6 = n8.length;
    if (t6 === 0) return false;
    if (n8.includes(e11)) return true;
    if (N$2(e11)) {
      let r4 = B$2(e11);
      for (let e12 = 0; e12 < t6; e12++) {
        let t7 = n8[e12];
        if (N$2(t7) && B$2(t7) === r4) return true;
      }
    }
    return false;
  }
  return N$2(e11) && N$2(n8) ? B$2(e11) === B$2(n8) : e11 === n8;
}
function s0(e11) {
  if (!e11) return false;
  let t6 = e11;
  return t6.key === "Tab" || t6.code === "Tab" || t6.keyCode === 9;
}
function lv(e11, t6 = 1) {
  let n8 = async () => await F$2(e11) ?? void 0;
  return l$3() && t6 > 0 ? new Promise((e12, r4) => {
    let i8 = 0, a2 = () => {
      requestAnimationFrame(async () => {
        try {
          ++i8 < t6 ? a2() : e12(await n8());
        } catch (e13) {
          r4(e13);
        }
      });
    };
    a2();
  }) : n8();
}
function pv(e11) {
  let t6 = K$2(e11);
  return t6.length === 0 ? "" : t6.charAt(0).toUpperCase() + t6.slice(1);
}
function mv(e11) {
  return pv(e11);
}
function ey(e11, t6, n8) {
  return t6 ? new V$2(n8).number(e11) : e11;
}
function ty(e11, t6, n8, r4) {
  let i8 = B$2(e11), a2 = B$2(t6);
  return (t6 || t6 === 0) && a2 < i8 ? `${ey(a2, n8, r4)}+` : ey(i8, n8, r4);
}
function rn2(e11, t6, n8) {
  let r4 = t6 == null ? void 0 : t6.id, i8 = t6 == null ? void 0 : t6.index, a2 = "";
  return h$3(e11) && (a2 += e11), n8 && (a2 += `.${n8}`), i8 && h$3(i8) && (a2 += `.${i8}`), r4 && (a2 += `.${r4}`), a2 || void 0;
}
function an(e11, t6, n8, r4) {
  let i8 = t6, a2 = t6 && "key" in t6;
  return t6 && a2 || (i8 = {
    ...t6,
    key: rn2(e11, t6, r4)
  }), h$4(e11, i8, n8);
}
function G$1(e11, t6) {
  if (!e11) return { ...t6 };
  if (!t6) return { ...e11 };
  let n8 = {
    ...e11,
    ...t6
  };
  return e11.class && t6.class && (n8.class = [e11.class, t6.class]), e11.style && t6.style && (n8.style = [e11.style, t6.style]), n8;
}
function K$1(e11) {
  return /* @__PURE__ */ isRef(e11) ? e11.value : e11;
}
var cn = class {
  constructor(e11 = {}, t6) {
    __publicField(this, "components");
    __publicField(this, "modification");
    __publicField(this, "caching", {});
    this.components = e11, this.modification = t6;
  }
  get(e11) {
    var _a3;
    return (_a3 = this.components) == null ? void 0 : _a3[e11];
  }
  is(e11) {
    var _a3;
    return !!((_a3 = this.components) == null ? void 0 : _a3[e11]);
  }
  getModification(e11, t6) {
    if (e11) {
      let n8 = this.caching[e11];
      return n8 || (n8 = computed(() => this.computeModification(e11)), this.caching[e11] = n8), t6 ? mergeProps(n8.value, t6) : n8.value;
    }
    return t6;
  }
  render(e11, t6, n8, r4) {
    let i8 = this.renderOne(e11, t6, n8, r4);
    return i8 ? [i8] : [];
  }
  renderOne(e11, t6, n8, r4) {
    if (this.is(e11)) {
      let i8 = r4 ?? e11;
      return an(this.get(e11), this.getModification(i8, t6), n8, i8);
    }
  }
  renderAdd(e11, t6, n8, r4, i8) {
    return e11.push(...this.render(t6, n8, r4, i8)), this;
  }
  computeModification(e11) {
    var _a3;
    let t6 = K$1((_a3 = this.modification) == null ? void 0 : _a3[e11]);
    if (t6 && i$6(t6)) {
      let e12 = {};
      return o$4(t6, (t7, n8) => {
        e12[n8] = K$1(t7);
      }), e12;
    }
    return {};
  }
}, un = class {
  constructor(e11) {
    __publicField(this, "name");
    __publicField(this, "className");
    __publicField(this, "designName");
    this.name = this.initName(e11), this.className = this.name.join("-"), this.designName = String(this.name[0]);
  }
  getDesign() {
    return this.designName;
  }
  getName() {
    return this.className;
  }
  getStatusClass(...e11) {
    return `${this.getName()}--${e11.join("--")}`;
  }
  getStyle(...e11) {
    return `--${this.getName()}-sys-${e11.join("-")}`;
  }
  getSubClass(...e11) {
    return `${this.getName()}__${e11.join("__")}`;
  }
  initName(e11) {
    return o$4(e11.split(".", 2), (e12) => K$2(e12));
  }
}, dn = class {
  constructor(e11, t6, n8) {
    __publicField(this, "props");
    __publicField(this, "options");
    __publicField(this, "naming");
    __publicField(this, "element", /* @__PURE__ */ shallowRef());
    __publicField(this, "components");
    __publicField(this, "emits");
    __publicField(this, "attrs");
    __publicField(this, "slots");
    __publicField(this, "classes", computed(() => this.updateClasses()));
    __publicField(this, "styles", computed(() => this.updateStyles()));
    this.props = t6, this.options = n8, this.naming = new un(e11), p$6(n8 == null ? void 0 : n8.components) && (this.components = new cn(n8.components, n8.compMod)), this.emits = n8 == null ? void 0 : n8.emits, this.attrs = useAttrs(), this.slots = useSlots();
  }
  getAttrs() {
    let { class: e11, style: t6, ...n8 } = this.attrs ?? {};
    return n8;
  }
  getKeyClass(e11) {
    var _a3, _b2;
    return {
      key: e11,
      class: (_b2 = (_a3 = this.classes) == null ? void 0 : _a3.value) == null ? void 0 : _b2[e11]
    };
  }
  getNaming() {
    return this.naming;
  }
  expose() {
    return {
      ...this.initExpose(),
      elementHtml: this.element
    };
  }
  render() {
    return () => this.initRender();
  }
  initSlot(e11, t6, n8 = {}) {
    var _a3;
    if (u$9((_a3 = this.slots) == null ? void 0 : _a3[e11])) {
      let r4 = renderSlot(this.slots, String(e11), n8);
      return t6 && t6.push(r4), r4;
    }
  }
  updateClasses() {
    var _a3, _b2, _c2;
    let e11 = this.initClasses(), t6 = (_b2 = (_a3 = this.options) == null ? void 0 : _a3.classes) == null ? void 0 : _b2.value;
    return {
      ...e11,
      ...t6,
      main: normalizeClass([
        e11 == null ? void 0 : e11.main,
        t6 == null ? void 0 : t6.main,
        (_c2 = this.attrs) == null ? void 0 : _c2.class
      ])
    };
  }
  updateStyles() {
    var _a3, _b2, _c2;
    return normalizeStyle([
      this.initStyles(),
      (_b2 = (_a3 = this.options) == null ? void 0 : _a3.styles) == null ? void 0 : _b2.value,
      (_c2 = this.attrs) == null ? void 0 : _c2.style
    ]);
  }
}, er = class {
  constructor() {
    __publicField(this, "onMounted");
    __publicField(this, "onUnmounted");
    __publicField(this, "animationFrameStops");
    __publicField(this, "eventStops");
    __publicField(this, "scope");
    __publicField(this, "watchStops");
  }
  setScope(e11) {
    return this.scope = e11, this;
  }
  stopAll() {
    return this.stopWatch(), this.stopAnimationFrame(), this.stopEventAll(), this;
  }
  stopAnimationFrame() {
    if (this.animationFrameStops) {
      let e11 = this.animationFrameStops;
      if (this.animationFrameStops = void 0, l$3()) for (let t6 of e11) cancelAnimationFrame(t6);
    }
    return this;
  }
  stopEventAll() {
    if (this.eventStops) {
      let e11 = Array.from(this.eventStops.values());
      this.eventStops = void 0;
      for (let t6 of e11) {
        let e12 = t6.item;
        t6.item = void 0, e12 == null ? void 0 : e12.stop();
      }
    }
    return this;
  }
  stopEventItem(...e11) {
    var _a3, _b2;
    if (this.eventStops) for (let t6 of this.getEventItemNames(e11)) {
      if (!this.eventStops) break;
      (_b2 = (_a3 = this.eventStops.get(t6)) == null ? void 0 : _a3.item) == null ? void 0 : _b2.stop();
    }
    return this;
  }
  stopWatch() {
    if (this.watchStops) {
      let e11 = this.watchStops;
      this.watchStops = void 0;
      for (let t6 of e11) t6();
    }
    return this;
  }
  hasEventItem(e11) {
    var _a3;
    return ((_a3 = this.eventStops) == null ? void 0 : _a3.has(e11)) ?? false;
  }
  getEventItem(e11) {
    var _a3;
    let t6 = (_a3 = this.eventStops) == null ? void 0 : _a3.get(e11);
    if (t6) return t6.item || (this.scope ? this.scope.active && (t6.item = this.scope.run(() => t6.callback())) : t6.item = t6.callback()), t6.item;
  }
  removeAnimationFrame(e11) {
    if (e11 !== void 0 && this.animationFrameStops) {
      if (this.animationFrameStops.length === 1 && this.animationFrameStops[0] === e11) {
        this.animationFrameStops = void 0;
        return;
      }
      let t6 = this.animationFrameStops.filter((t7) => t7 !== e11);
      this.animationFrameStops = t6.length > 0 ? t6 : void 0;
    }
  }
  removeEventItem(...e11) {
    if (this.eventStops) for (let t6 of this.getEventItemNames(e11)) {
      if (!this.eventStops) break;
      let e12 = this.eventStops.get(t6);
      if (e12) {
        let n8 = e12.item;
        e12.item = void 0, this.eventStops.delete(t6), this.eventStops.size === 0 && (this.eventStops = void 0), n8 == null ? void 0 : n8.stop();
      }
    }
    return this;
  }
  resetEventItem(...e11) {
    if (this.eventStops) for (let t6 of this.getEventItemNames(e11)) {
      if (!this.eventStops) break;
      let e12 = this.eventStops.get(t6);
      if (e12 == null ? void 0 : e12.item) {
        let t7 = e12.item;
        e12.item = void 0, t7.stop();
      }
    }
    return this;
  }
  registerAnimationFrame(...e11) {
    for (let t6 of e11) t6 !== void 0 && (this.animationFrameStops || (this.animationFrameStops = []), this.animationFrameStops.push(t6));
    return this;
  }
  registerEventItem(e11, t6, n8) {
    return this.hasEventItem(e11) || (this.eventStops || (this.eventStops = /* @__PURE__ */ new Map()), this.eventStops.set(e11, { callback: t6 })), n8 && this.startEventItem(e11), this;
  }
  registerWatch(...e11) {
    for (let t6 of e11) t6 && (this.watchStops || (this.watchStops = []), this.watchStops.push(t6));
    return this;
  }
  startAnimationFrame(e11, t6) {
    if (this.stopAnimationFrame(), l$3()) {
      let t7, n8 = false;
      t7 = requestAnimationFrame((r4) => {
        n8 = true, t7 !== void 0 && (this.removeAnimationFrame(t7), t7 = void 0), e11(r4);
      }), n8 || this.registerAnimationFrame(t7);
    } else t6 && e11(0);
    return this;
  }
  startEventItem(...e11) {
    var _a3;
    if (this.eventStops) for (let t6 of this.getEventItemNames(e11)) {
      if (!this.eventStops) break;
      (_a3 = this.getEventItem(t6)) == null ? void 0 : _a3.start();
    }
    return this;
  }
  getEventItemNames(e11) {
    return e11.length > 0 ? e11 : this.eventStops ? Array.from(this.eventStops.keys()) : [];
  }
}, tr2 = "default", nr2 = class extends er {
  constructor() {
    super(...arguments);
    __publicField(this, "timeoutStops");
  }
  stopAll() {
    return super.stopAll(), this.stopTimeoutAll(), this;
  }
  stopTimeout(...e11) {
    var _a3;
    if (this.timeoutStops) {
      let t6 = e11.length > 0 ? e11 : [tr2];
      for (let e12 of t6) {
        let t7 = (_a3 = this.timeoutStops) == null ? void 0 : _a3.get(e12);
        if (t7 !== void 0 && (this.removeTimeout(e12, t7), clearTimeout(t7), !this.timeoutStops)) break;
      }
    }
    return this;
  }
  stopTimeoutAll() {
    if (this.timeoutStops) {
      let e11 = Array.from(this.timeoutStops.values());
      this.timeoutStops = void 0;
      for (let t6 of e11) clearTimeout(t6);
    }
    return this;
  }
  hasTimeout(e11 = tr2) {
    var _a3;
    return ((_a3 = this.timeoutStops) == null ? void 0 : _a3.has(e11)) ?? false;
  }
  removeTimeout(e11, t6) {
    this.timeoutStops && this.timeoutStops.get(e11) === t6 && (this.timeoutStops.delete(e11), this.timeoutStops.size === 0 && (this.timeoutStops = void 0));
  }
  startTimeout(e11, t6 = 0, n8 = tr2) {
    this.stopTimeout(n8);
    let r4 = setTimeout(() => {
      this.removeTimeout(n8, r4), e11();
    }, t6);
    return this.timeoutStops || (this.timeoutStops = /* @__PURE__ */ new Map()), this.timeoutStops.set(n8, r4), this;
  }
}, rr = class {
  constructor(e11, t6, n8, r4, i8, a2, o5, s6 = true) {
    __publicField(this, "props");
    __publicField(this, "element");
    __publicField(this, "naming");
    __publicField(this, "components");
    __publicField(this, "slots");
    __publicField(this, "emits");
    __publicField(this, "constructors");
    __publicField(this, "instances", {});
    __publicField(this, "onMounted");
    __publicField(this, "onUnmounted");
    __publicField(this, "scope", getCurrentScope());
    __publicField(this, "isMounted", /* @__PURE__ */ ref(false));
    this.props = e11, this.element = t6, this.naming = n8, this.components = r4, this.slots = i8, this.emits = a2, this.constructors = o5, s6 && getCurrentInstance() && (onMounted(() => {
      var _a3;
      let e12 = Object.values(this.instances);
      this.isMounted.value = true, ((_a3 = this.scope) == null ? void 0 : _a3.active) && this.scope.run(() => {
        var _a4;
        this.callLifecycle("onMounted", e12), this.initConditions(), (_a4 = this.onMounted) == null ? void 0 : _a4.call(this);
      });
    }), onUnmounted(() => {
      var _a3;
      this.callLifecycle("onUnmounted"), (_a3 = this.onUnmounted) == null ? void 0 : _a3.call(this);
    }));
  }
  hasInstance(e11) {
    return d$4(this.instances, e11) && !!this.instances[e11];
  }
  getInstance(e11) {
    var _a3;
    let t6 = this.instances[e11];
    if (!t6) {
      let n8 = this.getConstructor(e11);
      n8 && ((_a3 = this.scope) == null ? void 0 : _a3.active) && this.scope.run(() => {
        var _a4, _b2;
        let r4 = ((_b2 = (_a4 = this.constructorItems[e11]) == null ? void 0 : _a4.parameters) == null ? void 0 : _b2.call(_a4)) ?? [];
        t6 = new n8(...r4), this.instances[e11] = t6, this.isLifecycle(t6) && (t6.setScope(this.scope), this.isMounted.value && this.callLifecycle("onMounted", [t6]));
      });
    }
    return t6;
  }
  callInstance(e11, t6, n8) {
    var _a3;
    let r4 = (_a3 = this.constructorItems[e11]) == null ? void 0 : _a3.canCreate;
    if (this.hasInstance(e11) || f$5(r4) || S$1(r4)) {
      let n9 = this.getInstance(e11);
      if (n9) return t6(n9);
    }
    return S$1(n8);
  }
  callInstanceArray(e11, t6) {
    return this.callInstance(e11, t6, []);
  }
  callInstanceBoolean(e11, t6) {
    return this.callInstance(e11, t6, false);
  }
  i(e11) {
    return this.getInstance(e11);
  }
  isLifecycle(e11) {
    return e11 instanceof er;
  }
  getConstructor(e11) {
    var _a3, _b2;
    return ((_a3 = this.constructors) == null ? void 0 : _a3[e11]) ? this.constructors[e11] : (_b2 = this.constructorItems[e11]) == null ? void 0 : _b2.item;
  }
  callLifecycle(e11, t6 = Object.values(this.instances)) {
    o$4(t6, (t7) => {
      var _a3;
      this.isLifecycle(t7) && (e11 === "onUnmounted" && t7.stopAll(), (_a3 = t7[e11]) == null ? void 0 : _a3.call(t7, this.scope));
    });
  }
  initConditions() {
    R$2(this.constructorItems, (e11, t6) => {
      (e11 == null ? void 0 : e11.conditions) && watch(e11.conditions, (e12) => {
        e12 && this.getInstance(t6);
      }, { immediate: true });
    });
  }
};
function q$1(e11) {
  return /* @__PURE__ */ isRef(e11) ? e11 : /* @__PURE__ */ ref(e11);
}
var J$1 = class J {
  static run(e11) {
    return this.getScope().run(e11);
  }
  static getScope() {
    return D$2.get("__ui:effect-scope-global__", () => effectScope(true));
  }
}, Y$1 = class Y {
  static get() {
    return D$2.get("__ui:geo-ref__", () => /* @__PURE__ */ shallowRef(A$2.get()));
  }
  static set(e11) {
    A$2.set(e11, true), this.get().value = A$2.get();
  }
  static getCountry() {
    return this.getProjection("__ui:geo-ref-country__", "country");
  }
  static getFirstDay() {
    return this.getProjection("__ui:geo-ref-first-day__", "firstDay");
  }
  static getLanguage() {
    return this.getProjection("__ui:geo-ref-language__", "language");
  }
  static getLocation() {
    return this.getProjection("__ui:geo-ref-location__", "location");
  }
  static getLocationCountry() {
    return this.getProjection("__ui:geo-ref-location-country__", "locationCountry");
  }
  static getLocationLanguage() {
    return this.getProjection("__ui:geo-ref-location-language__", "locationLanguage");
  }
  static getStandard() {
    return this.getProjection("__ui:geo-ref-standard__", "standard");
  }
  static setValueDefault(e11) {
    A$2.setValueDefault(e11), this.get().value = A$2.get();
  }
  static getProjection(e11, t6) {
    return D$2.get(e11, () => {
      let e12 = () => computed(() => this.get().value[t6]);
      return J$1.run(e12) ?? e12();
    });
  }
}, ar = class extends sr {
  constructor(e11, t6, n8 = ["click"], r4, i8, a2) {
    let o5 = q$1(e11), s6 = q$1(t6);
    super(o5.value, n8, r4, i8, a2), s6.value && this.setElementControl(s6.value), watch(o5, (e12) => this.setElement(e12)), watch(s6, (e12) => this.setElementControl(e12)), getCurrentScope() && onScopeDispose(() => this.stop());
  }
};
function lr(e11) {
  return K$1(S$1(e11));
}
var ur = class {
  constructor(e11) {
    __publicField(this, "selected");
    __publicField(this, "index", computed(() => {
      let e11 = lr(this.selected);
      if (!t$y(e11)) return e11;
      let t6 = /* @__PURE__ */ new Set();
      for (let n8 of e11) t6.add(this.getKey(n8));
      return t6;
    }));
    this.selected = e11;
  }
  has(e11) {
    let t6 = this.index.value;
    return t6 instanceof Set ? t6.has(this.getKey(e11)) : a0(e11, t6);
  }
  getKey(e11) {
    return N$2(e11) ? B$2(e11) : e11;
  }
}, dr = class e3 {
  constructor(e11, t6, n8, r4, i8, a2, o5, s6, c5, l4 = 0, u2 = 9999999, d4) {
    __publicField(this, "list");
    __publicField(this, "focus");
    __publicField(this, "highlight");
    __publicField(this, "highlightLengthStart");
    __publicField(this, "filterMode");
    __publicField(this, "selected");
    __publicField(this, "keyValue");
    __publicField(this, "keyLabel");
    __publicField(this, "lite");
    __publicField(this, "min");
    __publicField(this, "max");
    __publicField(this, "parent");
    __publicField(this, "selectionInstance");
    __publicField(this, "subList", /* @__PURE__ */ Object.create(null));
    __publicField(this, "data", computed(() => o$4(K$1(this.list) || [], (e11, t6) => this.initItem(t6, e11))));
    __publicField(this, "liteData", computed(() => {
      if (this.isLite()) {
        let e11 = [];
        for (let t6 of this.data.value) e11.push({
          parent: this.parent,
          index: t6.index,
          type: t6.type,
          label: t6.label,
          description: t6.description,
          value: t6.value
        });
        return e11;
      }
      return this.data.value;
    }));
    __publicField(this, "fullData", computed(() => {
      let e11 = this.getFocus(), t6 = this.getHighlight(), n8 = !f$5(this.getSelected());
      return o$4(this.data.value, (r4) => {
        var _a3;
        let i8 = n8 && this.selection.has(r4.index);
        return {
          ...r4,
          focus: e11 === r4.index,
          highlight: t6,
          filterMode: (_a3 = this.filterMode) == null ? void 0 : _a3.value,
          selected: i8,
          disabled: r4.disabled ?? (!i8 && r4.type === "item" && this.isSelectedMax.value)
        };
      });
    }));
    __publicField(this, "map", computed(() => {
      let e11 = [];
      return this.data.value.forEach((t6) => {
        switch (t6.type) {
          case "item":
            e11.push(t6);
            break;
          case "group":
          case "menu":
            e11.push(t6, ...this.getSubList(t6).map.value);
        }
      }), e11;
    }));
    __publicField(this, "mapItems", computed(() => this.map.value.filter((e11) => e11.type === "item")));
    __publicField(this, "items", computed(() => this.map.value.filter((e11) => this.isItem(e11))));
    __publicField(this, "highlightFirstItem", computed(() => {
      let e11 = this.getHighlight();
      if (e11 && e11.length >= this.getHighlightLengthStart()) {
        let t6 = tp(e11, "i");
        if (t6) return this.map.value.findIndex((e12) => {
          var _a3, _b2, _c2;
          return ((_a3 = e12.label) == null ? void 0 : _a3.toString().match(t6)) || ((_b2 = e12.index) == null ? void 0 : _b2.toString().match(t6)) || ((_c2 = e12.search) == null ? void 0 : _c2.toString().match(t6));
        });
      }
      return -1;
    }));
    __publicField(this, "isSelected", computed(() => {
      let e11 = this.getSelected();
      return !f$5(e11) && this.mapItems.value.findIndex((e12) => this.selection.has(e12.index)) !== -1;
    }));
    __publicField(this, "isSelectedMin", computed(() => {
      let e11 = Number(K$1(this.min) || 0);
      return e11 > 0 && this.selectedListInGroup.value.length >= e11;
    }));
    __publicField(this, "isSelectedMax", computed(() => {
      let e11 = Number(K$1(this.max) || 9999999);
      return e11 > 0 && this.selectedListInGroup.value.length >= e11;
    }));
    __publicField(this, "selectedList", computed(() => {
      let e11 = this.getSelected();
      return !f$5(e11) && this.isSelected.value ? this.mapItems.value.filter((e12) => this.selection.has(e12.index)) : [];
    }));
    __publicField(this, "selectedListInGroup", computed(() => {
      let e11 = this.getSelected();
      return !f$5(e11) && this.isSelected.value ? this.data.value.filter((e12) => this.selection.has(e12.index)) : [];
    }));
    __publicField(this, "selectedNames", computed(() => ha(this.selectedList.value, "label")));
    __publicField(this, "selectedValues", computed(() => ha(this.selectedList.value, "value")));
    this.list = e11, this.focus = t6, this.highlight = n8, this.highlightLengthStart = r4, this.filterMode = i8, this.selected = a2, this.keyValue = o5, this.keyLabel = s6, this.lite = c5, this.min = l4, this.max = u2, this.parent = d4, /* @__PURE__ */ isRef(e11) && watch(e11, () => {
      this.subList = /* @__PURE__ */ Object.create(null);
    });
  }
  isLite() {
    var _a3;
    return !!(((_a3 = this.lite) == null ? void 0 : _a3.value) && this.data.value.length > this.lite.value);
  }
  isFocus() {
    let e11 = this.getFocus();
    return !f$5(e11) && this.map.value.findIndex((t6) => t6.index === e11) !== -1;
  }
  isHighlight() {
    return this.highlightFirstItem.value !== -1;
  }
  isHighlightActive() {
    var _a3;
    return (((_a3 = this.getHighlight()) == null ? void 0 : _a3.length) ?? 0) < this.getHighlightLengthStart() || this.isHighlight();
  }
  getLength() {
    return this.data.value.length;
  }
  getLengthByMap() {
    return this.map.value.length;
  }
  getLengthByItems() {
    return this.items.value.length;
  }
  getFocus() {
    var _a3;
    return (_a3 = this.focus) == null ? void 0 : _a3.value;
  }
  getFocusItem() {
    return this.data.value.find((e11) => e11.index === this.getFocus());
  }
  getHighlight() {
    var _a3;
    return (_a3 = this.highlight) == null ? void 0 : _a3.value;
  }
  getHighlightLengthStart() {
    var _a3;
    return ((_a3 = this.highlightLengthStart) == null ? void 0 : _a3.value) ?? 2;
  }
  getSelected() {
    var _a3;
    return (_a3 = this.selected) == null ? void 0 : _a3.value;
  }
  getSelectedByStep(e11) {
    var _a3, _b2;
    let t6 = this.selectedList.value[0];
    return t6 ? (_a3 = this.getItemByStep(t6, e11)) == null ? void 0 : _a3.index : (_b2 = this.mapItems.value[0]) == null ? void 0 : _b2.index;
  }
  getSelectedNext() {
    return this.getSelectedByStep(1);
  }
  getSelectedPrev() {
    return this.getSelectedByStep(-1);
  }
  getItemByStep(e11, t6) {
    let n8 = this.mapItems.value, r4 = n8.findIndex((t7) => t7.index === e11.index);
    if (r4 !== -1) {
      let e12 = r4 + t6;
      if (e12 in n8) return n8[e12];
    }
    if (t6 > 0) return n8[0];
    if (t6 < 0) return n8[n8.length - 1];
  }
  getItemNext(e11) {
    return this.getItemByStep(e11, 1);
  }
  getItemPrev(e11) {
    return this.getItemByStep(e11, -1);
  }
  getIndexByStep(e11, t6) {
    let n8 = this.getItemByIndex(e11);
    if (n8) return this.getItemByStep(n8.item, t6);
  }
  getIndexNext(e11) {
    return this.getIndexByStep(e11, 1);
  }
  getIndexPrev(e11) {
    return this.getIndexByStep(e11, -1);
  }
  getItemByIndex(e11) {
    let t6 = this.map.value.findIndex((t7) => t7.index === e11);
    if (t6 !== -1) return {
      key: t6,
      item: this.map.value[t6]
    };
  }
  getItemByKey(e11) {
    return this.map.value[e11];
  }
  getFirstItemByParent(e11) {
    return this.map.value.find((t6) => this.isInParent(e11, t6));
  }
  getLastItemByParent(e11) {
    return this.map.value.filter((t6) => this.isInParent(e11, t6)).pop();
  }
  getSubList(t6) {
    var _a3;
    return t6.index in this.subList && K$1((_a3 = this.subList[t6.index]) == null ? void 0 : _a3.list) === K$1(t6.value) || (this.subList[t6.index] = new e3(t6.value, this.focus, this.highlight, this.highlightLengthStart, this.filterMode, this.selected, this.keyValue, this.keyLabel, this.lite, this.min, this.max, t6.index)), this.subList[t6.index];
  }
  get selection() {
    return this.selectionInstance ?? (this.selectionInstance = new ur(() => this.getSelected()));
  }
  isItem(e11) {
    return e11.type === "item" || e11.type === "group" || e11.type === "menu";
  }
  isInParent(e11, t6) {
    return t6.parent === e11 && this.isItem(t6);
  }
  getIndex(e11, t6, n8, r4) {
    return !f$5(e11) && !r$3(e11) ? e11 : !f$5(t6) && !r$3(t6) ? t6 : n8 && r4;
  }
  initItem(e11, t6) {
    var _a3, _b2;
    if (i$6(t6)) {
      let n8 = t6[((_a3 = this.keyValue) == null ? void 0 : _a3.value) ?? "value"], r4 = t6[((_b2 = this.keyLabel) == null ? void 0 : _b2.value) ?? "label"] ?? n8, i8 = this.getIndex(t6.index, n8, e11, r4);
      return {
        ...t6,
        parent: this.parent,
        index: i8,
        type: t6.type ?? "item",
        label: r4,
        value: n8
      };
    }
    return {
      parent: this.parent,
      index: e11.toString(),
      type: "item",
      label: t6,
      value: e11
    };
  }
}, ei = "__ui:router-item-ref__", X$1 = class X {
  static get() {
    return D$2.get(ei);
  }
  static set(e11) {
    D$2.set(ei, () => e11);
  }
  static getHref(e11, t6, n8, r4) {
    if (e11) {
      let i8 = this.getLink(e11, t6, n8, r4);
      if (i8) return { href: i8 };
    }
    return {};
  }
  static getLink(e11, t6, n8, r4) {
    var _a3;
    return (_a3 = this.get()) == null ? void 0 : _a3.resolve({
      name: e11,
      params: t6,
      query: n8,
      hash: r4
    }).href;
  }
  static setOneTime(e11) {
    this.get() || this.set(e11);
  }
  static push(e11) {
    let t6 = this.get();
    t6 && t6.push(e11).then();
  }
  static rawToHref(e11) {
    return i$6(e11) && "name" in e11 && h$3(e11.name) ? this.getHref(e11.name, e11.params, e11.query, e11.hash) : {};
  }
};
var no = (e11 = { rootMargin: "128px 0px" }) => {
  let t6 = {}, n8 = l$3() && "IntersectionObserver" in window ? new IntersectionObserver((e12) => {
    e12.forEach((e13) => {
      var _a3;
      let n9 = ag(e13.target);
      (_a3 = t6[n9]) == null ? void 0 : _a3.forEach((t7) => {
        t7.status.value = e13.isIntersecting, t7.ratio.value = e13.intersectionRatio, t7.entry.value = e13;
      });
    });
  }, e11) : void 0;
  return {
    intersectionObserver: n8,
    getItem(e12, n9) {
      if (!e12) return;
      let r4 = ag(e12);
      for (let e13 of t6[r4] ?? []) if (!n9 || e13.status === n9) return e13;
    },
    addLazyItem(e12) {
      let r4 = /* @__PURE__ */ shallowRef(!n8);
      if (n8) {
        let i8;
        i8 = watch(e12, (e13, a2, o5) => {
          if (e13) {
            let a3 = ag(e13), s6 = t6[a3] ?? /* @__PURE__ */ new Set(), c5 = s6.values().next().value, l4 = {
              status: r4,
              ratio: /* @__PURE__ */ shallowRef((c5 == null ? void 0 : c5.ratio.value) ?? 0),
              entry: /* @__PURE__ */ shallowRef(c5 == null ? void 0 : c5.entry.value),
              stopWatch: () => i8 == null ? void 0 : i8()
            };
            t6[a3] = s6, s6.add(l4), c5 && (r4.value = c5.status.value), s6.size === 1 && n8.observe(e13), o5(() => {
              s6.delete(l4), s6.size === 0 && (n8.unobserve(e13), delete t6[a3]);
            });
          }
        }, { immediate: true });
      }
      return r4;
    },
    removeLazyItem: (e12) => {
      var _a3;
      if (e12) {
        let n9 = ag(e12);
        n9 in t6 && ((_a3 = t6[n9]) == null ? void 0 : _a3.forEach((e13) => e13.stopWatch()));
      }
    },
    disconnectLazy: () => n8 == null ? void 0 : n8.disconnect()
  };
}, ro = () => D$2.get("__ui:lazy-item-by-margin-ref__", () => []), io = (e11) => {
  let t6 = ro(), n8 = t6.find((t7) => t7.rootMargin === e11);
  if (n8) return n8.item;
  let r4 = no({ rootMargin: e11 });
  return t6.push({
    rootMargin: e11,
    item: r4
  }), r4;
}, ao = (e11, t6 = "128px 0px") => {
  let n8 = io(t6), r4 = effectScope(), i8 = r4.run(() => n8.addLazyItem(e11));
  return {
    lazyItemStatus: i8,
    get lazyItem() {
      return n8.getItem(e11.value, i8);
    },
    removeLazyItem: () => {
      r4.stop();
    }
  };
};
function us(e11 = getCurrentScope()) {
  let t6 = 0, n8 = () => (e11 == null ? void 0 : e11.active) !== false, r4 = (t7) => {
    if (n8()) return e11 ? e11.run(t7) : t7();
  };
  return {
    scope: e11,
    is: n8,
    run: r4,
    runAsync: async (e12) => {
      if (!n8()) return;
      let i8 = ++t6, a2 = () => i8 === t6 && n8();
      try {
        let t7 = await r4(() => e12(a2));
        return a2() ? t7 : void 0;
      } catch (e13) {
        if (a2()) throw e13;
      }
    }
  };
}
var $$1 = "functional";
function ac(e11, t6) {
  return l$3() ? watchEffect((t7) => {
    let n8 = true;
    t7(() => {
      n8 = false;
    }), e11(() => n8, t7);
  }, t6) : () => {
  };
}
function oc(e11, t6, n8, r4) {
  let i8 = /* @__PURE__ */ shallowRef(S$1(t6)), { is: a2, run: o5 } = us(), c5 = true, l4 = async (t7) => {
    try {
      let r5 = await F$2(e11);
      t7() && a2() && r5 !== n8 && (i8.value = r5);
    } catch (e12) {
      t7() && a2() && (i8.value = void 0, O$2.on({
        group: $$1,
        code: "computed-async",
        details: e12
      }));
    }
  }, u2 = () => {
    c5 && a2() && (c5 = false, o5(() => ac(l4)));
  };
  return computed(() => (u2(), i8.value), r4);
}
function tl(e11, t6 = {}, n8 = "value", r4 = false) {
  let i8 = h$3(t6), a2 = i8 ? t6 : n8, o5 = i8 ? void 0 : t6;
  return f$5(e11) ? { ...o5 } : i$6(e11) && (d$4(e11, a2) || r4) ? G$1(o5, e11) : G$1(o5, { [a2]: e11 });
}
var e$3 = (e11) => `${e11}-a--static`;
var n$c = class n {
  static isTrueOrFalse(e11) {
    return e11 ? "true" : "false";
  }
  static activedescendant(e11) {
    return this.isDataToData("aria-activedescendant", e11);
  }
  static ariaModal(e11 = true) {
    return e11 ? { "aria-modal": this.isTrueOrFalse(e11) } : {};
  }
  static atomic(e11) {
    return { "aria-atomic": this.isTrueOrFalse(e11) };
  }
  static busy(e11) {
    return { "aria-busy": this.isTrueOrFalse(e11) };
  }
  static checked(e11) {
    return { "aria-checked": this.toBooleanOrToken(e11) };
  }
  static control(e11, t6, n8, r4) {
    return {
      ...this.isDataToData("id", e11),
      ...this.controls(t6),
      ...this.haspopup(n8),
      ...this.expanded(r4)
    };
  }
  static controls(e11) {
    return this.isDataToData("aria-controls", e11);
  }
  static current(e11) {
    return this.isDataToData("aria-current", this.toBooleanOrToken(e11));
  }
  static describedby(e11) {
    return this.isDataToData("aria-describedby", e11);
  }
  static disabled(e11 = true) {
    return e11 ? { "aria-disabled": this.isTrueOrFalse(e11) } : {};
  }
  static expanded(e11) {
    return { "aria-expanded": this.isTrueOrFalse(e11) };
  }
  static haspopup(e11) {
    return e11 && e11 !== "false" ? { "aria-haspopup": this.toBooleanOrToken(e11) } : {};
  }
  static hidden(e11 = true) {
    return { "aria-hidden": this.isTrueOrFalse(e11) };
  }
  static invalid(e11 = true) {
    return e11 && e11 !== "false" ? { "aria-invalid": this.toBooleanOrToken(e11) } : {};
  }
  static label(e11) {
    return this.isDataToData("aria-label", e11);
  }
  static labelledby(e11) {
    return this.isDataToData("aria-labelledby", e11);
  }
  static live(e11) {
    return this.isDataToData("aria-live", e11);
  }
  static modal(e11 = true, t6, n8) {
    return {
      ...this.ariaModal(e11),
      ...this.labelledby(t6),
      ...this.describedby(n8)
    };
  }
  static multiselectable(e11) {
    return { "aria-multiselectable": this.isTrueOrFalse(e11) };
  }
  static orientation(e11) {
    return this.isDataToData("aria-orientation", e11);
  }
  static pressed(e11) {
    return { "aria-pressed": this.toBooleanOrToken(e11) };
  }
  static readonly(e11 = true) {
    return e11 ? { "aria-readonly": this.isTrueOrFalse(e11) } : {};
  }
  static role(e11) {
    return this.isDataToData("role", e11);
  }
  static roledescription(e11) {
    return this.isDataToData("aria-roledescription", e11);
  }
  static selected(t6) {
    return f$5(t6) ? {} : { "aria-selected": this.isTrueOrFalse(t6) };
  }
  static sort(e11) {
    return this.isDataToData("aria-sort", e11);
  }
  static valueMinMax(e11, t6, n8) {
    return {
      ...this.isDefinedToData("aria-valuenow", e11),
      ...this.isDefinedToData("aria-valuemin", t6),
      ...this.isDefinedToData("aria-valuemax", n8)
    };
  }
  static isDataToData(e11, t6) {
    return t6 ? { [e11]: t6 } : {};
  }
  static isDefinedToData(t6, n8) {
    return !f$5(n8) && n8 !== "" && !Number.isNaN(n8) ? { [t6]: n8 } : {};
  }
  static toBooleanOrToken(e11) {
    return h$3(e11) ? e11 : this.isTrueOrFalse(e11);
  }
};
var t$x = class t {
  constructor(e11, t6) {
    __publicField(this, "props");
    __publicField(this, "progress");
    this.props = e11, this.progress = t6;
  }
  get aria() {
    return n$c.disabled(!this.isEnabled);
  }
  get isDisabled() {
    return !!this.props.disabled;
  }
  get isDisabledOrUndefined() {
    return this.isDisabled || void 0;
  }
  get isDynamic() {
    return !("dynamic" in this.props && !this.props.dynamic);
  }
  get isEnabled() {
    var _a3, _b2;
    return !this.props.disabled && !this.props.readonly && !((_b2 = (_a3 = this.progress) == null ? void 0 : _a3.call(this)) == null ? void 0 : _b2.is) && this.isDynamic;
  }
  get isReadonly() {
    return !!this.props.readonly;
  }
};
var i$5 = class i {
  constructor(e11, t6, n8) {
    __publicField(this, "props");
    __publicField(this, "enabled");
    __publicField(this, "emits");
    __publicField(this, "onClick", (e11, t6) => {
      if (this.isDisabled()) e11.preventDefault();
      else if (this.emits) {
        if (t6) this.isEnabled() && this.emit(e11, t6);
        else if (this.toRouter()) e11.preventDefault();
        else if (!this.isTargetHref(e11)) {
          let t7 = this.getOptions(e11);
          (this.isEnabled() || t7.type === "icon-trailing") && this.emit(e11, t7);
        }
      }
    });
    __publicField(this, "onKeydown", (e11, n8) => {
      this.isDisabled() || this.isTargetHref(e11) || m1(e11) && (this.onClick(e11, n8), e11.preventDefault());
    });
    this.props = e11, this.enabled = t6, this.emits = n8;
  }
  get binds() {
    return {
      ...this.href,
      onClick: this.onClick,
      onKeydown: this.onKeydown
    };
  }
  get expose() {
    return {
      getValue: () => this.getValue(),
      getDetail: () => {
        var _a3;
        return (_a3 = this.props) == null ? void 0 : _a3.detail;
      }
    };
  }
  get href() {
    var _a3, _b2, _c2, _d2;
    let t6 = (_a3 = this.props) == null ? void 0 : _a3.to;
    return i$6(t6) && "name" in t6 ? X$1.rawToHref(t6) : h$3(t6) && t6 || i$6(t6) && "path" in t6 ? { href: ((_b2 = X$1.get()) == null ? void 0 : _b2.resolve(t6).href) ?? ((_c2 = this.props) == null ? void 0 : _c2.href) } : { href: (_d2 = this.props) == null ? void 0 : _d2.href };
  }
  isDisabled() {
    var _a3, _b2;
    return !!((_b2 = (_a3 = this.enabled) == null ? void 0 : _a3.call(this)) == null ? void 0 : _b2.isDisabled);
  }
  isEnabled() {
    var _a3;
    let e11 = (_a3 = this.enabled) == null ? void 0 : _a3.call(this);
    return !e11 || e11.isEnabled;
  }
  isTargetHref(e11) {
    var _a3, _b2, _c2, _d2, _e2;
    let t6 = (_a3 = this.props) == null ? void 0 : _a3.href;
    return t6 && !((_b2 = this.props) == null ? void 0 : _b2.to) ? ((_e2 = (_d2 = (_c2 = e11.target) == null ? void 0 : _c2.closest) == null ? void 0 : _d2.call(_c2, "a[href]")) == null ? void 0 : _e2.getAttribute("href")) === t6 : false;
  }
  getOptions(e11) {
    var _a3;
    return {
      type: this.getTargetType(e11),
      value: this.getValue(),
      detail: (_a3 = this.props) == null ? void 0 : _a3.detail
    };
  }
  getTargetType(e11) {
    var _a3, _b2, _c2, _d2;
    return ((_d2 = (_c2 = (_b2 = (_a3 = e11.target) == null ? void 0 : _a3.closest) == null ? void 0 : _b2.call(_a3, "[data-event-type]")) == null ? void 0 : _c2.dataset) == null ? void 0 : _d2.eventType) ?? "click";
  }
  getValue() {
    var _a3, _b2;
    return ((_a3 = this.props) == null ? void 0 : _a3.value) ?? ((_b2 = this.props) == null ? void 0 : _b2.index);
  }
  emit(e11, t6) {
    this.emits && (this.emits("click", e11, t6), this.emits("clickLite", t6));
  }
  toRouter() {
    var _a3;
    let t6 = (_a3 = this.props) == null ? void 0 : _a3.to;
    return t6 && this.isEnabled() ? (X$1.push(t6), true) : false;
  }
};
var u$8 = {
  delay: 0,
  delayHide: 0
}, d$3 = class d extends nr2 {
  constructor(e11, t6) {
    super();
    __publicField(this, "props");
    __publicField(this, "isActive");
    __publicField(this, "visible");
    __publicField(this, "onMounted", () => {
      this.stopWatch(), this.switch(), this.registerWatch(watch(this.isActive, this.switch));
    });
    __publicField(this, "switch", () => {
      this.stopTimeout(), this.isActive() ? this.visible.value || this.toVisible() : this.visible.value && this.toHide();
    });
    this.props = e11, this.isActive = t6, this.visible = /* @__PURE__ */ ref(this.isActive() && B$2(this.props.delay ?? u$8.delay) <= 0);
  }
  static is(e11, t6) {
    return !!(t6 || e11.active);
  }
  setVisible(e11, t6) {
    let n8 = B$2(t6 ?? 0);
    n8 > 0 ? this.startTimeout(() => {
      this.visible.value = e11;
    }, n8) : this.visible.value = e11;
  }
  toHide() {
    this.setVisible(false, this.props.delayHide ?? u$8.delayHide);
  }
  toVisible() {
    this.setVisible(true, this.props.delay ?? u$8.delay);
  }
}, f$4 = "skeleton-status", p$5 = class i2 extends rr {
  constructor(a2, o5, s6, c5, l4, u2, d4, p5 = true) {
    super(a2, o5, s6, c5, l4, u2, d4, p5);
    __publicField(this, "classesSkeleton");
    __publicField(this, "constructorItems", { visible: {
      item: d$3,
      parameters: () => [this.props, this.isActive],
      canCreate: () => this.isActive(),
      conditions: () => this.isActive()
    } });
    __publicField(this, "status");
    __publicField(this, "isActive", () => {
      var _a3;
      return d$3.is(this.props, (_a3 = this.status) == null ? void 0 : _a3.value);
    });
    this.classesSkeleton = i2.getClassesList(this.naming.getName()), getCurrentInstance() && (this.status = inject(f$4, void 0), provide(f$4, computed(() => this.isVisible())));
  }
  static getClassesList(e11) {
    return {
      classText: `${e11}__text`,
      classTextVariant: `${e11}__textVariant`,
      classBackground: `${e11}__background`,
      classBackgroundAfter: `${e11}__backgroundAfter`,
      classBackgroundBefore: `${e11}__backgroundBefore`,
      classBackgroundVariant: `${e11}__backgroundVariant`,
      classBorder: `${e11}__border`,
      classBorderVariant: `${e11}__borderVariant`,
      classNone: `${e11}__none`
    };
  }
  static getClassesListByDesign(e11) {
    return this.getClassesList(`${e11}-skeleton`);
  }
  get aria() {
    return n$c.busy(this.isActive() || this.isVisible());
  }
  get binds() {
    return this.isInvisible() ? {
      inert: true,
      ...this.aria
    } : this.aria;
  }
  get classes() {
    return {
      [this.naming.getStatusClass("active")]: this.isActive(),
      [this.naming.getStatusClass("visible")]: this.isVisible(),
      [this.naming.getStatusClass("invisible")]: this.isInvisible()
    };
  }
  isInvisible() {
    return !!(this.props.invisible && (this.isActive() || this.isVisible()));
  }
  isVisible() {
    return this.callInstanceBoolean("visible", (e11) => e11.visible.value);
  }
};
var i$4 = class i3 {
  constructor(e11, t6, n8) {
    __publicField(this, "props");
    __publicField(this, "naming");
    __publicField(this, "classesList");
    __publicField(this, "classesSkeleton");
    __publicField(this, "status", getCurrentInstance() ? inject(f$4, void 0) : void 0);
    this.props = e11, this.naming = t6, this.classesList = n8, this.classesSkeleton = p$5.getClassesListByDesign(t6.getDesign());
  }
  static is(e11) {
    return !!(e11 == null ? void 0 : e11.isSkeleton);
  }
  get binds() {
    return { isSkeleton: this.props.isSkeleton };
  }
  get classes() {
    let e11 = {};
    return this.classesList && this.props.isSkeleton && this.classesList.forEach((t6) => {
      e11[this.classesSkeleton[t6]] = true;
    }), e11;
  }
  isSkeleton() {
    return !!(this.status && this.status.value);
  }
};
var c$5 = class c {
  constructor(e11, t6, n8, r4, i8, a2, o5, s6, c5, l4) {
    __publicField(this, "props");
    __publicField(this, "naming");
    __publicField(this, "classesExtra");
    __publicField(this, "slots");
    __publicField(this, "elementsExtra");
    __publicField(this, "labelReplacing");
    __publicField(this, "alternativeSlots");
    __publicField(this, "skeleton");
    __publicField(this, "tag");
    __publicField(this, "ignoreLabelIfSlot");
    __publicField(this, "elementIdDefault", ag());
    this.props = e11, this.naming = t6, this.classesExtra = n8, this.slots = r4, this.elementsExtra = i8, this.labelReplacing = a2, this.alternativeSlots = o5, this.skeleton = s6, this.tag = c5, this.ignoreLabelIfSlot = l4;
  }
  static is(e11, t6) {
    return !!(g1(e11 == null ? void 0 : e11.label) || t6 && ("default" in t6 && u$9(t6.default) || "label" in t6 && u$9(t6.label)));
  }
  get id() {
    return this.getProps().labelId || this.elementIdDefault;
  }
  get is() {
    var _a3;
    if (this.hasSlot()) return true;
    let e11 = this.getProps().label;
    return !!(g1(e11) || g1((_a3 = this.labelReplacing) == null ? void 0 : _a3.value));
  }
  render(n8, r4 = {}) {
    var _a3;
    if (!this.is) return [];
    let i8 = [
      ...this.initLabel(),
      ...this.initLabelReplacing(),
      ...this.initSlot()
    ];
    return this.elementsExtra && i8.push(...this.elementsExtra()), n8 && i8.push(...n8), i8.length > 0 ? [an(((_a3 = lr(this.tag)) == null ? void 0 : _a3.trim()) || "span", mergeProps({
      id: this.id,
      class: this.getClassName()
    }, r4), i8, "label")] : [];
  }
  hasSlot() {
    return this.slots ? this.alternativeSlots ? "label" in this.slots && u$9(this.slots.label) : "default" in this.slots && u$9(this.slots.default) : false;
  }
  getClassName() {
    let e11 = [this.naming.getSubClass("label")], t6 = this.getSkeleton();
    return this.classesExtra && (t$y(this.classesExtra) ? e11.push(...this.classesExtra) : e11.push(this.classesExtra)), t6 && e11.push(t6.classes), e11;
  }
  getProps() {
    return lr(this.props);
  }
  getSkeleton() {
    if (i$4.is(this.getProps())) return lr(this.skeleton);
  }
  initLabel() {
    var _a3;
    if (this.ignoreLabelIfSlot && this.hasSlot()) return [];
    let e11 = this.getProps().label;
    return !g1((_a3 = this.labelReplacing) == null ? void 0 : _a3.value) && g1(e11) ? [e11] : [];
  }
  initLabelReplacing() {
    var _a3;
    return this.ignoreLabelIfSlot && this.hasSlot() ? [] : g1((_a3 = this.labelReplacing) == null ? void 0 : _a3.value) ? [an("span", { innerHTML: this.labelReplacing.value }, void 0, "highlight")] : [];
  }
  initSlot() {
    if (this.slots) {
      if (this.alternativeSlots) {
        if ("label" in this.slots && u$9(this.slots.label)) return [this.slots.label({})];
      } else if ("default" in this.slots && u$9(this.slots.default)) return [this.slots.default({})];
    }
    return [];
  }
};
var i$3 = class i4 {
  constructor(e11, t6, n8, r4) {
    __publicField(this, "props");
    __publicField(this, "naming");
    __publicField(this, "components");
    __publicField(this, "extra");
    __publicField(this, "renderIcon", () => this.components && this.isIcon() ? this.components.render("icon", this.iconBind) : []);
    this.props = e11, this.naming = t6, this.components = n8, this.extra = r4;
  }
  static is(e11) {
    return !!(e11 == null ? void 0 : e11.icon);
  }
  get iconBind() {
    return tl(this.getProps().icon, mergeProps(this.getExtra() ?? {}, this.getClasses(), this.getEventType()), "icon");
  }
  isIcon() {
    return !!this.getProps().icon;
  }
  getClasses(e11 = "icon") {
    return { class: [this.naming.getSubClass(e11)] };
  }
  getEventType(e11 = "icon") {
    return { "data-event-type": e11 };
  }
  getExtra() {
    return lr(this.extra);
  }
  getProps() {
    return S$1(this.props);
  }
};
var i$2 = class i5 extends i$3 {
  constructor(e11, t6, n8, r4, i8, a2, o5 = false, s6 = false) {
    super(e11, t6, n8, r4);
    __publicField(this, "props");
    __publicField(this, "naming");
    __publicField(this, "components");
    __publicField(this, "extra");
    __publicField(this, "turn");
    __publicField(this, "dir");
    __publicField(this, "start");
    __publicField(this, "end");
    this.props = e11, this.naming = t6, this.components = n8, this.extra = r4, this.turn = i8, this.dir = a2, this.start = o5, this.end = s6;
  }
  get iconBind() {
    let r4 = this.getProps();
    return tl(r4.icon, mergeProps({
      active: r4.selected,
      turn: lr(this.turn) ?? r4.iconTurn,
      hide: r4.iconHide,
      asPalette: r4.iconPalette,
      animationType: "type2",
      dir: lr(this.dir) ?? r4.iconDir,
      start: lr(this.start),
      end: lr(this.end)
    }, this.getExtraIcon() ?? {}, r4.iconAttrs ?? {}, this.getClasses("icon"), this.getEventType()), "icon");
  }
  getExtraIcon() {
    return this.getExtra();
  }
};
var i$1 = class i6 extends i$2 {
  constructor(e11, t6, n8, r4, i8, a2) {
    super(e11, t6, n8, r4, () => this.isTurn(), () => this.isDir(), true);
    __publicField(this, "props");
    __publicField(this, "naming");
    __publicField(this, "components");
    __publicField(this, "extra");
    __publicField(this, "extraIcon");
    __publicField(this, "extraTrailing");
    __publicField(this, "render", () => [...this.renderIcon(), ...this.renderIconTrailing()]);
    __publicField(this, "renderIconTrailing", () => this.components && this.isIconTrailing() ? this.components.render("icon", this.trailingBind, void 0, "iconTrailing") : []);
    this.props = e11, this.naming = t6, this.components = n8, this.extra = r4, this.extraIcon = i8, this.extraTrailing = a2;
  }
  static is(e11) {
    return !!((e11 == null ? void 0 : e11.icon) || (e11 == null ? void 0 : e11.iconTrailing));
  }
  get trailingBind() {
    let t6 = this.getProps();
    return tl(t6.iconTrailing, mergeProps({
      turn: t6.iconTurn,
      asPalette: t6.iconTrailingPalette || t6.iconPalette,
      dir: t6.iconDir,
      end: true,
      high: true
    }, this.getExtraTrailing() ?? {}, t6.iconAttrs ?? {}, this.getClasses("trailing"), this.getEventType("icon-trailing")), "icon");
  }
  isIconTrailing() {
    return !!this.getProps().iconTrailing;
  }
  hasAtLeastOneIcon() {
    let e11 = this.getProps();
    return !!(e11.iconTrailing || e11.icon);
  }
  isDir() {
    let e11 = this.getProps();
    return !(e11.iconTrailing || e11.iconTrailingDirOnly || !e11.iconDir);
  }
  isTurn() {
    let e11 = this.getProps();
    return !(e11.iconTrailing || e11.iconTrailingTurnOnly || !e11.iconTurn);
  }
  getExtraIcon() {
    let n8 = this.getExtra(), r4 = lr(this.extraIcon);
    return n8 && r4 ? mergeProps(n8, r4) : r4 ?? n8;
  }
  getExtraTrailing() {
    let n8 = this.getExtra(), r4 = lr(this.extraTrailing);
    return n8 && r4 ? mergeProps(n8, r4) : r4 ?? n8;
  }
};
var s$5 = class s extends er {
  constructor(e11, t6, n8, r4, i8) {
    super();
    __publicField(this, "props");
    __publicField(this, "naming");
    __publicField(this, "components");
    __publicField(this, "extra");
    __publicField(this, "index");
    __publicField(this, "element", /* @__PURE__ */ shallowRef());
    __publicField(this, "exposeItems");
    __publicField(this, "hasInitElement", true);
    __publicField(this, "binds", computed(() => nt$1(this.toBinds())));
    __publicField(this, "render", (e11, t6, n8 = () => this.is, r4) => this.initRender(e11, t6, n8, r4));
    this.props = e11, this.naming = t6, this.components = n8, this.extra = r4, this.index = i8;
  }
  get expose() {
    return this.toExpose();
  }
  get is() {
    return true;
  }
  getElement() {
    return this.element.value;
  }
  getAttrs(e11) {
    return e11 ? mergeProps(e11, this.binds.value) : this.binds.value;
  }
  getClassName() {
    return this.naming.getSubClass(this.name);
  }
  getExposeItem(e11) {
    return (...t6) => {
      var _a3, _b2;
      let n8 = ((_b2 = (_a3 = this.element.value) == null ? void 0 : _a3[e11.method ?? e11.name]) == null ? void 0 : _b2.call(_a3, ...t6)) ?? e11.defaultValue;
      if (n8 === void 0 && e11.type !== "boolean") return n8;
      switch (e11.type) {
        case "boolean":
          return !!n8;
        case "number":
          return Number(n8);
        case "string":
          return String(n8);
        default:
          return n8;
      }
    };
  }
  getExtra() {
    return lr(this.extra);
  }
  getProps() {
    return nt$1(S$1(this.props) ?? {});
  }
  getPropsAttrs() {
    return this.propsAttrsName ? this.getProps()[this.propsAttrsName] : void 0;
  }
  initRender(e11, t6, n8 = () => this.is, r4) {
    return this.components && n8() ? this.components.render(this.name, this.getAttrs(t6), e11, r4 ?? this.index) : [];
  }
  toBinds() {
    let e11 = mergeProps(nt$1(this.getExtra() ?? {}), nt$1(this.getPropsAttrs() ?? {}), { class: this.getClassName() });
    return this.hasInitElement ? {
      ref: this.element,
      ...e11
    } : e11;
  }
  toExpose() {
    let e11 = {};
    return this.exposeItems && this.exposeItems.forEach((t6) => {
      e11[t6.name] = this.getExposeItem(t6);
    }), e11;
  }
};
var o$3 = class o extends s$5 {
  constructor() {
    super(...arguments);
    __publicField(this, "name", "progress");
    __publicField(this, "propsAttrsName");
    __publicField(this, "hasInitElement", false);
    __publicField(this, "hasRendered", false);
    __publicField(this, "aria", computed(() => n$c.disabled(this.is)));
    __publicField(this, "render", (e11, t6, n8, r4) => {
      let i8 = this.initRender(e11, t6, n8 ?? (() => this.is || this.hasRendered), r4);
      return i8.length > 0 && (this.hasRendered = true), i8;
    });
  }
  static is(e11) {
    let t6 = e11 == null ? void 0 : e11.loading;
    return i$6(t6) ? t6.visible === void 0 || !!t6.visible : !!t6;
  }
  get is() {
    return o.is(this.getProps());
  }
  getClassName() {
    return this.naming.getSubClass("loading");
  }
  getExtra() {
    let e11 = this.getProps().loading, i8 = super.getExtra();
    return i$6(e11) && e11.visible === void 0 && e11.value === void 0 ? tl(mergeProps(e11, { visible: true }), i8, "visible", true) : tl(e11, i8, "visible", true);
  }
};
var e$2 = class e4 {
  constructor(e11, t6, n8) {
    __publicField(this, "naming");
    __publicField(this, "enabled");
    __publicField(this, "components");
    __publicField(this, "render", () => {
      var _a3, _b2;
      if ((_a3 = this.components) == null ? void 0 : _a3.is("ripple")) {
        let e11 = (_b2 = this.enabled) == null ? void 0 : _b2.call(this);
        if (!e11 || e11.isEnabled) return this.components.render("ripple", { class: this.naming.getSubClass("ripple") });
      }
      return [];
    });
    this.naming = e11, this.enabled = t6, this.components = n8;
  }
  static is(e11) {
    return !(e11 == null ? void 0 : e11.disabled) && !(e11 == null ? void 0 : e11.readonly) && !(e11 == null ? void 0 : e11.loading);
  }
};
var p$4 = class p extends rr {
  constructor() {
    super(...arguments);
    __publicField(this, "constructorItems", {
      enabled: {
        item: t$x,
        parameters: () => [this.props, () => this.callInstance("progress", (e11) => e11)]
      },
      event: {
        item: i$5,
        parameters: () => [
          this.props,
          () => this.i("enabled"),
          this.emits
        ]
      },
      icon: {
        item: i$1,
        canCreate: () => i$1.is(this.props),
        parameters: () => [
          this.props,
          this.naming,
          this.components,
          () => ({ disabled: this.props.disabled }),
          { noPointerEvents: true }
        ]
      },
      label: {
        item: c$5,
        canCreate: () => c$5.is(this.props, this.slots),
        parameters: () => [
          this.props,
          this.naming,
          void 0,
          this.slots
        ]
      },
      progress: {
        item: o$3,
        canCreate: () => o$3.is(this.props),
        parameters: () => [
          this.props,
          this.naming,
          this.components,
          {
            circular: true,
            inverse: true
          }
        ]
      },
      ripple: {
        item: e$2,
        canCreate: () => e$2.is(this.props),
        parameters: () => [
          this.naming,
          () => this.i("enabled"),
          this.components
        ]
      },
      skeleton: {
        item: i$4,
        canCreate: () => i$4.is(this.props),
        parameters: () => [
          this.props,
          this.naming,
          ["classBackground"]
        ]
      }
    });
  }
  get aria() {
    let e11 = { ...n$c.label(this.props.ariaLabel) }, t6 = this.callInstance("progress", (e12) => e12.aria.value);
    return t6 && Object.assign(e11, t6), this.isTagNotButton() ? {
      tabindex: "0",
      ...e11,
      ...n$c.role("button"),
      ...n$c.disabled(!this.i("enabled").isEnabled)
    } : e11;
  }
  get binds() {
    return {
      type: this.props.type ?? (this.tag === "button" ? "button" : void 0),
      "data-value": this.props.value,
      disabled: this.i("enabled").isDisabledOrUndefined,
      ...this.eventList,
      ...this.aria
    };
  }
  get classes() {
    let e11 = this.callInstance("icon", (e12) => e12.isIcon(), false), t6 = this.callInstance("skeleton", (e12) => e12.classes), n8 = {
      [this.naming.getStatusClass("icon")]: e11,
      [e$3(this.naming.getDesign())]: true
    };
    return t6 && Object.assign(n8, t6), n8;
  }
  get eventList() {
    let e11 = this.i("event"), t6 = {
      ...e11.href,
      onClick: e11.onClick
    };
    return this.isTagNotButton() && (t6.onKeydown = e11.onKeydown), t6;
  }
  get tag() {
    return this.props.tag ? this.props.tag : this.props.to || this.props.href ? "a" : "button";
  }
  isTagNotButton() {
    return !(!this.props.tag || ["a", "button"].includes(this.props.tag));
  }
}, m$3 = class m extends dn {
  constructor(e11, t6, n8, r4 = p$4) {
    super(e11, t6, n8);
    __publicField(this, "item");
    this.item = new r4(this.props, this.element, this.naming, this.components, this.slots, this.emits);
  }
  initClasses() {
    return {
      main: this.item.classes,
      label: this.naming.getSubClass("label"),
      icon: this.naming.getSubClass("icon"),
      trailing: this.naming.getSubClass("trailing"),
      loading: this.naming.getSubClass("loading")
    };
  }
  initExpose() {
    return { ...this.item.i("event").expose };
  }
  initRender() {
    var _a3, _b2;
    return h$4(this.item.tag, mergeProps(this.getAttrs(), this.item.binds, {
      ref: this.element,
      class: (_a3 = this.classes) == null ? void 0 : _a3.value.main,
      style: (_b2 = this.styles) == null ? void 0 : _b2.value
    }), [
      ...this.item.callInstance("progress", (e11) => e11.render(), []),
      ...this.item.callInstance("label", (e11) => e11.render(), []),
      ...this.item.callInstance("icon", (e11) => e11.render(), []),
      ...this.item.callInstance("ripple", (e11) => e11.render(), [])
    ]);
  }
  initStyles() {
    return {};
  }
};
var f$3 = class f extends rr {
  constructor() {
    super(...arguments);
    __publicField(this, "constructorItems", {
      enabled: {
        item: t$x,
        parameters: () => [this.props]
      },
      event: {
        item: i$5,
        parameters: () => [
          this.props,
          () => this.i("enabled"),
          this.emits
        ]
      },
      skeleton: {
        item: i$4,
        canCreate: () => i$4.is(this.props),
        parameters: () => [
          this.props,
          this.naming,
          ["classBackgroundVariant"]
        ]
      }
    });
    __publicField(this, "isActive", () => !!(this.props.active && this.props.iconActive));
    __publicField(this, "onLoad", (e11) => {
      var _a3;
      (_a3 = this.emits) == null ? void 0 : _a3.call(this, "load", e11);
    });
  }
  get aria() {
    return this.props.dynamic ? {
      ...n$c.role(this.role),
      ...n$c.label(this.props.ariaLabel),
      ...this.i("enabled").isDisabled ? n$c.disabled(true) : {},
      ...this.ariaState
    } : n$c.hidden();
  }
  get binds() {
    let e11 = {
      key: "icon",
      disabled: this.props.disabled || void 0,
      ...this.aria
    };
    return this.props.dynamic ? {
      ...e11,
      tabindex: this.i("enabled").isDisabled ? this.tag === "a" ? -1 : void 0 : this.props.tabindex ?? 0,
      ...this.i("event").binds
    } : e11;
  }
  get classes() {
    let e11 = this.callInstance("skeleton", (e12) => e12.classes);
    return e11 ? { ...e11 } : {};
  }
  get iconBind() {
    return tl(this.props.icon, {
      key: "mainIcon",
      class: this.naming.getSubClass("icon"),
      turn: this.props.turn,
      disabled: this.props.disabled,
      hide: this.isActive(),
      onLoad: this.onLoad
    });
  }
  get iconActiveBind() {
    return tl(this.props.iconActive, {
      key: "activeIcon",
      class: this.naming.getSubClass("iconActive"),
      turn: this.props.turn,
      disabled: this.props.disabled,
      hide: !this.isActive(),
      onLoad: this.onLoad
    });
  }
  get role() {
    if (this.props.role) return this.props.role;
    if (this.props.dynamic) return "button";
  }
  get tag() {
    return this.props.to || this.props.href ? "a" : "span";
  }
  get ariaState() {
    if (this.props.iconActive) {
      let e11 = this.role;
      if (e11 === "switch" || e11 === "checkbox") return n$c.checked(this.isActive());
      if (e11 === "button") return n$c.pressed(this.isActive());
    }
    return {};
  }
}, p$3 = { animationType: "type1" }, m$2 = class m2 extends dn {
  constructor(e11, t6, n8, r4 = f$3) {
    super(e11, t6, n8);
    __publicField(this, "item");
    __publicField(this, "renderIcon", () => {
      var _a3;
      return (_a3 = this.components) == null ? void 0 : _a3.renderOne("image", this.item.iconBind, void 0, "icon");
    });
    __publicField(this, "renderIconActive", () => {
      var _a3;
      return (_a3 = this.components) == null ? void 0 : _a3.renderOne("image", this.item.iconActiveBind, void 0, "iconActive");
    });
    this.item = new r4(this.props, this.element, this.naming, this.components, this.slots, this.emits);
  }
  initClasses() {
    return {
      main: this.item.classes,
      icon: this.naming.getSubClass("icon"),
      iconActive: this.naming.getSubClass("iconActive")
    };
  }
  initExpose() {
    return {
      getDetail: () => {
        var _a3, _b2;
        return (_b2 = (_a3 = this.item.i("event").expose).getDetail) == null ? void 0 : _b2.call(_a3);
      },
      getValue: () => {
        var _a3, _b2;
        return (_b2 = (_a3 = this.item.i("event").expose).getValue) == null ? void 0 : _b2.call(_a3);
      },
      isActive: this.item.isActive
    };
  }
  initRender() {
    var _a3, _b2;
    let e11 = [];
    if (this.initSlot("default", e11), this.props.icon) {
      let t6 = this.renderIcon();
      t6 && e11.push(t6);
    }
    if (this.props.iconActive) {
      let t6 = this.renderIconActive();
      t6 && e11.push(t6);
    }
    return h$4(this.item.tag, mergeProps(this.getAttrs(), this.item.binds, {
      class: (_a3 = this.classes) == null ? void 0 : _a3.value.main,
      style: (_b2 = this.styles) == null ? void 0 : _b2.value
    }), e11);
  }
  initStyles() {
    return {};
  }
};
var e$1 = "constructor";
var i7 = 1280, a$1 = /^image\//, o$2 = class o2 {
  static isImage(e11) {
    return a$1.test(e11.type);
  }
  static getFileReader(e11) {
    return new Promise((n8) => {
      let r4 = new FileReader();
      r4.onerror = () => n8(this.onError(r4.error)), r4.onabort = () => n8(this.onError(r4.error)), r4.onload = () => n8(h$3(r4.result) ? r4.result : ""), r4.readAsDataURL(e11);
    });
  }
  static async getImageDataUrl(e11) {
    return this.isImage(e11) ? await this.getFileReader(e11) : "";
  }
  static async createImage(e11) {
    if (e11) try {
      let t6 = e11 instanceof File ? await this.getImageDataUrl(e11) : e11;
      return t6 ? await new Promise((n8, r4) => {
        let i8 = new Image();
        i8.onerror = () => n8(void 0), i8.onload = () => {
          try {
            n8({
              image: i8,
              src: this.getSRC(i8, e11),
              width: i8.naturalWidth,
              height: i8.naturalHeight
            });
          } catch (e12) {
            r4(e12);
          }
        }, i8.src = t6;
      }) : void 0;
    } catch (e12) {
      throw this.onError(e12), e12;
    }
  }
  static getSRC(e11, t6, r4 = i7) {
    return (t6 instanceof File || t6 === void 0) && (e11.naturalHeight > r4 || e11.naturalWidth > r4) ? sh(e11, r4) ?? "" : e11.src;
  }
  static onError(t6) {
    return O$2.on({
      group: e$1,
      code: "image-file",
      details: t6
    }), "";
  }
};
var T$1 = /* @__PURE__ */ (function(e11) {
  return e11.pdf = "pdf", e11.file = "file", e11.array = "array", e11.image = "image", e11.flag = "flag", e11.flagCompressed = "flag-compressed", e11.color = "color", e11.public = "public", e11.filled = "filled", e11.outlined = "outlined", e11.round = "round", e11.sharp = "sharp", e11.twoTone = "two-tone", e11.material = "material", e11.icon = "icon", e11;
})({}), E$1 = /* @__PURE__ */ (function(e11) {
  return e11.x = "x", e11.y = "y", e11;
})({}), D$1 = 7680, O$1 = class O2 {
  constructor(e11) {
    __publicField(this, "name");
    __publicField(this, "size", {
      width: 0,
      height: 0
    });
    __publicField(this, "offset", {
      width: D$1,
      height: D$1
    });
    __publicField(this, "factorMaxState", /* @__PURE__ */ ref(1));
    this.name = e11;
  }
  get factorMax() {
    return this.factorMaxState.value;
  }
  get width() {
    return this.size.width;
  }
  get height() {
    return this.size.height;
  }
  get offsetWidth() {
    return this.offset.width;
  }
  get offsetHeight() {
    return this.offset.height;
  }
  set factorMax(e11) {
    this.factorMaxState.value = e11;
  }
  is(e11) {
    return this.name === e11;
  }
  isIn(e11) {
    return e11.has(this.name);
  }
  isSize() {
    return !!(this.size.width || this.size.height);
  }
  reset() {
    return this.factorMax = 1, this.size = {
      width: 0,
      height: 0
    }, this.offset = {
      width: D$1,
      height: D$1
    }, this;
  }
  makeFactorMax(e11) {
    return e11 < this.factorMax && (this.factorMax = e11), this;
  }
  makeOffsetWidth(e11) {
    return e11 < this.offset.width && (this.offset.width = e11), this;
  }
  makeOffsetHeight(e11) {
    return e11 < this.offset.height && (this.offset.height = e11), this;
  }
  makeWidth(e11) {
    return e11 > this.size.width && (this.size.width = e11), this;
  }
  makeHeight(e11) {
    return e11 > this.size.height && (this.size.height = e11), this;
  }
}, le = "__ui:image-calculation-list__", k$1 = class k2 {
  static isSize() {
    return this.items.some((e11) => e11.isSize());
  }
  static get(e11) {
    return this.find(e11) ?? this.init(e11);
  }
  static reset(e11) {
    let t6 = this.items, n8 = 0;
    for (let r4 of t6) r4.reset(), (!e11 || r4.isIn(e11)) && (t6[n8++] = r4);
    t6.length = n8;
  }
  static get items() {
    return D$2.get(le, () => []);
  }
  static find(e11) {
    return this.items.find((t6) => t6.is(e11));
  }
  static init(e11) {
    let t6 = new O$1(e11);
    return this.items.push(t6), t6;
  }
}, ue = "__ui:image-adaptive-group__", A$1 = class A2 {
  static is(e11) {
    return this.objects.includes(e11);
  }
  static add(e11) {
    this.is(e11) || this.objects.push(e11), this.make();
  }
  static remove(e11) {
    let t6 = this.objects.indexOf(e11);
    t6 !== -1 && (this.objects.splice(t6, 1), this.make());
  }
  static reset() {
    this.start();
  }
  static make() {
    this.objects.length < 1 ? (this.objectsAdaptive = [], k$1.reset(/* @__PURE__ */ new Set())) : !this.time && l$3() && (this.time = true, requestAnimationFrame(() => {
      this.time = false, this.objects.length > 0 && this.start();
    }));
  }
  static get objects() {
    return this.storage.objects;
  }
  static get objectsAdaptive() {
    return this.storage.objectsAdaptive;
  }
  static get storage() {
    return D$2.get(ue, () => ({
      objects: [],
      objectsAdaptive: []
    }));
  }
  static get time() {
    return this.storage.time;
  }
  static set objectsAdaptive(e11) {
    this.storage.objectsAdaptive = e11;
  }
  static set time(e11) {
    this.storage.time = e11;
  }
  static makeAdaptive() {
    let e11 = /* @__PURE__ */ new Set();
    this.objectsAdaptive = [], this.objects.forEach((t6) => {
      e11.add(t6.group), t6.make(), t6.isBeyond() && this.objectsAdaptive.push(t6);
    }), k$1.reset(e11);
  }
  static makeFactorMax() {
    k$1.isSize() && this.objectsAdaptive.forEach((e11) => {
      k$1.get(e11.group).makeFactorMax(e11.factor.value);
    });
  }
  static makePercent() {
    k$1.isSize() && this.objectsAdaptive.forEach((e11) => {
      let t6 = e11.getElement();
      if (t6) {
        let n8 = k$1.get(e11.group), r4 = n8.width, i8 = n8.height, a2 = t6.offsetWidth, o5 = t6.offsetHeight;
        e11.setPercent(a2 > 0 && r4 > 0 ? e11.width / r4 * (n8.offsetWidth / a2) : 0, o5 > 0 && i8 > 0 ? e11.height / i8 * (n8.offsetHeight / o5) : 0);
      }
    });
  }
  static makeSize() {
    this.objectsAdaptive.forEach((e11) => {
      let t6 = e11.getElement();
      if (t6) {
        let n8 = t6.offsetWidth, r4 = t6.offsetHeight, i8 = k$1.get(e11.group).makeWidth(e11.width).makeHeight(e11.height);
        n8 > 0 && i8.makeOffsetWidth(n8), r4 > 0 && i8.makeOffsetHeight(r4);
      }
    });
  }
  static start() {
    this.makeAdaptive(), this.makeSize(), this.makePercent(), this.makeFactorMax();
  }
}, de = {
  adaptiveGroup: "basic",
  preloadOffset: "1024px"
}, et = "basic", j$1 = class n2 extends er {
  constructor(e11, t6, n8, r4) {
    super();
    __publicField(this, "props");
    __publicField(this, "element");
    __publicField(this, "data");
    __publicField(this, "isMounted");
    __publicField(this, "resize");
    __publicField(this, "resizeScope");
    __publicField(this, "beyond", false);
    __publicField(this, "percent", /* @__PURE__ */ ref({
      width: 0,
      height: 0
    }));
    __publicField(this, "elementSize", /* @__PURE__ */ ref({
      width: 0,
      height: 0
    }));
    __publicField(this, "lazy", /* @__PURE__ */ shallowRef());
    __publicField(this, "size", computed(() => {
      let e11 = this.data();
      if (this.element.value && e11.isImage()) {
        let t6 = e11.image.value;
        switch (this.type) {
          case E$1.x:
            return t6.width ? t6.height * (this.elementSize.value.width * this.percent.value.width / t6.width) : 0;
          case E$1.y:
            return t6.height ? t6.width * (this.elementSize.value.height * this.percent.value.height / t6.height) : 0;
        }
      }
      return 0;
    }));
    __publicField(this, "factor", computed(() => {
      if (this.element.value) {
        let e11 = this.size.value, { width: t6, height: n8 } = this.elementSize.value;
        if (this.type === E$1.x && e11 > n8) return n8 / e11;
        if (this.type === E$1.y && e11 > t6) return t6 / e11;
      }
      return 1;
    }));
    __publicField(this, "onMounted", () => {
      this.stopWatch(), this.registerWatch(watch(() => [
        this.is(),
        this.width,
        this.height,
        this.group,
        this.props.adaptiveAlways,
        this.element.value,
        this.width || this.height ? this.data().image.value : void 0
      ], () => {
        this.is() ? this.add() : this.remove();
      }, { immediate: true }), watch(() => {
        var _a3;
        return (_a3 = this.lazy.value) == null ? void 0 : _a3.lazyItemStatus.value;
      }, () => A$1.make()));
    });
    __publicField(this, "onUnmounted", () => {
      this.stopWatch(), this.remove();
    });
    __publicField(this, "update", () => (this.setElementSize(), A$1.make(), this));
    this.props = e11, this.element = t6, this.data = n8, this.isMounted = r4;
  }
  static is(e11) {
    return !!(e11 == null ? void 0 : e11.adaptive);
  }
  get active() {
    return !!(n2.is(this.props) && this.isMounted.value && (this.width || this.height) && this.data().isImage());
  }
  get backgroundSize() {
    let e11 = this.type;
    if (!e11) return null;
    let t6 = k$1.get(this.group).factorMax;
    switch (e11) {
      case E$1.x:
        return `${100 * this.percent.value.width * t6}% auto`;
      case E$1.y:
        return `auto ${100 * this.percent.value.height * t6}%`;
    }
  }
  get group() {
    return this.props.adaptiveGroup ?? et;
  }
  get id() {
    return ag(this.element.value);
  }
  get type() {
    if (this.width && this.percent.value.width > 0) return E$1.x;
    if (this.height && this.percent.value.height > 0) return E$1.y;
  }
  get width() {
    return B$2(this.props.objectWidth ?? 0);
  }
  get height() {
    return B$2(this.props.objectHeight ?? 0);
  }
  is() {
    var _a3;
    return this.active && !!((_a3 = this.element.value) == null ? void 0 : _a3.closest("body"));
  }
  isBeyond() {
    return this.beyond;
  }
  isGroup(e11) {
    return this.group === e11;
  }
  getElement() {
    return this.element.value;
  }
  setPercent(e11, t6) {
    return (this.percent.value.width !== e11 || this.percent.value.height !== t6) && (this.percent.value = {
      width: e11,
      height: t6
    }), this;
  }
  add() {
    return this.initLazy(), this.initResize(), this.setElementSize(), A$1.add(this), this;
  }
  remove() {
    return this.beyond = false, this.setPercent(0, 0), this.resetLazy(), this.resetResize(), A$1.remove(this), this;
  }
  make() {
    var _a3;
    return this.setElementSize(), this.beyond = false, this.is() && (this.beyond = !!(this.props.adaptiveAlways || ((_a3 = this.lazy.value) == null ? void 0 : _a3.lazyItemStatus.value))), this;
  }
  setElementSize() {
    var _a3, _b2;
    let e11 = ((_a3 = this.element.value) == null ? void 0 : _a3.offsetWidth) ?? 0, t6 = ((_b2 = this.element.value) == null ? void 0 : _b2.offsetHeight) ?? 0;
    return (this.elementSize.value.width !== e11 || this.elementSize.value.height !== t6) && (this.elementSize.value = {
      width: e11,
      height: t6
    }), this;
  }
  resetLazy() {
    var _a3;
    return (_a3 = this.lazy.value) == null ? void 0 : _a3.removeLazyItem(), this.lazy.value = void 0, this;
  }
  resetResize() {
    var _a3, _b2;
    return (_a3 = this.resize) == null ? void 0 : _a3.stop(), (_b2 = this.resizeScope) == null ? void 0 : _b2.stop(), this.resize = void 0, this.resizeScope = void 0, this;
  }
  initLazy() {
    var _a3;
    return (_a3 = this.lazy).value ?? (_a3.value = ao(this.element, "512px 0px")), this;
  }
  initResize() {
    return !this.resize && this.is() && (this.resizeScope = effectScope(true), this.resize = this.resizeScope.run(() => new ar(this.element, void 0, "resize", this.update).start())), this;
  }
}, M$1 = class e5 {
  constructor(e11) {
    __publicField(this, "props");
    this.props = e11;
  }
  static is(e11) {
    let t6 = e11 == null ? void 0 : e11.coordinator;
    return t$y(t6) && t6.length > 0 && t6.length < 5;
  }
  get backgroundSize() {
    let e11 = this.size, t6 = e11.width === 0 ? 100 : e11.width, n8 = e11.height === 0 ? 100 : e11.height;
    return {
      width: `${100 / t6 * 100}%`,
      height: `${100 / n8 * 100}%`
    };
  }
  get coordinator() {
    let e11 = this.props.coordinator;
    if (this.is() && e11) {
      let t6 = this.getValue(e11[0]), n8 = e11.length > 1 ? this.getValue(e11[1]) : t6;
      return [
        t6,
        n8,
        e11.length > 2 ? this.getValue(e11[2]) : t6,
        e11.length > 3 ? this.getValue(e11[3]) : n8
      ];
    }
    return [
      0,
      0,
      0,
      0
    ];
  }
  get size() {
    let e11 = this.coordinator;
    return {
      width: 100 - e11[1] - e11[3],
      height: 100 - e11[2] - e11[0]
    };
  }
  is() {
    return e5.is(this.props);
  }
  getValue(e11) {
    return N$2(e11) ? Math.min(100, Math.max(0, Number(e11))) : 0;
  }
}, N$1 = /%$/, P$1 = /["\\\n\r\f]/g, F$1 = class F {
  constructor(e11, t6, n8, r4) {
    __publicField(this, "props");
    __publicField(this, "adaptive");
    __publicField(this, "coordinator");
    __publicField(this, "data");
    __publicField(this, "size", computed(() => {
      if (M$1.is(this.props)) return this.getSizeByCoordinator();
      if (j$1.is(this.props) && this.adaptive().is()) {
        let e11 = this.adaptive().backgroundSize;
        if (e11) return e11;
      }
      return this.getSizeForItem();
    }));
    this.props = e11, this.adaptive = t6, this.coordinator = n8, this.data = r4;
  }
  static is(e11) {
    return !!(e11 && I$2([
      T$1.file,
      T$1.image,
      T$1.array,
      T$1.icon,
      T$1.flag,
      T$1.public
    ], e11));
  }
  get image() {
    let e11 = this.imageSrc;
    return e11 ? `url("${e11.replace(P$1, encodeURIComponent)}")` : null;
  }
  get imageSrc() {
    let e11 = this.data().image.value;
    return e11 ? h$3(e11) ? e11 : e11.src : null;
  }
  isImage() {
    return !!this.image;
  }
  getSize(e11, t6) {
    let n8 = this.data();
    if (n8.isImage()) {
      let r4 = n8.image.value;
      return r4.height < r4.width ? `auto ${t6}` : `${e11} auto`;
    }
    return null;
  }
  getSizeByCoordinator() {
    let { width: e11, height: t6 } = this.coordinator().backgroundSize;
    return this.getSize(e11, t6);
  }
  getSizeForItem() {
    let e11 = this.props.size;
    return p$6(e11) ? N$1.test(e11.toString()) ? this.getSize(e11, e11) : e11.toString() : null;
  }
}, I$1 = "256px", L$1 = class e6 extends er {
  constructor(e11, t6) {
    super();
    __publicField(this, "props");
    __publicField(this, "element");
    __publicField(this, "init", /* @__PURE__ */ ref(false));
    __publicField(this, "item", /* @__PURE__ */ shallowRef());
    __publicField(this, "onMounted", () => {
      this.stopWatch(), this.registerWatch(watch([
        this.element,
        () => this.props.lazy,
        () => this.props.preloadOffset
      ], () => this.update(), { immediate: true }), watch(() => {
        var _a3;
        return (_a3 = this.item.value) == null ? void 0 : _a3.lazyItemStatus.value;
      }, (e11) => {
        e11 && this.onVisible();
      }));
    });
    __publicField(this, "onUnmounted", () => {
      this.stopWatch(), this.reset();
    });
    __publicField(this, "onVisible", () => {
      this.init.value = true, this.stop();
    });
    this.props = e11, this.element = t6;
  }
  static is(e11) {
    return !!(e11 == null ? void 0 : e11.lazy);
  }
  isLazy() {
    return e6.is(this.props) && !this.init.value;
  }
  update() {
    e6.is(this.props) && this.element.value ? this.make() : this.reset();
  }
  reset() {
    this.init.value = false, this.stop();
  }
  make() {
    this.reset();
    let e11 = this.props.preloadOffset ?? I$1;
    this.item.value = ao(this.element, `${e11} 0px`), this.item.value.lazyItemStatus.value && this.onVisible();
  }
  stop() {
    var _a3;
    (_a3 = this.item.value) == null ? void 0 : _a3.removeLazyItem(), this.item.value = void 0;
  }
}, R$1 = /^[^?#]*\.pdf(?:[?#]|$)/i, z$1 = "https://example.invalid/", B$1 = class B {
  static isPdf(e11) {
    if (h$3(e11)) {
      let t6 = e11.trim();
      if (!R$1.test(t6) || !URL.canParse(t6, z$1)) return false;
      let n8 = new URL(t6, z$1);
      return (n8.protocol === "https:" || n8.protocol === "http:") && n8.pathname.toLowerCase().endsWith(".pdf");
    }
    return gm(e11) && e11.type === "application/pdf";
  }
  static async get(e11) {
    if (!this.isPdf(e11)) return "";
    let t6 = h$3(e11) ? e11 : await o$2.getFileReader(e11);
    return t6 ? this.getSource(t6) : "";
  }
  static getSource(e11) {
    let [t6, n8] = et$1(e11, "#", 2), r4 = new URLSearchParams(n8);
    return r4.set("toolbar", "0"), r4.set("scrollbar", "1"), `${t6}#${r4.toString()}`;
  }
}, V$1 = /^image:/, nt = /^image:\s*\S.*$/s, H = class {
  static is(e11) {
    return h$3(e11) && V$1.test(e11);
  }
  static isValid(e11) {
    return h$3(e11) && nt.test(e11);
  }
  static getName(e11) {
    return this.is(e11) ? e11.replace(V$1, "") : void 0;
  }
  static getType(e11) {
    return this.isValid(e11) ? T$1.image : void 0;
  }
}, U = class t2 {
  constructor(t6, n8, r4, i8, a2) {
    __publicField(this, "props");
    __publicField(this, "lazy");
    __publicField(this, "type");
    __publicField(this, "uint8Array");
    __publicField(this, "isMounted");
    __publicField(this, "image");
    this.props = t6, this.lazy = n8, this.type = r4, this.uint8Array = i8, this.isMounted = a2;
    let o5 = oc(async () => ({
      source: this.props.value,
      image: await this.init()
    }), () => ({
      source: this.props.value,
      image: this.initSsr()
    }));
    this.image = computed(() => {
      let e11 = o5.value;
      if (this.type().get() !== T$1.pdf || (e11 == null ? void 0 : e11.source) === this.props.value) return e11 == null ? void 0 : e11.image;
    });
  }
  static is(e11) {
    return t2.isImage(e11) || e11 === T$1.pdf || e11 === T$1.public || e11 === T$1.icon || e11 === T$1.flag;
  }
  static isImage(e11) {
    return !!(e11 && I$2([
      T$1.file,
      T$1.image,
      T$1.array
    ], e11));
  }
  is() {
    return this.image.value !== void 0;
  }
  isImage() {
    return this.is() && !h$3(this.image.value);
  }
  isLink() {
    return h$3(this.image.value);
  }
  async init() {
    let e11 = this.props.value;
    if (e11) switch (this.type().get()) {
      case T$1.pdf:
        if (h$3(e11) || e11 instanceof File) return await lv(), await B$1.get(e11);
        break;
      case T$1.array:
        return await this.uint8Array().createImage();
      case T$1.image:
      case T$1.file:
        try {
          if (!this.isMounted.value || L$1.is(this.props) && this.lazy().isLazy()) return this.initSsr();
          if (h$3(e11) || e11 instanceof File) return await o$2.createImage(H.getName(e11) ?? e11);
        } catch {
          O$2.on({
            group: e$1,
            code: "image-data"
          });
        }
        break;
      case T$1.public:
      case T$1.icon:
      case T$1.flag:
        if (h$3(e11)) return await rl.get(e11, this.props.url);
    }
  }
  initSsr() {
    let e11 = this.props.value;
    if (e11) switch (this.type().get()) {
      case T$1.image:
      case T$1.file:
        return h$3(e11) && (!this.props.lazy || this.props.tagImg) ? H.getName(e11) ?? e11 : void 0;
      case T$1.public:
      case T$1.icon:
      case T$1.flag:
        if (h$3(e11)) return rl.getAsync(e11, this.props.url);
    }
  }
}, W = class extends er {
  constructor(e11, t6, n8, r4) {
    super();
    __publicField(this, "data");
    __publicField(this, "responsive");
    __publicField(this, "type");
    __publicField(this, "emits");
    __publicField(this, "onMounted", () => {
      this.stopWatch(), this.registerWatch(watch(() => {
        var _a3;
        return ((_a3 = this.responsive()) == null ? void 0 : _a3.is()) ? void 0 : this.data().image.value;
      }, this.onLoad, { immediate: true }));
    });
    __publicField(this, "onLoad", () => {
      var _a3, _b2;
      if ((_a3 = this.responsive()) == null ? void 0 : _a3.is()) return;
      let e11 = this.data().image.value;
      r$3(e11) && ((_b2 = this.emits) == null ? void 0 : _b2.call(this, "load", {
        type: this.type().get(),
        image: e11
      }));
    });
    this.data = e11, this.responsive = t6, this.type = n8, this.emits = r4;
  }
  static is(e11) {
    return U.isImage(e11);
  }
}, G = class t3 {
  constructor(e11, t6, n8, r4, i8) {
    __publicField(this, "props");
    __publicField(this, "background");
    __publicField(this, "lazy");
    __publicField(this, "position");
    __publicField(this, "type");
    __publicField(this, "binds", computed(() => {
      let e11 = { key: "img" };
      return this.is() && (e11.src = this.background().imageSrc, e11.alt = this.props.alt ?? "", e11.width = "100%", e11.height = "100%", e11.style = this.styles, this.props.fetchPriority && (e11.fetchPriority = this.props.fetchPriority), this.props.decoding && (e11.decoding = this.props.decoding), L$1.is(this.props) && (e11.loading = this.lazy().isLazy() ? "lazy" : "auto"), this.props.srcset && (e11.srcset = this.getSrcset())), e11;
    }));
    __publicField(this, "picture", computed(() => {
      if (!this.props.picture) return;
      if (t$y(this.props.picture)) return this.props.picture;
      let e11 = true, t6 = o$4(this.props.picture, (t7, n8) => {
        let r4 = N$2(n8);
        return r4 || (e11 = false), {
          key: n8,
          srcset: t7,
          media: `(width >= ${r4 ? `${n8}px` : n8})`
        };
      });
      return e11 ? t6.reverse() : t6;
    }));
    this.props = e11, this.background = t6, this.lazy = n8, this.position = r4, this.type = i8;
  }
  static is(e11) {
    return !!(e11 == null ? void 0 : e11.tagImg);
  }
  static isPicture(e11) {
    return t3.is(e11) && !!(e11 == null ? void 0 : e11.picture);
  }
  get styles() {
    let { x: e11, y: t6 } = this.position(), n8 = {
      "object-position": `${e11} ${t6}`,
      "--sys-transform-originX": e11,
      "--sys-transform-originY": t6
    };
    return this.isSize() && (n8["--sys-transform-scale"] = this.getSize()), n8;
  }
  is() {
    return t3.is(this.props) && this.isType();
  }
  isPicture() {
    return this.is() && !!this.props.picture;
  }
  isSize() {
    let e11 = this.background().size.value;
    return !!(e11 && /[% ]/.test(e11));
  }
  isType() {
    return U.isImage(this.type().get());
  }
  getSize() {
    var _a3;
    return (_a3 = this.background().size.value) == null ? void 0 : _a3.replace("auto", "").trim();
  }
  getSrcset() {
    if (this.props.srcset) return h$3(this.props.srcset) ? this.props.srcset : Object.entries(this.props.srcset).map(([e11, t6]) => `${t6} ${this.toSrcsetKey(e11)}`).join(", ");
  }
  toSrcsetKey(e11) {
    return N$2(e11) ? `${e11}w` : String(e11);
  }
}, K = class {
  static get(e11) {
    let t6 = e11 == null ? void 0 : e11.toString();
    return t6 && !t6.includes(";") ? t6 : "center";
  }
}, q = class {
  constructor(e11, t6) {
    __publicField(this, "props");
    __publicField(this, "coordinator");
    this.props = e11, this.coordinator = t6;
  }
  get x() {
    if (M$1.is(this.props)) {
      let e11 = this.coordinator();
      return `${e11.coordinator[3] + e11.size.width / 2}%`;
    }
    return K.get(this.props.x);
  }
  get y() {
    if (M$1.is(this.props)) {
      let e11 = this.coordinator();
      return `${e11.coordinator[0] + e11.size.height / 2}%`;
    }
    return K.get(this.props.y);
  }
}, J2 = class e7 extends er {
  constructor(e11, t6, n8) {
    super();
    __publicField(this, "props");
    __publicField(this, "type");
    __publicField(this, "emits");
    __publicField(this, "element", /* @__PURE__ */ shallowRef(null));
    __publicField(this, "selectedCurrent", /* @__PURE__ */ shallowRef());
    __publicField(this, "onMounted", () => {
      this.stopWatch(), this.registerWatch(watch(this.element, this.onLoad, {
        immediate: true,
        flush: "post"
      }));
    });
    __publicField(this, "onLoad", () => {
      var _a3;
      let e11 = this.is() ? this.selectedImage : void 0;
      e11 !== this.selectedCurrent.value && (this.selectedCurrent.value = e11, e11 && ((_a3 = this.emits) == null ? void 0 : _a3.call(this, "load", {
        type: this.type().get(),
        image: e11
      })));
    });
    this.props = e11, this.type = t6, this.emits = n8;
  }
  static is(e11, t6) {
    return !!e11.tagImg && !!(e11.picture || e11.srcset) && U.isImage(t6);
  }
  get binds() {
    if (this.is()) return {
      ref: this.element,
      onLoad: this.onLoad,
      onError: this.onLoad
    };
  }
  get selectedImage() {
    let e11 = this.element.value;
    if (this.isSameSelection()) return this.selectedCurrent.value;
    if (this.isLoaded(e11)) return {
      image: e11,
      src: e11.currentSrc,
      width: e11.naturalWidth,
      height: e11.naturalHeight
    };
  }
  is() {
    return e7.is(this.props, this.type().get());
  }
  isLoaded(e11) {
    return !!((e11 == null ? void 0 : e11.complete) && e11.currentSrc && e11.naturalWidth > 0 && e11.naturalHeight > 0);
  }
  isSameSelection() {
    let e11 = this.element.value, t6 = this.selectedCurrent.value;
    return !!(t6 && e11 && e11 === t6.image && e11.currentSrc === t6.src && e11.naturalWidth === t6.width && e11.naturalHeight === t6.height);
  }
}, rt = /^(?:(?:filled|outlined|round|sharp|two-tone|material)-|\$)/, Y2 = class t4 {
  constructor(e11, t6, n8) {
    __publicField(this, "props");
    __publicField(this, "data");
    __publicField(this, "type");
    __publicField(this, "item", computed(() => this.getIcon() || this.getFlag() || this.getPdf()));
    this.props = e11, this.data = t6, this.type = n8;
  }
  static is(e11) {
    return t4.isIcon(e11) || e11 === T$1.flagCompressed || e11 === T$1.pdf;
  }
  static isIcon(e11) {
    return !!(e11 && I$2([
      T$1.filled,
      T$1.outlined,
      T$1.round,
      T$1.sharp,
      T$1.twoTone,
      T$1.material
    ], e11));
  }
  get() {
    return this.item.value;
  }
  getFlag() {
    let e11 = this.props.value;
    if (this.type().get() === T$1.flagCompressed && e11) return String(e11).replace("f-", "").toUpperCase();
  }
  getIcon() {
    let e11 = this.type().get(), n8 = this.props.value;
    if (t4.isIcon(e11) && h$3(n8)) return n8.replace(rt, "");
  }
  getPdf() {
    if (this.type().get() === T$1.pdf) {
      let e11 = this.data().image.value;
      if (h$3(e11)) return e11;
    }
  }
}, X2 = class e8 extends er {
  constructor(e11) {
    super();
    __publicField(this, "props");
    __publicField(this, "src");
    __publicField(this, "onMounted", () => {
      this.stopWatch(), this.registerWatch(watch(() => this.props.value, (t6) => {
        e8.is(t6) || this.reset();
      }));
    });
    __publicField(this, "onUnmounted", () => {
      this.stopWatch(), this.reset();
    });
    this.props = e11;
  }
  static is(e11) {
    return e11 instanceof Uint8Array || e11 instanceof ArrayBuffer;
  }
  is() {
    return e8.is(this.getValue());
  }
  reset() {
    this.src && (this.src = (URL.revokeObjectURL(this.src), void 0));
  }
  async createImage() {
    this.reset();
    let e11 = this.toUint8Array();
    if (!e11) return;
    let t6 = new Blob([e11], { type: this.getMimeType(e11) });
    return this.src = URL.createObjectURL(t6), this.initImage(this.src);
  }
  getMimeType(e11) {
    return e11.length >= 4 && e11[0] === 137 && e11[1] === 80 && e11[2] === 78 && e11[3] === 71 ? "image/png" : e11.length >= 4 && e11[0] === 71 && e11[1] === 73 && e11[2] === 70 && e11[3] === 56 ? "image/gif" : e11.length >= 12 && e11[0] === 82 && e11[1] === 73 && e11[2] === 70 && e11[3] === 70 && e11[8] === 87 && e11[9] === 69 && e11[10] === 66 && e11[11] === 80 ? "image/webp" : e11.length >= 12 && e11[4] === 102 && e11[5] === 116 && e11[6] === 121 && e11[7] === 112 && e11[8] === 97 && e11[9] === 118 && e11[10] === 105 && e11[11] === 102 ? "image/avif" : e11.length >= 4 && e11[0] === 60 && e11[1] === 115 && e11[2] === 118 && e11[3] === 103 || e11.length >= 5 && e11[0] === 60 && e11[1] === 63 && e11[2] === 120 && e11[3] === 109 && e11[4] === 108 ? "image/svg+xml" : e11.length >= 2 && e11[0] === 66 && e11[1] === 77 ? "image/bmp" : e11.length >= 4 && e11[0] === 0 && e11[1] === 0 && e11[2] === 1 && e11[3] === 0 ? "image/x-icon" : "image/jpeg";
  }
  getValue() {
    return this.props.value;
  }
  initImage(e11) {
    return new Promise((t6) => {
      let n8 = new Image();
      n8.onerror = () => t6(void 0), n8.onload = () => {
        t6({
          image: n8,
          src: e11,
          width: n8.naturalWidth,
          height: n8.naturalHeight
        });
      }, n8.src = e11;
    });
  }
  toUint8Array() {
    let e11 = this.getValue();
    if (e11 instanceof ArrayBuffer) return new Uint8Array(e11);
    if (e11 instanceof Uint8Array) return e11;
  }
}, it2 = /\//, at = /^#/, ot = /^@/, Z = /^\$/, st = /^flag-[a-z]{2}$/, ct = /^f-[a-z]{2}$/, lt = /^(filled|outlined|round|sharp|two-tone|material)-/, Q = class {
  constructor(e11, t6) {
    __publicField(this, "props");
    __publicField(this, "isMounted");
    __publicField(this, "item", computed(() => {
      let e11 = this.props.value;
      if (e11) {
        if (H.is(e11)) return H.getType(e11);
        if (this.isMounted.value) {
          if (B$1.isPdf(e11)) return T$1.pdf;
          if (gm(e11)) return T$1.file;
          if (X2.is(e11)) return T$1.array;
        }
        if (h$3(e11) && p$6(e11)) {
          if (it2.test(e11)) return T$1.image;
          if (at.test(e11)) return T$1.color;
          if (ot.test(e11)) return T$1.public;
          if (Z.test(e11)) return T$1.material;
          if (st.test(e11)) return T$1.flag;
          if (ct.test(e11)) return T$1.flagCompressed;
          let t6 = lt.exec(e11);
          return t6 ? t6[1] : rl.is(e11) ? T$1.public : T$1.outlined;
        }
      }
    }));
    this.props = e11, this.isMounted = t6;
  }
  get() {
    return this.item.value;
  }
}, $ = class extends rr {
  constructor() {
    super(...arguments);
    __publicField(this, "constructorItems", {
      adaptiveItem: {
        item: j$1,
        conditions: () => j$1.is(this.props),
        parameters: () => [
          this.props,
          this.element,
          () => this.i("data"),
          this.isMounted
        ]
      },
      background: {
        item: F$1,
        canCreate: () => F$1.is(this.i("type").get()),
        parameters: () => [
          this.props,
          () => this.i("adaptiveItem"),
          () => this.i("coordinator"),
          () => this.i("data")
        ]
      },
      coordinator: {
        item: M$1,
        parameters: () => [this.props]
      },
      data: {
        item: U,
        parameters: () => [
          this.props,
          () => this.i("lazy"),
          () => this.i("type"),
          () => this.i("uint8Array"),
          this.isMounted
        ]
      },
      event: {
        item: W,
        conditions: () => {
          let e11 = this.i("type").get();
          return W.is(e11) && !J2.is(this.props, e11) && this.i("data").isImage();
        },
        parameters: () => [
          () => this.i("data"),
          () => this.callInstance("responsive", (e11) => e11),
          () => this.i("type"),
          this.emits
        ]
      },
      img: {
        item: G,
        canCreate: () => G.is(this.props),
        parameters: () => [
          this.props,
          () => this.i("background"),
          () => this.i("lazy"),
          () => this.i("position"),
          () => this.i("type")
        ]
      },
      lazy: {
        item: L$1,
        parameters: () => [this.props, this.element]
      },
      position: {
        item: q,
        parameters: () => [this.props, () => this.i("coordinator")]
      },
      responsive: {
        item: J2,
        canCreate: () => J2.is(this.props, this.i("type").get()),
        parameters: () => [
          this.props,
          () => this.i("type"),
          this.emits
        ]
      },
      text: {
        item: Y2,
        canCreate: () => Y2.is(this.i("type").get()),
        parameters: () => [
          this.props,
          () => this.i("data"),
          () => this.i("type")
        ]
      },
      type: {
        item: Q,
        parameters: () => [this.props, this.isMounted]
      },
      uint8Array: {
        item: X2,
        parameters: () => [this.props]
      }
    });
  }
  get aria() {
    return {
      ...n$c.role("img"),
      ...p$6(this.props.alt) ? n$c.label(this.props.alt) : n$c.hidden()
    };
  }
  get binds() {
    return {
      translate: "no",
      ...this.aria
    };
  }
  get classes() {
    let e11 = this.i("type").get(), t6 = {
      [this.naming.getStatusClass("type", String(e11))]: !!e11,
      [this.naming.getStatusClass("background")]: this.callInstanceBoolean("background", (e12) => e12.isImage()),
      [this.naming.getStatusClass("img")]: this.callInstanceBoolean("img", (e12) => e12.is()),
      notranslate: true
    };
    switch (e11) {
      case T$1.outlined:
        t6["material-symbols-outlined"] = true;
        break;
      case T$1.round:
        t6["material-symbols-rounded"] = true;
        break;
      case T$1.sharp:
        t6["material-symbols-sharp"] = true;
        break;
      case T$1.filled:
      case T$1.material:
        t6["material-icons"] = true;
        break;
      case T$1.twoTone:
        t6["material-icons-two-tone"] = true;
    }
    return t6;
  }
  get data() {
    let e11 = () => this.i("data").image.value;
    return this.callInstance("responsive", (t6) => t6.is() ? t6.selectedImage : e11(), e11);
  }
  get responsiveBinds() {
    return this.callInstance("responsive", (e11) => e11.binds);
  }
  get styles() {
    let e11 = this.props.value;
    if (e11) switch (this.i("type").get()) {
      case T$1.file:
      case T$1.image:
      case T$1.array:
        return {
          "background-image": this.i("background").image,
          "background-size": this.i("background").size.value,
          "background-position-x": this.i("position").x,
          "background-position-y": this.i("position").y
        };
      case T$1.icon:
        return { "background-image": this.i("background").image };
      case T$1.flag:
        return {
          "background-image": this.i("background").image,
          "background-size": "contain"
        };
      case T$1.public:
        return { "mask-image": this.i("background").image };
      case T$1.color:
        if (h$3(e11)) return { "background-color": e11 };
    }
    return {};
  }
  get valueBinds() {
    return {
      key: "value",
      data: this.i("data").image.value
    };
  }
}, ut = class extends dn {
  constructor(e11, t6, n8, r4 = $) {
    super(e11, t6, n8);
    __publicField(this, "item");
    __publicField(this, "renderImg", () => h$4("span", this.propsImage, this.renderImgItem()));
    __publicField(this, "renderImgItem", () => h$4("img", mergeProps({ ...this.item.i("img").binds.value }, this.item.responsiveBinds ?? {})));
    __publicField(this, "renderPicture", () => {
      let e11 = this.item.i("img").picture.value, t6 = [];
      return e11 && e11.forEach((e12) => t6.push(h$4("source", e12))), t6.push(this.renderImgItem()), h$4("picture", this.propsImage, t6);
    });
    __publicField(this, "renderValue", () => {
      let e11 = this.item.i("type").get();
      return e11 === T$1.pdf ? h$4("object", this.item.valueBinds) : e11 === T$1.flagCompressed ? h$4("span", { class: `ui-sys-flags ui-sys-flags--${this.item.i("text").get()}` }) : this.item.callInstance("text", (e12) => e12.get());
    });
    this.item = new r4(this.props, this.element, this.naming, this.components, this.slots, this.emits);
  }
  get propsImage() {
    var _a3;
    return mergeProps(this.getAttrs(), {
      ref: this.element,
      key: "image",
      class: (_a3 = this.classes) == null ? void 0 : _a3.value.main
    });
  }
  get propsMain() {
    var _a3;
    return mergeProps(this.propsImage, this.item.binds, { style: (_a3 = this.styles) == null ? void 0 : _a3.value });
  }
  initClasses() {
    return { main: this.item.classes };
  }
  initExpose() {
    return {
      getType: () => this.item.i("type").get(),
      getData: () => this.item.data
    };
  }
  initRender() {
    let e11 = this.item.callInstance("img", (e12) => e12);
    if (e11) {
      if (e11.isPicture()) return this.renderPicture();
      if (e11.is()) return this.renderImg();
    }
    return h$4("span", this.propsMain, this.renderValue());
  }
  initStyles() {
    return this.item.styles;
  }
};
var t$w = {
  size: [
    "auto",
    "contain",
    "cover"
  ],
  padding: [
    "sm",
    "md",
    "lg",
    "xl",
    "none"
  ]
}, n$b = {
  ...de,
  padding: "none"
};
var u$7 = /* @__PURE__ */ defineComponent({
  name: "C3Image",
  __name: "C3Image",
  props: /* @__PURE__ */ mergeDefaults({
    value: {},
    url: {},
    adaptiveGroup: {},
    adaptiveAlways: { type: Boolean },
    objectWidth: {},
    objectHeight: {},
    coordinator: {},
    x: {},
    y: {},
    tagImg: { type: Boolean },
    srcset: {},
    picture: {},
    alt: {},
    lazy: { type: Boolean },
    preloadOffset: {},
    fetchPriority: {},
    decoding: {},
    turn: { type: Boolean },
    disabled: { type: Boolean },
    hide: { type: Boolean },
    adaptive: { type: Boolean },
    static: { type: Boolean },
    size: {},
    padding: {}
  }, n$b),
  emits: ["load"],
  setup(n8, { expose: r4, emit: c5 }) {
    let u2 = c5, d4 = n8, f3 = computed(() => ({ main: {
      "c3-image": true,
      "c3-image--turn": d4.turn,
      "c3-image--disabled": d4.disabled,
      "c3-image--hide": d4.hide,
      "c3-image--adaptive": d4.adaptive,
      "c3-image--static": d4.static,
      [`c3-image--size--${d4.size}`]: I$2(t$w.size, d4.size),
      [`c3-image--padding--${d4.padding}`]: I$2(t$w.padding, d4.padding)
    } })), p5 = computed(() => ({})), m5 = new ut("c3.image", d4, {
      emits: u2,
      classes: f3,
      styles: p5
    }), h4 = m5.render();
    return r4(m5.expose()), (e11, n9) => (openBlock(), createBlock(unref(h4)));
  }
});
var t$v = u$7;
var t$u = t$v;
var t$t = {
  animationType: ["type1", "type2"],
  size: [
    "2xs",
    "xs",
    "sm",
    "md",
    "lg",
    "2lg",
    "xl",
    "2xl",
    "3xl",
    "4xl",
    "5xl",
    "6xl",
    "7xl"
  ],
  padding: [
    "sm",
    "md",
    "lg",
    "xl"
  ]
}, n$a = {
  ...p$3,
  animationType: "type1"
};
var d$2 = /* @__PURE__ */ defineComponent({
  name: "C3Icon",
  __name: "C3Icon",
  props: /* @__PURE__ */ mergeDefaults({
    isSkeleton: { type: Boolean },
    ariaLabel: {},
    to: {},
    href: {},
    value: {},
    detail: {},
    index: {},
    active: { type: Boolean },
    icon: {},
    iconActive: {},
    role: {},
    tabindex: {},
    turn: { type: Boolean },
    disabled: { type: Boolean },
    hide: { type: Boolean },
    asPalette: { type: Boolean },
    dir: { type: Boolean },
    overlay: { type: Boolean },
    dynamic: { type: Boolean },
    noPointerEvents: { type: Boolean },
    start: { type: Boolean },
    end: { type: Boolean },
    high: { type: Boolean },
    animationType: {},
    animationShow: { type: Boolean },
    circle: { type: Boolean },
    box: { type: Boolean },
    rect: { type: Boolean },
    size: {},
    padding: {},
    secondary: { type: Boolean },
    inverse: { type: Boolean },
    success: { type: Boolean },
    error: { type: Boolean }
  }, n$a),
  emits: [
    "load",
    "click",
    "clickLite"
  ],
  setup(n8, { expose: r4, emit: l4 }) {
    let d4 = l4, f3 = n8, p5 = computed(() => ({ main: {
      "c3-icon": true,
      "c3-icon--turn": f3.turn,
      "c3-icon--disabled": f3.disabled,
      "c3-icon--hide": f3.hide,
      "c3-icon--asPalette": f3.asPalette,
      "c3-icon--dir": f3.dir,
      "c3-icon--overlay": f3.overlay,
      "c3-icon--dynamic": f3.dynamic,
      "c3-icon--noPointerEvents": f3.noPointerEvents,
      "c3-icon--start": f3.start,
      "c3-icon--end": f3.end,
      "c3-icon--high": f3.high,
      [`c3-icon--animationType--${f3.animationType}`]: I$2(t$t.animationType, f3.animationType),
      "c3-icon--animationShow": f3.animationShow,
      "c3-icon--circle": f3.circle,
      "c3-icon--box": f3.box,
      "c3-icon--rect": f3.rect,
      [`c3-icon--size--${f3.size}`]: I$2(t$t.size, f3.size),
      [`c3-icon--padding--${f3.padding}`]: I$2(t$t.padding, f3.padding),
      "c3-icon--secondary": f3.secondary,
      "c3-icon--inverse": f3.inverse,
      "c3-icon--success": f3.success,
      "c3-icon--error": f3.error
    } })), m5 = computed(() => ({})), h4 = new m$2("c3.icon", f3, {
      emits: d4,
      classes: p5,
      styles: m5,
      components: { image: t$u }
    }), g2 = h4.render();
    return r4(h4.expose()), (e11, n9) => (openBlock(), createBlock(unref(g2)));
  }
});
var t$s = d$2;
var t$r = t$s;
var s$4 = class s2 {
  constructor() {
    __publicField(this, "list", /* @__PURE__ */ shallowRef({
      actions: "Actions",
      am: "AM",
      breadcrumb: "Breadcrumb",
      cancel: "Cancel",
      change: "Change",
      characterLimit: "Character limit exceeded",
      characterRemaining: "Remaining [left] characters",
      close: "Close",
      copiedClipboard: "Copied to the clipboard",
      crop: "Crop",
      decrement: "Decrease",
      delete: "Delete",
      deleteConfirm: "Are you sure you want to delete this file?",
      dropzone: "Drop files here or click to upload",
      edit: "Edit",
      entriesMatch: "Entries do not match",
      error: "Error",
      first: "First",
      hide: "Hide",
      increment: "Increase",
      info: "[item] of [count]",
      invalidPhone: "Please enter a valid phone number",
      last: "Last",
      loading: "Loading",
      loadingFile: "Uploading your file",
      max: "Maximum",
      min: "Minimum",
      more: "Show more",
      morePrev: "Show previous",
      next: "Next",
      notFound: "Nothing found",
      notifications: "Notifications",
      ok: "OK",
      page: "Page",
      pagination: "Pagination",
      pm: "PM",
      previous: "Previous",
      retry: "Retry",
      rowsPerPage: "Rows per page",
      search: "Search",
      show: "Show",
      slide: "Slide [index]",
      symbol: "Symbol [index]",
      uploadSuccess: "File uploaded successfully"
    }));
  }
  getGlobalText(e11) {
    if (!d$4(this.list.value, e11)) return;
    let n8 = this.list.value[e11];
    if (n8) return S$1(n8);
  }
  initText(e11) {
    e11 && (this.list.value = {
      ...this.list.value,
      ...nt$1(e11)
    });
  }
}, c$4 = class r {
  constructor(e11) {
    __publicField(this, "props");
    __publicField(this, "texts", {});
    this.props = e11;
  }
  static get list() {
    return this.getObject().list;
  }
  static getObject() {
    return D$2.get("__ui:text-include-instance__", () => new s$4());
  }
  static initText(e11) {
    this.getObject().initText(e11);
  }
  get actions() {
    return this.get("textActions");
  }
  get am() {
    return this.get("textAm");
  }
  get breadcrumb() {
    return this.get("textBreadcrumb");
  }
  get cancel() {
    return this.get("textCancel");
  }
  get change() {
    return this.get("textChange");
  }
  get characterLimit() {
    return this.get("textCharacterLimit");
  }
  get characterRemaining() {
    return this.get("textCharacterRemaining");
  }
  get close() {
    return this.get("textClose");
  }
  get copiedClipboard() {
    return this.get("textCopiedClipboard");
  }
  get crop() {
    return this.get("textCrop");
  }
  get decrement() {
    return this.get("textDecrement");
  }
  get delete() {
    return this.get("textDelete");
  }
  get deleteConfirm() {
    return this.get("textDeleteConfirm");
  }
  get dropzone() {
    return this.get("textDropzone");
  }
  get edit() {
    return this.get("textEdit");
  }
  get entriesMatch() {
    return this.get("textEntriesMatch");
  }
  get error() {
    return this.get("textError");
  }
  get first() {
    return this.get("textFirst");
  }
  get hide() {
    return this.get("textHide");
  }
  get increment() {
    return this.get("textIncrement");
  }
  get info() {
    return this.get("textInfo");
  }
  get invalidPhone() {
    return this.get("textInvalidPhone");
  }
  get last() {
    return this.get("textLast");
  }
  get loading() {
    return this.get("textLoading");
  }
  get loadingFile() {
    return this.get("textLoadingFile");
  }
  get max() {
    return this.get("textMax");
  }
  get min() {
    return this.get("textMin");
  }
  get more() {
    return this.get("textMore");
  }
  get morePrev() {
    return this.get("textMorePrev");
  }
  get next() {
    return this.get("textNext");
  }
  get notFound() {
    return this.get("textNotFound");
  }
  get notifications() {
    return this.get("textNotifications");
  }
  get ok() {
    return this.get("textOk");
  }
  get page() {
    return this.get("textPage");
  }
  get pagination() {
    return this.get("textPagination");
  }
  get pm() {
    return this.get("textPm");
  }
  get previous() {
    return this.get("textPrevious");
  }
  get retry() {
    return this.get("textRetry");
  }
  get rowsPerPage() {
    return this.get("textRowsPerPage");
  }
  get search() {
    return this.get("textSearch");
  }
  get show() {
    return this.get("textShow");
  }
  get slide() {
    return this.get("textSlide");
  }
  get symbol() {
    return this.get("textSymbol");
  }
  get uploadSuccess() {
    return this.get("textUploadSuccess");
  }
  get(e11) {
    let t6 = d$4(this.texts, e11) ? this.texts[e11] : void 0;
    if (!t6) {
      let n8 = K$2(String(e11).replace(/^text/, ""));
      t6 = () => {
        let t7 = this.getProps();
        return this.getText(n8, t7 && d$4(t7, e11) ? t7[e11] : void 0);
      }, this.texts[e11] = t6;
    }
    return t6();
  }
  getProps() {
    return lr(this.props);
  }
  getText(e11, n8) {
    return n8 ? S$1(n8) : r.getObject().getGlobalText(e11);
  }
};
var f$2 = {
  clientOnly: true,
  max: 100,
  delay: 360,
  delayHide: 200,
  linear: true,
  indeterminate: "type1",
  position: "top"
}, p$2 = class p2 extends nr2 {
  constructor(e11, t6, n8) {
    super();
    __publicField(this, "props");
    __publicField(this, "isValue");
    __publicField(this, "isRender");
    __publicField(this, "hide", /* @__PURE__ */ ref(false));
    __publicField(this, "visible", /* @__PURE__ */ ref(false));
    __publicField(this, "onAnimation", ({ animationName: e11 }) => {
      e11.includes("-hidden") && (this.hide.value = false);
    });
    __publicField(this, "onMounted", () => {
      this.stopWatch(), this.switch(), this.registerWatch(watch([() => this.props.visible, () => this.props.value], this.switch));
    });
    __publicField(this, "switch", () => {
      if (!this.isRender()) return;
      let e11 = this.props.visible;
      if (this.stopTimeout(), this.isValue()) this.reset();
      else if (this.visible.value !== !!e11) {
        let t6 = B$2(e11 ? this.props.delay ?? f$2.delay : this.props.delayHide ?? f$2.delayHide);
        t6 > 0 ? this.startTimeout(() => this.update(), t6) : this.update();
      }
    });
    this.props = e11, this.isValue = t6, this.isRender = n8;
  }
  static is(e11, t6 = false) {
    return !!(e11 == null ? void 0 : e11.visible) && !t6;
  }
  update() {
    return this.hide.value = !this.props.visible, this.visible.value = !!this.props.visible, this;
  }
  reset() {
    return this.hide.value = false, this.visible.value = false, this;
  }
}, m$1 = class m3 extends rr {
  constructor(e11, t6, n8, r4, i8, a2, o5, s6 = true) {
    super(e11, t6, n8, r4, i8, a2, o5, s6);
    __publicField(this, "constructorItems", {
      text: {
        item: c$4,
        parameters: () => [this.props]
      },
      visible: {
        item: p$2,
        parameters: () => [
          this.props,
          () => this.isValue(),
          () => this.isRender()
        ],
        canCreate: () => p$2.is(this.props, this.isValue()),
        conditions: () => p$2.is(this.props, this.isValue())
      }
    });
    __publicField(this, "onAnimation", (e11) => {
      this.callInstance("visible", (t6) => t6.onAnimation(e11));
    });
  }
  get aria() {
    return {
      ...n$c.role(this.role),
      ...n$c.label(this.label),
      ...this.isValue() ? n$c.valueMinMax(Math.min(this.value, this.max), 0, this.max) : {}
    };
  }
  get binds() {
    let e11 = { ...this.aria };
    return this.callInstanceBoolean("visible", (e12) => e12.hide.value) && (e11.onAnimationend = this.onAnimation), this.props.circular && (e11.viewBox = "0 0 48 48"), e11;
  }
  get classes() {
    return {
      [this.naming.getStatusClass("hide")]: this.callInstanceBoolean("visible", (e11) => e11.hide.value),
      [this.naming.getStatusClass("visible")]: this.callInstanceBoolean("visible", (e11) => e11.visible.value),
      [this.naming.getStatusClass("value")]: this.isValue(),
      [this.naming.getStatusClass("clientOnly")]: !this.isRender()
    };
  }
  get hide() {
    return this.i("visible").hide;
  }
  get label() {
    if (this.props.ariaLabel) return this.props.ariaLabel;
    if (this.isValue() || this.props.visible) return this.i("text").loading;
  }
  get max() {
    let e11 = B$2(this.props.max ?? f$2.max);
    return e11 > 0 ? e11 : 1;
  }
  get role() {
    return this.isValue() ? "progressbar" : "status";
  }
  get styles() {
    return { [this.naming.getStyle("value")]: this.valueInPercent };
  }
  get tag() {
    return this.props.circular ? "svg" : "div";
  }
  get value() {
    return B$2(this.props.value ?? 0);
  }
  get valueInPercent() {
    if (this.isValue()) {
      let e11 = this.value, t6 = Math.min(100, Math.max(0, e11 / this.max * 100));
      return this.props.circular ? t6.toString() : `${100 - t6}%`;
    }
    return null;
  }
  get visible() {
    return this.i("visible").visible;
  }
  isRender() {
    return this.isValue() || !this.props.clientOnly || this.isMounted.value;
  }
  isValue() {
    return N$2(this.props.value) && this.value >= 0;
  }
}, h$2 = class h extends dn {
  constructor(e11, t6, n8, r4 = m$1) {
    super(e11, t6, n8);
    __publicField(this, "item");
    __publicField(this, "renderCircle", () => {
      var _a3, _b2;
      return this.props.circular ? [h$4("circle", {
        class: (_a3 = this.classes) == null ? void 0 : _a3.value.circleSub,
        cx: "24",
        cy: "24",
        r: "20",
        ...n$c.hidden()
      }), h$4("circle", {
        class: (_b2 = this.classes) == null ? void 0 : _b2.value.circle,
        cx: "24",
        cy: "24",
        r: "20",
        ...n$c.hidden()
      })] : [];
    });
    __publicField(this, "renderPoint", () => this.props.linear && !this.props.circular && this.props.point && (this.item.isValue() || this.props.indeterminate === "type1") ? [h$4("span", {
      ...this.getKeyClass("point"),
      ...n$c.hidden()
    })] : []);
    this.item = new r4(this.props, this.element, this.naming, this.components, this.slots, this.emits);
  }
  initClasses() {
    return {
      main: this.item.classes,
      circle: this.naming.getSubClass("circle"),
      circleSub: this.naming.getSubClass("circleSub"),
      point: this.naming.getSubClass("point")
    };
  }
  initExpose() {
    return {};
  }
  initRender() {
    var _a3, _b2;
    if (this.item.isRender()) {
      let n8 = [...this.renderCircle(), ...this.renderPoint()];
      return h$4(this.item.tag, mergeProps(this.getAttrs(), this.item.binds, {
        ref: this.element,
        class: (_a3 = this.classes) == null ? void 0 : _a3.value.main,
        style: (_b2 = this.styles) == null ? void 0 : _b2.value
      }), n8);
    }
  }
  initStyles() {
    return this.item.styles;
  }
};
var t$q = {
  indeterminate: [
    "type2",
    "type1",
    "type3"
  ],
  position: [
    "top",
    "bottom",
    "static"
  ],
  size: [
    "sm",
    "md",
    "lg"
  ],
  palette: [
    "carmine",
    "iris",
    "redfish",
    "goldenrod",
    "asparagus",
    "slate",
    "gray",
    "alpha",
    "pistachio",
    "mint",
    "jade",
    "teal",
    "celestial",
    "indigo",
    "orchid",
    "cerise",
    "informative",
    "positive",
    "negative",
    "neutral",
    "warning"
  ]
}, n$9 = {
  ...f$2,
  point: true,
  linear: true,
  indeterminate: "type3",
  position: "top",
  size: "sm"
};
var u$6 = /* @__PURE__ */ defineComponent({
  name: "C3Progress",
  __name: "C3Progress",
  props: /* @__PURE__ */ mergeDefaults({
    ariaLabel: {},
    textLoading: { type: [String, Function] },
    clientOnly: { type: Boolean },
    visible: { type: Boolean },
    value: {},
    max: {},
    linear: { type: Boolean },
    circular: { type: Boolean },
    point: { type: Boolean },
    delay: {},
    delayHide: {},
    indeterminate: {},
    position: {},
    dense: { type: Boolean },
    inverse: { type: Boolean },
    size: {},
    palette: {}
  }, n$9),
  setup(n8, { expose: r4, emit: c5 }) {
    let u2 = c5, d4 = n8, f3 = computed(() => ({ main: {
      "c3-progress": true,
      "c3-progress--point": d4.point,
      "c3-progress--linear": d4.linear && !d4.circular,
      "c3-progress--circular": d4.circular,
      [`c3-progress--indeterminate--${d4.indeterminate}`]: I$2(t$q.indeterminate, d4.indeterminate),
      [`c3-progress--position--${d4.position}`]: I$2(t$q.position, d4.position),
      "c3-progress--dense": d4.dense,
      "c3-progress--inverse": d4.inverse,
      [`c3-progress--size--${d4.size}`]: I$2(t$q.size, d4.size),
      [`c3-palette c3-palette--${d4.palette}`]: I$2(t$q.palette, d4.palette)
    } })), p5 = computed(() => ({})), m5 = new h$2("c3.progress", d4, {
      emits: u2,
      classes: f3,
      styles: p5
    }), h4 = m5.render();
    return r4(m5.expose()), (e11, n9) => (openBlock(), createBlock(unref(h4)));
  }
});
var t$p = u$6;
var t$o = t$p;
var n$8 = class n3 {
  constructor(e11) {
    __publicField(this, "element");
    __publicField(this, "onScrollToX", (t6) => {
      let n8 = lr(this.element);
      n8 && !t6.ctrlKey && t6.deltaX === 0 && t6.deltaY !== 0 && this.isNotScrollSnap() && this.isScrollable(n8, t6.deltaY) && (t6.preventDefault(), n8.scrollLeft += Number(t6.deltaY));
    });
    this.element = e11;
  }
  get binds() {
    return { onWheel: this.onScrollToX };
  }
  isNotScrollSnap() {
    let n8 = lr(this.element);
    return n8 && l$3() ? getComputedStyle(n8).scrollSnapType !== "x mandatory" : true;
  }
  isScrollable(e11, t6) {
    let n8 = e11.scrollWidth - e11.clientWidth;
    return n8 <= 0 ? false : t6 > 0 ? e11.scrollLeft < n8 : e11.scrollLeft > 0;
  }
};
var n$7 = class n4 extends s$5 {
  constructor() {
    super(...arguments);
    __publicField(this, "exposeItems", [{ name: "toSelected" }]);
    __publicField(this, "name", "horizontalScroll");
    __publicField(this, "propsAttrsName", "horizontalScrollAttrs");
    __publicField(this, "toSelected", () => {
      var _a3, _b2;
      (_b2 = (_a3 = this.element.value) == null ? void 0 : _a3.toSelected) == null ? void 0 : _b2.call(_a3);
    });
  }
  get elementHtml() {
    var _a3;
    return (_a3 = this.element.value) == null ? void 0 : _a3.getElement();
  }
  toBinds() {
    let t6 = this.getProps();
    return {
      ...super.toBinds(),
      ...nt$1({
        bleed: t6.horizontalScrollBleed,
        align: t6.horizontalScrollAlign
      })
    };
  }
};
var c$3 = class e9 extends er {
  constructor(e11, t6) {
    super();
    __publicField(this, "element");
    __publicField(this, "naming");
    __publicField(this, "onMounted", () => {
      this.startAnimationFrame(this.to);
    });
    __publicField(this, "to", () => {
      let e11 = this.getItem();
      this.element.value && e11 && g_(this.element.value, e11);
    });
    this.element = e11, this.naming = t6;
  }
  static getClassName(e11) {
    return e11.getSubClass("item--selected");
  }
  getItem() {
    var _a3;
    return ((_a3 = this.element.value) == null ? void 0 : _a3.querySelector(`.${e9.getClassName(this.naming)}`)) ?? void 0;
  }
}, l$2 = class l extends rr {
  constructor(e11, t6, n8, r4, i8, a2, o5) {
    super(e11, t6, n8, r4, i8, a2, o5);
    __publicField(this, "constructorItems", {
      scroll: {
        item: n$8,
        parameters: () => [this.element]
      },
      selected: {
        item: c$3,
        conditions: () => true,
        parameters: () => [this.element, this.naming]
      }
    });
  }
  get expose() {
    return {
      getElement: () => this.element.value,
      toSelected: () => this.i("selected").to()
    };
  }
  get slotData() {
    let e11 = this.naming.getSubClass("item");
    return {
      classItem: e11,
      classItemSelected: c$3.getClassName(this.naming),
      binds: { class: e11 }
    };
  }
  get tag() {
    return this.props.tag || "div";
  }
}, u$5 = {
  tag: "div",
  bleed: true,
  align: "stretch"
}, d$1 = class d2 extends dn {
  constructor(e11, t6, n8, r4 = l$2) {
    super(e11, t6, n8);
    __publicField(this, "item");
    this.item = new r4(this.props, this.element, this.naming, this.components, this.slots, this.emits);
  }
  initExpose() {
    return this.item.expose;
  }
  initClasses() {
    return { main: {} };
  }
  initStyles() {
    return {};
  }
  initRender() {
    var _a3, _b2;
    return h$4(this.item.tag, mergeProps(this.getAttrs(), this.item.i("scroll").binds, {
      ref: this.element,
      class: (_a3 = this.classes) == null ? void 0 : _a3.value.main,
      style: (_b2 = this.styles) == null ? void 0 : _b2.value
    }), this.initSlot("default", void 0, this.item.slotData));
  }
};
var t$n = { align: [
  "block",
  "center",
  "left",
  "right"
] }, n$6 = {
  ...u$5,
  bleed: true,
  align: "stretch"
};
var u$4 = /* @__PURE__ */ defineComponent({
  name: "C3HorizontalScroll",
  __name: "C3HorizontalScroll",
  props: /* @__PURE__ */ mergeDefaults({
    bleed: { type: Boolean },
    tag: {},
    align: {}
  }, n$6),
  setup(n8, { expose: r4, emit: c5 }) {
    let u2 = c5, d4 = n8, f3 = computed(() => ({ main: {
      "c3-horizontalScroll": true,
      "c3-horizontalScroll--bleed": d4.bleed,
      [`c3-horizontalScroll--align--${d4.align}`]: I$2(t$n.align, d4.align)
    } })), p5 = computed(() => ({})), m5 = new d$1("c3.horizontalScroll", d4, {
      emits: u2,
      classes: f3,
      styles: p5
    }), h4 = m5.render();
    return r4(m5.expose()), (e11, n9) => (openBlock(), createBlock(unref(h4)));
  }
});
var t$m = u$4;
var t$l = t$m;
var r$2 = {};
var t$k = {
  adaptive: [
    "iconAlways",
    "block",
    "auto",
    "iconSm",
    "iconMd",
    "iconLg",
    "iconXl",
    "icon2xl",
    "icon3xl",
    "fullSm",
    "fullMd",
    "fullLg",
    "fullXl",
    "full2xl",
    "full3xl"
  ],
  container: [
    "iconSm",
    "iconMd",
    "iconLg",
    "iconXl",
    "icon2xl",
    "icon3xl",
    "fullSm",
    "fullMd",
    "fullLg",
    "fullXl",
    "full2xl",
    "full3xl"
  ],
  textAlign: [
    "left",
    "center",
    "right"
  ],
  size: [
    "x",
    "xs",
    "sm",
    "md",
    "lg",
    "xl",
    "autoSm",
    "autoMd",
    "autoLg",
    "autoXl"
  ],
  palette: [
    "carmine",
    "iris",
    "redfish",
    "goldenrod",
    "asparagus",
    "slate",
    "gray",
    "alpha",
    "pistachio",
    "mint",
    "jade",
    "teal",
    "celestial",
    "indigo",
    "orchid",
    "cerise",
    "informative",
    "positive",
    "negative",
    "neutral",
    "warning"
  ]
}, n$5 = {
  ...r$2,
  size: "md",
  primary: true
};
var f$1 = /* @__PURE__ */ defineComponent({
  name: "C3Button",
  __name: "C3Button",
  props: /* @__PURE__ */ mergeDefaults({
    label: {},
    labelId: {},
    readonly: { type: Boolean },
    disabled: { type: Boolean },
    icon: {},
    selected: { type: Boolean },
    iconTurn: { type: Boolean },
    iconHide: { type: Boolean },
    iconDir: { type: Boolean },
    iconPalette: { type: Boolean },
    iconAttrs: {},
    iconTrailing: {},
    iconTrailingTurnOnly: { type: Boolean },
    iconTrailingDirOnly: { type: Boolean },
    iconTrailingPalette: { type: Boolean },
    loading: { type: [Boolean, Object] },
    isSkeleton: { type: Boolean },
    to: {},
    href: {},
    value: {},
    detail: {},
    index: {},
    ariaLabel: {},
    tag: {},
    type: {},
    focus: { type: Boolean },
    adaptive: {},
    container: {},
    inverse: { type: Boolean },
    grid: { type: Boolean },
    textAlign: {},
    size: {},
    primary: { type: Boolean },
    secondary: { type: Boolean },
    outlined: { type: Boolean },
    ghost: { type: Boolean },
    link: { type: Boolean },
    roundedFull: { type: Boolean },
    palette: {}
  }, n$5),
  emits: ["click", "clickLite"],
  setup(n8, { expose: r4, emit: u2 }) {
    let f3 = u2, p5 = n8, m5 = computed(() => ({ main: {
      "c3-button": true,
      "c3-button--focus": p5.focus,
      "c3-button--disabled": p5.disabled,
      "c3-button--selected": p5.selected,
      "c3-button--readonly": p5.readonly,
      [`c3-button--adaptive--${p5.adaptive}`]: I$2(t$k.adaptive, p5.adaptive),
      [`c3-button--container--${p5.container}`]: I$2(t$k.container, p5.container),
      "c3-button--inverse": p5.inverse,
      "c3-button--grid": p5.grid,
      [`c3-button--textAlign--${p5.textAlign}`]: I$2(t$k.textAlign, p5.textAlign),
      [`c3-button--size--${p5.size}`]: I$2(t$k.size, p5.size),
      "c3-button--primary": p5.primary && !p5.secondary && !p5.outlined && !p5.ghost && !p5.link,
      "c3-button--secondary": p5.secondary,
      "c3-button--outlined": p5.outlined,
      "c3-button--ghost": p5.ghost,
      "c3-button--link": p5.link,
      "c3-button--roundedFull": p5.roundedFull,
      [`c3-palette c3-palette--${p5.palette}`]: I$2(t$k.palette, p5.palette)
    } })), h4 = computed(() => ({})), g2 = new m$3("c3.button", p5, {
      emits: f3,
      classes: m5,
      styles: h4,
      components: {
        icon: t$r,
        progress: t$o
      }
    }), _2 = g2.render();
    return r4(g2.expose()), (e11, n9) => (openBlock(), createBlock(unref(_2)));
  }
});
var t$j = f$1;
var t$i = t$j;
var o$1 = class o3 {
  constructor(e11, r4, o5) {
    __publicField(this, "index");
    __publicField(this, "emits");
    __publicField(this, "syncValue");
    __publicField(this, "nameCamelCase");
    __publicField(this, "nameModel");
    __publicField(this, "stopWatch");
    __publicField(this, "update", (e11) => {
      this.isValue() && (this.syncValue.value = e11);
    });
    this.index = e11, this.emits = r4, this.syncValue = o5, this.nameCamelCase = K$2(e11), this.nameModel = `model${mv(e11)}`, /* @__PURE__ */ isRef(o5) && (this.stopWatch = watch(o5, (e12) => {
      this.emit(e12);
    }));
  }
  isValue() {
    return /* @__PURE__ */ isRef(this.syncValue) && !/* @__PURE__ */ isReadonly(this.syncValue);
  }
  getBinds() {
    return this.isValue() ? {
      [this.nameModel]: this.syncValue.value,
      [`onUpdate:${this.nameCamelCase}`]: this.update,
      [`onUpdate:${this.nameModel}`]: this.update
    } : {};
  }
  destroy() {
    var _a3;
    (_a3 = this.stopWatch) == null ? void 0 : _a3.call(this), this.stopWatch = void 0;
  }
  emit(e11) {
    if (u$9(this.emits)) {
      let t6 = this.emits;
      t6(`update:${this.nameCamelCase}`, e11), t6(`update:${this.nameModel}`, e11);
    }
  }
};
function e10(e11) {
  return String(e11).replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\a ").replace(/\r/g, "\\d ");
}
var k3 = class extends er {
  constructor(e11, t6, n8, r4) {
    super();
    __publicField(this, "data");
    __publicField(this, "focus");
    __publicField(this, "scroll");
    __publicField(this, "selected");
    __publicField(this, "onFocus", () => {
      this.start();
    });
    __publicField(this, "onBlur", () => {
      this.stop();
    });
    __publicField(this, "onUnmounted", () => {
      this.stop();
    });
    __publicField(this, "on", (e11) => {
      if (e11.isComposing || !this.data().getLength()) return;
      let t6 = this.data().getFocusItem();
      switch (e11.code || e11.key) {
        case "ArrowLeft":
        case "Left":
          uh(e11), this.isRtl() ? this.next() : this.prev();
          break;
        case "ArrowRight":
        case "Right":
          uh(e11), this.isRtl() ? this.prev() : this.next();
          break;
        case "Home":
          uh(e11), this.first();
          break;
        case "End":
          uh(e11), this.last();
          break;
        case "Enter":
        case "Space":
        case "Spacebar":
        case " ":
          e11.preventDefault(), t6 && !t6.disabled && this.selected().set(t6.index);
      }
    });
    this.data = e11, this.focus = t6, this.scroll = n8, this.selected = r4;
  }
  get binds() {
    return {
      onFocus: this.onFocus,
      onBlur: this.onBlur
    };
  }
  getFirstItem() {
    var _a3;
    return (_a3 = this.data().getFirstItemByParent(void 0)) == null ? void 0 : _a3.index;
  }
  getLastItem() {
    var _a3;
    return (_a3 = this.data().getLastItemByParent(void 0)) == null ? void 0 : _a3.index;
  }
  isRtl() {
    var _a3, _b2, _c2, _d2, _e2;
    if (!l$3()) return false;
    let e11 = this.scroll().elementHtml;
    if (e11) {
      let t6 = (_b2 = (_a3 = e11.closest("[dir]")) == null ? void 0 : _a3.getAttribute("dir")) == null ? void 0 : _b2.toLowerCase();
      if (t6 === "rtl" || t6 === "ltr") return t6 === "rtl";
      if (typeof getComputedStyle == "function") return getComputedStyle(e11).direction === "rtl";
    }
    return ((_d2 = (_c2 = document.documentElement) == null ? void 0 : _c2.dir) == null ? void 0 : _d2.toLowerCase()) === "rtl" || ((_e2 = document.dir) == null ? void 0 : _e2.toLowerCase()) === "rtl";
  }
  getFocus() {
    return this.focus().get() ?? this.getFirstItem();
  }
  first() {
    let e11 = this.getFirstItem();
    return f$5(e11) || this.focus().set(e11), this;
  }
  last() {
    let e11 = this.getLastItem();
    return f$5(e11) || this.focus().set(e11), this;
  }
  prev() {
    var _a3;
    let e11 = this.getFocus();
    return f$5(e11) || this.focus().set((_a3 = this.data().getIndexPrev(e11)) == null ? void 0 : _a3.index), this;
  }
  next() {
    var _a3;
    let e11 = this.getFocus();
    return f$5(e11) || this.focus().set((_a3 = this.data().getIndexNext(e11)) == null ? void 0 : _a3.index), this;
  }
  start() {
    l$3() && (this.registerEventItem("keydown", () => new sr(document.body, ["keydown"], this.on)), this.focus().position(), this.startEventItem("keydown"));
  }
  stop() {
    this.hasEventItem("keydown") && (this.stopEventAll(), this.focus().reset());
  }
}, A3 = class {
  constructor(e11, t6) {
    __publicField(this, "scroll");
    __publicField(this, "selected");
    __publicField(this, "item", /* @__PURE__ */ ref());
    this.scroll = e11, this.selected = t6;
  }
  get() {
    if (!f$5(this.item.value) && this.item.value !== "") return this.item.value;
  }
  set(e11) {
    return this.item.value = e11, this.toScroll(), this;
  }
  reset() {
    return this.item.value = void 0, this;
  }
  apply() {
    return this.selected().set(this.item.value), this;
  }
  position() {
    let e11 = this.selected().actualItem.value;
    return this.item.value = f$5(e11) ? void 0 : M$2(e11)[0], this;
  }
  toScroll() {
    let e11 = this.getElement(), t6 = this.scroll().elementHtml;
    return e11 && t6 && g_(t6, e11), this;
  }
  getElement() {
    var _a3;
    let e$12 = this.get();
    if (!f$5(e$12)) {
      let t6 = e10(e$12);
      return ((_a3 = this.scroll().elementHtml) == null ? void 0 : _a3.querySelector(`[data-value="${t6}"]`)) || void 0;
    }
  }
}, j = /* @__PURE__ */ new Set([
  "__proto__",
  "constructor",
  "prototype"
]), M = class {
  constructor(e11) {
    __publicField(this, "data");
    __publicField(this, "idDefault", ag());
    __publicField(this, "ids", computed(() => {
      let e11 = {}, t6 = 1;
      return this.data().data.value.forEach((n8) => {
        let r4 = n8.value, i8 = f$5(r4) ? "none" : String(r4);
        !f$5(r4) && !j.has(i8) ? e11[r4] = `${this.idDefault}-${t6++}-${i8}` : t6++;
      }), e11;
    }));
    this.data = e11;
  }
  getIdByValue(e11) {
    if (f$5(e11)) return "";
    let t6 = this.ids.value;
    return d$4(t6, e11) ? t6[e11] ?? String(e11) : String(e11);
  }
}, N = 384, P = class extends nr2 {
  constructor(e11, t6, n8) {
    super();
    __publicField(this, "element");
    __publicField(this, "naming");
    __publicField(this, "selected");
    __publicField(this, "isUnmounted", false);
    __publicField(this, "reset", (e11) => {
      this.startTimeout(() => {
        e11.style.removeProperty(this.getStyleLeft()), e11.style.removeProperty(this.getStyleWidth());
      }, N, e11);
    });
    __publicField(this, "go", async (e11, t6) => {
      if (await nextTick(), this.isUnmounted) return;
      let n8 = this.getItem(e11), r4 = this.getItem(t6);
      if (n8 && r4) {
        let e12 = this.getItemClassName(), t7 = n8.getBoundingClientRect(), i8 = r4.getBoundingClientRect(), a2 = i8.left - t7.left, o5 = `${a2}px ${a2 >= 0 ? "-" : "+"} var(--${e12}-gap, 0px)`;
        n8.style.setProperty(this.getStyleLeft(), o5), n8.style.setProperty(this.getStyleWidth(), `${i8.width}px`), this.reset(n8);
      }
      this.startAnimationFrame(() => {
        this.isUnmounted || this.selected().setActual(e11);
      }, true);
    });
    __publicField(this, "onMounted", () => {
      this.isUnmounted = false, this.stopWatch(), this.registerWatch(watch(() => this.selected().item.value, (e11, t6) => {
        this.go(e11, t6);
      })), this.startAnimationFrame(() => {
        var _a3;
        if (!this.isUnmounted) {
          let e11 = this.getElement();
          e11 && (e11.scrollLeft = ((_a3 = this.getItem(this.selected().item.value)) == null ? void 0 : _a3.offsetLeft) ?? 0);
        }
      });
    });
    __publicField(this, "onUnmounted", () => {
      this.isUnmounted = true, this.stopAll();
    });
    this.element = e11, this.naming = t6, this.selected = n8;
  }
  getElement() {
    return lr(this.element);
  }
  getItem(e$12) {
    var _a3;
    let t6 = t$y(e$12) ? e$12[0] : e$12;
    if (f$5(t6)) return;
    let n8 = e10(t6);
    return ((_a3 = this.getElement()) == null ? void 0 : _a3.querySelector(`[data-value="${n8}"]`)) || void 0;
  }
  getItemClassName() {
    return `${this.naming.getDesign()}-item`;
  }
  getStyleLeft() {
    return `--${this.getItemClassName()}-sys-left`;
  }
  getStyleWidth() {
    return `--${this.getItemClassName()}-sys-width`;
  }
}, F2 = class extends er {
  constructor(e11, t6) {
    super();
    __publicField(this, "props");
    __publicField(this, "model");
    __publicField(this, "item", /* @__PURE__ */ ref());
    __publicField(this, "actualItem", /* @__PURE__ */ ref());
    __publicField(this, "onMounted", () => {
      this.stopWatch(), this.registerWatch(watch(() => this.props.modelSelected ?? this.props.selected, this.update));
    });
    __publicField(this, "update", (e11) => {
      this.item.value = e11;
    });
    this.props = e11, this.model = t6;
    let n8 = this.initSelected();
    this.item.value = n8, this.actualItem.value = n8;
  }
  isSelected(e11) {
    return a0(e11, this.actualItem.value);
  }
  set(e11) {
    return this.item.value !== e11 && (this.item.value = e11, this.model().emit(e11)), this;
  }
  setActual(e11) {
    return this.actualItem.value = e11, this;
  }
  getFirstValue() {
    let e11 = lg(this.props.list);
    if (i$6(e11)) return e11[this.props.keyValue ?? "value"];
  }
  initSelected() {
    return this.props.modelSelected ?? this.props.selected ?? this.getFirstValue();
  }
}, I = 64, L = class extends nr2 {
  constructor(e11) {
    super();
    __publicField(this, "scroll");
    __publicField(this, "isUnmounted", false);
    __publicField(this, "width", 0);
    __publicField(this, "onMounted", async () => {
      if (this.isUnmounted = false, await nextTick(), this.isUnmounted) return;
      let e11 = this.scroll().elementHtml;
      e11 && (this.stopEventAll(), this.registerEventItem("resize", () => new sr(e11, "resize", this.listener), true)), this.listener();
    });
    __publicField(this, "onUnmounted", () => {
      this.isUnmounted = true, this.stopAll();
    });
    __publicField(this, "update", () => {
      if (this.isUnmounted) return;
      let e11 = this.scroll().elementHtml;
      e11 && e11.style.setProperty("--sys-scroll-width", `${this.width}px`);
    });
    __publicField(this, "listener", () => {
      let e11 = this.scroll().elementHtml;
      this.stopTimeout(), e11 && !this.isUnmounted && (this.width = e11.scrollWidth, e11.style.removeProperty("--sys-scroll-width"), this.startTimeout(this.update, I));
    });
    this.scroll = e11;
  }
  static is(e11) {
    return !!(e11 == null ? void 0 : e11.divider);
  }
}, R = class extends rr {
  constructor() {
    super(...arguments);
    __publicField(this, "constructorItems", {
      control: {
        item: k3,
        parameters: () => [
          () => this.i("data"),
          () => this.i("focus"),
          () => this.i("scroll"),
          () => this.i("selected")
        ]
      },
      data: {
        item: dr,
        parameters: () => [
          /* @__PURE__ */ toRef(this.props, "list"),
          computed(() => this.i("focus").item.value),
          void 0,
          void 0,
          void 0,
          computed(() => this.i("selected").actualItem.value),
          /* @__PURE__ */ toRef(this.props, "keyValue"),
          /* @__PURE__ */ toRef(this.props, "keyLabel")
        ]
      },
      event: {
        item: i$5,
        parameters: () => [
          void 0,
          void 0,
          this.emits
        ]
      },
      focus: {
        item: A3,
        parameters: () => [() => this.i("scroll"), () => this.i("selected")]
      },
      ids: {
        item: M,
        parameters: () => [() => this.i("data")]
      },
      indicator: {
        item: P,
        conditions: () => true,
        parameters: () => [
          () => this.i("scroll").elementHtml,
          this.naming,
          () => this.i("selected")
        ]
      },
      model: {
        item: o$1,
        parameters: () => ["selected", this.emits]
      },
      scroll: {
        item: n$7,
        parameters: () => [
          this.props,
          this.naming,
          this.components
        ]
      },
      selected: {
        item: F2,
        parameters: () => [this.props, () => this.i("model")]
      },
      size: {
        item: L,
        conditions: () => L.is(this.props),
        parameters: () => [() => this.i("scroll")]
      }
    });
    __publicField(this, "onClick", (e11, t6) => {
      this.i("selected").set(t6 == null ? void 0 : t6.value), this.i("event").onClick(e11, t6);
    });
    __publicField(this, "onFocus", () => {
      this.i("control").onFocus();
    });
    __publicField(this, "onBlur", () => {
      this.hasInstance("control") && this.i("control").onBlur();
    });
  }
  get aria() {
    return {
      ...n$c.role("tablist"),
      ...n$c.orientation("horizontal")
    };
  }
  get binds() {
    return {
      tabindex: 0,
      onFocus: this.onFocus,
      onBlur: this.onBlur,
      ...this.aria
    };
  }
  get expose() {
    return { ids: () => this.i("ids").ids.value };
  }
}, z = {
  modelSelected: void 0,
  selected: void 0,
  horizontalScrollBleed: true,
  horizontalScrollAlign: "left"
}, B2 = class extends dn {
  constructor(e11, t6, n8, r4 = R) {
    super(e11, t6, n8);
    __publicField(this, "item");
    __publicField(this, "renderItem", (e11, t6) => {
      var _a3, _b2;
      let n8 = this.item.i("selected").isSelected(t6.index), r4 = (_a3 = this.classes) == null ? void 0 : _a3.value.item, i8 = this.props.tag === void 0 ? {} : { tag: this.props.tag };
      return (_b2 = this.components) == null ? void 0 : _b2.renderOne(this.itemComponent, mergeProps(this.props.itemAttrs ?? {}, t6, e11.binds, i8, {
        key: t6.index,
        id: this.item.i("ids").getIdByValue(t6.value),
        onClick: this.item.onClick,
        class: [r4, n8 ? e11.classItemSelected : void 0]
      }));
    });
    __publicField(this, "renderList", (e11) => {
      let t6 = [];
      return this.initSlot("leading", t6), this.item.i("data").fullData.value.forEach((n8) => {
        let r4 = this.renderItem(e11, n8);
        r4 && t6.push(r4);
      }), this.initSlot("trailing", t6), t6;
    });
    this.item = new r4(this.props, this.element, this.naming, this.components, this.slots, this.emits);
  }
  initExpose() {
    return this.item.expose;
  }
  initStyles() {
    return {};
  }
  initRender() {
    var _a3, _b2;
    return this.item.i("scroll").render({ default: this.renderList }, mergeProps(this.getAttrs(), this.item.binds, {
      class: (_a3 = this.classes) == null ? void 0 : _a3.value.main,
      style: (_b2 = this.styles) == null ? void 0 : _b2.value
    }));
  }
}, V = class extends B2 {
  constructor() {
    super(...arguments);
    __publicField(this, "itemComponent", "tabItem");
  }
  initClasses() {
    return {
      main: {},
      item: this.naming.getSubClass("item")
    };
  }
};
var r$1 = class r2 extends s$5 {
  constructor() {
    super(...arguments);
    __publicField(this, "name", "badge");
    __publicField(this, "propsAttrsName", "badgeAttrs");
  }
  static is(e11) {
    return !!(g1(e11 == null ? void 0 : e11.badge) || (e11 == null ? void 0 : e11.badgeDot));
  }
  get is() {
    return r2.is(this.getProps());
  }
  getExtra() {
    let t6 = this.getProps(), n8 = super.getExtra();
    return t6.badgeDot ? {
      ...n8,
      dot: t6.badgeDot
    } : tl(t6.badge, n8, "label", true);
  }
};
var p$1 = class p3 extends rr {
  constructor() {
    super(...arguments);
    __publicField(this, "constructorItems", {
      badge: {
        item: r$1,
        canCreate: () => r$1.is(this.props),
        parameters: () => [
          this.props,
          this.naming,
          this.components,
          { overlap: "static" }
        ]
      },
      enabled: {
        item: t$x,
        parameters: () => [this.props, () => this.callInstance("progress", (e11) => e11)]
      },
      event: {
        item: i$5,
        parameters: () => [
          this.props,
          () => this.i("enabled"),
          this.emits
        ]
      },
      icon: {
        item: i$1,
        canCreate: () => i$1.is(this.props),
        parameters: () => [
          this.props,
          this.naming,
          this.components
        ]
      },
      label: {
        item: c$5,
        canCreate: () => c$5.is(this.props, this.slots),
        parameters: () => [
          this.props,
          this.naming,
          void 0,
          this.slots,
          void 0,
          void 0,
          void 0,
          () => this.callInstance("skeleton", (e11) => e11)
        ]
      },
      progress: {
        item: o$3,
        canCreate: () => o$3.is(this.props),
        parameters: () => [
          this.props,
          this.naming,
          this.components,
          { circular: true }
        ]
      },
      ripple: {
        item: e$2,
        canCreate: () => e$2.is(this.props),
        parameters: () => [
          this.naming,
          () => this.i("enabled"),
          this.components
        ]
      },
      skeleton: {
        item: i$4,
        canCreate: () => i$4.is(this.props),
        parameters: () => [
          this.props,
          this.naming,
          ["classTextVariant"]
        ]
      }
    });
  }
  get aria() {
    let t6 = {
      tabindex: -1,
      ...n$c.role(this.props.role),
      ...n$c.labelledby(this.callInstance("label", (e11) => e11.is ? e11.id : void 0)),
      ...n$c.selected(!!this.props.selected),
      ...n$c.disabled(!!this.props.disabled)
    }, n8 = this.callInstance("progress", (e11) => e11.aria.value);
    return n8 && Object.assign(t6, n8), t6;
  }
  get binds() {
    return {
      type: this.tag === "button" ? "button" : void 0,
      "data-value": this.props.index ?? this.props.value,
      ...this.i("event").binds,
      ...this.aria
    };
  }
  get classes() {
    return { [this.naming.getStatusClass("loading")]: this.callInstance("progress", (e11) => e11.is, false) };
  }
  get tag() {
    return this.props.tag ? this.props.tag : this.props.to || this.props.href ? "a" : "button";
  }
}, m4 = { role: "tab" }, h$1 = class h2 extends dn {
  constructor(e11, t6, n8, r4 = p$1) {
    super(e11, t6, n8);
    __publicField(this, "item");
    this.item = new r4(this.props, this.element, this.naming, this.components, this.slots, this.emits);
  }
  initExpose() {
    return { ...this.item.i("event").expose };
  }
  initClasses() {
    return {
      main: this.item.classes,
      label: this.naming.getSubClass("label"),
      icon: this.naming.getSubClass("icon"),
      badge: this.naming.getSubClass("badge"),
      loading: this.naming.getSubClass("loading")
    };
  }
  initStyles() {
    return {};
  }
  initRender() {
    var _a3, _b2;
    return h$4(this.item.tag, mergeProps(this.getAttrs(), this.item.binds, {
      ref: this.element,
      class: (_a3 = this.classes) == null ? void 0 : _a3.value.main,
      style: (_b2 = this.styles) == null ? void 0 : _b2.value
    }), [
      ...this.item.callInstance("progress", (e11) => e11.render(), []),
      ...this.item.callInstance("icon", (e11) => e11.render(), []),
      ...this.item.callInstance("label", (e11) => e11.render(), []),
      ...this.item.callInstance("badge", (e11) => e11.render(), []),
      ...this.item.callInstance("ripple", (e11) => e11.render(), [])
    ]);
  }
};
var a = class extends c$5 {
  constructor(t6, n8, r4, i8, a2, o5) {
    super(t6, n8, r4, i8, a2, computed(() => this.getNumber()), void 0, o5);
  }
  getNumber() {
    let e11 = this.getProps();
    if (N$2(e11.label)) return ty(e11.label, e11.labelMax, e11.formatting, e11.formatting ? e11.language || Y$1.getLanguage().value : void 0).toString();
  }
};
var c$2 = class c2 extends rr {
  constructor() {
    super(...arguments);
    __publicField(this, "constructorItems", {
      icon: {
        item: i$2,
        canCreate: () => i$2.is(this.props),
        parameters: () => [
          this.props,
          this.naming,
          this.components
        ]
      },
      label: {
        item: a,
        canCreate: () => a.is(this.props, this.slots),
        parameters: () => [
          this.props,
          this.naming,
          void 0,
          this.slots
        ]
      }
    });
  }
  get aria() {
    return this.props.ariaLabel ? n$c.hidden() : {};
  }
  get autoHide() {
    return !this.props.dot && !this.callInstance("icon", (e11) => e11.isIcon(), false) && !this.callInstance("label", (e11) => e11.is, false);
  }
  get binds() {
    return n$c.label(this.props.ariaLabel);
  }
  get classes() {
    return { [this.naming.getStatusClass("hideAuto")]: this.autoHide };
  }
}, l$1 = class l2 extends dn {
  constructor(e11, t6, n8, r4 = c$2) {
    super(e11, t6, n8);
    __publicField(this, "item");
    this.item = new r4(this.props, this.element, this.naming, this.components, this.slots, this.emits);
  }
  initExpose() {
    return {};
  }
  initClasses() {
    return {
      main: this.item.classes,
      label: this.naming.getSubClass("label"),
      icon: this.naming.getSubClass("icon")
    };
  }
  initStyles() {
    return {};
  }
  initRender() {
    var _a3, _b2;
    let e11 = [];
    return this.props.dot || e11.push(...this.item.callInstance("label", (e12) => e12.render(void 0, this.item.aria), []), ...this.item.callInstance("icon", (e12) => e12.renderIcon(), [])), h$4("span", mergeProps(this.getAttrs(), this.item.binds, {
      ref: this.element,
      class: (_a3 = this.classes) == null ? void 0 : _a3.value.main,
      style: (_b2 = this.styles) == null ? void 0 : _b2.value
    }), e11);
  }
}, u$3 = {
  overlap: "rectangular",
  vertical: "top",
  horizontal: "right"
};
var t$h = {
  overlap: [
    "rectangular",
    "circular",
    "static"
  ],
  vertical: [
    "top",
    "center",
    "bottom"
  ],
  horizontal: [
    "right",
    "center",
    "left"
  ],
  size: [
    "xs",
    "sm",
    "md",
    "lg",
    "none"
  ],
  palette: [
    "carmine",
    "iris",
    "redfish",
    "goldenrod",
    "asparagus",
    "slate",
    "gray",
    "alpha",
    "pistachio",
    "mint",
    "jade",
    "teal",
    "celestial",
    "indigo",
    "orchid",
    "cerise",
    "informative",
    "positive",
    "negative",
    "neutral",
    "warning"
  ]
}, n$4 = {
  ...u$3,
  overlap: "rectangular",
  vertical: "top",
  horizontal: "right",
  primary: true,
  size: "md"
};
var d3 = /* @__PURE__ */ defineComponent({
  name: "C3Badge",
  __name: "C3Badge",
  props: /* @__PURE__ */ mergeDefaults({
    icon: {},
    selected: { type: Boolean },
    iconTurn: { type: Boolean },
    iconHide: { type: Boolean },
    iconDir: { type: Boolean },
    iconPalette: { type: Boolean },
    iconAttrs: {},
    label: {},
    labelId: {},
    labelMax: {},
    formatting: { type: Boolean },
    language: {},
    ariaLabel: {},
    dot: { type: Boolean },
    hide: { type: Boolean },
    overlap: {},
    vertical: {},
    horizontal: {},
    primary: { type: Boolean },
    secondary: { type: Boolean },
    outlined: { type: Boolean },
    size: {},
    palette: {}
  }, n$4),
  setup(n8, { expose: r4, emit: l4 }) {
    let d4 = l4, f3 = n8, p5 = computed(() => ({ main: {
      "c3-badge": true,
      "c3-badge--selected": f3.selected,
      "c3-badge--hide": f3.hide,
      "c3-badge--dot": f3.dot,
      [`c3-badge--overlap--${f3.overlap}`]: I$2(t$h.overlap, f3.overlap),
      [`c3-badge--vertical--${f3.vertical}`]: I$2(t$h.vertical, f3.vertical),
      [`c3-badge--horizontal--${f3.horizontal}`]: I$2(t$h.horizontal, f3.horizontal),
      "c3-badge--primary": f3.primary && !f3.secondary && !f3.outlined,
      "c3-badge--secondary": f3.secondary,
      "c3-badge--outlined": f3.outlined,
      [`c3-badge--size--${f3.size}`]: I$2(t$h.size, f3.size),
      [`c3-palette c3-palette--${f3.palette}`]: I$2(t$h.palette, f3.palette)
    } })), m5 = computed(() => ({})), h4 = new l$1("c3.badge", f3, {
      emits: d4,
      classes: p5,
      styles: m5,
      components: { icon: t$r },
      compMod: { icon: { box: true } }
    }), g2 = h4.render();
    return r4(h4.expose()), (e11, n9) => (openBlock(), createBlock(unref(g2)));
  }
});
var t$g = d3;
var t$f = t$g;
var t$e = {
  adaptive: [
    "iconAlways",
    "auto",
    "iconSm",
    "iconMd",
    "iconLg",
    "iconXl",
    "icon2xl",
    "icon3xl",
    "fullSm",
    "fullMd",
    "fullLg",
    "fullXl",
    "full2xl",
    "full3xl"
  ],
  container: [
    "iconSm",
    "iconMd",
    "iconLg",
    "iconXl",
    "icon2xl",
    "icon3xl",
    "fullSm",
    "fullMd",
    "fullLg",
    "fullXl",
    "full2xl",
    "full3xl"
  ],
  palette: [
    "carmine",
    "iris",
    "redfish",
    "goldenrod",
    "asparagus",
    "slate",
    "gray",
    "alpha",
    "pistachio",
    "mint",
    "jade",
    "teal",
    "celestial",
    "indigo",
    "orchid",
    "cerise",
    "informative",
    "positive",
    "negative",
    "neutral",
    "warning"
  ]
}, n$3 = { ...m4 };
var p4 = /* @__PURE__ */ defineComponent({
  name: "C3TabItem",
  __name: "C3TabItem",
  props: /* @__PURE__ */ mergeDefaults({
    label: {},
    labelId: {},
    icon: {},
    selected: { type: Boolean },
    iconTurn: { type: Boolean },
    iconHide: { type: Boolean },
    iconDir: { type: Boolean },
    iconPalette: { type: Boolean },
    iconAttrs: {},
    badge: {},
    badgeDot: { type: Boolean },
    badgeAttrs: {},
    loading: { type: [Boolean, Object] },
    isSkeleton: { type: Boolean },
    readonly: { type: Boolean },
    disabled: { type: Boolean },
    to: {},
    href: {},
    value: {},
    detail: {},
    index: {},
    role: {},
    tag: {},
    focus: { type: Boolean },
    open: { type: Boolean },
    adaptive: {},
    container: {},
    palette: {}
  }, n$3),
  emits: ["click", "clickLite"],
  setup(n8, { expose: r4, emit: d4 }) {
    let p5 = d4, m5 = n8, h4 = computed(() => ({ main: {
      "c3-tabItem": true,
      "c3-tabItem--focus": m5.focus,
      "c3-tabItem--open": m5.open,
      "c3-tabItem--selected": m5.selected,
      "c3-tabItem--readonly": m5.readonly,
      "c3-tabItem--disabled": m5.disabled,
      [`c3-tabItem--adaptive--${m5.adaptive}`]: I$2(t$e.adaptive, m5.adaptive),
      [`c3-tabItem--container--${m5.container}`]: I$2(t$e.container, m5.container),
      [`c3-palette c3-palette--${m5.palette}`]: I$2(t$e.palette, m5.palette)
    } })), g2 = computed(() => ({})), _2 = new h$1("c3.tabItem", m5, {
      emits: p5,
      classes: h4,
      styles: g2,
      components: {
        icon: t$r,
        badge: t$f,
        progress: t$o
      }
    }), v3 = _2.render();
    return r4(_2.expose()), (e11, n9) => (openBlock(), createBlock(unref(v3)));
  }
});
var t$d = p4;
var t$c = t$d;
var t$b = {
  ...z,
  divider: true
};
var u$2 = /* @__PURE__ */ defineComponent({
  name: "C3TabsNavigation",
  __name: "C3TabsNavigation",
  props: /* @__PURE__ */ mergeDefaults({
    horizontalScrollBleed: { type: Boolean },
    horizontalScrollAlign: {},
    horizontalScrollAttrs: {},
    modelSelected: { type: [
      Number,
      String,
      Boolean,
      Array
    ] },
    "onUpdate:selected": { type: Function },
    "onUpdate:modelSelected": { type: Function },
    selected: { type: [
      Number,
      String,
      Boolean,
      Array
    ] },
    list: {},
    tag: {},
    keyLabel: {},
    keyValue: {},
    itemAttrs: {},
    divider: { type: Boolean }
  }, t$b),
  emits: [
    "click",
    "clickLite",
    "update:selected",
    "update:modelSelected"
  ],
  setup(n8, { expose: r4, emit: l4 }) {
    let u2 = l4, d4 = n8, f3 = computed(() => ({ main: {
      "c3-tabsNavigation": true,
      "c3-tabsNavigation--divider": d4.divider
    } })), p5 = computed(() => ({})), m5 = new V("c3.tabsNavigation", d4, {
      emits: u2,
      classes: f3,
      styles: p5,
      components: {
        horizontalScroll: t$l,
        tabItem: t$c
      }
    }), h4 = m5.render();
    return r4(m5.expose()), (e11, n9) => (openBlock(), createBlock(unref(h4)));
  }
});
var t$a = u$2;
var t$9 = t$a;
var s$3 = class s3 {
  constructor(e11, t6, n8, r4, i8) {
    __publicField(this, "props");
    __publicField(this, "naming");
    __publicField(this, "slots");
    __publicField(this, "skeleton");
    __publicField(this, "tag");
    this.props = e11, this.naming = t6, this.slots = n8, this.skeleton = r4, this.tag = i8;
  }
  static is(e11, t6) {
    return !!(g1(e11 == null ? void 0 : e11.caption) || t6 && "caption" in t6);
  }
  get is() {
    return s3.is(this.getProps(), this.slots);
  }
  get binds() {
    let e11 = this.getSkeleton(), t6 = {
      class: {
        [this.naming.getSubClass("caption")]: true,
        ...e11 == null ? void 0 : e11.classes
      },
      "data-event-type": "caption"
    };
    return this.getProps().captionDecorative ? {
      ...t6,
      ...n$c.hidden()
    } : {
      ...t6,
      ...n$c.live("polite"),
      ...n$c.atomic(true)
    };
  }
  render(n8, a2 = {}) {
    var _a3, _b2, _c2;
    let o5 = [], s6 = this.getProps().caption;
    return g1(s6) && o5.push(s6), ((_a3 = this.slots) == null ? void 0 : _a3.caption) && o5.push((_c2 = (_b2 = this.slots).caption) == null ? void 0 : _c2.call(_b2, {})), n8 && o5.push(...n8), o5.length > 0 ? [an(unref(this.tag) ?? "div", mergeProps(this.binds, a2), o5, "caption")] : [];
  }
  getProps() {
    return lr(this.props);
  }
  getSkeleton() {
    var _a3;
    if (i$4.is(this.getProps())) return (_a3 = this.skeleton) == null ? void 0 : _a3.call(this);
  }
};
var s$2 = class s4 {
  constructor(e11, t6, n8, r4, i8) {
    __publicField(this, "props");
    __publicField(this, "naming");
    __publicField(this, "slots");
    __publicField(this, "skeleton");
    __publicField(this, "tag");
    __publicField(this, "elementIdDefault", ag());
    this.props = e11, this.naming = t6, this.slots = n8, this.skeleton = r4, this.tag = i8;
  }
  static is(e11, t6) {
    return !!(g1(e11 == null ? void 0 : e11.description) || t6 && "description" in t6);
  }
  get id() {
    return this.getProps().descriptionId || this.elementIdDefault;
  }
  get is() {
    return s4.is(this.getProps(), this.slots);
  }
  render(n8, r4 = {}) {
    var _a3, _b2;
    if (!this.is) return [];
    let o5 = [], s6 = this.getProps().description;
    if (g1(s6) && o5.push(s6), ((_a3 = this.slots) == null ? void 0 : _a3.description) && o5.push(this.slots.description({})), n8 && o5.push(...n8), o5.length > 0) {
      let n9 = this.getSkeleton();
      return [an(((_b2 = unref(this.tag)) == null ? void 0 : _b2.trim()) || "div", mergeProps({
        id: this.id,
        class: {
          [this.naming.getSubClass("description")]: true,
          ...n9 == null ? void 0 : n9.classes
        }
      }, r4), o5, "description")];
    }
    return [];
  }
  getProps() {
    return lr(this.props);
  }
  getSkeleton() {
    var _a3;
    if (i$4.is(this.getProps())) return (_a3 = this.skeleton) == null ? void 0 : _a3.call(this);
  }
};
const DEMO_REGIONS = [
  {
    "id": "africa",
    "label": "Африка",
    "countries": [
      {
        "code": "dz",
        "label": "Алжир",
        "href": "https://dz.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://dz.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "ao",
        "label": "Ангола",
        "href": "https://ao.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://ao.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "bf",
        "label": "Буркина-Фасо",
        "href": "https://bf.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://bf.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "bi",
        "label": "Бурунди",
        "href": "https://bi.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://bi.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "ga",
        "label": "Габон",
        "href": "https://ga.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://ga.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "gm",
        "label": "Гамбия",
        "href": "https://gm.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://gm.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "gh",
        "label": "Гана",
        "href": "https://gh.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://gh.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "gn",
        "label": "Гвинея",
        "href": "https://gn.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://gn.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "gw",
        "label": "Гвинея-Бисау",
        "href": "https://gw.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://gw.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "cm",
        "label": "Камерун",
        "href": "https://cm.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://cm.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "ls",
        "label": "Лесото",
        "href": "https://ls.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://ls.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "lr",
        "label": "Либерия",
        "href": "https://lr.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://lr.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "mr",
        "label": "Мавритания",
        "href": "https://mr.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://mr.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "mg",
        "label": "Мадагаскар",
        "href": "https://mg.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://mg.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "mw",
        "label": "Малави",
        "href": "https://mw.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://mw.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "ma",
        "label": "Марокко",
        "href": "https://ma.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://ma.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "mz",
        "label": "Мозамбик",
        "href": "https://mz.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://mz.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "ne",
        "label": "Нигер",
        "href": "https://ne.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://ne.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "ng",
        "label": "Нигерия",
        "href": "https://ng.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://ng.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "rw",
        "label": "Руанда",
        "href": "https://rw.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://rw.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "sz",
        "label": "Свазиленд",
        "href": "https://sz.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://sz.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "sc",
        "label": "Сейшельские острова",
        "href": "https://sc.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://sc.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "sn",
        "label": "Сенегал",
        "href": "https://sn.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://sn.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "tg",
        "label": "Того",
        "href": "https://tg.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://tg.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "tn",
        "label": "Тунис",
        "href": "https://tn.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://tn.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "za",
        "label": "ЮАР",
        "href": "https://za.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://za.coral.club/?language=us"
          }
        ]
      }
    ]
  },
  {
    "id": "asia",
    "label": "Азия",
    "countries": [
      {
        "code": "bd",
        "label": "Бангладеш",
        "href": "https://bd.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://bd.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "bh",
        "label": "Бахрейн",
        "href": "https://bh.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://bh.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "bn",
        "label": "Бруней",
        "href": "https://bn.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://bn.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "bt",
        "label": "Бутан",
        "href": "https://bt.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://bt.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "il",
        "label": "Израиль",
        "href": "https://il.coral.club/?language=il",
        "translations": [
          {
            "value": "he",
            "short": "Heb",
            "label": "עברית",
            "href": "https://il.coral.club/?language=il"
          }
        ]
      },
      {
        "code": "in",
        "label": "Индия",
        "href": "https://in.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://in.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "id",
        "label": "Индонезия",
        "href": "https://id.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://id.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "jo",
        "label": "Иордания",
        "href": "https://jo.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://jo.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "kz",
        "label": "Казахстан",
        "href": "https://coral-club.kz?language=ru",
        "translations": [
          {
            "value": "ru",
            "short": "Rus",
            "label": "Русский",
            "href": "https://coral-club.kz?language=ru"
          }
        ]
      },
      {
        "code": "kh",
        "label": "Камбоджа",
        "href": "https://kh.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://kh.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "qa",
        "label": "Катар",
        "href": "https://qa.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://qa.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "kw",
        "label": "Кувейт",
        "href": "https://kw.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://kw.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "kg",
        "label": "Кыргызстан",
        "href": "https://coralclub.kg?language=ru",
        "translations": [
          {
            "value": "ru",
            "short": "Rus",
            "label": "Русский",
            "href": "https://coralclub.kg?language=ru"
          }
        ]
      },
      {
        "code": "la",
        "label": "Лаос",
        "href": "https://la.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://la.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "lb",
        "label": "Ливан",
        "href": "https://lb.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://lb.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "mn",
        "label": "Монголия",
        "href": "https://mn.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://mn.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "ae",
        "label": "ОАЭ",
        "href": "https://ae.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://ae.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "om",
        "label": "Оман",
        "href": "https://om.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://om.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "kr",
        "label": "Республика Корея",
        "href": "https://kr.coral.club?language=ru",
        "translations": [
          {
            "value": "ru",
            "short": "Rus",
            "label": "Русский",
            "href": "https://kr.coral.club?language=ru"
          }
        ]
      },
      {
        "code": "sa",
        "label": "Саудовская Аравия",
        "href": "https://sa.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://sa.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "sg",
        "label": "Сингапур",
        "href": "https://sg.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://sg.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "tj",
        "label": "Таджикистан",
        "href": "https://tj.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://tj.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "th",
        "label": "Таиланд",
        "href": "https://th.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://th.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "tw",
        "label": "Тайвань",
        "href": "https://tw.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://tw.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "tr",
        "label": "Турция",
        "href": "https://coralclub.com.tr?language=tr",
        "translations": [
          {
            "value": "tr",
            "short": "Tur",
            "label": "Türkçe",
            "href": "https://coralclub.com.tr?language=tr"
          }
        ]
      },
      {
        "code": "uz",
        "label": "Узбекистан",
        "href": "https://coralclub.co.uz?language=ru",
        "translations": [
          {
            "value": "ru",
            "short": "Rus",
            "label": "Русский",
            "href": "https://coralclub.co.uz?language=ru"
          }
        ]
      },
      {
        "code": "ph",
        "label": "Филиппины",
        "href": "https://ph.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://ph.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "lk",
        "label": "Шри-Ланка",
        "href": "https://lk.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://lk.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "jp",
        "label": "Япония",
        "href": "https://jp.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://jp.coral.club/?language=us"
          }
        ]
      }
    ]
  },
  {
    "id": "oceania",
    "label": "Австралия и Океания",
    "countries": [
      {
        "code": "au",
        "label": "Австралия",
        "href": "https://au.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://au.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "ki",
        "label": "Кирибати",
        "href": "https://ki.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://ki.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "fm",
        "label": "Микронезия",
        "href": "https://fm.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://fm.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "nr",
        "label": "Науру",
        "href": "https://nr.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://nr.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "nz",
        "label": "Новая Зеландия",
        "href": "https://nz.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://nz.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "pw",
        "label": "Палау",
        "href": "https://pw.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://pw.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "pg",
        "label": "Папуа-Новая Гвинея",
        "href": "https://pg.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://pg.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "sb",
        "label": "Соломоновы острова",
        "href": "https://sb.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://sb.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "to",
        "label": "Тонга",
        "href": "https://to.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://to.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "tv",
        "label": "Тувалу",
        "href": "https://tv.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://tv.coral.club/?language=us"
          }
        ]
      }
    ]
  },
  {
    "id": "europe",
    "label": "Европа",
    "countries": [
      {
        "code": "global-delivery",
        "label": "Global delivery",
        "href": "https://global.coral.club/",
        "translations": []
      },
      {
        "code": "at",
        "label": "Австрия",
        "href": "https://at.coral.club/?language=de",
        "translations": [
          {
            "value": "de",
            "short": "Deu",
            "label": "Deutsch",
            "href": "https://at.coral.club/?language=de"
          }
        ]
      },
      {
        "code": "al",
        "label": "Албания",
        "href": "https://al.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://al.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "ad",
        "label": "Андорра",
        "href": "https://ad.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://ad.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "am",
        "label": "Армения",
        "href": "https://am.coral.club/?language=ru",
        "translations": [
          {
            "value": "ru",
            "short": "Rus",
            "label": "Русский",
            "href": "https://am.coral.club/?language=ru"
          }
        ]
      },
      {
        "code": "by",
        "label": "Беларусь",
        "href": "https://coral-club.by?language=ru",
        "translations": [
          {
            "value": "ru",
            "short": "Rus",
            "label": "Русский",
            "href": "https://coral-club.by?language=ru"
          }
        ]
      },
      {
        "code": "be",
        "label": "Бельгия",
        "href": "https://be.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://be.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "bg",
        "label": "Болгария",
        "href": "https://bg.coral.club/?language=bg",
        "translations": [
          {
            "value": "bg",
            "short": "Bul",
            "label": "Български",
            "href": "https://bg.coral.club/?language=bg"
          }
        ]
      },
      {
        "code": "ba",
        "label": "Босния и Герцеговина",
        "href": "https://ba.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://ba.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "gb",
        "label": "Великобритания",
        "href": "https://gb.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://gb.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "hu",
        "label": "Венгрия",
        "href": "https://hu.coral.club/?language=hu",
        "translations": [
          {
            "value": "hu",
            "short": "Hun",
            "label": "Magyar",
            "href": "https://hu.coral.club/?language=hu"
          }
        ]
      },
      {
        "code": "de",
        "label": "Германия",
        "href": "https://de.coral.club/?language=de",
        "translations": [
          {
            "value": "de",
            "short": "Deu",
            "label": "Deutsch",
            "href": "https://de.coral.club/?language=de"
          }
        ]
      },
      {
        "code": "gr",
        "label": "Греция",
        "href": "https://gr.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://gr.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "ge",
        "label": "Грузия",
        "href": "https://coralclub.ge?language=ru",
        "translations": [
          {
            "value": "ru",
            "short": "Rus",
            "label": "Русский",
            "href": "https://coralclub.ge?language=ru"
          }
        ]
      },
      {
        "code": "dk",
        "label": "Дания",
        "href": "https://dk.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://dk.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "ie",
        "label": "Ирландия",
        "href": "https://ie.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://ie.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "is",
        "label": "Исландия",
        "href": "https://is.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://is.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "es",
        "label": "Испания",
        "href": "https://es.coral.club/?language=es",
        "translations": [
          {
            "value": "es",
            "short": "Esp",
            "label": "Español",
            "href": "https://es.coral.club/?language=es"
          }
        ]
      },
      {
        "code": "it",
        "label": "Италия",
        "href": "https://it.coral.club/?language=it",
        "translations": [
          {
            "value": "it",
            "short": "Ita",
            "label": "Italiano",
            "href": "https://it.coral.club/?language=it"
          }
        ]
      },
      {
        "code": "ic",
        "label": "Канарские острова",
        "href": "https://ic.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://ic.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "cy",
        "label": "Кипр",
        "href": "https://cy.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://cy.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "lv",
        "label": "Латвия",
        "href": "https://lv.coral.club/?language=lv",
        "translations": [
          {
            "value": "lv",
            "short": "Lav",
            "label": "Latviešu",
            "href": "https://lv.coral.club/?language=lv"
          }
        ]
      },
      {
        "code": "lt",
        "label": "Литва",
        "href": "https://lt.coral.club/?language=lt",
        "translations": [
          {
            "value": "lt",
            "short": "Lit",
            "label": "Lietuvių",
            "href": "https://lt.coral.club/?language=lt"
          }
        ]
      },
      {
        "code": "li",
        "label": "Лихтенштейн",
        "href": "https://li.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://li.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "lu",
        "label": "Люксембург",
        "href": "https://lu.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://lu.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "mk",
        "label": "Македония",
        "href": "https://mk.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://mk.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "mt",
        "label": "Мальта",
        "href": "https://mt.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://mt.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "md",
        "label": "Молдова",
        "href": "https://md.coral.club/?language=ro",
        "translations": [
          {
            "value": "ro",
            "short": "Rom",
            "label": "Română",
            "href": "https://md.coral.club/?language=ro"
          }
        ]
      },
      {
        "code": "mc",
        "label": "Монако",
        "href": "https://mc.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://mc.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "nl",
        "label": "Нидерланды",
        "href": "https://nl.coral.club/?language=de",
        "translations": [
          {
            "value": "de",
            "short": "Deu",
            "label": "Deutsch",
            "href": "https://nl.coral.club/?language=de"
          }
        ]
      },
      {
        "code": "no",
        "label": "Норвегия",
        "href": "https://no.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://no.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "je",
        "label": "Нормандские острова",
        "href": "https://je.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://je.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "pl",
        "label": "Польша",
        "href": "https://pl.coral.club/?language=pl",
        "translations": [
          {
            "value": "pl",
            "short": "Pol",
            "label": "Polski",
            "href": "https://pl.coral.club/?language=pl"
          }
        ]
      },
      {
        "code": "pt",
        "label": "Португалия",
        "href": "https://pt.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://pt.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "ru-by",
        "label": "Россия",
        "href": "https://coralclub.ru?language=ru",
        "translations": [
          {
            "value": "ru",
            "short": "Rus",
            "label": "Русский",
            "href": "https://coralclub.ru?language=ru"
          }
        ]
      },
      {
        "code": "ro",
        "label": "Румыния",
        "href": "https://ro.coral.club/?language=ro",
        "translations": [
          {
            "value": "ro",
            "short": "Rom",
            "label": "Română",
            "href": "https://ro.coral.club/?language=ro"
          }
        ]
      },
      {
        "code": "sm",
        "label": "Сан-Марино",
        "href": "https://sm.coral.club/?language=it",
        "translations": [
          {
            "value": "it",
            "short": "Ita",
            "label": "Italiano",
            "href": "https://sm.coral.club/?language=it"
          }
        ]
      },
      {
        "code": "rs",
        "label": "Сербия",
        "href": "https://rs.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://rs.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "sk",
        "label": "Словакия",
        "href": "https://sk.coral.club/?language=sk",
        "translations": [
          {
            "value": "sk",
            "short": "Slk",
            "label": "Slovenčina",
            "href": "https://sk.coral.club/?language=sk"
          }
        ]
      },
      {
        "code": "si",
        "label": "Словения",
        "href": "https://si.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://si.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "fi",
        "label": "Финляндия",
        "href": "https://fi.coral.club/?language=et",
        "translations": [
          {
            "value": "et",
            "short": "Est",
            "label": "Eesti",
            "href": "https://fi.coral.club/?language=et"
          }
        ]
      },
      {
        "code": "fr",
        "label": "Франция",
        "href": "https://fr.coral.club/?language=fr",
        "translations": [
          {
            "value": "fr",
            "short": "Fra",
            "label": "Français",
            "href": "https://fr.coral.club/?language=fr"
          }
        ]
      },
      {
        "code": "hr",
        "label": "Хорватия",
        "href": "https://hr.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://hr.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "me",
        "label": "Черногория",
        "href": "https://me.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://me.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "cz",
        "label": "Чехия",
        "href": "https://cz.coral.club/?language=cs",
        "translations": [
          {
            "value": "cs",
            "short": "Cze",
            "label": "Čeština",
            "href": "https://cz.coral.club/?language=cs"
          }
        ]
      },
      {
        "code": "ch",
        "label": "Швейцария",
        "href": "https://ch.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://ch.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "se",
        "label": "Швеция",
        "href": "https://se.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://se.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "ee",
        "label": "Эстония",
        "href": "https://ee.coral.club/?language=et",
        "translations": [
          {
            "value": "et",
            "short": "Est",
            "label": "Eesti",
            "href": "https://ee.coral.club/?language=et"
          }
        ]
      }
    ]
  },
  {
    "id": "north-america",
    "label": "Северная Америка",
    "countries": [
      {
        "code": "ag",
        "label": "Антигуа и Барбуда",
        "href": "https://ag.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://ag.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "bs",
        "label": "Багамские острова",
        "href": "https://bs.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://bs.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "bb",
        "label": "Барбадос",
        "href": "https://bb.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://bb.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "ht",
        "label": "Гаити",
        "href": "https://ht.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://ht.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "gd",
        "label": "Гренада",
        "href": "https://gd.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://gd.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "dm",
        "label": "Доминика",
        "href": "https://dm.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://dm.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "do",
        "label": "Доминиканская Республика",
        "href": "https://do.coral.club/?language=es",
        "translations": [
          {
            "value": "es",
            "short": "Esp",
            "label": "Español",
            "href": "https://do.coral.club/?language=es"
          }
        ]
      },
      {
        "code": "ca",
        "label": "Канада",
        "href": "https://coralclub.ca?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://coralclub.ca?language=us"
          }
        ]
      },
      {
        "code": "pa",
        "label": "Панама",
        "href": "https://pa.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://pa.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "us",
        "label": "США",
        "href": "https://coralclub.us?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://coralclub.us?language=us"
          }
        ]
      },
      {
        "code": "tt",
        "label": "Тринидад и Тобаго",
        "href": "https://tt.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://tt.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "jm",
        "label": "Ямайка",
        "href": "https://jm.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://jm.coral.club/?language=us"
          }
        ]
      }
    ]
  },
  {
    "id": "south-america",
    "label": "Южная Америка",
    "countries": [
      {
        "code": "gy",
        "label": "Гайана",
        "href": "https://gy.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://gy.coral.club/?language=us"
          }
        ]
      },
      {
        "code": "sr",
        "label": "Суринам",
        "href": "https://sr.coral.club/?language=us",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://sr.coral.club/?language=us"
          }
        ]
      }
    ]
  },
  {
    "id": "global-delivery",
    "label": "Global Delivery",
    "countries": [
      {
        "code": "am",
        "label": "Армения",
        "translations": [
          {
            "value": "ru",
            "short": "Rus",
            "label": "Русский",
            "href": "https://global.coral.club/country-selector/?language=ru&global-country=AM_GLOBAL",
            "global": "AM_GLOBAL"
          }
        ],
        "globalLinks": true
      },
      {
        "code": "cy",
        "label": "Кипр",
        "translations": [
          {
            "value": "ru",
            "short": "Rus",
            "label": "Русский",
            "href": "https://global.coral.club/country-selector/?language=ru&global-country=CY_GLOBAL",
            "global": "CY_GLOBAL"
          },
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://global.coral.club/country-selector/?language=us&global-country=CY_GLOBAL",
            "global": "CY_GLOBAL"
          }
        ],
        "globalLinks": true
      },
      {
        "code": "ee",
        "label": "Эстония",
        "translations": [
          {
            "value": "et",
            "short": "Est",
            "label": "Eesti",
            "href": "https://global.coral.club/country-selector/?language=et&global-country=EE_GLOBAL",
            "global": "EE_GLOBAL"
          },
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://global.coral.club/country-selector/?language=us&global-country=EE_GLOBAL",
            "global": "EE_GLOBAL"
          },
          {
            "value": "ru",
            "short": "Rus",
            "label": "Русский",
            "href": "https://global.coral.club/country-selector/?language=ru&global-country=EE_GLOBAL",
            "global": "EE_GLOBAL"
          }
        ],
        "globalLinks": true
      },
      {
        "code": "fi",
        "label": "Финляндия",
        "translations": [
          {
            "value": "et",
            "short": "Est",
            "label": "Eesti",
            "href": "https://global.coral.club/country-selector/?language=et&global-country=FI_GLOBAL",
            "global": "FI_GLOBAL"
          },
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://global.coral.club/country-selector/?language=us&global-country=FI_GLOBAL",
            "global": "FI_GLOBAL"
          },
          {
            "value": "ru",
            "short": "Rus",
            "label": "Русский",
            "href": "https://global.coral.club/country-selector/?language=ru&global-country=FI_GLOBAL",
            "global": "FI_GLOBAL"
          }
        ],
        "globalLinks": true
      },
      {
        "code": "il",
        "label": "Израиль",
        "translations": [
          {
            "value": "he",
            "short": "Heb",
            "label": "עברית",
            "href": "https://global.coral.club/country-selector/?language=il&global-country=IL_GLOBAL",
            "global": "IL_GLOBAL"
          },
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://global.coral.club/country-selector/?language=us&global-country=IL_GLOBAL",
            "global": "IL_GLOBAL"
          },
          {
            "value": "ru",
            "short": "Rus",
            "label": "Русский",
            "href": "https://global.coral.club/country-selector/?language=ru&global-country=IL_GLOBAL",
            "global": "IL_GLOBAL"
          }
        ],
        "globalLinks": true
      },
      {
        "code": "it",
        "label": "Италия",
        "translations": [
          {
            "value": "it",
            "short": "Ita",
            "label": "Italiano",
            "href": "https://global.coral.club/country-selector/?language=it&global-country=IT_GLOBAL",
            "global": "IT_GLOBAL"
          },
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://global.coral.club/country-selector/?language=us&global-country=IT_GLOBAL",
            "global": "IT_GLOBAL"
          },
          {
            "value": "ru",
            "short": "Rus",
            "label": "Русский",
            "href": "https://global.coral.club/country-selector/?language=ru&global-country=IT_GLOBAL",
            "global": "IT_GLOBAL"
          }
        ],
        "globalLinks": true
      },
      {
        "code": "kz",
        "label": "Казахстан",
        "translations": [
          {
            "value": "ru",
            "short": "Rus",
            "label": "Русский",
            "href": "https://global.coral.club/country-selector/?language=ru&global-country=KZ_GLOBAL",
            "global": "KZ_GLOBAL"
          }
        ],
        "globalLinks": true
      },
      {
        "code": "kr",
        "label": "Республика Корея",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://global.coral.club/country-selector/?language=us&global-country=KR_GLOBAL",
            "global": "KR_GLOBAL"
          },
          {
            "value": "ru",
            "short": "Rus",
            "label": "Русский",
            "href": "https://global.coral.club/country-selector/?language=ru&global-country=KR_GLOBAL",
            "global": "KR_GLOBAL"
          }
        ],
        "globalLinks": true
      },
      {
        "code": "kg",
        "label": "Кыргызстан",
        "translations": [
          {
            "value": "ru",
            "short": "Rus",
            "label": "Русский",
            "href": "https://global.coral.club/country-selector/?language=ru&global-country=KG_GLOBAL",
            "global": "KG_GLOBAL"
          }
        ],
        "globalLinks": true
      },
      {
        "code": "lv",
        "label": "Латвия",
        "translations": [
          {
            "value": "lv",
            "short": "Lav",
            "label": "Latviešu",
            "href": "https://global.coral.club/country-selector/?language=lv&global-country=LV_GLOBAL",
            "global": "LV_GLOBAL"
          },
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://global.coral.club/country-selector/?language=us&global-country=LV_GLOBAL",
            "global": "LV_GLOBAL"
          },
          {
            "value": "ru",
            "short": "Rus",
            "label": "Русский",
            "href": "https://global.coral.club/country-selector/?language=ru&global-country=LV_GLOBAL",
            "global": "LV_GLOBAL"
          }
        ],
        "globalLinks": true
      },
      {
        "code": "lt",
        "label": "Литва",
        "translations": [
          {
            "value": "lt",
            "short": "Lit",
            "label": "Lietuvių",
            "href": "https://global.coral.club/country-selector/?language=lt&global-country=LT_GLOBAL",
            "global": "LT_GLOBAL"
          },
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://global.coral.club/country-selector/?language=us&global-country=LT_GLOBAL",
            "global": "LT_GLOBAL"
          },
          {
            "value": "ru",
            "short": "Rus",
            "label": "Русский",
            "href": "https://global.coral.club/country-selector/?language=ru&global-country=LT_GLOBAL",
            "global": "LT_GLOBAL"
          }
        ],
        "globalLinks": true
      },
      {
        "code": "md",
        "label": "Молдова",
        "translations": [
          {
            "value": "ro",
            "short": "Rom",
            "label": "Română",
            "href": "https://global.coral.club/country-selector/?language=ro&global-country=MD_GLOBAL",
            "global": "MD_GLOBAL"
          },
          {
            "value": "ru",
            "short": "Rus",
            "label": "Русский",
            "href": "https://global.coral.club/country-selector/?language=ru&global-country=MD_GLOBAL",
            "global": "MD_GLOBAL"
          }
        ],
        "globalLinks": true
      },
      {
        "code": "pt",
        "label": "Португалия",
        "translations": [
          {
            "value": "es",
            "short": "Esp",
            "label": "Español",
            "href": "https://global.coral.club/country-selector/?language=es&global-country=PT_GLOBAL",
            "global": "PT_GLOBAL"
          },
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://global.coral.club/country-selector/?language=us&global-country=PT_GLOBAL",
            "global": "PT_GLOBAL"
          },
          {
            "value": "ru",
            "short": "Rus",
            "label": "Русский",
            "href": "https://global.coral.club/country-selector/?language=ru&global-country=PT_GLOBAL",
            "global": "PT_GLOBAL"
          }
        ],
        "globalLinks": true
      },
      {
        "code": "sk",
        "label": "Словакия",
        "translations": [
          {
            "value": "sk",
            "short": "Slk",
            "label": "Slovenčina",
            "href": "https://global.coral.club/country-selector/?language=sk&global-country=SK_GLOBAL",
            "global": "SK_GLOBAL"
          },
          {
            "value": "ru",
            "short": "Rus",
            "label": "Русский",
            "href": "https://global.coral.club/country-selector/?language=ru&global-country=SK_GLOBAL",
            "global": "SK_GLOBAL"
          },
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://global.coral.club/country-selector/?language=us&global-country=SK_GLOBAL",
            "global": "SK_GLOBAL"
          }
        ],
        "globalLinks": true
      },
      {
        "code": "es",
        "label": "Испания",
        "translations": [
          {
            "value": "es",
            "short": "Esp",
            "label": "Español",
            "href": "https://global.coral.club/country-selector/?language=es&global-country=ES_GLOBAL",
            "global": "ES_GLOBAL"
          },
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://global.coral.club/country-selector/?language=us&global-country=ES_GLOBAL",
            "global": "ES_GLOBAL"
          },
          {
            "value": "ru",
            "short": "Rus",
            "label": "Русский",
            "href": "https://global.coral.club/country-selector/?language=ru&global-country=ES_GLOBAL",
            "global": "ES_GLOBAL"
          }
        ],
        "globalLinks": true
      },
      {
        "code": "uz",
        "label": "Узбекистан",
        "translations": [
          {
            "value": "en",
            "short": "Eng",
            "label": "English",
            "href": "https://global.coral.club/country-selector/?language=us&global-country=UZ_GLOBAL",
            "global": "UZ_GLOBAL"
          },
          {
            "value": "ru",
            "short": "Rus",
            "label": "Русский",
            "href": "https://global.coral.club/country-selector/?language=ru&global-country=UZ_GLOBAL",
            "global": "UZ_GLOBAL"
          }
        ],
        "globalLinks": true
      }
    ]
  }
];
const TEXT_DIRECTIONS = { ar: "rtl", he: "rtl", fa: "rtl", ur: "rtl" };
const DEFAULT_LOCALE = { country: "gb", language: "en" };
function resolveOption({ regions, country, language }) {
  const ordered = [...regions.filter((region) => region.id === "global-delivery"), ...regions.filter((region) => region.id !== "global-delivery")];
  for (const region of ordered) {
    const option = region.countries.find((item) => {
      var _a3;
      return item.code === country && ((_a3 = item.translations) == null ? void 0 : _a3.length);
    });
    if (option) return { ...option, region: region.id, country, language, translationOptions: option.translations };
  }
  return { language };
}
const _hoisted_1$1 = ["data-current", "data-hovered"];
const _hoisted_2$1 = { class: "region-options__choices" };
const _hoisted_3$1 = ["aria-pressed", "aria-label", "lang", "dir", "data-lang-code", "data-region-locked", "onClick"];
const _hoisted_4$1 = { class: "c3-chip__label c3-text c3-font--label--sm" };
const _sfc_main$1 = {
  __name: "RegionLanguageOptions",
  props: {
    regions: { type: Array, required: true },
    country: { type: String, required: true },
    value: { type: String, required: true },
    language: { type: String, required: true },
    current: Boolean,
    hovered: Boolean,
    inline: Boolean,
    format: { type: Function, default: (option, languageCode) => option.label }
  },
  emits: ["pick"],
  setup(__props, { emit: __emit }) {
    const emit2 = __emit;
    const options = computed(() => {
      var _a3;
      const preferred = __props.regions.find((region) => region.id === "global-delivery" && region.countries.some((item) => item.code === __props.country));
      const source = (preferred == null ? void 0 : preferred.countries.find((item) => item.code === __props.country)) ?? __props.regions.flatMap((region) => region.countries).find((item) => item.code === __props.country);
      return ((_a3 = source == null ? void 0 : source.translations) == null ? void 0 : _a3.map((item) => ({ ...item, active: item.value === __props.language }))) ?? [];
    });
    const chipWidths = { es: 52, en: 64, de: 64, ru: 72 };
    function choose(option, event) {
      event.stopPropagation();
      emit2("pick", option.value);
    }
    return (_ctx, _cache) => {
      return openBlock(), createElementBlock("span", {
        class: normalizeClass(["region-options", __props.current ? "region-options--current" : "region-options--hover"]),
        "data-current": __props.current ? "true" : "false",
        "data-hovered": __props.hovered ? "true" : "false",
        onClick: _cache[0] || (_cache[0] = withModifiers(() => {
        }, ["stop"]))
      }, [
        createBaseVNode("span", _hoisted_2$1, [
          (openBlock(true), createElementBlock(
            Fragment,
            null,
            renderList(options.value, (option) => {
              return openBlock(), createElementBlock("button", {
                key: option.value,
                type: "button",
                class: normalizeClass(["c3-chip c3-chip--outlined c3-chip--round c3-chip--size--sm region-options__choice", { "c3-chip--selected region-options__choice--selected": option.active && (__props.current || __props.inline) }]),
                "aria-pressed": String(option.active && (__props.current || __props.inline)),
                "aria-label": __props.format(option, option.previewLocale ?? option.value),
                lang: option.value,
                dir: unref(TEXT_DIRECTIONS)[option.value] ?? "ltr",
                "data-lang-code": option.value,
                disabled: false,
                style: normalizeStyle({ "--chip-measure-width": (chipWidths[option.value] || 64) + "px" }),
                "data-region-locked": Boolean(option.active && (__props.current || __props.inline)),
                onClick: ($event) => choose(option, $event)
              }, [
                createBaseVNode(
                  "span",
                  _hoisted_4$1,
                  toDisplayString(option.short),
                  1
                  /* TEXT */
                )
              ], 14, _hoisted_3$1);
            }),
            128
            /* KEYED_FRAGMENT */
          ))
        ])
      ], 10, _hoisted_1$1);
    };
  }
};
const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};
const _hoisted_1 = ["open", "hidden", "aria-label", "inert"];
const _hoisted_2 = { class: "lang-window__body" };
const _hoisted_3 = {
  key: 0,
  class: "lang-window__mobile-header"
};
const _hoisted_4 = { class: "c3-font--body--lg" };
const _hoisted_5 = { class: "lang-window__desktop-header" };
const _hoisted_6 = { class: "lang-window__title c3-font--heading--md" };
const _hoisted_7 = ["dir", "lang", "role"];
const _hoisted_8 = ["aria-selected", "aria-label", "aria-current", "data-value", "data-region-hover", "data-state", "onClick", "onKeydown", "onPointerenter", "onPointerleave"];
const _hoisted_9 = { class: "c3-listItem__label" };
const _sfc_main = {
  __name: "SwitchLanguage",
  props: {
    /** Открыто ли окно. Управляется родителем через v-model:open. */
    open: { type: Boolean, default: false },
    /** Направления [{ id, label, countries: [{ code, label, translations: [{ value, short, label }] }] }]. */
    regions: { type: Array, default: () => DEMO_REGIONS },
    modelValue: { type: Object, default: () => DEFAULT_LOCALE },
    /** Только выбранное направление на старте, не глобальный default у всех окон. */
    initialRegion: { type: String, default: "europe" },
    /** 'auto' перестраивает окно на 768px; desktop/mobile — для встроенного превью. */
    presentation: { type: String, default: "auto" },
    title: { type: String, required: true },
    closeLabel: { type: String, required: true },
    /** Функция подписи одной опции для Вашей локали: (it, language) => string. */
    formatLanguage: { type: Function, default: (it3, language) => it3.label },
    /** Логотип шапки. В макете это марка Coral Club, а не заголовок окна. */
    brand: { type: String, default: "" },
    lang: { type: String, default: "en" },
    bare: { type: Boolean, default: false }
  },
  emits: ["update:open", "update:modelValue", "change", "pick-language"],
  setup(__props, { emit: __emit }) {
    const props = __props;
    const emit2 = __emit;
    const dialog = /* @__PURE__ */ ref(null);
    let tabsListElement;
    const region = /* @__PURE__ */ ref(props.initialRegion);
    const current = computed(() => resolveOption({ regions: props.regions, ...props.modelValue }));
    const activeRegion = computed(() => {
      var _a3;
      return props.regions.some((item) => item.id === region.value) ? region.value : (_a3 = props.regions[0]) == null ? void 0 : _a3.id;
    });
    const countries = computed(() => {
      var _a3;
      return ((_a3 = props.regions.find((item) => item.id === activeRegion.value)) == null ? void 0 : _a3.countries) ?? [];
    });
    const direction = computed(() => TEXT_DIRECTIONS[current.value.language] ?? "ltr");
    const isMobile = /* @__PURE__ */ ref(false);
    let viewport = null;
    const onViewportChange = (event) => {
      isMobile.value = event.matches;
    };
    onMounted(() => {
      if (props.presentation !== "auto") return;
      viewport = window.matchMedia("(max-width: 767px)");
      onViewportChange(viewport);
      viewport.addEventListener("change", onViewportChange);
    });
    onBeforeUnmount(() => viewport == null ? void 0 : viewport.removeEventListener("change", onViewportChange));
    const phone = computed(() => props.presentation === "mobile" || props.presentation === "auto" && isMobile.value);
    function isDomEvent(x2) {
      var _a3;
      return typeof x2 === "object" && x2 !== null && typeof ((_a3 = x2.target) == null ? void 0 : _a3.closest) === "function";
    }
    const hovered = /* @__PURE__ */ ref("");
    const focused = /* @__PURE__ */ ref(false);
    function optionsFocusIn(event) {
      var _a3, _b2;
      focused.value = Boolean((_b2 = (_a3 = event.target).closest) == null ? void 0 : _b2.call(_a3, ".c3-chip"));
    }
    function optionsFocusOut() {
      focused.value = false;
    }
    onBeforeUnmount(() => {
      focused.value = false;
      cancelIntent();
    });
    function cancelIntent() {
      focused.value = false;
    }
    function openHover(option) {
      if (typeof option === "string") option = countries.value.find((country) => country.code === option);
      const next = option == null ? void 0 : option.code;
      if (!next || !countries.value.some((country) => country.code === next)) return;
      hovered.value = next;
    }
    function closeHover(code) {
      if (hovered.value !== code) return;
      hovered.value = "";
    }
    function leaveOptions(event) {
      if (event.currentTarget.contains(event.relatedTarget)) return;
      const row = event.currentTarget.closest(".lang-window__countries [data-value]");
      if ((row == null ? void 0 : row.matches(":hover")) || event.currentTarget.matches(":hover")) return;
      closeHover((row == null ? void 0 : row.dataset.value) ?? hovered.value);
    }
    function pickLanguage(next, code) {
      var _a3, _b2;
      if (!code || !countries.value.some((item) => item.code === code)) return;
      const source = countries.value.find((item) => item.code === code && item.translations.length);
      const choice = ((_a3 = source == null ? void 0 : source.translationOptions) == null ? void 0 : _a3.find((option) => option.value === next)) ?? ((_b2 = source == null ? void 0 : source.translations) == null ? void 0 : _b2.find((option) => option.value === next));
      if (!choice) return;
      const value = { country: code, region: activeRegion.value, language: choice.value, direction: TEXT_DIRECTIONS[choice.value] ?? "ltr" };
      hovered.value = code;
      focused.value = false;
      if (choice.value !== props.modelValue.language) {
        emit2("pick-language", value);
        emit2("update:modelValue", value);
        emit2("change", value);
      }
    }
    function selectCountry(option) {
      var _a3, _b2;
      const country = typeof option === "string" ? option : option == null ? void 0 : option.code;
      if (!country || !countries.value.some((item) => item.code === country)) return;
      const value = props.modelValue;
      if (country === value.country) {
        hovered.value = country;
        return;
      }
      const source = countries.value.find((item) => item.code === country && item.translations.length);
      const next = { country, region: activeRegion.value, language: ((_b2 = (_a3 = source.translations) == null ? void 0 : _a3[0]) == null ? void 0 : _b2.value) ?? value.language };
      next.direction = TEXT_DIRECTIONS[next.language] ?? "ltr";
      hovered.value = country;
      region.value = next.region;
      focused.value = false;
      emit2("update:modelValue", next);
      emit2("change", next);
    }
    function showsOptions(country) {
      return phone.value || country.code === props.modelValue.country || hovered.value === country.code;
    }
    function keepCountryPointer(event) {
      var _a3, _b2, _c2;
      const row = (_b2 = (_a3 = event.target).closest) == null ? void 0 : _b2.call(_a3, "[data-value]");
      const country = countries.value.find((item) => item.code === (row == null ? void 0 : row.dataset.value));
      if (!country || phone.value) return;
      row.getBoundingClientRect();
      const languages = (_c2 = row.querySelector(".region-options")) == null ? void 0 : _c2.getBoundingClientRect();
      if (languages && event.clientX >= languages.left) return;
      hovered.value = country.code;
    }
    function selectRegion(event, value) {
      var _a3;
      const target = isDomEvent(event) ? event.target : typeof event === "string" ? null : (_a3 = event == null ? void 0 : event.originalEvent) == null ? void 0 : _a3.target;
      const tab = typeof (target == null ? void 0 : target.closest) === "function" ? target.closest('[role="tab"][data-value]') : null;
      const id = (tab == null ? void 0 : tab.dataset.value) ?? (typeof event === "string" ? event : typeof value === "string" ? value : void 0);
      if (id && props.regions.some((r4) => r4.id === id)) region.value = id;
    }
    function onTabsKeydown(event) {
      if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(event.key)) return;
      event.preventDefault();
      const controls = [...event.currentTarget.querySelectorAll('[role="tab"]')];
      const currentIndex = Math.max(0, controls.indexOf(event.target.closest('[role="tab"]')));
      const next = event.key === "Home" ? 0 : event.key === "End" ? controls.length - 1 : (currentIndex + (event.key === "ArrowRight" ? 1 : -1) + controls.length) % controls.length;
      const nextTab = controls[next];
      if (!nextTab) return;
      region.value = nextTab.dataset.value;
      nextTick(() => nextTab.focus());
    }
    function bindTabs(el2 = tabsListElement ?? ((_a3) => (_a3 = dialog.value) == null ? void 0 : _a3.querySelector(".lang-window__tabs"))()) {
      var _a4;
      for (const node of ((_a4 = el2 == null ? void 0 : el2.querySelectorAll) == null ? void 0 : _a4.call(el2, '[role="tab"][data-value]')) ?? []) {
        if (node.dataset.langClickBound) continue;
        node.dataset.langClickBound = "true";
        node.addEventListener("click", selectRegion);
      }
    }
    let clickObserver;
    onMounted(() => {
      var _a3;
      tabsListElement = dialog.value.querySelector(".lang-window__tabs");
      (_a3 = tabsListElement == null ? void 0 : tabsListElement.querySelector(".c3-horizontalScroll")) == null ? void 0 : _a3.setAttribute("aria-label", props.title);
      bindTabs(tabsListElement);
      clickObserver = new MutationObserver(() => bindTabs(tabsListElement));
      clickObserver.observe(dialog.value, { childList: true, subtree: true });
    });
    onBeforeUnmount(() => clickObserver == null ? void 0 : clickObserver.disconnect());
    const tabs = computed(() => props.regions.map((r4) => ({ label: r4.label, value: r4.id })));
    watch(() => activeRegion.value, () => {
      cancelIntent();
      hovered.value = "";
      if (props.open) tabScrollPending.value = true;
    });
    watch([phone, () => props.open, () => props.modelValue.country], () => {
      cancelIntent();
      hovered.value = "";
      focused.value = false;
    });
    const tabScrollPending = /* @__PURE__ */ ref(false);
    watch([() => props.open, phone, () => props.regions], async () => {
      var _a3, _b2;
      await nextTick();
      tabsListElement = (_a3 = dialog.value) == null ? void 0 : _a3.querySelector(".lang-window__tabs");
      if (tabsListElement == null ? void 0 : tabsListElement.isConnected) {
        (_b2 = tabsListElement.querySelector(".c3-horizontalScroll")) == null ? void 0 : _b2.setAttribute("aria-label", props.title);
        clickObserver == null ? void 0 : clickObserver.disconnect();
        clickObserver == null ? void 0 : clickObserver.observe(dialog.value, { childList: true, subtree: true });
      }
      bindTabs();
    }, { flush: "post" });
    watchPostEffect(() => {
      var _a3, _b2, _c2, _d2;
      const current2 = activeRegion.value;
      if (props.open) {
        const el2 = dialog.value;
        (_a3 = el2 == null ? void 0 : el2.querySelector(":scope > .lang-window__body")) == null ? void 0 : _a3.setAttribute("data-region", current2);
        const list = (tabsListElement == null ? void 0 : tabsListElement.isConnected) ? tabsListElement : (_b2 = dialog.value) == null ? void 0 : _b2.querySelector(".lang-window__tabs");
        bindTabs(list);
      }
      if (tabScrollPending.value) {
        (_d2 = (_c2 = dialog.value) == null ? void 0 : _c2.querySelector(".lang-window__tabs .c3-horizontalScroll")) == null ? void 0 : _d2.scrollTo({ left: 0 });
        tabScrollPending.value = false;
      }
    });
    return (_ctx, _cache) => {
      return withDirectives((openBlock(), createElementBlock("dialog", {
        ref_key: "dialog",
        ref: dialog,
        class: normalizeClass(["lang-window lang-dialog", { "lang-window--mobile": phone.value, "lang-window--bare": __props.bare }]),
        open: __props.open,
        hidden: !__props.open,
        role: "dialog",
        "aria-modal": "false",
        "aria-label": __props.title,
        inert: !__props.open
      }, [
        createBaseVNode("div", _hoisted_2, [
          phone.value ? (openBlock(), createElementBlock("header", _hoisted_3, [
            createBaseVNode(
              "span",
              _hoisted_4,
              toDisplayString(__props.title),
              1
              /* TEXT */
            ),
            createVNode(unref(t$i), {
              ghost: "",
              size: "sm",
              "icon-only": "",
              icon: "x-md",
              "rounded-full": "",
              "aria-label": __props.closeLabel,
              onClick: _cache[0] || (_cache[0] = ($event) => emit2("update:open", false))
            }, {
              label: withCtx(() => [..._cache[2] || (_cache[2] = [])]),
              _: 1
              /* STABLE */
            }, 8, ["aria-label"])
          ])) : (openBlock(), createElementBlock(
            Fragment,
            { key: 1 },
            [
              createBaseVNode("header", _hoisted_5, [
                createVNode(unref(t$i), {
                  ghost: "",
                  size: "lg",
                  "icon-only": "",
                  icon: "x-md",
                  "rounded-full": "",
                  "aria-label": __props.closeLabel,
                  onClick: _cache[1] || (_cache[1] = ($event) => emit2("update:open", false))
                }, {
                  label: withCtx(() => [..._cache[3] || (_cache[3] = [])]),
                  _: 1
                  /* STABLE */
                }, 8, ["aria-label"])
              ]),
              createBaseVNode(
                "h2",
                _hoisted_6,
                toDisplayString(__props.title),
                1
                /* TEXT */
              )
            ],
            64
            /* STABLE_FRAGMENT */
          )),
          createVNode(unref(t$9), {
            onKeydown: onTabsKeydown,
            class: "lang-window__tabs",
            list: tabs.value,
            selected: activeRegion.value,
            divider: ""
          }, null, 8, ["list", "selected"]),
          createBaseVNode("ul", {
            dir: direction.value,
            lang: __props.lang,
            role: phone.value ? "list" : void 0,
            class: normalizeClass(phone.value ? "lang-window__countries lang-window__countries--mobile" : "lang-window__countries lang-window__countries--grid")
          }, [
            (openBlock(true), createElementBlock(
              Fragment,
              null,
              renderList(countries.value, (country) => {
                var _a3, _b2;
                return openBlock(), createElementBlock("li", {
                  key: country.code,
                  class: normalizeClass(["c3-listItem", { "c3-listItem--selected": country.code === __props.modelValue.country }]),
                  tabindex: "0",
                  role: "option",
                  "aria-selected": String(country.code === __props.modelValue.country),
                  "aria-label": country.label,
                  "aria-current": country.code === __props.modelValue.country ? "true" : void 0,
                  "data-value": country.code,
                  "data-region-hover": !phone.value && hovered.value === country.code ? "" : void 0,
                  "data-state": country.code === __props.modelValue.country ? "current" : !phone.value && hovered.value === country.code ? "hover" : "default",
                  onClick: ($event) => selectCountry(country),
                  onPointermove: keepCountryPointer,
                  onKeydown: [
                    withKeys(withModifiers(($event) => selectCountry(country), ["self", "prevent"]), ["enter"]),
                    withKeys(withModifiers(($event) => selectCountry(country), ["self", "prevent"]), ["space"])
                  ],
                  onPointerenter: ($event) => openHover(country),
                  onPointerleave: ($event) => closeHover(country.code)
                }, [
                  _cache[4] || (_cache[4] = createBaseVNode(
                    "span",
                    {
                      class: "lang-window__marker",
                      "aria-hidden": "true"
                    },
                    null,
                    -1
                    /* CACHED */
                  )),
                  createBaseVNode(
                    "span",
                    _hoisted_9,
                    toDisplayString(country.label),
                    1
                    /* TEXT */
                  ),
                  showsOptions(country) ? (openBlock(), createBlock(_sfc_main$1, {
                    key: 0,
                    regions: __props.regions,
                    country: country.code,
                    value: country.code,
                    language: country.code === __props.modelValue.country ? __props.modelValue.language : ((_b2 = (_a3 = country.translations) == null ? void 0 : _a3[0]) == null ? void 0 : _b2.value) ?? __props.lang,
                    current: country.code === __props.modelValue.country,
                    hovered: !phone.value && hovered.value === country.code,
                    inline: phone.value,
                    format: (option, languageCode) => `${__props.formatLanguage(option, languageCode)}, ${country.label}`,
                    onMouseleave: leaveOptions,
                    onFocusin: optionsFocusIn,
                    onFocusout: optionsFocusOut,
                    onPick: (language) => pickLanguage(language, country.code)
                  }, null, 8, ["regions", "country", "value", "language", "current", "hovered", "inline", "format", "onPick"])) : createCommentVNode("v-if", true)
                ], 42, _hoisted_8);
              }),
              128
              /* KEYED_FRAGMENT */
            ))
          ], 10, _hoisted_7)
        ])
      ], 10, _hoisted_1)), [
        [vShow, __props.open]
      ]);
    };
  }
};
const RegionLanguage = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-a1d896ef"]]);
var n$2 = class n5 extends s$5 {
  constructor(e11, t6, n8, r4, i8, a2) {
    super(e11, t6, n8, i8, a2);
    __publicField(this, "emits");
    __publicField(this, "exposeItems", [
      {
        name: "isShow",
        type: "boolean"
      },
      {
        name: "getOpen",
        type: "boolean"
      },
      { name: "setOpen" },
      { name: "toOpen" },
      { name: "toClose" },
      { name: "toggle" }
    ]);
    __publicField(this, "name", "motionTransform");
    __publicField(this, "propsAttrsName", "motionTransformAttrs");
    __publicField(this, "onTransform", (e11, t6) => {
      var _a3, _b2;
      (_a3 = this.emits) == null ? void 0 : _a3.call(this, "transform", e11, t6), (_b2 = this.emits) == null ? void 0 : _b2.call(this, "transformLite", t6);
    });
    this.emits = r4;
  }
  getAttrs(e11) {
    let t6 = this.getProps();
    return {
      ...super.getAttrs(e11),
      ...t6.open === void 0 ? {} : { open: t6.open }
    };
  }
  toBinds() {
    let t6 = this.getProps();
    return mergeProps(super.toBinds(), {
      ...t6.clickOpen === void 0 ? {} : { clickOpen: t6.clickOpen },
      ...t6.autoClose === void 0 ? {} : { autoClose: t6.autoClose },
      onTransform: this.onTransform
    });
  }
  toExpose() {
    return {
      ...super.toExpose(),
      getMotionTransformElement: () => this.element.value
    };
  }
};
var h3 = class {
  constructor(e11, t6) {
    __publicField(this, "props");
    __publicField(this, "event");
    __publicField(this, "element", /* @__PURE__ */ shallowRef());
    __publicField(this, "labelId", ag());
    __publicField(this, "descriptionId", ag());
    this.props = e11, this.event = t6;
  }
  get binds() {
    let e11 = this.event();
    return mergeProps(this.props.cellAttrs ?? {}, nt$1({
      description: this.props.description,
      label: this.props.label,
      icon: this.props.icon,
      iconTrailing: this.props.iconArrowDown
    }), {
      ref: this.element,
      dynamic: true,
      descriptionId: this.getDescriptionId(),
      labelId: this.getLabelId(),
      onClick: e11.onClick,
      onKeydown: e11.onKeydown
    });
  }
  getDescriptionId() {
    return this.props.descriptionId || this.descriptionId;
  }
  getLabelId() {
    return this.props.labelId || this.labelId;
  }
}, g = class extends rr {
  constructor(e11, t6, n8, r4, i8, a2, o5) {
    super(e11, t6, n8, r4, i8, a2, o5);
    __publicField(this, "open", /* @__PURE__ */ ref(!!this.getOpenProp()));
    __publicField(this, "watchStop");
    __publicField(this, "constructorItems", {
      event: {
        item: i$5,
        parameters: () => [
          void 0,
          void 0,
          this.emits
        ]
      },
      head: {
        item: h3,
        parameters: () => [this.props, () => this.i("event")]
      },
      model: {
        item: o$1,
        parameters: () => [
          "open",
          this.emits,
          this.open
        ]
      },
      motionTransform: {
        item: n$2,
        parameters: () => [
          () => {
            var _a3;
            return {
              open: this.getOpenProp(),
              clickOpen: !((_a3 = this.props.cellAttrs) == null ? void 0 : _a3.disabled) && this.props.clickOpen,
              autoClose: this.props.autoClose,
              motionTransformAttrs: this.props.motionTransformAttrs
            };
          },
          this.naming,
          this.components,
          this.onEmitsTransform,
          () => {
            var _a3;
            let e11 = this.i("head"), t6 = s$2.is(this.props, this.slots) || !!((_a3 = this.props.cellAttrs) == null ? void 0 : _a3.description);
            return {
              adaptive: "planeAlways",
              inDom: true,
              open: this.getOpenProp(),
              section: true,
              ...n$c.labelledby(e11.getLabelId()),
              ...n$c.describedby(t6 ? e11.getDescriptionId() : void 0),
              "data-divider": this.props.divider ? "divider" : void 0
            };
          }
        ]
      }
    });
    __publicField(this, "update", () => {
      this.open.value = !!this.getOpenProp();
    });
    __publicField(this, "onEmitsTransform", (e11, ...t6) => {
      var _a3, _b2, _c2, _d2;
      if (e11 === "transform") {
        let [e12, n8] = t6;
        typeof (n8 == null ? void 0 : n8.open) == "boolean" && (this.open.value = n8.open), (_a3 = this.emits) == null ? void 0 : _a3.call(this, "transform", e12, n8);
      } else if (e11 === "transformLite") {
        let [e12] = t6;
        typeof (e12 == null ? void 0 : e12.open) == "boolean" && (this.open.value = e12.open), (_b2 = this.emits) == null ? void 0 : _b2.call(this, "transformLite", e12);
      } else if (e11 === "update:open") {
        let [e12] = t6;
        (_c2 = this.emits) == null ? void 0 : _c2.call(this, "update:open", e12);
      } else if (e11 === "update:modelOpen") {
        let [e12] = t6;
        (_d2 = this.emits) == null ? void 0 : _d2.call(this, "update:modelOpen", e12);
      }
    });
    __publicField(this, "onMounted", () => {
      this.resetWatch(), this.watchStop = watch(() => this.getOpenProp(), this.update), this.update();
    });
    __publicField(this, "onUnmounted", () => {
      this.resetWatch();
    });
    this.i("model");
  }
  get binds() {
    return this.i("model").getBinds();
  }
  get bindsCell() {
    return this.i("head").binds;
  }
  getOpenProp() {
    if (this.props.open !== void 0 || this.props.modelOpen !== void 0) return !!(this.props.open || this.props.modelOpen);
  }
  resetWatch() {
    var _a3;
    (_a3 = this.watchStop) == null ? void 0 : _a3.call(this), this.watchStop = void 0;
  }
}, _$1 = [
  "body",
  "caption",
  "description",
  "label",
  "trailing"
], v$1 = class v extends dn {
  constructor(e11, t6, n8, r4 = g) {
    super(e11, t6, n8);
    __publicField(this, "item");
    __publicField(this, "renderHead", ({ isOpen: e11, binds: n8 }) => {
      var _a3, _b2;
      return (_b2 = this.components) == null ? void 0 : _b2.renderOne("cell", mergeProps(this.item.bindsCell, n8, {
        iconTurn: e11,
        class: (_a3 = this.classes) == null ? void 0 : _a3.value.head
      }), this.renderHeadSlots());
    });
    __publicField(this, "renderHeadSlots", () => {
      let e11 = {};
      if (this.slots) {
        for (let t6 of _$1) if (u$9(this.slots[t6])) {
          let n8 = t6 === "label" ? "default" : t6;
          e11[n8] = (e12) => this.initSlot(t6, void 0, e12);
        }
      }
      return e11;
    });
    __publicField(this, "renderBody", (t6) => h$4("div", this.getKeyClass("body"), this.initSlot("default", void 0, t6)));
    this.item = new r4(this.props, this.element, this.naming, this.components, this.slots, this.emits);
  }
  initExpose() {
    return { ...this.item.i("motionTransform").expose };
  }
  initClasses() {
    return {
      main: {},
      head: this.naming.getSubClass("head"),
      body: this.naming.getSubClass("body")
    };
  }
  initStyles() {
    return {};
  }
  initRender() {
    var _a3, _b2;
    return this.item.i("motionTransform").render({
      head: this.renderHead,
      body: this.renderBody
    }, mergeProps(this.getAttrs(), this.item.binds, {
      class: (_a3 = this.classes) == null ? void 0 : _a3.value.main,
      style: (_b2 = this.styles) == null ? void 0 : _b2.value
    }));
  }
}, y$1 = {
  clickOpen: true,
  autoClose: true,
  divider: true
};
var _ = class extends rr {
  constructor(e11, t6, n8, r4, i8, a2, o5) {
    super(e11, t6, n8, r4, i8, a2, o5);
    __publicField(this, "constructorItems", {
      caption: {
        item: s$3,
        canCreate: () => s$3.is(this.props, this.slots),
        parameters: () => [
          this.props,
          this.naming,
          this.slots,
          () => this.callInstance("skeleton", (e11) => e11)
        ]
      },
      description: {
        item: s$2,
        canCreate: () => s$2.is(this.props, this.slots),
        parameters: () => [
          this.props,
          this.naming,
          this.slots,
          () => this.callInstance("skeleton", (e11) => e11)
        ]
      },
      enabled: {
        item: t$x,
        parameters: () => [this.props, () => this.callInstance("progress", (e11) => e11)]
      },
      event: {
        item: i$5,
        parameters: () => [
          this.props,
          () => this.i("enabled"),
          this.emits
        ]
      },
      icon: {
        item: i$1,
        canCreate: () => i$1.is(this.props),
        parameters: () => [
          this.props,
          this.naming,
          this.components
        ]
      },
      label: {
        item: c$5,
        canCreate: () => c$5.is(this.props, this.slots),
        parameters: () => [
          this.props,
          this.naming,
          void 0,
          this.slots,
          void 0,
          void 0,
          void 0,
          () => this.callInstance("skeleton", (e11) => e11)
        ]
      },
      progress: {
        item: o$3,
        canCreate: () => o$3.is(this.props),
        parameters: () => [
          this.props,
          this.naming,
          this.components,
          { position: "bottom" }
        ]
      },
      ripple: {
        item: e$2,
        canCreate: () => e$2.is(this.props),
        parameters: () => [
          this.naming,
          () => this.i("enabled"),
          this.components
        ]
      },
      skeleton: {
        item: i$4,
        canCreate: () => i$4.is(this.props),
        parameters: () => [
          this.props,
          this.naming,
          ["classTextVariant"]
        ]
      }
    });
  }
  get classes() {
    return {
      [this.naming.getStatusClass("description")]: s$2.is(this.props, this.slots),
      [e$3(this.naming.getDesign())]: true
    };
  }
  get classesSub() {
    return {
      label: this.naming.getSubClass("label"),
      description: this.naming.getSubClass("description"),
      caption: this.naming.getSubClass("caption"),
      trailing: this.naming.getSubClass("trailing")
    };
  }
  get tag() {
    return this.props.tag ? this.props.tag : this.props.to || this.props.href ? "a" : "div";
  }
  get role() {
    if (this.props.role) return this.props.role;
    if (this.tag !== "a" && this.props.dynamic) return "button";
  }
  get aria() {
    return n$c.role(this.role);
  }
  get binds() {
    let e11 = {
      "data-value": this.props.value,
      "data-divider": this.props.divider ? "active" : void 0,
      ...this.i("event").binds,
      ...this.aria
    };
    return this.props.dynamic ? {
      ...e11,
      tabindex: "0"
    } : e11;
  }
}, v2 = class extends dn {
  constructor(e11, t6, n8, r4 = _) {
    super(e11, t6, n8);
    __publicField(this, "item");
    __publicField(this, "renderContext", () => {
      let e11 = [
        ...this.item.callInstance("label", (e12) => e12.render(), []),
        ...this.item.callInstance("caption", (e12) => e12.render(), []),
        ...this.item.callInstance("description", (e12) => e12.render(), [])
      ];
      return e11.length > 0 ? [h$4("div", this.getKeyClass("context"), e11)] : [];
    });
    __publicField(this, "renderTrailing", () => {
      var _a3;
      return u$9((_a3 = this.slots) == null ? void 0 : _a3.trailing) ? [h$4("div", this.getKeyClass("contextTrailing"), this.initSlot("trailing", void 0, this.item.classesSub))] : [];
    });
    __publicField(this, "renderBody", () => {
      var _a3;
      return u$9((_a3 = this.slots) == null ? void 0 : _a3.body) ? [h$4("div", this.getKeyClass("body"), this.initSlot("body", void 0, this.item.classesSub))] : [];
    });
    this.item = new r4(this.props, this.element, this.naming, this.components, this.slots, this.emits);
  }
  initExpose() {
    return { ...this.item.i("event").expose };
  }
  initClasses() {
    return {
      main: this.item.classes,
      context: this.naming.getSubClass("context"),
      contextTrailing: this.naming.getSubClass("contextTrailing"),
      label: this.naming.getSubClass("label"),
      description: this.naming.getSubClass("description"),
      caption: this.naming.getSubClass("caption"),
      icon: this.naming.getSubClass("icon"),
      trailing: this.naming.getSubClass("trailing"),
      body: this.naming.getSubClass("body"),
      loading: this.naming.getSubClass("loading")
    };
  }
  initStyles() {
    return {};
  }
  initRender() {
    var _a3, _b2;
    return h$4(this.item.tag, mergeProps(this.getAttrs(), this.item.binds, {
      ref: this.element,
      class: (_a3 = this.classes) == null ? void 0 : _a3.value.main,
      style: (_b2 = this.styles) == null ? void 0 : _b2.value
    }), [
      ...this.item.callInstance("icon", (e11) => e11.render(), []),
      ...this.renderContext(),
      ...this.renderTrailing(),
      ...this.renderBody(),
      ...this.item.callInstance("ripple", (e11) => e11.render(), []),
      ...this.item.callInstance("progress", (e11) => e11.render(), [])
    ]);
  }
}, y = { divider: true };
var t$8 = {
  dividerLabel: [
    "always",
    "none",
    "adaptiveSm",
    "adaptiveMd",
    "adaptiveLg",
    "adaptiveXl",
    "adaptive2xl",
    "adaptive3xl",
    "containerSm",
    "containerMd",
    "containerLg",
    "containerXl",
    "container2xl",
    "container3xl"
  ],
  size: [
    "sm",
    "md",
    "lg",
    "none"
  ],
  palette: [
    "carmine",
    "iris",
    "redfish",
    "goldenrod",
    "asparagus",
    "slate",
    "gray",
    "alpha",
    "pistachio",
    "mint",
    "jade",
    "teal",
    "celestial",
    "indigo",
    "orchid",
    "cerise",
    "informative",
    "positive",
    "negative",
    "neutral",
    "warning"
  ]
}, n$1 = {
  ...y,
  divider: true,
  size: "md"
};
var f2 = /* @__PURE__ */ defineComponent({
  name: "C3Cell",
  __name: "C3Cell",
  props: /* @__PURE__ */ mergeDefaults({
    label: {},
    labelId: {},
    description: {},
    descriptionId: {},
    caption: {},
    captionDecorative: { type: Boolean },
    readonly: { type: Boolean },
    disabled: { type: Boolean },
    icon: {},
    selected: { type: Boolean },
    iconTurn: { type: Boolean },
    iconHide: { type: Boolean },
    iconDir: { type: Boolean },
    iconPalette: { type: Boolean },
    iconAttrs: {},
    iconTrailing: {},
    iconTrailingTurnOnly: { type: Boolean },
    iconTrailingDirOnly: { type: Boolean },
    iconTrailingPalette: { type: Boolean },
    loading: { type: [Boolean, Object] },
    isSkeleton: { type: Boolean },
    to: {},
    href: {},
    value: {},
    detail: {},
    index: {},
    role: {},
    tag: {},
    divider: { type: Boolean },
    dynamic: { type: Boolean },
    focus: { type: Boolean },
    dynamicHover: { type: Boolean },
    dividerLabel: {},
    iconTop: { type: Boolean },
    primary: { type: Boolean },
    size: {},
    compact: { type: Boolean },
    palette: {}
  }, n$1),
  emits: ["click", "clickLite"],
  setup(n8, { expose: r4, emit: u2 }) {
    let f3 = u2, p5 = n8, m5 = computed(() => ({ main: {
      "c3-cell": true,
      "c3-cell--focus": p5.focus,
      "c3-cell--selected": p5.selected,
      "c3-cell--readonly": p5.readonly,
      "c3-cell--disabled": p5.disabled,
      "c3-cell--dynamic": p5.dynamic,
      "c3-cell--dynamicHover": p5.dynamicHover,
      "c3-cell--divider": p5.divider,
      [`c3-cell--dividerLabel--${p5.dividerLabel}`]: I$2(t$8.dividerLabel, p5.dividerLabel),
      "c3-cell--iconTop": p5.iconTop,
      "c3-cell--primary": p5.primary,
      [`c3-cell--size--${p5.size}`]: I$2(t$8.size, p5.size),
      "c3-cell--compact": p5.compact,
      [`c3-palette c3-palette--${p5.palette}`]: I$2(t$8.palette, p5.palette)
    } })), h4 = computed(() => ({})), g2 = new v2("c3.cell", p5, {
      emits: f3,
      classes: m5,
      styles: h4,
      components: {
        icon: t$r,
        progress: t$o
      }
    }), _2 = g2.render();
    return r4(g2.expose()), (e11, n9) => (openBlock(), createBlock(unref(_2)));
  }
});
var t$7 = f2;
var t$6 = t$7;
var s$1 = 'a[href],area[href],button:not([disabled]),input:not([disabled]):not([type="hidden"]),select:not([disabled]),textarea:not([disabled]),summary,iframe,audio[controls],video[controls],[contenteditable]:not([contenteditable="false"]),[tabindex]:not([tabindex="-1"])', c$1 = class c3 extends er {
  constructor(e11, t6 = () => true, n8 = () => true, r4 = () => true) {
    super();
    __publicField(this, "element");
    __publicField(this, "active");
    __publicField(this, "activeOpen");
    __publicField(this, "activeClose");
    __publicField(this, "oldElement");
    __publicField(this, "event");
    __publicField(this, "frameReset");
    __publicField(this, "frameFocus");
    __publicField(this, "temporaryTabIndex");
    __publicField(this, "onUnmounted", () => {
      this.destroy();
    });
    __publicField(this, "listenEvent", (e11) => {
      if (!this.active() || e11.isComposing || !s0(e11)) return;
      let t6 = document.activeElement, n8;
      t6 && (t6 === document.body ? n8 = this.isShift(e11) ? this.findLastElement() : this.findFirstElement() : this.isShift(e11) ? (t6 === this.getElement() || t6 === this.findFirstElement()) && (n8 = this.findLastElement()) : t6 === this.findLastElement() && (n8 = this.findFirstElement()), n8 && (n8.focus(), e11.preventDefault()));
    });
    this.element = e11, this.active = t6, this.activeOpen = n8, this.activeClose = r4;
  }
  updateOldElement() {
    var _a3;
    if (l$3()) {
      this.cancelFrameReset();
      let e11 = document.activeElement;
      for (; (_a3 = e11 == null ? void 0 : e11.shadowRoot) == null ? void 0 : _a3.activeElement; ) e11 = e11.shadowRoot.activeElement;
      this.oldElement = e11;
    }
  }
  reset() {
    return this.cancelFrameReset(), this.restoreTemporaryTabIndex(), this.stopEvent(), this.active() && this.activeClose() && l$3() ? this.frameReset = requestAnimationFrame(() => {
      var _a3, _b2;
      this.frameReset = void 0, this.oldElement && this.oldElement.isConnected && "focus" in this.oldElement && u$9(this.oldElement.focus) && (!((_a3 = document.activeElement) == null ? void 0 : _a3.closest("body")) || document.activeElement === document.body || ((_b2 = this.getElement()) == null ? void 0 : _b2.contains(document.activeElement))) && this.oldElement.focus(), this.oldElement = void 0;
    }) : this.oldElement = void 0, this;
  }
  destroy() {
    return this.cancelFrameReset(), this.restoreTemporaryTabIndex(), this.oldElement = void 0, this.stopEvent(), this.event = void 0, this;
  }
  findFirstElement() {
    let e11 = this.getFocusableCandidates();
    if (e11) {
      for (let t6 of e11) if (this.isFocusableElement(t6)) return t6;
    }
  }
  findLastElement() {
    let e11 = this.getFocusableCandidates();
    if (e11) for (let t6 = e11.length - 1; t6 >= 0; t6--) {
      let n8 = e11[t6];
      if (n8 && this.isFocusableElement(n8)) return n8;
    }
  }
  goTo() {
    return l$3() && this.active() && this.activeOpen() && this.isElement() && (this.cancelFrameReset(), this.toFocus(), this.startEvent()), this;
  }
  toggle(e11) {
    return e11 ? this.goTo() : this.reset(), this;
  }
  isElement() {
    return this.getElement() !== void 0;
  }
  isFocusableElement(e11) {
    return "tabIndex" in e11 && e11.tabIndex >= 0 && !e11.hasAttribute("disabled") && !e11.matches(":disabled") && !e11.closest("[inert]") && d1(e11);
  }
  isShift(e11) {
    return e11.shiftKey;
  }
  getElement() {
    return lr(this.element);
  }
  getFocusableCandidates() {
    var _a3;
    return (_a3 = this.getElement()) == null ? void 0 : _a3.querySelectorAll(s$1);
  }
  cancelFrameFocus() {
    this.frameFocus !== void 0 && (cancelAnimationFrame(this.frameFocus), this.frameFocus = void 0);
  }
  cancelFrameReset() {
    this.frameReset !== void 0 && (cancelAnimationFrame(this.frameReset), this.frameReset = void 0);
  }
  restoreTemporaryTabIndex() {
    if (this.cancelFrameFocus(), this.temporaryTabIndex) {
      let { element: e11, hasAttribute: t6, previousValue: n8 } = this.temporaryTabIndex;
      this.temporaryTabIndex = void 0, t6 && n8 !== null ? e11.setAttribute("tabindex", n8) : e11.removeAttribute("tabindex");
    }
  }
  startEvent() {
    this.event ? this.event.start() : this.event = new sr(document.body, "keydown", this.listenEvent).start();
  }
  stopEvent() {
    this.event && this.event.stop();
  }
  toFocus() {
    let e11 = this.findFirstElement();
    if (e11) return this.restoreTemporaryTabIndex(), e11.focus(), this;
    let t6 = this.getElement();
    return t6 && (this.temporaryTabIndex && this.temporaryTabIndex.element !== t6 && this.restoreTemporaryTabIndex(), this.temporaryTabIndex || (this.temporaryTabIndex = {
      element: t6,
      hasAttribute: t6.hasAttribute("tabindex"),
      previousValue: t6.getAttribute("tabindex")
    }), t6.setAttribute("tabindex", "-1"), t6.focus(), this.cancelFrameFocus(), this.frameFocus = requestAnimationFrame(() => {
      this.frameFocus = void 0, this.restoreTemporaryTabIndex();
    })), this;
  }
};
var c4 = "body", l3 = class {
  constructor(e11 = c4) {
    __publicField(this, "toDefault");
    __publicField(this, "toSsr", getCurrentInstance() ? inject("__ui-teleport-ssr-body__", c4) : c4);
    this.toDefault = e11;
  }
  get to() {
    var _a3, _b2;
    let e11 = (_a3 = lr(this.toDefault)) == null ? void 0 : _a3.trim();
    return !e11 || e11 === c4 ? ((_b2 = lr(this.toSsr)) == null ? void 0 : _b2.trim()) || c4 : e11;
  }
  isTeleportElement(e11) {
    return e11 ? rh(this.to) === e11 : false;
  }
  render(t6, r4 = {}) {
    if (t6 != null && t6 !== "" && t6 !== false && (!t$y(t6) || t6.length > 0)) {
      let i8 = h$3(r4.to) ? r4.to.trim() : r4.to;
      return [h$4(Teleport, {
        ...r4,
        key: r4.key ?? "teleport",
        to: i8 || this.to
      }, t6)];
    }
    return [];
  }
};
var o4 = [], s5 = class extends er {
  constructor(e11, t6, n8 = true) {
    super();
    __publicField(this, "open");
    __publicField(this, "on");
    __publicField(this, "active");
    __publicField(this, "onMounted", () => {
      this.stopWatch(), this.registerWatch(watch(this.open, (t6) => {
        t6 && S$1(unref(this.active)) ? this.start() : this.stop();
      }, { immediate: true }));
    });
    __publicField(this, "onUnmounted", () => {
      this.stop(), this.stopAll();
    });
    __publicField(this, "listener", (e11) => {
      e11.isComposing || o4[o4.length - 1] !== this || this.isEsc(e11) && (e11.preventDefault(), e11.stopPropagation(), e11.stopImmediatePropagation(), this.on ? this.on() : this.open.value = false, this.stop());
    });
    this.open = e11, this.on = t6, this.active = n8;
  }
  static is(e11) {
    return !(e11 == null ? void 0 : e11.persistent) && ((e11 == null ? void 0 : e11.closeOnEsc) ?? true);
  }
  start() {
    return l$3() && (this.registerEventItem("keydown", () => new sr(document.body, "keydown", this.listener), true), o4.includes(this) || o4.push(this)), this;
  }
  stop() {
    let e11 = o4.indexOf(this);
    return e11 !== -1 && o4.splice(e11, 1), this.stopEventAll(), this;
  }
  isEsc(e11) {
    return e11.key === "Escape" || e11.key === "Esc" || e11.code === "Escape" || e11.code === "Esc" || e11.keyCode === 27;
  }
};
var r3 = class n6 {
  constructor(e11, t6, r4, i8) {
    __publicField(this, "props");
    __publicField(this, "element");
    __publicField(this, "naming");
    __publicField(this, "elementContext");
    __publicField(this, "id", ag());
    __publicField(this, "idControl", `${this.id}-control`);
    __publicField(this, "idBody", `${this.id}-body`);
    __publicField(this, "classes");
    __publicField(this, "style");
    this.props = e11, this.element = t6, this.naming = r4, this.elementContext = i8, this.classes = n6.getClassesList(r4.getName()), this.style = {
      top: this.naming.getStyle("top"),
      left: this.naming.getStyle("left"),
      height: this.naming.getStyle("height"),
      scale: this.naming.getStyle("scale"),
      contextWidth: this.naming.getStyle("context-width"),
      contextHeight: this.naming.getStyle("context-height"),
      headWidth: this.naming.getStyle("head-width"),
      headHeight: this.naming.getStyle("head-height"),
      headScale: this.naming.getStyle("head-scale"),
      bodyHeight: this.naming.getStyle("body-height")
    };
  }
  get idSelector() {
    let n8 = ag(this.element.value);
    return `#${l$3() ? CSS.escape(n8) : n8}`;
  }
  get elementHead() {
    var _a3;
    return ((_a3 = this.getElement()) == null ? void 0 : _a3.querySelector(`.${this.naming.getSubClass("head")}`)) || void 0;
  }
  get elementBody() {
    var _a3;
    return ((_a3 = this.getElement()) == null ? void 0 : _a3.querySelector(`.${this.naming.getSubClass("body")}`)) || void 0;
  }
  get rect() {
    var _a3;
    return (_a3 = this.getElementContext()) == null ? void 0 : _a3.getBoundingClientRect();
  }
  isAnimation() {
    var _a3;
    return !!(((_a3 = this.elementContext) == null ? void 0 : _a3.value) && this.props.animationShow);
  }
  isClick(e11) {
    return !(!e11.closest(`.${this.classes.click}`) && e11.closest(`.${this.classes.none}`));
  }
  isClickGlobal(e11) {
    return !e11.closest(`.${this.classes.noneGlobal}`);
  }
  isClose(e11) {
    return !!e11.closest(`${this.idSelector} .${this.classes.close}`);
  }
  isIgnore(t6) {
    return !(this.props.ignore && t6.closest(ag(this.props.ignore, " "))) && !(this.props.ignoreSelector && t6.closest(this.props.ignoreSelector));
  }
  isOutside(e11) {
    return !e11.closest(this.idSelector);
  }
  isSection() {
    return !!this.props.section;
  }
  isWindow() {
    return !!(this.element.value && l$3() && getComputedStyle(this.element.value).getPropertyValue("--sys-type-body").trim() === '"--WINDOW--"');
  }
  getElement() {
    return this.element.value;
  }
  getElementContext() {
    var _a3;
    return (_a3 = this.elementContext) == null ? void 0 : _a3.value;
  }
  static getClassesList(e11) {
    return {
      show: `${e11}--show`,
      open: `${e11}--open`,
      window: `${e11}--window`,
      click: `${e11}--click`,
      close: `${e11}--close`,
      none: `${e11}--none`,
      noneGlobal: `${e11}--noneGlobal`
    };
  }
  static getClassesListByDesign(e11) {
    return this.getClassesList(`${e11}-motionTransform`);
  }
};
var x = class extends er {
  constructor(e11, t6, n8, r4) {
    super();
    __publicField(this, "props");
    __publicField(this, "element");
    __publicField(this, "state");
    __publicField(this, "emits");
    __publicField(this, "onMounted", () => {
      this.stopAll(), this.registerEventItem("click", () => new sr(document.body, "click", this.listener), this.state().open.value), this.registerWatch(watch(this.state().open, (e11) => {
        e11 ? this.startEventItem("click") : this.stopEventItem("click");
      }));
    });
    __publicField(this, "onUnmounted", () => {
      this.stopAll();
    });
    __publicField(this, "onClick", (e11) => {
      e11.target instanceof Element && this.isTrigger(e11.target) && (this.emit(e11, "head"), this.state().toggle());
    });
    __publicField(this, "onKeydown", (e11) => {
      !e11.isComposing && m1(e11) && e11.target instanceof Element && this.isTrigger(e11.target) && (e11.preventDefault(), this.emit(e11, "head"), this.state().toggle());
    });
    __publicField(this, "onTransitionend", (e11) => {
      this.element().getElement() === e11.target && e11.propertyName === "height" && this.state().reset();
    });
    __publicField(this, "listener", (e11) => {
      if (!(e11.target instanceof Element)) return;
      let t6 = e11.target, n8 = this.state(), r4 = this.element();
      n8.open.value && r4.isClickGlobal(t6) && (r4.isClose(t6) || this.props.autoClose && r4.isOutside(t6) && r4.isIgnore(t6)) && (this.emit(e11, "body"), n8.set(false));
    });
    this.props = e11, this.element = t6, this.state = n8, this.emits = r4;
  }
  emit(e11, t6) {
    var _a3, _b2;
    let n8 = {
      type: t6,
      open: !this.state().open.value
    };
    (_a3 = this.emits) == null ? void 0 : _a3.call(this, "transform", e11, n8), (_b2 = this.emits) == null ? void 0 : _b2.call(this, "transformLite", n8);
  }
  stop() {
    return this.stopEventItem("click"), this;
  }
  isTrigger(e11) {
    return !!(this.props.clickOpen && this.element().isClick(e11));
  }
}, S = class {
  constructor(e11) {
    __publicField(this, "state");
    __publicField(this, "open", () => {
      this.state().set(true);
    });
    __publicField(this, "close", () => {
      this.state().set(false);
    });
    __publicField(this, "toggle", () => {
      this.state().toggle();
    });
    __publicField(this, "to", (e11) => {
      this.state().set(e11);
    });
    this.state = e11;
  }
}, C = class {
  constructor(e11) {
    __publicField(this, "element");
    __publicField(this, "top", null);
    __publicField(this, "left", null);
    __publicField(this, "headWidth", null);
    __publicField(this, "height", null);
    __publicField(this, "scale", null);
    __publicField(this, "contextWidth", null);
    __publicField(this, "contextHeight", null);
    __publicField(this, "headHeight", null);
    __publicField(this, "headScale", null);
    __publicField(this, "bodyHeight", null);
    this.element = e11;
  }
  update() {
    let e11 = this.element(), t6 = e11.rect;
    if (t6 && t6.width && l$3() && window.innerWidth > 0 && window.innerHeight > 0) {
      let n8 = e11.elementHead, r4 = e11.elementBody, i8 = 1 / window.innerWidth * t6.width, a2 = 1 / t6.width * window.innerWidth;
      this.top = i8 === 1 ? "0px" : `${t6.top - i8 * t6.top / (i8 - 1)}px`, this.left = i8 === 1 ? "0px" : `${t6.left - i8 * t6.left / (i8 - 1)}px`, this.height = `${100 / window.innerHeight * t6.height * a2}%`, this.scale = i8.toString(), this.contextWidth = `${t6.width}px`, this.contextHeight = `${t6.height}px`, n8 && (this.headWidth = `${t6.width}px`, this.headHeight = `${n8.offsetHeight ?? "0"}px`, this.headScale = a2.toString(), r4 && (this.bodyHeight = `${r4.offsetHeight + (e11.isSection() ? n8.offsetHeight : 0)}px`));
    }
  }
  reset() {
    this.top = null, this.left = null, this.height = null, this.scale = null, this.contextWidth = null, this.contextHeight = null, this.headWidth = null, this.headHeight = null, this.headScale = null, this.bodyHeight = null;
  }
}, w = 480, T = class extends nr2 {
  constructor(e11, t6, n8, r4) {
    super();
    __publicField(this, "props");
    __publicField(this, "element");
    __publicField(this, "size");
    __publicField(this, "tabIndex");
    __publicField(this, "targetOpen");
    __publicField(this, "open", /* @__PURE__ */ ref(false));
    __publicField(this, "show", /* @__PURE__ */ ref(false));
    __publicField(this, "teleport", /* @__PURE__ */ ref(false));
    __publicField(this, "onMounted", () => {
      this.stopWatch(), this.registerWatch(watch([() => this.element().getElement(), this.show], this.makeShow), watch([() => this.element().getElement(), this.open], this.makeOpen), watch([() => this.element().getElement(), this.teleport], this.makeTeleport), watch(() => this.getOpenProp(), (e11) => this.set(e11))), this.makeShow(), this.makeOpen(), this.makeTeleport(), this.getOpenProp() && this.startAnimationFrame(() => {
        this.open.value = this.getOpenProp(), this.calculations();
      });
    });
    __publicField(this, "onUnmounted", () => {
      this.stopAll(), this.targetOpen = void 0;
    });
    __publicField(this, "makeOpen", () => {
      let e11 = this.element().getElement();
      e11 && (e11.dataset.open = this.open.value ? "open" : "none");
    });
    __publicField(this, "makeShow", () => {
      let e11 = this.element().getElement();
      e11 && (e11.dataset.show = this.show.value ? "show" : "none");
    });
    __publicField(this, "makeTeleport", () => {
      let e11 = this.element().getElement();
      e11 && (e11.dataset.teleport = this.teleport.value ? "teleport" : "none");
    });
    this.props = e11, this.element = t6, this.size = n8, this.tabIndex = r4;
  }
  isOpen() {
    return this.open.value;
  }
  isShow() {
    return this.open.value || this.show.value;
  }
  isTeleportClose() {
    return this.teleport.value && !this.open.value;
  }
  set(e11, t6 = true) {
    (this.targetOpen ?? this.open.value) !== e11 && (this.stopTimeout(), this.stopAnimationFrame(), this.targetOpen = e11, e11 && this.tabIndex().updateOldElement(), t6 && this.element().isAnimation() ? (this.show.value = true, this.startAnimationFrame(() => {
      this.calculations(), this.make(), this.startAnimationFrame(() => {
        this.targetOpen = void 0, this.open.value = e11;
      });
    })) : (this.targetOpen = void 0, this.open.value = e11, this.calculations()), this.startTimeout(() => this.reset(), w));
  }
  reset() {
    return this.stopTimeout(), this.show.value && (this.show.value = false, this.isTeleportClose() && (this.teleport.value = false), this.make(), this.tabIndex().toggle(this.open.value), this.size().reset()), !this.open.value && this.props.clickOpen && this.startAnimationFrame(() => {
      var _a3;
      document.activeElement && document.activeElement !== document.body && document.activeElement.isConnected || ((_a3 = this.element().elementHead) == null ? void 0 : _a3.focus());
    }), this;
  }
  toggle() {
    this.set(!this.open.value);
  }
  getOpenProp() {
    return !!(this.props.open || this.props.modelOpen);
  }
  calculations() {
    this.size().update(), this.toTeleport();
  }
  make() {
    this.makeShow(), this.makeMain(), this.makeContext();
  }
  makeContext() {
    let e11 = this.element().getElementContext();
    if (e11) {
      let t6 = this.element().style, n8 = this.size();
      this.element().isWindow() && this.isShow() ? (e11.style.setProperty(t6.contextWidth, n8.contextWidth), e11.style.setProperty(t6.contextHeight, n8.contextHeight)) : (e11.style.removeProperty(t6.contextWidth), e11.style.removeProperty(t6.contextHeight));
    }
  }
  makeMain() {
    let e11 = this.element().getElement();
    if (e11) {
      let t6 = this.element().style, n8 = this.size();
      this.show.value ? (e11.style.setProperty(t6.top, n8.top), e11.style.setProperty(t6.left, n8.left), e11.style.setProperty(t6.height, n8.height), e11.style.setProperty(t6.scale, n8.scale), e11.style.setProperty(t6.headWidth, n8.headWidth), e11.style.setProperty(t6.headHeight, n8.headHeight), e11.style.setProperty(t6.headScale, n8.headScale), e11.style.setProperty(t6.bodyHeight, n8.bodyHeight)) : (e11.style.removeProperty(t6.top), e11.style.removeProperty(t6.left), e11.style.removeProperty(t6.height), e11.style.removeProperty(t6.scale), e11.style.removeProperty(t6.headWidth), e11.style.removeProperty(t6.headHeight), e11.style.removeProperty(t6.headScale), e11.style.removeProperty(t6.bodyHeight));
    }
  }
  toTeleport() {
    this.element().isWindow() && (this.teleport.value = this.isShow());
  }
}, E = class extends rr {
  constructor(e11, t6, n8, r4, i8, a2, o5, s6) {
    super(e11, t6, n8, r4, i8, a2, o5);
    __publicField(this, "elementContext");
    __publicField(this, "constructorItems", {
      element: {
        item: r3,
        parameters: () => [
          this.props,
          this.element,
          this.naming,
          this.elementContext
        ]
      },
      esc: {
        item: s5,
        conditions: () => !!this.props.clickOpen,
        parameters: () => [
          this.i("state").open,
          () => this.i("go").close(),
          () => !!this.props.clickOpen
        ]
      },
      event: {
        item: x,
        parameters: () => [
          this.props,
          () => this.i("element"),
          () => this.i("state"),
          this.emits
        ]
      },
      go: {
        item: S,
        parameters: () => [() => this.i("state")]
      },
      model: {
        item: o$1,
        parameters: () => [
          "open",
          this.emits,
          this.i("state").open
        ]
      },
      size: {
        item: C,
        parameters: () => [() => this.i("element")]
      },
      state: {
        item: T,
        parameters: () => [
          this.props,
          () => this.i("element"),
          () => this.i("size"),
          () => this.i("tabIndex")
        ]
      },
      tabIndex: {
        item: c$1,
        parameters: () => [() => this.i("element").elementBody, () => this.i("element").isWindow()]
      },
      teleport: { item: l3 }
    });
    this.elementContext = s6, this.i("model");
  }
  get bindsHead() {
    let e11 = {
      key: "head",
      onClick: this.i("event").onClick
    };
    return this.props.clickOpen ? {
      ...e11,
      tabindex: 0,
      ...n$c.role("button"),
      onKeydown: this.i("event").onKeydown,
      ...this.slotData.binds
    } : e11;
  }
  get bindsBody() {
    return {
      key: "body",
      id: this.i("element").idBody,
      ...n$c.role("region"),
      ...n$c.modal(false, this.props.ariaLabelledby, this.props.ariaDescribedby)
    };
  }
  get slotData() {
    let e11 = this.i("state"), t6 = this.i("element"), n8 = e11.isOpen();
    return {
      isOpen: n8,
      isShow: e11.isShow(),
      classes: t6.classes,
      idControl: t6.idControl,
      idBody: t6.idBody,
      binds: n$c.control(t6.idControl, t6.idBody, void 0, n8)
    };
  }
}, D = class extends dn {
  constructor(e11, t6, n8, r4 = E) {
    super(e11, t6, n8);
    __publicField(this, "elementContext", /* @__PURE__ */ shallowRef());
    __publicField(this, "item");
    __publicField(this, "renderBody", () => {
      var _a3;
      return this.props.inDom || this.item.i("state").isShow() ? [h$4(this.props.tagBody ?? "div", {
        class: (_a3 = this.classes) == null ? void 0 : _a3.value.body,
        ...this.item.bindsBody
      }, this.initSlot("body", void 0, this.item.slotData))] : [];
    });
    __publicField(this, "renderHead", () => {
      var _a3;
      return [h$4("div", {
        class: (_a3 = this.classes) == null ? void 0 : _a3.value.head,
        ...this.item.bindsHead
      }, this.initSlot("head", void 0, this.item.slotData))];
    });
    __publicField(this, "renderMain", () => {
      var _a3, _b2;
      return [h$4("div", mergeProps(this.getAttrs(), {
        ref: this.element,
        key: "main",
        class: (_a3 = this.classes) == null ? void 0 : _a3.value.main,
        style: (_b2 = this.styles) == null ? void 0 : _b2.value,
        onTransitionend: this.item.i("event").onTransitionend
      }), [...this.renderHead(), ...this.renderBody()])];
    });
    __publicField(this, "renderScrim", () => this.item.i("state").teleport.value ? [h$4("div", this.getKeyClass("scrim"))] : []);
    this.item = new r4(this.props, this.element, this.naming, this.components, this.slots, this.emits, void 0, this.elementContext);
  }
  initClasses() {
    return {
      main: {},
      context: this.naming.getSubClass("context"),
      head: this.naming.getSubClass("head"),
      body: this.naming.getSubClass("body"),
      backdrop: this.naming.getSubClass("backdrop"),
      scrim: this.naming.getSubClass("scrim"),
      clickNone: this.naming.getSubClass("clickNone")
    };
  }
  initExpose() {
    return {
      getOpen: () => this.item.i("state").open.value,
      isShow: () => this.item.i("state").isShow(),
      setOpen: (e11) => this.item.i("go").to(e11),
      toOpen: () => this.item.i("go").open(),
      toClose: () => this.item.i("go").close(),
      toggle: () => this.item.i("go").toggle()
    };
  }
  initRender() {
    var _a3;
    let t6 = [...this.renderMain(), ...this.renderScrim()];
    return h$4("div", {
      ref: this.elementContext,
      class: (_a3 = this.classes) == null ? void 0 : _a3.value.context
    }, this.item.i("teleport").render(t6, { disabled: !this.item.i("state").teleport.value }));
  }
  initStyles() {
    return {};
  }
}, O3 = {
  clickOpen: true,
  autoClose: true,
  animationShow: true,
  tagBody: "section",
  animationHeadPosition: "top"
};
var t$5 = {
  animationHeadPosition: ["top", "toBottom"],
  adaptive: [
    "planeAlways",
    "planeSm",
    "planeMd",
    "planeLg",
    "planeXl",
    "plane2xl",
    "plane3xl"
  ]
}, n7 = {
  ...O3,
  animationHeadPosition: "top",
  adaptive: "planeMd"
};
var u$1 = /* @__PURE__ */ defineComponent({
  name: "C3MotionTransform",
  __name: "C3MotionTransform",
  props: /* @__PURE__ */ mergeDefaults({
    ariaLabelledby: {},
    ariaDescribedby: {},
    modelOpen: { type: Boolean },
    "onUpdate:open": { type: Function },
    "onUpdate:modelOpen": { type: Function },
    open: { type: Boolean },
    inDom: { type: Boolean },
    ignore: {},
    ignoreSelector: {},
    clickOpen: { type: Boolean },
    autoClose: { type: Boolean },
    animationShow: { type: Boolean },
    tagBody: {},
    section: { type: Boolean },
    animationHeadPosition: {},
    adaptive: {}
  }, n7),
  emits: [
    "update:open",
    "update:modelOpen",
    "transform",
    "transformLite"
  ],
  setup(n8, { expose: r4, emit: c5 }) {
    let u2 = c5, d4 = n8, f3 = computed(() => ({ main: {
      "c3-motionTransform": true,
      "c3-motionTransform--section": d4.section,
      [`c3-motionTransform--animationHeadPosition--${d4.animationHeadPosition}`]: I$2(t$5.animationHeadPosition, d4.animationHeadPosition),
      [`c3-motionTransform--adaptive--${d4.adaptive}`]: I$2(t$5.adaptive, d4.adaptive)
    } })), p5 = computed(() => ({})), m5 = new D("c3.motionTransform", d4, {
      emits: u2,
      classes: f3,
      styles: p5
    }), h4 = m5.render();
    return r4(m5.expose()), (e11, n9) => (openBlock(), createBlock(unref(h4)));
  }
});
var t$4 = u$1;
var t$3 = t$4;
var t$2 = {
  ...y$1,
  iconArrowDown: "chevron-down",
  divider: true,
  ghost: true,
  paddingByIndent: true
};
var u = /* @__PURE__ */ defineComponent({
  name: "C3Accordion",
  __name: "C3Accordion",
  props: /* @__PURE__ */ mergeDefaults({
    label: {},
    labelId: {},
    description: {},
    descriptionId: {},
    icon: {},
    open: { type: Boolean },
    clickOpen: { type: Boolean },
    autoClose: { type: Boolean },
    motionTransformAttrs: {},
    modelOpen: { type: Boolean },
    "onUpdate:open": { type: Function },
    "onUpdate:modelOpen": { type: Function },
    iconArrowDown: {},
    cellAttrs: {},
    divider: { type: Boolean },
    primary: { type: Boolean },
    ghost: { type: Boolean },
    paddingByIndent: { type: Boolean }
  }, t$2),
  emits: [
    "click",
    "clickLite",
    "transform",
    "transformLite",
    "update:open",
    "update:modelOpen"
  ],
  setup(n8, { expose: r4, emit: l4 }) {
    let u2 = l4, d4 = n8, f3 = computed(() => ({ main: {
      "c3-accordion": true,
      "c3-accordion--divider": d4.divider,
      "c3-accordion--primary": d4.primary,
      "c3-accordion--ghost": d4.ghost && !d4.primary,
      "c3-accordion--paddingByIndent": d4.paddingByIndent
    } })), p5 = computed(() => ({})), m5 = new v$1("c3.accordion", d4, {
      emits: u2,
      classes: f3,
      styles: p5,
      components: {
        cell: t$6,
        motionTransform: t$3
      },
      compMod: { cell: computed(() => ({ primary: d4.primary })) }
    }), h4 = m5.render();
    return r4(m5.expose()), (e11, n9) => (openBlock(), createBlock(unref(h4)));
  }
});
var t$1 = u;
var t5 = t$1;
const EZ = `data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAQQAAAEECAYAAADOCEoKAAAACXBIWXMAABYlAAAWJQFJUiTwAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAOdEVYdFNvZnR3YXJlAEZpZ21hnrGWYwAATgZJREFUeAHtnQn4HlV1/8fW7q1dtKu77IgsYQ37TgUBIWV7GkHK+mChFhNDDWuKmjQiIEtqFIgkIlaCQUBQUIIBhRgSQCAgIEvVamv3avfOfz7z5Mz/vmfOufO+83t/AfR8n+f3QGbm3nvuueeed+Zs92VlhSIQCASKYvlPFYFAILAOoRACgUCDUAiBQKBBKIRAINAgFEIgEGgQCiEQCDQIhRAIBBqEQggEAg1CIQQCgQahEAKBQINQCIFAoEEohEAg0CAUQiAQaPDyogf+8z//s/7TiZLy75e97GVmm5/7uZ8ruvAf//Efxc///M+PrV/v/s/8zM/U4/zUT41XJzIec9BgDr/wC7/QouV///d/i3/7t39z+3v5y19e/w3Du2EAbfxZvBQ64YteA/DP//zPRQ4Wr3P9/eM//mOW/6PKgkD4xX+Hxf/93//V4/33f/936x7z+umf/ulWf//zP/+THQNa+dNzZBxZVwvQgHzmQL8WD+DXRGSll0L4/ve/X1x//fXF3/3d3w1c/6//+q96kpoBMPTpp58uNt9882y/MOqJJ54ottpqq4HrMAgG/OzP/myrzTPPPFO88pWvLF7xile07kHPs88+W2y88cate9tvv32x9957F6961auKceL5558vPv7xj9cCluJXf/VXi4MPPnhgbiiDv//7vy/mz5/v9vc7v/M7xW677VbssMMOxTjw3e9+t7j66qvrNbGA4MObadOmte5deeWVxT/8wz+Y7eA1a7HJJpu07kH7EUcc0bp+ySWX1ErGEn5PFqAb+cptmK233rrYb7/9it/6rd8qhsWPfvSj4oEHHihuueWW1j149iu/8iv1n4C1Q6Hl5AeZhV6t1J577rlaHn7t137NbPftb3+7XndPYdAv/NYb/5d+6ZdqXh944IFFb5Q9UE2onDlzJqp64K/asGUlUK3rFUPK3XffvXXdem6PPfYwr1e/rmab7bbbrqyY6/a3yy67mPdmzJhR/tM//VM5bqxYsaKslFNrvOOOO65cvXr1wLOVUJX/+q//muXJlClTyjVr1pTjwtq1a8tqs7vjVRuwXLhwodl2m222KSshNdtVwllOnTq1df01r3lNOWfOHLM/6MitnSULv/iLv1iPlePZeeedV/7gBz8oR0GlEMqlS5ea/W2xxRZlpVwGrlUKqdxss82ydMCrSom0rlcKq6w2vNvuLW95S72XvPvVm0HNH329+oErb7755nICuCtsCIFAoEEohEAg0CAUQiAQaNDLqIjBDKOGNuxg9cQopY2KYhzpspzKff0c/dG31Z7r9G/d43r1XWTe86zb//7v/17PQVtwZZxhYNGKcQlDlIUcX7wxsXCXPcph0o7188aEdui0rO3CS8u67a0dvPT64zr3vbWDZ5aMdRkV6bMPPBkr13kK0nvefFOIjPWZg8iuR6c3Nus7EfRSCIAJWQQfeuihLcswC/Trv/7rxf7775/tEyb89m//dm0htsayxqPfyjBnMgKB+9u//dti5cqVxbCoDH/FfffdV1uQBSzAm970puL4448fuh9Nq6dk8JxURjC3H6zNv/u7v9u6jvdk+fLl9X91n7/8y79c88QC9yujVbHtttua9+EjVvULLrigdY+1tRQ+4BprcdBBB7X6Yx2s/lgblJO1rrIJrXt77rlnURmLCw94ZXDx9oE1Hl6qyoBYVAbN5hq0YdX3+CzPAO1x+s3f/M3ihz/8Ye3ZsIAH4l/+5V9chYBn5rLLLnPd/hNC2QM5L8PixYtbz1cMqa24k4HKPVVb6y1gwV+0aNFIXoYFCxaU1eYfeLZa2HKfffYph8EoXoaJ4Mtf/rJphcfLUykQ10K96aablp/5zGfcfvFonHDCCWZb6K9+6c12rHH1i966Xrlhy9mzZ5v9VRut9hoUI3oZ5s6dW44bOS/DrFmzyieffLLVxuPFRNHVb/UjMGleht5vCKOAX6W+GrsLXUEYowSn/KQgF9Qjr7N9+rTiRHL99R1rfcOKrZHrkzXeC4UwKgYCgQahEAKBQINQCIFAoEGvj5XKGFc8/PDDxe677966h4VbJ7kQr3/22Wd3fi/S7pFHHmlZwMWDYH1bbbTRRnWc/Ktf/erWPeLhscRbdGIxxpqORTcF8eWVwbFlscXaTxIS8/OAaw2PwAc/+EHzvrajYH3GmlwZ3dw+f+M3fqOoDJq1ZT3Fgw8+WNOu50afWKHhi0fj+9///qIySpr3f/CDH9TW8yuuuKJ1b+HChfV/rXXEfvDmN7+5OPHEEweuk/fCulprQMw++S1W4pN4iCw6yFXA7W3ZLITOVatWuW49rPx4jF7/+tc31+AZfx6d5O3gaRIgW+Q+XHfddYUHcc/r+X3zm9+scyBYWwvIxMUXX2zmSYgL18ptwQNEztBE0EshsGkQOJJ4UrAAuFKshUKIKg9Etl8Yh3tHP4dywQBlZRGymTxFQ3877bRTsWTJkta9HXfcsXZxami3WYrU7WQBhYXQvOMd7zDvW3xhEXN8mTJlSnHYYYe1rrP5brrpppZLlf5Yn8oqbvbHPZSWNybJSccee6w5B5JmUNhWPAWbzBJShJp1sFy/r3nNa4rHH3+83jQWndBg0QEfcz58lNBtt93mZmeedtpprWskLrG+Fp24MfXmRR6Ry9zaQaPsiRTIOOvjJYrxg2jFbQDWl7+HHnqolaCGK/YNb3hDMRH0Nmfya6c3KBqRP8+KnfPZAphAW/2cXCdoSCNnMQcIo5eObAWwpBlto0JoGaUPa74puGcpPNkQem7MSVJ5LcBD+vPGhNfwzJoDvnPekqyYDy+VHHrgtUVPjlau8TbWZz3ok3nm+KrlRgKFPL5ZstK1dvxAsE/0MyhANnNuDXKAVivN3pPpURA2hEAg0CAUQiAQaBAKIRAINAiFEAgEGoRCCAQCDUIhBAKBBqEQAoFAg96RikTK7bHHHq17VnQVfleiuqzn9XNEQOrn8LeW68qYa/A8AShWzQDa3XXXXea4BJVQIZnaACkWLFhQR6WlwTf4hfm3FVGngY+eQBSrCvTb3/72Ypttthno97HHHuvky1lnnVUHUqW49957a37ptvihiaq0qh8DfN/f+ta3ikMOOcS8T1TePffcU/9Xg2hJAresoCCuWfEJf/M3f1P7zK050ob+dLQokLXTQVDwFj98bi2IcDzuuOPMfoEVIEaQEFGaFp3UnPje9743EKkI79esWZNdO/hBPISOpSCakIrQ3hp5dRIEyK6WB0BcBIFeb3vb24q+6B2pyGSsSEWUhQYLwMazIgZTSKTi/fff32rPZK3S4ZRS98KJ6W/q1KnFJz/5ydY9ouqscGfG+fSnP12HNafXQDlEAQqpt6+DRo488sjWs/CLiE893xSEEaNk9TNvfOMbayFNC7mA1772tXV5c/7rIRf2+41vfKPm10c+8pHWvRtvvLHYYost3ChB6zqCzzpYc7z88suLfffd19y4yBEBRpoO+vIqMAne/e531xGOXmgw66kVCjSgxC06d9111zoSM4WEaufWTip56YA6ZJy1I4TZAtGpObAP+EG2IhU33HDDYiIYe6SiV8IJBnpRYMM854Uus7C56KxRIxUBz6eKTUq4eSXQUnjRad45CLnoOCDRfFrRSkk23ZZ/U7nIq/nfBTaFNR6gT/oeJV8/F6lIf/x5v+T8Emo6CC9m3h4/AePlzj3w6MzJqCUrXTINnyy5LddV//LadkXfAi9ScaK1FMKGEAgEGoRCCAQCDXpXXea1TX+HWoVEBdbzLWKq1x3r+1Ze16z2uoDlsOPmPjN4jddtpKJ0F+TzwmrvIccXqXJs9Qe/9PWuyta5zzogmYcWTbTjVdXiOa+r3Nfj05+3BsPYZHQ7SaDK8axvWTbaeXSWTiHYLjqstYNP3ligS6aBfOJovGBVlxlYb5DchhkmE0tKduvnZIGt9jyfY6DVX9qnBka+Y445prZUp7RLleMuvO51r6vTZfVikcOvv2llU+saAimgne9mbZPgGxnDmrZISxqvByzpGML++q//2rwvHhKLJtrx52U1YgAllz8FGZJYvq018CouA2w/8EzTgdxhUMP46QG+DqNsLHgy6slYTqalarT3jHd9GNrpW7efyLwFvRQCxGDw0dZTNoFHEIJvpS+nENeifg7h8NKfoSX3iwDTrHaelZpiJPylQBhwgZFj3wWs0RdddJHpdtQQa7dVBERQOqcdi0IexgCVAvfaJz7xiWLp0qXm/S233LKuF3DKKae07mH9ZiNav0LIA/e/9rWvDVzHy+CtfY5++EIdCF0LAoU1Z86cbGl9fgRG5QuQtGnrupf+nJNpMTDrZ7jujQWGecNBfi2jYtcbYhde8iWJh3nreCnDE+zJqsz7UqmEvD6xvmWojzIbF2LlA4FAg1AIgUCgQSiEQCDQoNeHKHX1CLvUeQBy3h0Gj9S4wTcYYcIzZ87s7Jv8Av2cuH0siy2Vc73vaYxL5ApoOgFWeizgOkruhhtuqGlIoxIxohGTb/WjAT14BLRRkYKo5BBog5yuUK1BPxTd3G677YphgNEtZ6SkAClWf28uGPPwRGjgPiRHQupmaogBTa8d9CAPVjQiBshHH33UzFHhO5q5n3zyya3rhBLnPEvwlJBnL6SdaEvi/ZmPQIzMFl+oGq5DxOVgWE+mkVWpL6ptMniwyEXwDM/isbFAn9BK6oDmAeNYOSijoJdCQGiwHnMo6kBn66zJetOy4CT2dFlA2SwwX1dDFuaKXzcFng2PeQCrf+pCFGChtfy4xJijFPSmYHw2epfBh2esxBus+1/4whdqpSCQ2Iac75gy5WlCVBdw++FB8Cr6onwYE8VgAcVtuS3hPT8EOvFLwBrgETj66KMHrsNnnrfWaNasWcXatWvN/qDBSsBizaik7SUGgWuuuaZYtmyZa8WnbL8OfZZ1sGTFcuXyPC7mk046yRxDvEOWh4JwbGTES9Biw3s/EuKqZp9oTxl7chjvVg69FAIE4VPXQsViycZNweQQ7PUNFgKFYAm/ddQ4YG48n27cUXIZ2Ije8fMIW1oenWsoS95UPCCMXQFdKRCS73znO+4vBb/UJMB4CoFfTUshwBcUAnOwFBh85pRk7zwIC8yfNy+rXDryZb35saYke1lZtQLkDR6waSxYbklokbXXgP96g0q5+745I30B3fzxg6XdjiRbTVQhhA0hEAg0CIUQCAQahEIIBAINQiEEAoEGoRACgUCDXl4GXFu4iyjZlAIPA37la6+9dsDVgkV/9erVdTmzHLCa4srUJx1j1RbvhbY8c+glte6sMwCxilP2S9MJsFJbcQj0RyyBrtGI5wB3aC6HABqx8lKCTVvqv/KVrxQbbLDBgLdFquZ4Fn/AgahYzMn8S0GSEbX5tIcCv//222/v1vpj7YhDsHgiwLWowRpSts3LpMSFxtpr4L8nZuWpp55q3WP+BxxwgOmVgZdkVlrl7+BhrpQbXgQ8KZtuuql5H3qs8xaRL4sv0IGngfVLx8BFbZXhk7kht1aKNNmayJJVBxQQB/N7v/d7pqzBF3iKK1p789hzzzzzTDER9FIICD3CcccddwxcZ4FQFHoiCAuLw0bJQZ6jJl4KcflYZbPwR3/qU59yy6tBJ0eDaxDcYgk343/xi1+sN6EAxu+1117FZZddlo1DYPEpUAr9Oi358MMPL04//fQBhcDi8pwnuPJMGkAjwKVGTUtd049aiosWLaoFygLKYN68ea21E0DfK1/5ytZ1hBpXJpveczu+853vbF0nFuDuu+8u5s+f37o3d+7cuiampczx1V911VUtWcBNO2PGjJaCTMF6sTFypz/rtZcisZaswBN4mioRnkdZ5zag1KuwTn+26mEKUGYoBetUbIAMck/LPDJNbMRE0Dtljs2mNygbAgHQ/nqeZQJWBJx+Dj+6fi6X/szx1yyUtfi049feUiReiqylfOS0XV1o0wLPIMy6LgDtEfzUfy4KIVcfkHtWth285g1I84oNQ3FRz0/PdebojWnFkQB4xdrQzlIIXlwH/Vl0Anz40GpFMcpm0u3YyMhBTjFLzIg3R/q1agnIOmswb97EUlqYK/TnZNqrr8m/+fPa8ubAvZxCsNYwTn8OBAJjRSiEQCDQIBTCSxS58mNdmGiZrcCPL3rZEPiOwzBy1FFHDVyXGvw6C4tvnpxVNX2Ob1xtRJNvU6vsGVZeMtSs026gB+Maxh8NjFJWjgDPHnrooQMHtQC+2bqMogBjEOPqxBUs91/60pcGDueAV3wHaj5qeqxvbCmhpsehv1tvvdWNsee7FMOjNyb30hOKUlBajnW3cjpYO/I/NI+wH/DNb40Hrz772c+a2Y7QiWFXz0/OOsgBIyDJdIzt3bcK+eJFsOhEJjHgpf1hb+A6Jec8SCFVbfzDlgQPvROa2Ct4UbyMTklw0vsB4zQJThPBy8oePxcsFkk8wybdQDgbDANfV78IySinz2BMJJPOc9GwiFbCB0JoCSIbV2dV0g/uUI4H64K004uJ9RdDkj54BEHE8u+BeaGA9fzY9KT4fv3rX2+1sQy+Aoywf/zHf1wrPQvQDV+s7EQ5TckCXg+yF/EopMBoyKlV73nPe1ptKKAK/dbGYL4opieeeGLgOmvDOLlUeuiUysYWkEfo0kZQ2mhjMMCgiKynz8MH5HWY4/00UHQoeS89m/FY81FLqUE/P1zewTdDYHmvNwSYY7nCctApzR5G7dc7rkuQy4qzYHkSZJN4KcUpPMsyyhDBT/tAYFn4rjlYoB2bXruu5K3Bo1VSZPuMmcvsk1LrelzohB5rPOaf8xAh3Hp+9NdVprxvBiJrZ9HZh1c5dPU37vFGQdgQAoFAg1AIgUCgQSiEQCDQoJcNAcMbB5fobzmMLHICbRoxhbEDwxmW0xx4jtDYrbbaauA6RiDGsspKYUChpBZ18jSg595773UrJoltIAV0YtlPDT7QRd4A3oyuSDC+o/kG1N+xxPJzPbWRDHMGAsZYDIg6vBfjHdZ7HcILfYzj5TLAp1xkJJ4CeGAZ1+AzvLEMuMyFvnUJNcbCrnD99de32mB32H///d1ITPJK9Py4Tgi11Z8A+WQdPOManh68T9qoh32FUGoNSt8ROajpZG45QzPVpb785S+3riN35Jt41aXIU6GylhepyNz2228/M+R7ouilEBBEchZuvvnmgesItxUSzL8R0ttvv72zbxZRx9l77kxA/LxXcxBFgjL40Ic+1Lon7ivtukGorRhznmOBuyy/KLMzzzyzZRj6zGc+UwtHeoSahKDmgCDCZ8sNCp3aeIkiet/73ud6dFijnBUarwyJWHfeeWfrHic+eQY9vBKshVYW0I271VqD6dOn12tnWdtRSOQy0DYFln5o0ydEpfDWVmCtMfwkF8BSCBTqJb8lTfqSwsE5hYDH7Morr2x5UVDWlDvzwNxppz1SAhQXSWGTgd65DLhGHnjggYFraC4UgpXLsMMOO7Se1+A5qtHq53K5DLi0PM8p16HFGhcBFit3Cn4FeRtIF2OUmoq4TK2Kuo888kgtVCS1pP3mzmEEvJ2gRMiQS4EvHeu8LgrKhoHXVuzFMIBn/KJbPJOMQAu8aTFvDbxLuBat/v7sz/6sfgOwFBT8Jy5AZzvCL+ace8sh3gVZ8TaUtcbQ73m42NC8VaR1NlEgXfJA/AFvOfptKxdjIEAJUW/SAsp+sk6TChtCIBBoEAohEAg06PXJIK/i1ve0lInW19L/euC+HG7h3deQmH7rs0Gu5+gcZaxhIsfkSG5Nj9CZ9iH/P0yw6LB0dtHYNZYcxGL1I3Ycrw9kQr/KpgeWWGPl1m4UGbMwjLyl/5+jxXp+WOhnhcc5PlrtumiVz5CJfE70Ughyeoz+nhRLs/5+lsNBhjlVmG9D/Zz822qP0Q0LvmVfwEDGnxWbj12C/rTBh29wy/o/bA1+5vncc8+1Qn+xBcCXlBY5/Sf9NtWAPniq50Bf2D+sNciB/vim9eLoCavlnsVrbBl8a1sh6yLk2qiIzcSiE2BwZO0sDxFGP2wWet4SDZmrQ4CdgSIvVqEXQDQqfacRkqwDG9FaC8akTcpbrnXl5mAbkQjVFIzDHLx1hy85DxT3nn322dY6cF1qTPRG2QPVRMrTTz8d9TTwVxFYLl68uPV8ZZ0tTzzxxNbz+q/apGVlgTWvV4Jottluu+3KivHmvWpTlpUbrBwFl1xySfnGN75xoJ9qYcp99tlnqPYrVqwoq83aoqWyRperV68eeLYSjLLaLFmeTJkypVy5cmVrnMpjU+62226t51/72teW1cZ16au8Q+W0adPc8SpjZFkZ88x7lbCV1YY371VKv5w6dWrremURLysXn9lmk002KSsPgzvWBRdc0KK/MmaXs2bNyvLsnHPOKSvDo8uDShGU1Q/awLVq05ZLly41+6u8NmWluAaer5RfWRkNyz5YtGhRWXlXXPor93a9l7z71cav94S+XnlIysojVU4Ad/V6Q7Cy7HJAc41y+tC4IEeljQLeZkZNKplsWJWI4Ocwb1yjwjou76UG5pDjzainG3mfwV0u45ciwqgYCAQahEIIBAINQiEEAoEGoRACgUCDUAiBQKBBKIRAINDgx14hlFFhuIUungTPBlE6EYw/jugduuyd8EMUHGmfKSjASZuuY6aIbSDSzYq+8yK3hA7vtCEiHzU9ck/mkoIoMuhMTyfqShm2oOnxQlV5LscXos4sfzcRg0Ti6bZUTSZLzsumI2qQGAZvTKIGvaxGIvO8k5ugkWg+3S+Rc17kIzwlTsSqjkw7Ky1aomG7eJaLP7HSxpkXdFh0IhN9FAKRkFa9SDkD1JsDfMnFUsADsll1vQT4P9F4n14KAQYRKmwVaCAXf/bs2QPXmCDn6ZEKmgPhnH/+539u9suCWNehBWG07hHQQ7itLrgCEBgYq4Wb8t0f/vCH6zMhU+QOedWgX00Pi6fz8yX9OccX6LSqQ5M2fM0117Q2PqHHv//7v++WIGdef/Inf1IsWLDAvL9mzZr6HENdfwF89KMfrcuwexWuSYnX80YZk8JMW42TTjqp2Hfffc2QcKmYrQEvoP+UU04pPEiBVg8LFy6sazuk6cWyAS054nofhUChk4MPPrh1nVoG559/vns+JcWHqCrthWdTh4HaGnqOyNgLohAQCGL1tfbz6iEg1Gj7YXIB0Jq631w9BDY9173Kvdy38uK9egi0QYH1rdwLEB6dA0+/3mL1GYv+rGhRmY9XCwBe5dZC3kgsfko7TzlaMfRsaq8/fun5896+vJh8b+6jAOWV8kj6tOhETvomDKHYLFnIyRgFUHir8g6rpR3tJ8oDC2FUDAQCDUIhBAKBBqEQAoFAg941Ffl+0ceByclEfJ/pZymWiTEkB761qJLMGXUpxHBmWV0xpOy2227uNx60WMeWQSfeD22Uwwimz+IbBVh6qSSsDYie4YzvRIqaeuC7nZz6YY+343sdfnj1DqAjVwsQmrDjWDyj0jM5/JYNgbXB67HzzjsPXGd+jKfXFFDNmPXxzq6k7uEmm2zSukdf1nXBypUra2OyZ+ugPiJ1FdPivDkZoy/qYer6B9A4bdq0woMnC9guWHPL+wUwMu+5557uGmJjwDYzGTaEXgqBBcQ6vNdeew1cZ3Gvvfba1nmDMISiIZdeemm2X9kgo2zIbbfdtrbkWodcIohUXabktsYtt9xSfO5zn2t5GSaa0kpRUTwqFnQRT3Hf5viCV+DUU08thgXuLKz3HtgkVkGSlEaEeJdddmnd4yxJz9CFdZ6DUrVCkIrZ1pquXr26PrvRU+a005W6MRIfe+yxWYVw//331+vrVV2Gp2zk9Ng+ZEXORtTgQNply5YNuPmk3H1OIXiygHKhcrT+4RTgSTn55JPdNG2M05OWel2OEZUvt5w+fbpZ4GT33XfPFrUoehZImTdvXlm5yMpRMX/+fLOwSrX5yuqXqVwfGLZASuUKLF8MoKiHVyCl2lzl9ddf32pDsRYKlhQjFkjxZKFy05Zz587N0lm59MrqbcXlKQVWqh+oclhceOGF5Zve9KZWQZjqx6jsg64CKZUy7iXTY8BdYUMIBAINQiEEAoEGoRACgUCD3l4GD1g+dQw6RhAMNroSsQbPYbjR7SV01GqPZ0KqK2tI+KtlnGEcDFR6LIlp90J/+wI6McZac8jxBSMgsfeaHiIOuWfVW+wCUZ/emBJiXTrlyDF4Wfe4jpFM08m84ak3nmccQxasdmKkzAEDIe29Mel3mFO40v7gc9ofvEem+8gJ0aSsgZWr8UJjrAoBplXGuuLss88euI57Dwt17jw+wCJy7t2nPvWpgessIJZejv7SWLFiRX3wp5Vwg3Ii9p74fA0OJV2+fHlrUbBOc15fevafJFd1Hb8FpACttiAfccQR9dmH1pl+nnsJcIbmWWed1TqwloNCOWtQhyiL9Ts9hzAF1vl3v/vdxVvf+lbzPmXRlyxZUlx33XWte5dffnl9hJzlFWC8yy67rJgzZ87AdZQg87PmeMYZZ9RnKVq5GswLGvAYpCD3o6sILD8gKDaPr6MWqGW+KMm0P2SdMXIHGHuygEv3oosuauXLpO28Y+UmG2NVCFIXXvvc2XRo13KItFuEQx9UissKt5bVnkUiCcTLZXjVq15Vuzw10PpkjGkfOIvBr1raZpSzHfnlYA46R4IN453mm+MLSgjlpOcAP5m3PtsR+nl78M4FhLacAkLw6dfiGXEkxChY/n02Kuuk2+EO5nlrjrjl8O1bcQgSq6/blUMkGXUdgDPsQS8aaX/y/xafBJ4sIKtyZoM3zgtV+TpsCIGx4aVevv3FgheSj6EQAoFAg1AIgUCgQSiEQCDQIBRCIBBoMFYvg5TR0r5ZqanYdVou3gkrgwsjC7EEVns8GFzHyq0hMRFWO7wWlvGGNiRDpdWZpFrTMD5nqSqk3ZlSL9KaW44v+OlJRtLP4PaSvxTidsz1xxp5XgiyQHnGognXJxmNVuwDXhTcwxY98Nrqj7Ggw/J64Hbkuu4PHuboB9ABD7wKVZaMScyKlXBkzQG6GCO3dnin8DIMKwsCvDWp23tY0Cd0TiQL8mXlMH6cIQEz582bV2dzpYB5pKyeeOKJ2fbluqw4Uj9TsFi41ywXz+OPP14XFrWCUHChcf8tb3lL6x5+XtxoemEefPDBWqBS4G585JFH6liKLnB8OdmJ+ihyFAoxAKkAleuyHVetWuX2R3yFlSJ866231im0uu4ez+Hff8Mb3mD2xzHiV199tZu1iDBNnTq1ri2ZAjqJMWATW4oUHrGJdaAR7cictNae/vixsCA/Lnosrku2n2eNJ+Nyn332qV3OFqCVeJCUpygDYlouuOCC1vOsG3UQN9hggwE6cE93lb+zihFbspCCeonE83hKQQr26ngQXMKHH354HWPTE8vHHpj0zDPPtIJJ2BzHHHNMseOOOxZ9AEPZwFawRlefu+66azEKrMKXLACL+Oijj3a259ecMYc5YVhOp+7DF349UQiaJpQjG5AYCwtsAn5FtNIWUJAWpWbRxBsChUO9qstTpkxpBZ9BB4Jq9cevJwrbiyGhDTUYUvAmyIbWSjsFRWapd6CVcg4Sv6FlF5DqT3/wZX0AXlITwXsLkpOndUo5P4oTjX4MG0IgEGgQCiEQCDQIhRAIBBr0siFg7KAunTbqEKvPd8wOO+wwcJ1vxccee6yuddcFvg8xaulrGBWpbafB9zDfdlbWHN+61AC0zijA4IRRRyfWYFTUOQdSim377bfvDCsl6chKguKbkG9UbWCS73HP6gx9fIfrsmd8P2Iv0LzmOUqTWQetAOoUci81kKWAj5Y3BTrhGby2cjr4BocmTQ92JeTFW3sMvlaOB3zCKKz7g/9ddnByB7AFeEZFeIAnKV175ozB1eILsn7fffcNGHCHMSpiR4Jfox6e8u1vf7tec8tzBuAN42pZRJ4t+84o6KUQEGyKoVrZiywgFt6UWAxgFFnFcpoDhiTaa4XAJNlQV111VasNmWMk0FgKAUFjMTmlR+PAAw+sLbJaIaC4ODknVSIIIGNwmk6XQsCQZbl9UEzwQGctiuB7dQXxFlBfTysEBHf69OmtxBkEmyxBLxGLtWM9colWFi1yyhXGPEvhIbwY3sheTIEX4cknnzTXnkzBQw45xBR8b8NxvSs5ic2LrOSOQrOSpvCgMD/dNz9EZOCm6+oZ9lLgSSBTdVSFIJmU3hohC5xepWUeWZ6w4bPsAerRVZujVQuumni5ePHi1vOVZi1PO+20zpqK1eKXldun1b4S4vKKK64YuaYi9QqXLFlitpsxY0ZZbfpWmwULFrTq51WCVVZKrpwIrDp69Fu9UY21puLzzz9fVr8ubn/UkaQWoHe/8jKUCxcuNPsed03FG264wVyDiaKrpmKluGpZK1QNR31N/irFVVY/CAPXqk1bbrbZZtm1q7xNZeVBKUfFPffcU1a/9m6/r3/96+s9MQmImoqBQOD/IxRCIBBoEAohEAg0CIUQCHRgmNJ5Py7o5WXAKo4F2IrFtiyqMJTkl67kJlxvxOh/7GMfa93DK2C5Hcmd4KQhy7WIFXbLLbc02+ESssKLqTV40EEHtSzNw56Ug+flyCOPbF3HBYYHwOIB4bsesDjnTlrSoP9c7Uos/vDMWwvWz7Ocszae9wJvwrnnnltUxtqB6/ANa781njxvucqYNyHPuAhTlOu8AzkvA94XPDpe6DJ1KnHZpmG+eBfwnOEV0EB+8YSkc8ATw7ws2RIwd0vG8HpxwhkeMAvQRm1P6zQyGXsyjnEDvRSCVKDVhTy5bh2fBeNyhT8FTJLCk9/73vcGrotQWbkMLBTCaPXNguOKsdp5Lqmu8ye7wIbBFaiz5lhcrqV0QgNz7iqo6bkkLaBUc/2RNwDPvLWgzqGn/NKjzywamYteOxQh96zxiCFh7dLMUgF9oRB0f6wnCsQ7pg1ItqaX9cl1aEr5Cg30bdHJHHBJ8peOwZr2LYbKD5iem4BaixPpeyLondwEM7Vml3Lpwz6vwX3xdw8QWQk5fedSRq2+pb9cO41RnvUADzQ9kqGWXmdOXB/HmCly/ckvm7cWZabAZ65f7llrJ9l+1ngSD+CtXfpfAQqXPrtkiXl69FrXuebJqMh0eo9nR5Ut3WduDjn6JxNhQwgEAg1CIQQCgQahEAKBQINQCIFAoEEvqwVGIoweOptMTujRZb2wJGMM8rLPBFJrTj+HRVdO8bEyLLlvWca5hjtJ09M1N22dZlxJCuoC4zEHTQ9WcUmIScfCM5OjDwOanC2ogbfAy4jzAG1yopUFvEdyGpYG7s+cx8PqlwpNtLESdaCd5y0XmicLXO9aB8aSOp4WWAvNT1ytrI/FF8bEI5LGI4jM5dYOrwV/2qMFP/CAeWuA65d+c+d24lKdjANdetVUJJ2VjEDdlIV44IEH6jJqKbEwEqZOmzYt2y+LwjmMOtsR4A7cdtttW0z6gz/4g3o8y43IRsL3TyyCBjRZFn7GOf3004sNN9xw4Fno+uAHP1jkAD9QCJS+0vTAM3iQZleW62oq4l4Tq7UGlmjaapcf/ZAFudtuuxWjANcZPnrP7crZjg8//LBZouzCCy9003lxtd52220thcHGRC6sOATcbl5hXU8WGOerX/1qneLtbQh4itvOO+wV1yL3UmVarisCvNdee7WeJx1Zx60wJzJw4ZcHzhUlzkLXw6T0Hen8Hv1ka5KK7W1NfrAuvvjizsOTe2B5r2xHD5UQldOnT29lZ5F5RrbiZOC9732vmxlGBtsuu+xi3iPLsNL6reunnnpq+fTTTw+MUSmW8s4778xmtskf2YBWv1tvvXVZ+ZVHznbk/kYbbdS6XgluuXz58nLcePDBB8uTTjrJpKXahGX161q+kPjhD39Yzpo1K8sz5MHLXCycbMdKwZaHH3740HRUCqtctWpVZDsGAoEfX4RCCAQCDUIhBAKBBqEQAoFAg1AIgUCgwVizJ/Dv4pohYy4FLjLSWHMumhSpy28Y4LazXDC4dXBBWf3hvuS+9o8Tb4AbM/U5y7l/uNw8dx0o1yWs8F8dH8A4+J31yTq46azUbQFuUfrSc7D828OAtHWqLnuJM6wR9Og1hAe0Y1yrLS5e3KPat45M0NaKE8F9httxlHnAX2jQ9KVAFujX8/PDc2QmvY88MC9LRhlPF88t17mYPVnlPnQg98QwpIAfuDj1dQGuYej36jDQL6nTVgwK8jWRLMmxKgSEgklaedzk6A9TfZaFGkUhUK76sMMOM322CCO+bvLLNbzy5zCaXHS9+AjtH/3RH2UDc+QMSs7m02DxOCYuPXOxXBfwtGzZMrdPFpjqvfzpsboCvSyw2RnPO9sRnzsbX68htN500021oFo8QOERTEN5c30dxWsF2VDjguPfRvGns26sjVcrALAh6Ncrkf6d73yntcHpl7WwKnsTx0K8R3o8HvxgTieccII5BuuD/FGtWfOLmBKOm9t8883NtigE5mcpXlE011xzTSt+g8AxqpZPKG26HCO8OATiAXbfffdOH75XdXl9YqJVl1esWFFWb0mtuR133HG1Hz8F8Q1Uhs7xZNSqy11Yu3ZtOW3aNHe8SiGXlUJ218eruly9AZRTp05tXadacaUkzDZ9qi4PE4dw3nnn1ZW+R8GPfvSjcunSpWZ/s2fPbsWmDINRZCFFVxxCpWDrPaWv77333uXNN99cTgARhxAIBP4/QiEEAoEGoRACgUCD9aYQvOKcEwVGK88aW30TucdhvZRQOgbTcvS8tLpNn3aBnwyMvWibpIqmwCq6zTbb1GcjdoFMsLe//e2t61KbT4MMSqzVVoVdNs3y5cuLK6+8snWPMciU1G5Asuz0HHTacg5Yjj/5yU+2FCAZb3hQLHjuJ4Dl/v3vf3+r/h7ztVKyoRU+eQqYfshA9MbEbVwZgIsPfehDrXtYvSVLVIMxrdqJ4vq1Mvt23nln18PAOlx//fUtDwz9k/Wa88xwgKzOMOwCHjDosfrF3awt9/AXl+J73/tet088OvBE85q55eop0jdeqdwafeQjH2l5L3h+VJe9xtgVghwImgI/Lu42XC054ArDPXn77bcPXBd3pfVrv+uuu7pvAVwn1VX3BzbddFNz08hBm+kcchtMA9fPfvvt17qOcvJKZ1upxgLSfb/xjW8Uzz333MD1jTfeuHZP6Xx8Nh40pBWCUyA0VPX1xkTIUGpda6XBWwdz1K5l4ZvlqpTiuRbYNMSD6LVDMbNxc/Tl+vUAfcQ2WP1ablPknLWxZCvtE1o0r+mriz546a0RcsSBylqe4HWf2JQUk6IQrOPUUQpdv7IIkxQ1SSGn/VoMGuYQDaudt8FZRPpM55CrUqzhvU3k5p77rEF4ynVBMCmg3xIa2Xg5YeoaU9ZhVEzGWQHW/PjrQ18XRnkTFOSUuVRy1ryWytceuM/aemuELHpFgSaKMCoGAoEGoRACgUCDUAiBQKBBKIRAINAgFEIgEGjQq+qyB6yiq1atap2IS+owPmXvNF4B1n386u94xzsGrnPtkUceqavtan82vl4OiLV8tvTHfSsjjf4ee+yxljuJsfbdd99Wei2Zhbg4uyy79DlnzpzW9e9///t1zEPqdxfvARmSHvBHk+lIbECKJ554oqZJ8xR349VXX+2W8Madh6syzdzTIK7j7LPPbl2nGrV3SCxW8eeff77YYIMNBq7jmsMjYmUeknXIHCyeerIAcBm/+c1vdlO48dETz+Ldt8aFRrHea5DtePjhh9fjCqCN6tW5StzixtRz/+IXv1i72D36WMOjjjqqFSMjQCaQ0bSC95iwfKxuR4Rwu+22K7baaquB6wTCrFy5sg7YyQHGHXfcccXb3va2gesE4HBy8hVXXNFqg2Dcf//95hHmMJSy2ro/gF8fBYPApjj66KNrH2+apiwYJn2bxSQYCiWYAt8+gSxpfACuJwRQ05CCNN5jjjmmDuxKwbH1QPv3UcYc9+6dLAyPCbKhjLkF6PROeabNo48+arpgmQexEaSOpyAmArmwlB5KCQVque48WQD0l0tD50eAtaX2g4UtttiiuOeeewZOnWZt+dPrBlAEeu0lbsHjI+AH5JBDDmkdCU/diI9//OPF448/brZjzffYYw+zdL3gRXUcvAd+vYWxKdisaEN9RLoGC41g6eg18dtagiMxAlbf0ENbKxqOdqJoNA1o3onUvLf65ReUv/S6nP6c82VzT79Z5MBz/Np5fcpaePe9iFAg88qdtK3nDT306a09b5XWPU8WhoGErHtjyinV6X14RjurjReDgmx1rR306zkgXzmecM9qtz4QNoRAINAgFEIgEGjQ65OB106+z4aNm+abCSNMV8kvjCV8/+n4fF5Vef2y2kvZNit5hk8X6LTO35P6j9r4xuuaZWdlztb3pQbP8IqvecNrJ6+A6RwkRj5nHGIOGPL0HOAnr9T6W5r5ypmJFvj29M4wlPGYg8UzxsO+AO80mC880gY0+uOeNR60Y2Owvoc9WQBdn3QSKu+VUINObbCDTqmrqCEylNoC5Mg+bwyh0/rcgH+5sx2RQfaMZxgWvk0GenkZsJjfcccddf3BFPJNrMF12uh6exqSjKTr5UncvuVJwDiExd0SUhiKYcZKNpJcBi2M0Lj//vsP1GGERRiAqI+XA89hNLz11ltb9HDOHwZQLQSSkOKd84fBEb5owxQCbMW6M2e+TXMbJmcnEAOn5gtzk41ktUWJYEylJmMKlAheEhKSNNhUXqKPJwtsWAzFuTMtzznnnGLJkiVuLgByBL2p6LPJyGrEoKyBVwIFlSoR2kLfzTffXHigvuHHPvax1prffffdxYMPPugaPdkrKF4v3wbP0rve9S7XSzEBLO9VU7Gy0JczZ85s1XSrhLSsGNu6PuzZjpVWLM8991yzJuNpp51mtul7tuOMGTOGruc3jrMdu+roeXjggQfqcyF1f5U3oK5XqK9XiqysPA1lX/Q927HyIpSVq6zVpvIklJUbthwVnixUG7OcO3dutu35559fy5y3RqOe7XjhhRe26mxWiqyslHxWFuJsx0Ag8JJGKIRAINAgFEIgEGgQCiEQCDTo5WXABXPXXXfV1tAUdGVZy3G/UE/QsvanwPLLqUfExKfAdSOx8hpYxQm3tY61ghYswZZ7h1Bgwqx17PrnPve54r777hsIJ2ZeWN3xPORCZnkOi/TSpUtb3hasxoT2WrX+LrnkEtfTgGsLmrTXglh4LPR63rijDj744JZXQvDss88WixYtqsPJLeDuevLJJ01336c//ek67NdyEyILf/iHf1iXPUsBv8g1Ye4anusU4GqGDu21gEfkS2y00UauZwbgLfJqEuLOxAuTuvWw6MNTK1cD+WP9Uo8HY+dKliELzA9+a28AckToObUfLVCWbfbs2e4Rf7g6t99++5ZbEhqnTp3auc8y6JfLAEG4fTQzcu6sYWIWELQdd9yxqKzAA9dxT91www3FX/3VX7XanHzyyXUCiXV8lSwyZwhqoKQsPy8b+vOf/3y9EVPaoanyTHSe7UhexeLFi1u5FQgn9SJTV5OU7Lr00ktd4WaRDz300Na4KE8rTJzN5SXFADYaiV0rVqww77O2zMMSRill50FiB1LIOYS42TRQ1Dxv+eqZBxtH98d1+rL6E3DkHsf7WesOUHrQlfIOvvBjZOXLkFNx0EEH1YpNUK4Lj/aS3bhP/g4FfrUskJ9huTcFEgviKQToRz61W5IfOBKxJoJeCgGNN6Hz4zL9Wod4wlAYbyXIsNG09k6RSxCxgMDzdpCOxWbk2jBzRghZTO1j5g2J67pfNlFOyXi8zp1tmINsaC/DEqWMQFpFWqHTe0OSueh20M+fNR5vM/DJCviCDikkm4IxcrkaQAKovOxai3coBN7eLDrhR07GPDA/NrWWha5iqJLw5hXKlR8SrWgkT2UiCBtCIBBoEAohEAg0CIUQCAQahEIIBAINQiEEAoEGY02XwndNvTiyD1NgmcbFdNpppxV9gOUXPzxlpTQoy0Y5NCvWAEv0Qw89VGedaeBPx3WqLfhYf48//vhWHAHHnw0DyoK95z3vaV2HDnzEo3pncNnhCtNptliUjzjiiNrVlAKr9sUXX+z2R7zAww8/bPISYBHHom7VMrz22mtrK79lyYbXeAsuuOCCgev44fkjbkCDGANiSKz0b1yRxJ3o/vAGSOk5D1tvvXWRw0UXXdSy/PNvys9ZfIF+StKRDSlgvhyxl8t2xEtAhqt2DdOfjuFJQV1S4mSs2A2Auxx+WrI7UYxVIeACxJdLYE4K3D9nnnlm0Re0RwDw8WsgUMQoWKmuuK5gHEU3NUgftQI4KG7ZI1arAbUYzzjjjNZ18bWP6hZikxEopVPNqdeX1gQU4K4iXsOrqYhrDXeYxUtAqjJBM+985ztb96gPSE1FK8UdJXLWWWfVxUhTsOmvu+46U0mhPEkrt9YOBYhS0ryUtcnFQ0j5NQ+sBUV/Uxcj60I7fPwa8NqqMwkNlmylfUqx2BTIWK42CAFLxKaksTAp+HH6xCc+YQbjTbTW4thrKqI5rWCSiUDOW7QKqUqtRQKQNGCOVF7WoI0lVKOeGmwhVzSjD9gweg7UPPDOtcwFtbChEEaLlwKCdqw5SHyFFUjEZrLa0YaNYY2XW1epvTBuXqb9pzxCVvjz+OLJsMdnwLx5+/Hm7kFiDDxauE68y2QUWg0bQiAQaBAKIRAINBh7DSZeHfWrDNf4jsq9pgKJD7de23nFsl6ReOW0xgQYc7jvvVrx2aBp4rscW4j+1tdHxI8K2kpYsEaOL7Tj00bPgWsYWnVb5iTJWBbgVY4nXhk8Aa+zlh0k983urR2gL2/tPL7wyeKVRgdd5zZI/+m4UvvRoqVcd6BOSg//RqZzr+2SsKafQcZy+4HrnkyDyTgGXjB2hWAlwLB4Tz31VH2iUA5MlASSvffee6h+gQivdQ+hwPBCsosG33YY37Rlliy5Pffcs/XtShbfF77whaILcoaEzk5kXli/09wKBA3e5PhCfxi18FCkYAwMg9rYKLUCPaMb13P3c+BEJ02HAH6mdSgF8J95W2tAghKGPYsWjz7yALDC5w5IIREN6763cTBEc/hNmvEp8mUpQzYwdTK1EQ97ijUvAd4vTpDSc2HO9IfnyQL2MHjteQ34wZyoXc5FOUZUWrOcPn26WduQ+nJFRz1C6txVbqZWv9SPoyaj1aZyu5UVg8x7lZGrrBbepHX+/Plmu1NPPbV8+umnB56drJqK9Ft5BbL9TZkypa6rqFF5c8rKRdZ6npqWuXp8r3jFK+o+vftbbbVVuXDhwnJUVBuprN5mRmozbdo0d+08WaiMqeWsWbOyPDvvvPPKygVejgvUhKwU+sAYlbIpt91222y7FStW1PzW9FEjs3IZuvRTB/S73/1u+QJg/dVUHIePdFSgmV+IcceNcc6hK4V5Iv16ZcNf6shVxf5xQxgVA4FAg1AIgUCgQSiEQCDQIBRCIBBoEAohEAg06FV12QPBFjNnziw++9nPDlzHZ0oVYCtxJAWx8MQAcB5eCnzD+GypPqwhhS69aZDkY9VpxAeOL1sHuGy44YZF5XobqMdH39BG4tAwyUnMVxfAlDMj06zJcl0cwgc+8AG3L2LleU7HRTAvkp50DUB85ZU7z0x8ASTMMG9dzVhA4tOmm25qVgQ+4YQT6jiKcZ0pSPZk5V5z6yNCq87oY72hn4xND2QKks3qHaJrBV/BY/4sjw6yR2Fa8kcEEuNCPIMH5P3GG29syQJJXdDonXXKGhx77LFmHgd0E/9ApW4NclSIwdAZsCNg+diTmyDYS37JRZcB7luRfPRLFh4VljUILiGy0GpHkM6yZcvMTDsRCk0TzCalNY1KZPzK51xX0O0KCPEEi0AlXfSTftlc1rwEZBdWfvdW5ht9MT9NP5uAjEOKulogNf1b3/pWnYJrgc3JmFSI1qD6s6Vc+yJXLhxFSNr3woULB64jR/CSP88V+Nhjj9Ub2DoAGMAbFGkaKcg6sLaWcmJjIg8pr5Ed/jR9KSQITK8RPKRUPjJlgee9ytnIFYFLBLPpfqdMmVIr7AkohPFGKsJQhFTXtpc0ZC8yS8ACWgIHY9HG1q9erqoytKCFrTRSfvGlmnIKav4TYZZmsfEcbz9o9nGDueXmAO0Inp4DvyLQZPH61a9+tdsnwsTbmnX+AEChQJOXejvOmIjcvKEDpafpGKbqMpub6EIvE5G3NH69rWxHqw10oDxSnqGYyDj0+CR0MA8tY/SXW6NhAC1W2P1Ew5rDhhAIBBqEQggEAg1CIQQCgQahEAKBQINQCIFAoMFYvQx4CciXt7wBWO5z7jWAlXcyij9Y42K5x1qtM/SopIsVWldZxq15+eWXm+7NFFieqV+g/efkv+Nzt+IluviC94bYiBS4nDgBGGt1CnzRnrtN5sHcvDGxiGPBt2pS4Arziqdg4b7qqqta/MGrgcvOKlJKvAP+eO+UZmRB05mLFxDgUsX671XKxjp/wAEHtArxwFMrxoLqyRyimroCoYHTqXPywD5gffShs/AE1/bXv/51sx3eMQ6Ytc6mFA/LZpttZq6FdUL6KBirQmBDExTD6bYpYDRBHeMoYDoKWCx83ZRb1xBmasHCv8ux52nVYtxwbGaURZfbDd+ydbIvJeqpRr127dqBfi2ht4BCTUHgEMev77LLLgPXUXC4JD3ghqWSsefDF3eepZhxCXtBSawvBVsoCJKCTcE6WO68v/iLv3BPK0aWpk+f3rrurVsK4heo5qxLrQuIp4DnqRuZftnk3tH08DWdO3wiOOrEE08sPFAY5pxzzmkFGCEH/ECgUCwQc+MFPElVJ04p1xW8+DGYaJzI2OMQxhm4MlEgiKOe2Msvu65yLPnwOuLMAkEvXvASwTCpBpcTk7vAuHpDIZxsbi8AyQPCNOwZE6OAzcSbif6Fgv/QikLV4LqnmKBz1LkJ4CkKyotDYI1RBn37BygEFE6u6jI/hJTlJ+4jBW8MvHV4v+ZW5SmBBDsxto5D4HrEIQQCgbEhFEIgEGjQ65NBKhCPEsZKmO0wr8cYVLw4bgu8lvGK7r16eoYi2liv9syN66mxUZ4bZr48y6uz/r6Tf6dGKPobplimVJZOITHyo1aCph2fILkEpYmUQ9NGNlkby/gGHdDvzYH7VoIS13Ofb/Af3npzEMOkdd0yyMo6aRmz1iVFjsf05xkku9aW6/Rt8Xqi6KUQ2LScg6ePqBKGaWbDZM6y68oFYKJk4aVn6OX6BXICk8VcUVxWOWviyLEA60VmTnyH6e++YcF4JAdpQcZ6L9/To0DmrOlh3lSCtuhkjFwiGd+eubLofGP3ibPHk6C9IYzDhrIy+5Ah8lssY7OUitf9wQ88CLkcAgzCtPXWkPlrhUK/5Ado4y2AF3z36x802uTkhHwZCxgZkXHvR4z7GCw9+xf2GDw0uj22oQl76coeqJhWzpw5s1UtttqUddXfwqi6vPvuu3dWLOY5q5Iw16sNNnLVZdpRwda6N2PGjLIyCLXmtmDBgrJarIFnK4E251VMsOryMKDiMlV6dX+bb755WQnMyFWX4RXVgosxV13OgYrMFiar6jLzp713n/bIcIrqh6CsrP/m87Nnz25V4q6USrlq1aosHVQar1yM5aigWnOuKnO18etK5JOAu8KGEJh0/KRULB4XJqsy9jAIhRAIBBqEQggEAg1CIQQCgQa9vAxEgWHppP5gCr57Nt5449oqm7pAKmNFHdF1yimndPZNBJf3HJZh7VohYssrRYWlujIGtegExM9bbh2syUcddVRNhwCLPaHHlOXKfdsxT9pb5wriYfFq/OVAPDuh0DvuuOPAdeL1cXlpKzfXcvkBeHzgo1dmi3ZW3gFYvHhxy7MkwDtBtSlqYqagxB18I5RYA88T3gdrPCz6eFE04D85HDlZYs2JAiSU14JVxxFPCJZ/q1+uay8Wa03VJUu2BMgN+R3aO0E7ZMHz9IiHwfNSEJr+0Y9+tNWecQhpJ2S6L3opBPHTW0wlKQYBTn32MAZ3ImGcOfAcrigORk0h9evoU8cCsLhsGsvdgnuUgq9WzDibwtrcMJPDQMvExcmza9asKSqLf6exB5cRB4Dq+HX68DZaDsyNnAXtrrzzzjuLm266aUBxAWI4jj76aJfXKEGSazxaWAMv5wReskmtGADanHTSSa3rKBD4tmjRInMs8gSs/lhny5XMtZ133rn+4fFAnUPo9Pz4yIpeR/iL2+5d73pX63k2r1Xw1KvBKMCNSSFZPT/WKBd/AS38gHqJZITAo2g0kFt+INa7QkAzIVBs3hSSO6B9x4BfrWEw7HMCqzqwAIVAQdH58+e37iGoVlCJJWgsDL90XqXiFAgV8+8bx6CB8Fg84Y0FhaDXAPD8ZNR/5K2EX3srxgF5sJQyGw/hJjFMgyQe5sE6abABdSYnYBPyBpqLk+DNgDHT051ToGStoB5+eXOJYSmYF2ts8V/g1VRkwxIrkSbQpUCmibPwFIYkxelcBtZgosFJYUMIBAINQiEEAoEGoRACgUCD3rkMWHKp2qKBfUF7AzAcrVixwqwAk0LyAPQ3c5mpksM3H9+a1vcrFnX6s+jECGZ9o3GikyTHCJgP34qeNyMF37ZUwtFGKAybeCAsHuT6xYvCHPQ371133VXzRM8NflCoBAu+BWwnWOCJhbeAwREbgaYTO4qVqyBg3Zm3trpjd+Eb2pojBjmet757se9885vfrA2SGngmcjYEvq2h1csFwA4Crek5CzkZw0DJeqb2BWhftWqVKVsCKbqi7TnIHXVDLBsJwIuXy3UAyLvmG/PtOgypE2UP5HIZKtdU6/nKcFSedtppnXkAfXIZ5s2bV1aeBpPOShDLJUuWjCWXofKclMOAOPTK2NQaj3wEHZ9Ov5XRMNvf+s5leN3rXldWm9S8Ry5GpSxNOivLd1m5a1ttqs1QzpkzpxwVlWuuPPfcc1v9Va61cu7cudm2559/flkpNHeOO+20UyvXARnz8h+22GKLFq8rhVVWysAdg7++eS333HNPdg0jlyEQCKwXhEIIBAINQiEEAoEGoRACgUCDUAiBQKDBS14hlEZZtVHuB9pYXzyLtbHxQvKlVxwCBEuykYbnOy07TtsB3Lf6lQoyVvsuvyv3R6FTiqymbUapXkN8O35nHZ+PX133K/+fO20Hfzc+cH2GAH52+tQZb4xBDIFX/FMKhnprwfw9XnM4CPEbVl1IfPrQqtuV67ICrTkyjoynQS4C8SuWLHSBLEFiFbxsQSmYqteCuVk5KFKQVz/v7QFNq36GeZFn4a07/OJsBm8NkYXJqqjUSyEQqMOkrBRbi1CEgmARLyW3IaYSNIJYrOfow7vuZYUB7lntvIq3ckqPbuOlqmqQcXbvvfe2ri9YsKA+EUorCuj3gn0AgS8XXnhhMWXKlIHrBK8wh1GrIz/xxBPFnDlz3LUQxWXd53ix0qlYTDsSu6x2nFR0zTXXtK4TXES2ppUxSH+kU3trngNZl8cff7yb6HPeeefViUWp3PAsSUWkeGvMmzevWLZs2UDqN897sqVp1c+QCs6JTwSBWUCGyJL0Dj1CwUzGkYegl0Jg46J99YQQUGtzoiTI+vIYIGDToaX1c1ynDzarBmPmtDSMs8b10laZF8orbUP/OrPMA7yxUmX5xaIf3S988Y4cEzqJcNR9WmMMA/ibWwvuo/Ct+4yJQrPeyuAzm1i343q5rh6GBgKPYrOyHeWcT90fOf9dv45dRwayFkSjpn3DE2TJ4qukK6fPM1foz8m0ZDvq9WXdWVfv1CfJpOy7xhNBGBUDgUCDUAiBQKBBKIRAINCgd7Yj1XN0xhzfRpaVlm9STsTxMuwEfDuRVaifyx0BDh3e9z3fuhhwrHH5BsSgpb83yeLE2JUaHaHLOnnIAsYqsg01yKLE6Ka9BXybegZO4I1L3T3G0nYVvtf5LveOwyP7MJftCI+lLqTGU0891WTwaUg5MY5aT4Gs8K1syQVzhx+W3Qk6sMTr/vgu1yd7aaxcubKWI++UrPvuu6/20qS1DlljjIZUodKAz/BDV+fCNpAr5cbc8cxowA/Wx1sD6Lj99tvrdbAgZeS6bCV90NuoiNFHb0QW0XMDMokuw5xXGiqHrsKlFp0Aobas0PTH82kb6LLO/LOA++0v//IvW0ZLDFAHHXRQbTlPaaDfnEKAHsvazDhY7616keISs8D66PmlwJBFAdZDDjmkde9973tfXc/P6pvNNXXq1GLatGkD11E+X/rSl+r0dw2RCas/7mFtP+OMM1r3umpzopBvueUWd80wBLKZU1lFFqjPeemll7aeZ+NSeDdVzvzIobC8FGuAR+eiiy5q7QkxvntrwP6iBqXnJWFMeD0Z6F1TkfP/+HVOwUStqrxSB48inV39Ul347rvvbl33vAxsltw5hQiPphN4xURZdPzAaRupyDsMELavfvWrLcsyLjtqAoxaM9IDNCFwmlfwGoHxzj5kztQgsHgCcIGyEffaa6/WPZQcG9yrqbjbbru12vFGwluX5c6jpiIKxqupSHFZi44u8OZHHQWvpuJOO+1U13JMrfzIEH+8eWnwa8wGHFYGBLyFMj8tC8PUVOQtxqupyJvmsG7wURE2hEAg0CAUQiAQaBAKIRAINAiFEAgEGoRCCAQCDXrHIWBtxkqsgdtQZ4HhXsP74J0nmD6HJ0E/J75v+tRx7FjVvWQX3E5Y4i068Yvj9tGeBk56wnOhk4bwqnTFDEAn7aimq6sCY9H2zkXsA/rDI6J5BS/wAngVfSWb01sLKgtb7jraETOA58biN3xZvXr1gFsVEH+Cpd1agxydyFHuVKQcmB906CMBBcgvvNPuXOZmndVILAFei/TYPPhBP7kTumjHvDW/iBMhxsCLI+A+nh4vjgIvErI4GZ6GXgoB3zgbRAddMAEI1ZsWH/WsWbPGuiEE0OGVd0cwSCO1gkOgxdrcCAlux7SNHEfmLVD6HEKO4LCoKdiA41zAXXfdtdhoo41M1xQC2Dc9ljnCUw36O/fcc912uCTJ6NSHpbKxcbtZawCvcf9ZiWYkmXmHtXbhyCOPLA488ED3/nXXXVe7wFFUAhQ57kgySzVuvPHG4uqrrx54Hn6g9IldsMAasD4f/vCHW4e9fv7zn68DoKwDcAEZrueff765DoCgJt3nuND7sFc2k/Yfc80SRojvilKcDPBGwdiWn9urk4AgssnSNpLt2FXPgXnLW44ek43W1X4U4Pfvc3hsXzA3nYKdgkAp+MZbQgp+zZi7tQa8HaAMrHuSKdgHuehBcMcdd9Trn47LWPxZc7ztttvqMyJ4exSgQPhRWbt2rTsOsrTlllu23iI455LAJmvegH1EvEru7InJQtgQAoFAg1AIgUCgQSiEQCDQIBRCIBBosN4UwmRVkh131eUXYyVgiyavtuEwfeXa9e33xYSuOeRqcP6kY70oBPHZTgaw6GOx9TBs2rIAS/mLaUPAOyu7EOt8bt4emJtXTxLQZ98ThD3Ftb7BHHLjIhOhFGxMqOqy5Ven4i1/KfBFk1ZL4YoceI7UUF1gRPz/lqCSKkoqL9WaNXDfUNjCojMXU2CVN6eS8jBuMFyLUi8iBfzS9COUuK5y7kPG5L4u2U0ADfESOsVXyolzzwIuOeIJdN0CAUfPU8+BfHyNr33ta8UWW2xh8o4NiFxYZeGhyVqDs846qzjggAMGjlkXwBur+Cz8+sAHPlDXGfBA/AJKz5IJgCtQB/aw5p4SOfPMM+u/1J1O/2vWrCne+ta3Fh68ILaDDz64OOyww9z7X/nKV+qYiDTuIQUBYg899NCLJzCJRWbz6l8amIpQaO0rjMz9MuWey7WXIiPWPam9b93zfl2ZAxs3bSMRksP8IrNZpHpQCja2p4RyfBFB1c/AY2veUlTD63OYNyb69njtAf5Y86Yvrz/89PDFKynuXWcdcjzzeJPSikKw1tiCt/GgP0eHx2sUYC54DJ7k6PfqJIwDvRQCgIGegOjr8u9hv/et9hL047XLva6O8iorwUPp/WHpH/VZ3caCKNdx8XrYOfR51e9aIw3ZhN7G8CoGDWMHSf9r0anvdyk761puD3SNn4sktWRwmH7HgfAyBAKBBqEQAoFAg96fDHxX6bhv61WsGaj6fs7Fwgt4TdTPySuUZRnmmCwyw7zvLb5DrXFJrLFsAoxFf+mpOWI/8AqzajBXbUDke9N6TeRbMccX6CGZxTpaDuMh50hqMGcvDt5LmEnB3C2acoY36IRG3U7aWOP2OY6MdSA/Iscz6deTCfJbWOO0yKlkqY5KS44O6nn28djQLwlO3hoyf+TmRWNUhBAI1kkkEGkdJMrCkByiy1hrsECkK+uzDukXobKssiSXkNFolR3H+EJCipVYRWqstblRFMccc8yA8hHXHxu66yxFMQBai6Wt6fIt/Kd/+qduf3LkmM78IzXYOpy0Ky0XHuaUAoqLoqJY4jVyZb9Zcwrk7rHHHgPX8XYg4FbmIinIwyjYFPAL+nLVjuEXSsHbMHhSKFSqZWYYZZkCxZJbO1Kc+yS0oVg5+9EzYnN/stymLysn00IRCAReSlgeNoRAINAgFEIgEGgQCiEQCDQIhRAIBBqEQggEAg1CIQQCgQahEAKBQINQCIFAoEEohEAg0CAUQiAQaBAKIRAINAiFEAgEGpDtuLwIBAKBonjw/wEFs0lF3lEtSgAAAABJRU5ErkJggg==`;
const iQ = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<mask id="mask0_18595_5153" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
<path d="M9 3H5C3.89543 3 3 3.89543 3 5V9M15 3H19C20.1046 3 21 3.89543 21 5V9M15 21H19C20.1046 21 21 20.1046 21 19V15M3 15V19C3 20.1046 3.89543 21 5 21H9M17 10.5V7H13.5M7 13.5H10.5V17M7 17H8M7 7H10.5V10.5H7V7ZM17 17V13.5H13.5V17H17Z" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="black"/>
</mask>
<g mask="url(#mask0_18595_5153)">
<rect width="24" height="24" fill="#091620" fill-opacity="0.8"/>
</g>
</svg>
`;
const eQ = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M22.4394 4.62225L19.2706 19.566C19.0314 20.6205 18.4081 20.883 17.5224 20.3865L12.6939 16.8285L10.3644 19.0695C10.1064 19.3275 9.89114 19.5428 9.39389 19.5428L9.74114 14.6258L18.6894 6.54C19.0786 6.1935 18.6046 6.00075 18.0849 6.348L7.02239 13.314L2.25989 11.823C1.22414 11.4998 1.20539 10.7873 2.47589 10.29L21.1036 3.11325C21.9661 2.79 22.7206 3.3045 22.4394 4.62225Z" fill="#39444C"/>
</svg>
`;
const tQ = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M23.4493 6.45232C23.6161 5.95141 23.4493 5.58333 22.6553 5.58333H20.0297C19.3621 5.58333 19.0543 5.90129 18.8874 6.25191C18.8874 6.25191 17.5521 9.18222 15.6606 11.0856C15.0487 11.6366 14.7705 11.812 14.4367 11.812C14.2698 11.812 14.0194 11.6366 14.0194 11.1358V6.45232C14.0194 5.85122 13.8345 5.58333 13.2781 5.58333H9.15213C8.73494 5.58333 8.48403 5.86231 8.48403 6.12671C8.48403 6.69654 9.42974 6.82795 9.52722 8.43087V11.9122C9.52722 12.6754 9.37413 12.8138 9.04032 12.8138C8.15023 12.8138 5.98507 9.87041 4.70093 6.50239C4.44927 5.84776 4.19686 5.58333 3.52583 5.58333H0.900218C0.150044 5.58333 0 5.90129 0 6.25191C0 6.87806 0.890141 9.98369 4.14464 14.0911C6.31429 16.8961 9.37118 18.4167 12.1528 18.4167C13.8218 18.4167 14.0283 18.079 14.0283 17.4972V15.3772C14.0283 14.7018 14.1864 14.5669 14.7149 14.5669C15.1043 14.5669 15.7719 14.7423 17.3296 16.0947C19.1099 17.6976 19.4034 18.4167 20.4047 18.4167H23.0304C23.7805 18.4167 24.1556 18.079 23.9392 17.4125C23.7024 16.7482 22.8525 15.7845 21.7247 14.6421C21.1127 13.9909 20.1947 13.2897 19.9165 12.9389C19.5271 12.4882 19.6384 12.2878 19.9165 11.8872C19.9165 11.8872 23.1155 7.82978 23.4493 6.45232Z" fill-rule="evenodd" clip-rule="evenodd" fill="#39444C"/>
</svg>
`;
const nQ = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M12 3.42871C12.0207 3.42871 19.5073 3.42953 21.376 3.93652C22.4091 4.21636 23.2214 5.03765 23.498 6.08301C23.9979 7.97611 24 11.9287 24 11.9287C24 11.9557 23.9981 15.8867 23.498 17.7734C23.2215 18.8189 22.4092 19.6411 21.376 19.9209C19.5071 20.4279 12.0207 20.4287 12 20.4287C12 20.4287 4.49561 20.4286 2.62402 19.9209C1.59078 19.6411 0.778542 18.8189 0.501953 17.7734C0.00195665 15.8867 5.88347e-06 11.9557 0 11.9287C0 11.9287 0.000142574 7.97611 0.501953 6.08301C0.778626 5.03766 1.59088 4.21636 2.62402 3.93652C4.49547 3.42885 12 3.42871 12 3.42871ZM9.59766 15.5713L15.833 11.9287L9.59766 8.28613V15.5713Z" fill="#39444C"/>
</svg>
`;
const rQ = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M19.5888 6.686C18.5902 6.47238 17.6858 5.94535 17.0077 5.18175C16.3295 4.41816 15.913 3.45791 15.8188 2.441V2H12.3738V15.672C12.3717 16.2773 12.18 16.8667 11.8256 17.3574C11.4712 17.848 10.972 18.2154 10.3981 18.4077C9.82418 18.6 9.20443 18.6077 8.62593 18.4297C8.04743 18.2516 7.53927 17.8968 7.17284 17.415C6.80072 16.9252 6.5943 16.3296 6.5835 15.7145C6.57271 15.0995 6.7581 14.497 7.11281 13.9944C7.46751 13.4918 7.97307 13.1153 8.55619 12.9194C9.13931 12.7235 9.76966 12.7185 10.3558 12.905V9.405C9.04869 9.2243 7.71775 9.45669 6.54919 10.0697C5.38062 10.6826 4.43288 11.6455 3.83852 12.8237C3.24416 14.0018 3.03291 15.3363 3.23432 16.6404C3.43573 17.9445 4.03973 19.1531 4.96184 20.097C5.8412 20.9968 6.96872 21.6141 8.20049 21.8701C9.43226 22.1262 10.7124 22.0094 11.8775 21.5346C13.0426 21.0599 14.0398 20.2487 14.7418 19.2047C15.4438 18.1606 15.8188 16.9311 15.8188 15.673V8.687C17.2111 9.68234 18.8804 10.216 20.5918 10.213V6.79C20.2548 6.79042 19.9186 6.75556 19.5888 6.686Z" fill="#39444C"/>
</svg>
`;
const aQ = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<mask id="mask0_18595_5210" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
<path d="M15.2823 3.5315C16.1303 2.5955 16.6048 1.3105 16.5298 0C15.3568 0 13.9968 0.686 13.1358 1.697C12.4618 2.533 11.7383 3.8435 12.0003 5.1535C13.2108 5.3035 14.5213 4.5425 15.2823 3.5315Z" fill="black"/>
<path d="M20.5818 7.68472C20.3456 7.82564 18.1158 9.15582 18.1158 11.9925C18.1213 12.1685 18.1393 12.3355 18.1598 12.5C18.5293 15.4535 21.1248 16.5095 21.1718 16.5095C21.163 16.5207 21.1435 16.5784 21.111 16.6747C20.9605 17.1205 20.5308 18.3935 19.5873 19.7165C18.6768 21.1025 17.6658 22.5 16.1308 22.5C15.4269 22.5 14.9406 22.2853 14.4369 22.0628C13.8957 21.8238 13.3344 21.576 12.4618 21.576C11.4967 21.576 10.9009 21.8388 10.3447 22.0841C9.85808 22.2988 9.40184 22.5 8.75526 22.5C7.22026 22.5 6.13476 21.0275 5.17426 19.6545C3.95276 17.895 2.91726 15.1555 2.83876 12.5C2.83804 12.4729 2.83594 12.4456 2.83384 12.4182C2.83156 12.3886 2.82928 12.3589 2.82876 12.3295C2.80326 10.8945 3.07826 9.484 3.77676 8.286C4.76226 6.6135 6.52226 5.478 8.44376 5.4405C9.2843 5.41224 10.072 5.74567 10.7605 6.03707C11.2781 6.25616 11.7396 6.4515 12.1253 6.4515C12.476 6.4515 12.9512 6.28369 13.5142 6.0848C14.3332 5.79552 15.3384 5.4405 16.4178 5.4405C17.2038 5.441 19.3008 5.678 20.5988 7.6745C20.5955 7.67656 20.5898 7.67996 20.5818 7.68472Z" fill="black"/>
</mask>
<g mask="url(#mask0_18595_5210)">
<rect width="24" height="24" fill="#091620" fill-opacity="0.8"/>
</g>
</svg>
`;
const sQ = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<mask id="mask0_18595_5282" style="mask-type:alpha" maskUnits="userSpaceOnUse" x="0" y="0" width="24" height="24">
<path d="M14.437 2.00007C13.6511 1.99236 12.9678 2.62442 12.9678 3.45006V5.21394L9.27768 4.29618C9.16288 4.26758 9.04842 4.25319 8.93601 4.25216C8.15016 4.24445 7.4668 4.87651 7.4668 5.70216V7.45921L3.81088 6.54827C2.89177 6.31968 2 7.01227 2 7.95391V17.7456C2 18.5781 2.56718 19.3014 3.37695 19.5027L9.2196 20.9561C10.1387 21.1847 11.0305 20.4921 11.0305 19.5504V9.75872C11.0305 9.16167 10.7377 8.62261 10.2754 8.29167C10.268 8.26755 10.2697 8.24084 10.2847 8.219C10.3103 8.18181 10.3565 8.16407 10.3995 8.17704C11.1683 8.40904 11.8995 9.19374 11.9746 10.1831L12.2282 17.6549C12.2347 17.9053 12.4021 18.1189 12.6382 18.1973L14.6882 18.7057C15.6073 18.9343 16.4991 18.2417 16.4991 17.3C16.5233 14.0691 16.5163 10.7836 16.5171 7.54245C16.5171 7.10234 16.3682 6.76457 16.2007 6.51893C16.1736 6.47799 16.1451 6.43773 16.1146 6.39884C16.0781 6.35244 16.0381 6.30842 15.9971 6.26544C15.9359 6.20129 15.8707 6.14022 15.8003 6.08564L15.799 6.08431C15.77 6.05524 15.7617 6.00993 15.7856 5.97581C15.8112 5.93862 15.8574 5.92088 15.9004 5.93385C16.6692 6.16585 17.4038 6.95055 17.4755 7.93996L17.7291 15.4117C17.7355 15.6601 17.9013 15.8723 18.1357 15.9473L20.1891 16.4591C21.1082 16.6877 22 15.9951 22 15.0534V5.26173C22 4.42927 21.4328 3.70598 20.623 3.50468L14.7804 2.05128C14.6656 2.02269 14.5511 2.00829 14.4387 2.00727L14.437 2.00007Z" fill="black"/>
</mask>
<g mask="url(#mask0_18595_5282)">
<rect width="24" height="24" fill="#091620" fill-opacity="0.8"/>
</g>
</svg>
`;
const cQ = `<svg width="44" height="40" viewBox="0 0 44 40" fill="none" xmlns="http://www.w3.org/2000/svg">
<g opacity="0.5">
<path d="M33.6782 22.0407C32.7811 22.0407 30.9435 22.0842 30.9435 19.6445C30.9435 17.2048 35.9853 16.6383 35.9853 16.6383L36.0282 21.3C36.0282 21.3 34.5751 22.0407 33.6782 22.0407ZM40.2612 20.73C40.1349 20.3228 40.2612 15.378 40.2612 13.6939C40.2612 11.2106 37.101 9.5805 34.1005 9.5805C31.1003 9.5805 28.6995 11.1143 28.6995 11.1143V13.6939C28.6995 13.6939 31.6717 11.49 33.1004 11.49C34.5291 11.49 36.0827 11.5878 36.0827 13.6939C36.0827 15.7996 31.9319 15.4726 30.9864 15.5923C29.8079 15.7419 29.0217 16.3328 28.5936 16.6818C27.3117 17.7274 25.1326 23.8307 30.9683 23.8307C33.9343 23.8307 34.6182 23.0863 36.0827 22.0679C37.0158 23.0189 37.5664 23.8307 40.2612 23.8307C41.3689 23.8307 42.2665 23.1386 42.4945 22.6969C43.3345 21.1692 40.8991 22.7817 40.2612 20.73Z" fill="#75828B"/>
<path d="M27.7812 11.0609C27.7812 11.0609 25.9438 9.5795 22.7394 9.5795C20.5603 9.5795 16.3302 9.88451 16.3302 14.5901C16.3302 17.7269 19.6238 18.6708 21.5003 19.3388C23.3375 19.9927 25.2604 20.254 25.3458 22.7812C25.4242 25.0888 23.722 25.7871 21.3295 25.7871C17.2276 25.7871 16.416 21.2559 16.416 21.2559L15.1338 24.6111C15.1338 24.6111 16.7579 27.4867 21.9703 27.4867C26.2429 27.4867 28.6788 25.2203 28.6788 20.9074C28.6788 16.5942 25.7737 16.3328 23.7653 15.5048C21.7566 14.6772 20.8597 14.3724 20.8597 13.0653C20.8597 11.7578 21.7575 11.328 23.2524 11.2788C25.9015 11.1915 27.7812 13.8061 27.7812 13.8061V11.0609Z" fill="#75828B"/>
<path d="M7.99178 22.0443C7.6016 22.0443 6.55104 21.8912 6.55104 21.3708C6.55104 20.8506 6.55104 12.5256 6.55104 12.1889C6.55104 11.8523 7.36145 11.5155 8.2019 11.5155C9.85286 11.5155 12.6739 13.8112 12.6739 16.6577C12.6739 20.2995 10.7233 22.0443 7.99178 22.0443ZM10.3931 10.1689C7.96223 10.1689 1.95896 10.1689 0.878352 10.1689C2.13903 10.7504 2.13903 11.5155 2.13903 12.3115C2.13903 12.6175 2.13903 21.983 2.13903 22.381C2.13903 22.7789 1.4487 23.3604 0.818359 23.7278C2.10909 23.7278 9.52277 23.7889 10.3931 23.7889C14.1149 23.7889 17.0564 20.2695 17.0564 16.6882C17.0564 13.1074 15.4655 10.1689 10.3931 10.1689Z" fill="#75828B"/>
<path d="M1.10986 9.27366L12.6548 1.90735e-06H28.6913L40.2735 9.31189L36.7468 9.27416L27.1324 1.55215L17.1465 9.27416L1.10986 9.27366Z" fill="#75828B"/>
<path d="M2.52896 31.8416C2.52896 31.0216 2.31943 30.5196 1.90034 30.3351C1.77903 30.2816 1.57785 30.2557 1.29681 30.2574V32.9917C1.29681 33.1019 1.29767 33.1647 1.29928 33.1801C1.30936 33.256 1.33807 33.3069 1.38513 33.3327C1.43229 33.3585 1.49799 33.3715 1.58213 33.3715C1.86317 33.3715 2.07784 33.2732 2.22606 33.0769C2.428 32.8098 2.52896 32.398 2.52896 31.8416ZM3.43408 31.823C3.43408 32.3139 3.29583 32.7122 3.01917 33.0172C2.78625 33.2756 2.4495 33.4482 2.00873 33.5342C1.903 33.5548 1.74214 33.5653 1.52603 33.5653H0V33.4684H0.112853C0.290072 33.4684 0.404635 33.4089 0.45664 33.2902C0.471662 33.2558 0.479173 33.1473 0.479173 32.9644V30.6605C0.479173 30.5176 0.4767 30.4321 0.471662 30.4046C0.45645 30.3168 0.413098 30.2506 0.34122 30.2059C0.284272 30.1728 0.208212 30.1567 0.112853 30.1567H0V30.0597H1.52603C1.93324 30.0597 2.26086 30.1168 2.50891 30.2304C2.8139 30.3699 3.04694 30.5853 3.2078 30.8766C3.35858 31.1507 3.43408 31.4661 3.43408 31.823Z" fill="#75828B"/>
<path d="M5.53809 33.5653H3.7583V33.4684H3.87126C4.04677 33.4684 4.15972 33.4089 4.21001 33.2902C4.22836 33.2454 4.23758 33.1369 4.23758 32.9644V30.6605C4.23758 30.5176 4.235 30.4321 4.23006 30.4046C4.21485 30.3168 4.1715 30.2506 4.09953 30.2059C4.04268 30.1728 3.96662 30.1567 3.87126 30.1567H3.7583V30.0597H5.53809V30.1567H5.42486C5.24879 30.1567 5.13479 30.216 5.08288 30.3349C5.06435 30.3779 5.05523 30.4865 5.05523 30.6605V32.9644C5.05523 33.1058 5.05768 33.1909 5.06263 33.2205C5.07957 33.3082 5.12471 33.3737 5.19858 33.4168C5.25393 33.4511 5.32931 33.4684 5.42486 33.4684H5.53809V33.5653Z" fill="#75828B"/>
<path d="M8.06952 31.0311C8.06952 30.5077 7.81207 30.2458 7.29752 30.2458H7.02753V31.7853H7.17127C7.36978 31.7853 7.51951 31.7717 7.6204 31.7438C7.7768 31.7007 7.89372 31.6126 7.97112 31.4795C8.03672 31.3657 8.06952 31.2159 8.06952 31.0311ZM9.42718 33.5653H8.35096L7.25142 31.9677H7.02753V32.9493C7.02753 33.0939 7.03084 33.1833 7.0375 33.2178C7.05595 33.3158 7.10358 33.3849 7.18059 33.4245C7.23735 33.4538 7.34354 33.4684 7.49909 33.4684V33.5653H5.75732V33.4684C5.99806 33.4684 6.14446 33.4141 6.19628 33.3057C6.21796 33.2573 6.22889 33.1384 6.22889 32.9493V30.6759C6.22889 30.5312 6.22556 30.4416 6.21891 30.4073C6.20037 30.3091 6.15283 30.2404 6.07582 30.2006C6.01897 30.1713 5.91278 30.1567 5.75732 30.1567V30.0597H7.34106C7.68305 30.0597 7.93111 30.0753 8.08522 30.1063C8.36188 30.1649 8.57122 30.2862 8.71375 30.4709C8.8344 30.6295 8.89476 30.8146 8.89476 31.0268C8.89476 31.4853 8.64207 31.7793 8.13675 31.9086L8.9578 33.0939C9.06543 33.249 9.14197 33.3446 9.18751 33.3806C9.25471 33.434 9.33459 33.4633 9.42718 33.4684V33.5653Z" fill="#75828B"/>
<path d="M12.592 32.4524L12.4399 33.5653H9.48877V33.4684H9.6017C9.77731 33.4684 9.89027 33.4089 9.94035 33.2902C9.95871 33.2454 9.96793 33.1369 9.96793 32.9644V30.6605C9.96793 30.4987 9.96365 30.4011 9.9554 30.3684C9.94035 30.3101 9.90947 30.2634 9.86269 30.2291C9.79727 30.1806 9.71028 30.1567 9.6017 30.1567H9.48877V30.0597H12.3448V31.0951H12.2497C12.2077 30.8737 12.1504 30.7086 12.0781 30.5997C11.9888 30.4632 11.8526 30.3647 11.6691 30.3044C11.5732 30.273 11.3964 30.2574 11.139 30.2574H10.7856V31.6923H10.854C11.0822 31.6923 11.2495 31.6083 11.356 31.4408C11.4371 31.3145 11.4904 31.1216 11.5157 30.8625H11.6146V32.6966H11.5157C11.4751 32.2986 11.3569 32.0486 11.1609 31.9471C11.0746 31.9039 10.9496 31.8824 10.7856 31.8824V32.8699C10.7856 33.0234 10.7864 33.1069 10.788 33.1205C10.7998 33.2205 10.8368 33.2905 10.899 33.33C10.9427 33.3575 11.0133 33.3715 11.1107 33.3715H11.3149C11.9364 33.3715 12.3305 33.0651 12.4969 32.4524H12.592Z" fill="#75828B"/>
<path d="M16.2632 31.196H16.1643C16.0972 30.9055 15.9706 30.6725 15.7843 30.4963C15.5862 30.3059 15.3471 30.2111 15.067 30.2111C14.854 30.2111 14.6585 30.2734 14.4805 30.3985C14.3028 30.5233 14.1728 30.6886 14.0905 30.8939C13.9847 31.154 13.9319 31.4438 13.9319 31.7628C13.9319 32.4679 14.0915 32.9481 14.4105 33.2033C14.5749 33.336 14.7883 33.4026 15.0502 33.4026C15.4615 33.4026 15.8467 33.1866 16.2061 32.755V33.0573C15.842 33.4479 15.4007 33.643 14.882 33.643C14.5331 33.643 14.2218 33.574 13.9481 33.4365C13.6477 33.2866 13.4179 33.0655 13.2583 32.7731C13.1042 32.4924 13.0269 32.1938 13.0269 31.8769C13.0269 31.5399 13.1124 31.2222 13.2836 30.9246C13.4546 30.6266 13.6843 30.3953 13.9728 30.2303C14.2614 30.065 14.5683 29.9823 14.8936 29.9823C15.1335 29.9823 15.3869 30.0354 15.6536 30.1416C15.8078 30.2034 15.906 30.2342 15.948 30.2342C16.0705 30.2342 16.1424 30.1501 16.1643 29.9823H16.2632V31.196Z" fill="#75828B"/>
<path d="M19.8004 31.0098H19.7091C19.6637 30.8241 19.616 30.6863 19.5656 30.5957C19.4949 30.4677 19.3932 30.3701 19.2606 30.3044C19.1983 30.2733 19.0866 30.2574 18.9255 30.2574H18.6709V32.9636C18.6709 33.1054 18.6734 33.1905 18.6786 33.22C18.6953 33.3079 18.7406 33.3737 18.8147 33.4168C18.8701 33.4511 18.9467 33.4684 19.0442 33.4684H19.1577V33.5653H17.3703V33.4684H17.4835C17.6595 33.4684 17.7736 33.4089 17.8257 33.2898C17.844 33.2466 17.8533 33.1379 17.8533 32.9636V30.2574H17.6071C17.3774 30.2574 17.2106 30.3078 17.1067 30.4084C16.961 30.549 16.8688 30.7494 16.8303 31.0098H16.7314V30.0597H19.8004V31.0098Z" fill="#75828B"/>
<path d="M23.787 32.5749C23.787 32.8937 23.6655 33.1553 23.4226 33.36C23.1966 33.5514 22.9251 33.6467 22.6084 33.6467C22.4141 33.6467 22.1928 33.5928 21.9449 33.4856C21.8646 33.4509 21.7983 33.4335 21.7464 33.4335C21.6359 33.4335 21.5504 33.5032 21.4901 33.6429H21.395V32.3206H21.4901C21.552 32.6338 21.6725 32.8947 21.8515 33.1029C22.0572 33.3441 22.3048 33.4645 22.5943 33.4645C22.7565 33.4645 22.8961 33.4195 23.0133 33.3303C23.1438 33.232 23.2089 33.1021 23.2089 32.9405C23.2089 32.7719 23.1226 32.6179 22.9499 32.4782C22.8626 32.4095 22.7084 32.3194 22.4869 32.2072C22.2337 32.0798 22.05 31.9759 21.9359 31.895C21.7381 31.7572 21.5946 31.6051 21.5057 31.4381C21.432 31.302 21.395 31.1524 21.395 30.9889C21.395 30.6947 21.5001 30.451 21.7102 30.2584C21.9136 30.0743 22.1607 29.9822 22.4515 29.9822C22.5624 29.9822 22.6701 29.9959 22.7742 30.0237C22.813 30.0339 22.9062 30.0718 23.0542 30.1373C23.1818 30.1941 23.2643 30.2224 23.3011 30.2224C23.3836 30.2224 23.4416 30.1423 23.4751 29.9822H23.5512L23.579 31.1494H23.4751C23.4316 30.8879 23.3242 30.6639 23.153 30.4781C22.9653 30.2765 22.7471 30.1761 22.4988 30.1761C22.3528 30.1761 22.227 30.2148 22.1213 30.2922C22.0022 30.3801 21.9426 30.4962 21.9426 30.6408C21.9426 30.7993 22.0381 30.9482 22.2292 31.0876C22.3062 31.1445 22.4879 31.2452 22.7745 31.3899C23.096 31.5515 23.3264 31.7004 23.4653 31.8364C23.6797 32.0429 23.787 32.2893 23.787 32.5749Z" fill="#75828B"/>
<path d="M27.2023 32.4524L27.0502 33.5653H24.0991V33.4684H24.2121C24.3878 33.4684 24.5007 33.4089 24.5508 33.2902C24.5693 33.2454 24.5783 33.1369 24.5783 32.9644V30.6605C24.5783 30.4987 24.5742 30.4011 24.5659 30.3684C24.5508 30.3101 24.5199 30.2634 24.4729 30.2291C24.408 30.1806 24.3209 30.1567 24.2121 30.1567H24.0991V30.0597H26.9553V31.0951H26.8601C26.818 30.8737 26.761 30.7086 26.6885 30.5997C26.5994 30.4632 26.4629 30.3647 26.2796 30.3044C26.1837 30.273 26.0068 30.2574 25.7493 30.2574H25.3959V31.6923H25.4645C25.6926 31.6923 25.86 31.6083 25.9664 31.4408C26.0477 31.3145 26.101 31.1216 26.126 30.8625H26.2251V32.6966H26.126C26.0856 32.2986 25.9674 32.0486 25.7712 31.9471C25.685 31.9039 25.5599 31.8824 25.3959 31.8824V32.8699C25.3959 33.0234 25.3969 33.1069 25.3986 33.1205C25.4102 33.2205 25.4472 33.2905 25.5095 33.33C25.5531 33.3575 25.6237 33.3715 25.721 33.3715H25.9252C26.5471 33.3715 26.9409 33.0651 27.1074 32.4524H27.2023Z" fill="#75828B"/>
<path d="M30.6873 32.336L30.5541 33.5653H27.5308V33.4684H27.6437C27.8192 33.4684 27.9321 33.4089 27.9822 33.2902C28.0007 33.2454 28.01 33.1369 28.01 32.9644V30.6605C28.01 30.5176 28.0076 30.4321 28.0025 30.4046C27.9874 30.3168 27.9438 30.2506 27.872 30.2059C27.815 30.1728 27.7389 30.1567 27.6437 30.1567H27.5308V30.0597H29.3447V30.1567H29.1965C29.021 30.1567 28.9071 30.216 28.8553 30.3351C28.8368 30.3781 28.8275 30.4868 28.8275 30.661V32.8957C28.8275 33.0369 28.8302 33.1233 28.8351 33.1543C28.8536 33.2541 28.9006 33.3188 28.976 33.3481C29.0145 33.3637 29.116 33.3715 29.2802 33.3715H29.5645C29.905 33.3715 30.1606 33.235 30.3319 32.9624C30.4188 32.8209 30.5021 32.612 30.5807 32.336H30.6873Z" fill="#75828B"/>
<path d="M34.1265 32.336L33.9936 33.5653H30.9702V33.4684H31.0829C31.2586 33.4684 31.3716 33.4089 31.4217 33.2902C31.4402 33.2454 31.4492 33.1369 31.4492 32.9644V30.6605C31.4492 30.5176 31.447 30.4321 31.4419 30.4046C31.4268 30.3168 31.3832 30.2506 31.3114 30.2059C31.2545 30.1728 31.1783 30.1567 31.0829 30.1567H30.9702V30.0597H32.7842V30.1567H32.636C32.4605 30.1567 32.3466 30.216 32.2947 30.3351C32.2762 30.3781 32.267 30.4868 32.267 30.661V32.8957C32.267 33.0369 32.2694 33.1233 32.2745 33.1543C32.293 33.2541 32.34 33.3188 32.4155 33.3481C32.4539 33.3637 32.5554 33.3715 32.7197 33.3715H33.004C33.3445 33.3715 33.6 33.235 33.7711 32.9624C33.8583 32.8209 33.9415 32.612 34.0201 32.336H34.1265Z" fill="#75828B"/>
<path d="M36.1967 33.5653H34.417V33.4684H34.5299C34.7054 33.4684 34.8183 33.4089 34.8685 33.2902C34.887 33.2454 34.896 33.1369 34.896 32.9644V30.6605C34.896 30.5176 34.8938 30.4321 34.8887 30.4046C34.8736 30.3168 34.83 30.2506 34.7582 30.2059C34.7013 30.1728 34.6251 30.1567 34.5299 30.1567H34.417V30.0597H36.1967V30.1567H36.0835C35.9075 30.1567 35.7934 30.216 35.7415 30.3349C35.723 30.3779 35.7138 30.4865 35.7138 30.6605V32.9644C35.7138 33.1058 35.7165 33.1909 35.7213 33.2205C35.7381 33.3082 35.7834 33.3737 35.8574 33.4168C35.9124 33.4511 35.9881 33.4684 36.0835 33.4684H36.1967V33.5653Z" fill="#75828B"/>
<path d="M39.9188 30.1568C39.8022 30.1722 39.7221 30.1886 39.6788 30.2059C39.6022 30.2384 39.5481 30.2952 39.5165 30.3764C39.488 30.4452 39.4739 30.5623 39.4739 30.7276V33.643H39.3826L37.078 30.7268V32.9541C37.078 33.2971 37.2262 33.4685 37.5222 33.4685H37.603V33.5653H36.3936V33.4685C36.5776 33.4668 36.7073 33.4276 36.7825 33.3509C36.8577 33.2742 36.8954 33.142 36.8954 32.9543V30.4821L36.8229 30.3891C36.7523 30.2997 36.6912 30.2405 36.6396 30.2111C36.5807 30.1784 36.4987 30.16 36.3936 30.1568V30.0597H37.603L39.2875 32.2348V30.7281C39.2875 30.5176 39.258 30.3757 39.1991 30.3014C39.1185 30.2015 38.9832 30.1533 38.7931 30.1568V30.0597H39.9188V30.1568Z" fill="#75828B"/>
<path d="M44.0001 32.1926C43.8962 32.1995 43.8225 32.2114 43.7791 32.2286C43.7071 32.2543 43.6553 32.3043 43.6234 32.3781C43.608 32.4127 43.6007 32.4926 43.6007 32.6179V33.3449C43.1609 33.5462 42.6888 33.6467 42.1852 33.6467C41.6342 33.6467 41.1763 33.4821 40.812 33.1532C40.4377 32.8175 40.2505 32.3859 40.2505 31.859C40.2505 31.313 40.4357 30.8618 40.8069 30.5054C41.1693 30.154 41.6183 29.9782 42.1538 29.9782C42.3198 29.9782 42.4724 29.9922 42.6121 30.0197C42.6639 30.0299 42.7815 30.0695 42.9645 30.1386C43.1339 30.2023 43.2337 30.2342 43.2639 30.2342C43.3681 30.2342 43.4486 30.15 43.5058 29.9822H43.6007V31.2191H43.5058C43.4046 30.9127 43.251 30.6674 43.0441 30.4838C42.8187 30.2813 42.5573 30.18 42.2594 30.18C41.7432 30.18 41.4102 30.4595 41.2608 31.0182C41.1905 31.2821 41.1554 31.5529 41.1554 31.8307C41.1554 32.5673 41.3197 33.0482 41.6483 33.2741C41.8201 33.3935 42.025 33.4528 42.2623 33.4528C42.4225 33.4528 42.596 33.4176 42.7832 33.3468V32.6187C42.7832 32.5051 42.7788 32.4318 42.7705 32.3993C42.7537 32.3337 42.7109 32.2811 42.642 32.2416C42.5831 32.2087 42.5126 32.1926 42.4303 32.1926H42.3419V32.0955H44.0001V32.1926Z" fill="#75828B"/>
<path d="M5.99838 38.7319L5.48975 37.5247L4.96597 38.7319H5.99838ZM7.60322 39.9185H5.95275V39.8214H6.02073C6.24416 39.8214 6.35585 39.7632 6.35585 39.6462C6.35585 39.6187 6.35074 39.5869 6.34064 39.5506C6.3338 39.5269 6.30851 39.4623 6.26458 39.3576L6.08203 38.9218H4.8765L4.73361 39.262C4.68683 39.3737 4.66354 39.4673 4.66354 39.543C4.66354 39.6413 4.70224 39.7132 4.77973 39.7597C4.82537 39.7872 4.93735 39.8078 5.1161 39.8214V39.9185H3.979V39.8214C4.12827 39.7991 4.25396 39.7148 4.35626 39.5686C4.40657 39.4978 4.47871 39.3541 4.57275 39.137L5.79274 36.3431H5.84057L7.07185 39.2146C7.18775 39.4852 7.28426 39.6561 7.36146 39.7284C7.41851 39.782 7.49912 39.8128 7.60322 39.8214V39.9185Z" fill="#75828B"/>
<path d="M10.3232 38.9283C10.3232 39.2467 10.2018 39.5083 9.9589 39.7133C9.73262 39.9044 9.4612 40 9.14459 40C8.95015 40 8.7291 39.9461 8.48116 39.8389C8.40063 39.8041 8.33457 39.7868 8.28266 39.7868C8.17199 39.7868 8.0866 39.8565 8.02624 39.996H7.93115V38.6736H8.02624C8.08814 38.9872 8.20859 39.2479 8.38751 39.4562C8.59334 39.6972 8.84101 39.8178 9.13033 39.8178C9.29262 39.8178 9.43238 39.7731 9.5495 39.6835C9.67995 39.5855 9.74518 39.4557 9.74518 39.2936C9.74518 39.1251 9.65885 38.9708 9.48609 38.8316C9.39891 38.7627 9.24451 38.6722 9.02309 38.5605C8.7698 38.4332 8.58621 38.3292 8.47213 38.248C8.27419 38.1106 8.1308 37.9582 8.04192 37.7914C7.96805 37.6554 7.93115 37.5054 7.93115 37.3422C7.93115 37.0478 8.03622 36.8043 8.24634 36.6117C8.44979 36.4274 8.69688 36.3353 8.98771 36.3353C9.09857 36.3353 9.2061 36.3491 9.31049 36.3765C9.34899 36.3869 9.44236 36.4251 9.59029 36.4904C9.71807 36.5472 9.8005 36.5758 9.8374 36.5758C9.91972 36.5758 9.97772 36.4956 10.0114 36.3353H10.0874L10.1152 37.5025H10.0114C9.96784 37.2408 9.8605 37.017 9.68937 36.8311C9.50131 36.6301 9.2833 36.5294 9.03497 36.5294C8.88904 36.5294 8.76306 36.568 8.65752 36.6455C8.53841 36.7333 8.47878 36.8495 8.47878 36.9942C8.47878 37.1523 8.57433 37.3015 8.76525 37.4407C8.84226 37.4978 9.02404 37.5983 9.31059 37.7429C9.63223 37.905 9.86259 38.0537 10.0017 38.1897C10.2161 38.3965 10.3232 38.6424 10.3232 38.9283Z" fill="#75828B"/>
<path d="M13.1909 38.9283C13.1909 39.2467 13.0693 39.5083 12.8264 39.7133C12.6004 39.9044 12.329 40 12.0123 40C11.8179 40 11.5966 39.9461 11.3487 39.8389C11.2684 39.8041 11.2022 39.7868 11.1502 39.7868C11.0398 39.7868 10.9542 39.8565 10.8939 39.996H10.7988V38.6736H10.8939C10.9558 38.9872 11.0764 39.2479 11.2553 39.4562C11.461 39.6972 11.7086 39.8178 11.9981 39.8178C12.1603 39.8178 12.3 39.7731 12.4171 39.6835C12.5476 39.5855 12.6129 39.4557 12.6129 39.2936C12.6129 39.1251 12.5264 38.9708 12.3537 38.8316C12.2664 38.7627 12.1122 38.6722 11.8908 38.5605C11.6375 38.4332 11.4538 38.3292 11.3397 38.248C11.1418 38.1106 10.9984 37.9582 10.9095 37.7914C10.8358 37.6554 10.7988 37.5054 10.7988 37.3422C10.7988 37.0478 10.9039 36.8043 11.114 36.6117C11.3174 36.4274 11.5646 36.3353 11.8554 36.3353C11.9662 36.3353 12.0739 36.3491 12.178 36.3765C12.2168 36.3869 12.31 36.4251 12.458 36.4904C12.5857 36.5472 12.6681 36.5758 12.7051 36.5758C12.7874 36.5758 12.8454 36.4956 12.8791 36.3353H12.9551L12.9828 37.5025H12.8791C12.8354 37.2408 12.728 37.017 12.5569 36.8311C12.3691 36.6301 12.1509 36.5294 11.9026 36.5294C11.7566 36.5294 11.6308 36.568 11.5251 36.6455C11.406 36.7333 11.3465 36.8495 11.3465 36.9942C11.3465 37.1523 11.4419 37.3015 11.633 37.4407C11.71 37.4978 11.8917 37.5983 12.1783 37.7429C12.4998 37.905 12.7302 38.0537 12.8692 38.1897C13.0836 38.3965 13.1909 38.6424 13.1909 38.9283Z" fill="#75828B"/>
<path d="M16.3211 38.2018C16.3211 37.4009 16.1717 36.8921 15.873 36.675C15.7413 36.5806 15.5902 36.5329 15.4199 36.5329C15.0636 36.5329 14.8105 36.731 14.6603 37.1274C14.5555 37.3992 14.5034 37.7506 14.5034 38.1811C14.5034 38.7788 14.6062 39.2203 14.8121 39.5065C14.9556 39.706 15.1566 39.8061 15.4147 39.8061C15.786 39.8061 16.0469 39.5864 16.1971 39.1471C16.2798 38.9064 16.3211 38.5909 16.3211 38.2018ZM17.2263 38.1528C17.2263 38.5968 17.0994 38.9875 16.8458 39.3245C16.5098 39.7722 16.0353 39.9959 15.4223 39.9959C14.8076 39.9959 14.3321 39.7827 13.9962 39.3555C13.731 39.0186 13.5981 38.6185 13.5981 38.1553C13.5981 37.6356 13.7711 37.2019 14.1171 36.8541C14.4414 36.5289 14.8654 36.3662 15.3895 36.3662C15.9539 36.3662 16.3965 36.5289 16.7173 36.8541C17.0567 37.2001 17.2263 37.6329 17.2263 38.1528Z" fill="#75828B"/>
<path d="M20.8491 37.549H20.7503C20.6831 37.2587 20.5565 37.0256 20.3702 36.8492C20.1722 36.6591 19.9331 36.564 19.653 36.564C19.4398 36.564 19.2444 36.6265 19.0665 36.7516C18.8887 36.8767 18.7586 37.0417 18.6764 37.2467C18.5707 37.5073 18.5179 37.7967 18.5179 38.1156C18.5179 38.821 18.6774 39.3013 18.9963 39.5563C19.1608 39.6891 19.3742 39.7556 19.6361 39.7556C20.0474 39.7556 20.4327 39.5397 20.7921 39.1078V39.4104C20.428 39.8008 19.9865 39.9959 19.4679 39.9959C19.119 39.9959 18.8076 39.9271 18.5341 39.7894C18.2336 39.6397 18.0037 39.4186 17.8443 39.1258C17.69 38.8455 17.6128 38.5467 17.6128 38.2301C17.6128 37.8928 17.6984 37.5751 17.8695 37.2775C18.0405 36.9797 18.2702 36.7481 18.5588 36.5829C18.8473 36.4179 19.1542 36.3352 19.4796 36.3352C19.7194 36.3352 19.9727 36.3885 20.2394 36.4947C20.3937 36.5566 20.4918 36.5873 20.534 36.5873C20.6563 36.5873 20.7284 36.5035 20.7503 36.3352H20.8491V37.549Z" fill="#75828B"/>
<path d="M23.0171 39.9185H21.2373V39.8214H21.3503C21.5259 39.8214 21.6388 39.7622 21.6889 39.643C21.7073 39.5985 21.7165 39.4899 21.7165 39.3179V37.0134C21.7165 36.8708 21.7139 36.7854 21.7089 36.7576C21.694 36.67 21.6504 36.6034 21.5785 36.5589C21.5216 36.5263 21.4455 36.5097 21.3503 36.5097H21.2373V36.4129H23.0171V36.5097H22.904C22.7279 36.5097 22.6138 36.5692 22.5619 36.6881C22.5434 36.731 22.5341 36.8398 22.5341 37.0134V39.3179C22.5341 39.4588 22.5367 39.5442 22.5417 39.5735C22.5584 39.6614 22.6038 39.7266 22.6775 39.7698C22.7328 39.8044 22.8083 39.8214 22.904 39.8214H23.0171V39.9185Z" fill="#75828B"/>
<path d="M25.1992 38.7319L24.6905 37.5247L24.1669 38.7319H25.1992ZM26.8038 39.9185H25.1534V39.8214H25.2216C25.4447 39.8214 25.5565 39.7632 25.5565 39.6462C25.5565 39.6187 25.5516 39.5869 25.5414 39.5506C25.5348 39.5269 25.5092 39.4623 25.4652 39.3576L25.2826 38.9218H24.0772L23.9346 39.262C23.8878 39.3737 23.8642 39.4673 23.8642 39.543C23.8642 39.6413 23.903 39.7132 23.9807 39.7597C24.0261 39.7872 24.1383 39.8078 24.3168 39.8214V39.9185H23.1797V39.8214C23.329 39.7991 23.4547 39.7148 23.5571 39.5686C23.6073 39.4978 23.6796 39.3541 23.7734 39.137L24.9935 36.3431H25.0412L26.2728 39.2146C26.3884 39.4852 26.485 39.6561 26.5621 39.7284C26.6193 39.782 26.6999 39.8128 26.8038 39.8214V39.9185Z" fill="#75828B"/>
<path d="M30.117 37.3629H30.0257C29.9802 37.1773 29.9325 37.0393 29.8821 36.949C29.8115 36.8204 29.71 36.7236 29.5772 36.6574C29.5151 36.6261 29.4034 36.6107 29.242 36.6107H28.9874V39.3169C28.9874 39.4584 28.9901 39.5438 28.995 39.573C29.012 39.6612 29.0573 39.7264 29.1313 39.7696C29.1868 39.8044 29.2632 39.8214 29.3608 39.8214H29.4742V39.9185H27.6867V39.8214H27.8002C27.9761 39.8214 28.0903 39.7619 28.1421 39.643C28.1606 39.6001 28.1699 39.4911 28.1699 39.3169V36.6107H27.9236C27.6941 36.6107 27.5273 36.661 27.4234 36.7616C27.2776 36.9021 27.1854 37.1026 27.1469 37.3629H27.0479V36.4129H30.117V37.3629Z" fill="#75828B"/>
<path d="M32.1871 39.9185H30.4072V39.8214H30.5202C30.6959 39.8214 30.8088 39.7622 30.859 39.643C30.8775 39.5985 30.8865 39.4899 30.8865 39.3179V37.0134C30.8865 36.8708 30.884 36.7854 30.8792 36.7576C30.8638 36.67 30.8203 36.6034 30.7485 36.5589C30.6915 36.5263 30.6156 36.5097 30.5202 36.5097H30.4072V36.4129H32.1871V36.5097H32.074C31.8977 36.5097 31.7836 36.5692 31.7318 36.6881C31.7133 36.731 31.704 36.8398 31.704 37.0134V39.3179C31.704 39.4588 31.7067 39.5442 31.7116 39.5735C31.7286 39.6614 31.7736 39.7266 31.8476 39.7698C31.9029 39.8044 31.9783 39.8214 32.074 39.8214H32.1871V39.9185Z" fill="#75828B"/>
<path d="M35.2321 38.2018C35.2321 37.4009 35.0826 36.8921 34.7842 36.675C34.6526 36.5806 34.5012 36.5329 34.3308 36.5329C33.9745 36.5329 33.7214 36.731 33.5712 37.1274C33.4665 37.3992 33.4144 37.7506 33.4144 38.1811C33.4144 38.7788 33.5172 39.2203 33.7231 39.5065C33.8667 39.706 34.0675 39.8061 34.3259 39.8061C34.6971 39.8061 34.9578 39.5864 35.1082 39.1471C35.1907 38.9064 35.2321 38.5909 35.2321 38.2018ZM36.1372 38.1528C36.1372 38.5968 36.0104 38.9875 35.7568 39.3245C35.4209 39.7722 34.9466 39.9959 34.3332 39.9959C33.7187 39.9959 33.2431 39.7827 32.9075 39.3555C32.6419 39.0186 32.5093 38.6185 32.5093 38.1553C32.5093 37.6356 32.6823 37.2019 33.0282 36.8541C33.3524 36.5289 33.7766 36.3662 34.3004 36.3662C34.865 36.3662 35.3075 36.5289 35.6283 36.8541C35.9676 37.2001 36.1372 37.6329 36.1372 38.1528Z" fill="#75828B"/>
<path d="M39.9198 36.5097C39.8032 36.5253 39.7231 36.5417 39.68 36.5588C39.6031 36.5918 39.5491 36.6484 39.5175 36.7293C39.4892 36.7983 39.4749 36.9152 39.4749 37.0805V39.9959H39.3836L37.0789 37.0797V39.3072C37.0789 39.6502 37.2272 39.8214 37.5231 39.8214H37.6037V39.9184H36.3945V39.8214C36.5788 39.8196 36.7083 39.7805 36.7835 39.704C36.8589 39.6273 36.8964 39.4952 36.8964 39.3075V36.8352L36.8236 36.7421C36.7533 36.6529 36.6922 36.5932 36.6404 36.564C36.5819 36.5312 36.4999 36.5132 36.3945 36.5097V36.4128H37.6037L39.2884 38.5877V37.081C39.2884 36.871 39.259 36.7286 39.2003 36.6543C39.1195 36.5546 38.9842 36.5064 38.7941 36.5097V36.4128H39.9198V36.5097Z" fill="#75828B"/>
</g>
</svg>
`;
const oQ = `<svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M6.74401 2.006C5.39701 1.254 3.80251 1.889 3.22501 3.1615L12.063 12L16.57 7.493L6.74401 2.006Z" fill="url(#paint0_linear_18595_5253)"/>
<path d="M20.7095 14.1965C21.5695 13.7165 21.9995 12.8585 22 12C21.9995 11.1415 21.5695 10.283 20.7095 9.8035L16.57 7.493L12.063 12L16.57 16.507L20.7095 14.1965Z" fill="url(#paint1_linear_18595_5253)"/>
<path d="M16.57 16.507L12.063 12L3.22501 20.8385C3.80301 22.1115 5.39751 22.746 6.74401 21.9945L16.57 16.507Z" fill="url(#paint2_linear_18595_5253)"/>
<path d="M3.22501 3.1615C3.08401 3.474 3 3.826 3 4.204V19.7935C3 20.174 3.08201 20.525 3.22501 20.8385L12.062 11.9985L3.22501 3.1615Z" fill="url(#paint3_linear_18595_5253)"/>
<defs>
<linearGradient id="paint0_linear_18595_5253" x1="11.2949" y1="1.56085" x2="20.9371" y2="31.6066" gradientUnits="userSpaceOnUse">
<stop stop-color="#35AB4A"/>
<stop offset="0.2968" stop-color="#31A145"/>
<stop offset="0.7979" stop-color="#288739"/>
<stop offset="1" stop-color="#237A33"/>
</linearGradient>
<linearGradient id="paint1_linear_18595_5253" x1="16.4052" y1="9.70981" x2="19.8022" y2="29.4213" gradientUnits="userSpaceOnUse">
<stop stop-color="#FFD844"/>
<stop offset="0.519" stop-color="#FFC63F"/>
<stop offset="1" stop-color="#FFB03A"/>
</linearGradient>
<linearGradient id="paint2_linear_18595_5253" x1="12.0462" y1="1.54495" x2="14.9006" y2="44.5204" gradientUnits="userSpaceOnUse">
<stop stop-color="#F14E5D"/>
<stop offset="0.4986" stop-color="#EA3D4F"/>
<stop offset="1" stop-color="#E12138"/>
</linearGradient>
<linearGradient id="paint3_linear_18595_5253" x1="6.92655" y1="2.95065" x2="7.7861" y2="21.4057" gradientUnits="userSpaceOnUse">
<stop offset="0.0027" stop-color="#0090E6"/>
<stop offset="1" stop-color="#0065A0"/>
</linearGradient>
</defs>
</svg>
`;
const SubscriptionField = /* @__PURE__ */ defineComponent({
  name: "SubscriptionField",
  inheritAttrs: false,
  props: ["modelValue", "fieldAttrs"],
  emits: ["update:modelValue", "input"],
  setup(props, { attrs, emit: emit2 }) {
    const filled = /* @__PURE__ */ ref(Boolean(props.modelValue));
    return () => {
      var _a3, _b2;
      return h$4("div", {
        ...attrs,
        class: ["c3-field", "c3-field--classic", `c3-field--size--${((_a3 = props.fieldAttrs) == null ? void 0 : _a3.size) || "md"}`, "c3-input__field"],
        "data-region-subscription-input": ""
      }, [h$4("span", { class: "c3-field__body" }, [h$4("input", {
        class: "c3-field__body__input",
        type: attrs.type || "email",
        placeholder: attrs.placeholder,
        autocomplete: "email",
        "aria-label": attrs["aria-label"],
        name: "email",
        spellcheck: false,
        inputmode: "email",
        required: true,
        ...((_b2 = props.fieldAttrs) == null ? void 0 : _b2.required) === false ? { required: false } : {},
        value: props.modelValue,
        onInput: (event) => {
          emit2("update:modelValue", event.target.value);
          emit2("input", event.target.value);
        },
        onFocus: () => {
          filled.value = true;
        },
        onBlur: () => {
          filled.value = Boolean(props.modelValue);
        }
      })]), h$4("span", { class: "c3-field__body__border" })]);
    };
  }
});
const lQ = { class: `ft-page` }, uQ = { class: `ft__in` }, dQ = { class: `ft__cols` }, fQ = { class: `c3-font--label--lg ft__title` }, pQ = { class: `ft__links` }, mQ = [`onClick`], hQ = [`aria-label`], gQ = { class: `ft__title c3-font--label--lg` }, _Q = { class: `ft__links` }, vQ = [`onClick`], yQ = { class: `ft__bottom` }, bQ = { class: `ft__left` }, xQ = { class: `ft__help` }, SQ = { class: `ft__right` }, CQ = { class: `ft__form` }, wQ = { class: `ft__social` }, TQ = { key: 0, class: `ft__title c3-font--label--lg` }, EQ = { class: `ft__icons` }, e$ = [`aria-label`, `onClick`, `innerHTML`], t$ = { class: `ft__app` }, n$ = { key: 0, class: `ft__title c3-font--label--lg` }, r$ = { key: 1, class: `ft__qrwrap` }, i$ = [`innerHTML`], a$ = { id: `ftQr`, class: `ft__qrpop`, role: `tooltip` }, o$ = [`src`], s$ = { class: `ft__stores` }, c$ = [`aria-label`, `onClick`, `innerHTML`], l$ = { class: `ft__bar` }, u$ = { class: `ft__bar-in` }, d$ = { class: `ft__bar-links` }, f$ = [`innerHTML`], p$ = { key: 0, class: `hd-toast c3-font--body--sm`, role: `status` };
const Footer = { __name: `Footer`, props: { onRegion: Function }, setup(e11) {
  let t$12 = [{ title: `Online Store`, links: [`Products`, `Order Payment`, `Delivery Methods`, `Site Map`] }, { title: `Support`, links: [`Contacts`, `Frequently Asked Questions`, `Sales Offices`, `Online Accreditation`] }, { title: `Our websites`, links: [`Events`, `Coral Club Business Academy`, `Coral Club Mobile App`, `News`] }, { title: `Legal`, links: [`Terms of Sale`, `Registration Terms`, `Privacy Policy`, `Consent to Personal Data Processing`] }], n8 = iQ.replace(/fill="#091620"/gi, `fill="currentColor"`), r4 = [{ k: `Telegram`, svg: eQ }, { k: `VK`, svg: tQ }, { k: `YouTube`, svg: nQ }, { k: `TikTok`, svg: rQ }], i8 = [{ k: `App Store`, svg: aQ }, { k: `Google Play`, svg: oQ }, { k: `RuStore`, svg: sQ }], a2 = /* @__PURE__ */ ref(innerWidth), o5 = () => {
    a2.value = innerWidth;
  };
  onMounted(() => addEventListener(`resize`, o5)), onBeforeUnmount(() => removeEventListener(`resize`, o5));
  let s6 = computed(() => a2.value >= 1280 ? `desktop` : a2.value >= 768 ? `tablet` : `mobile`), c5 = /* @__PURE__ */ ref([false, false, false, false]), l4 = /* @__PURE__ */ ref(``), u2 = /* @__PURE__ */ ref(false), d4 = computed(() => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(l4.value.trim())), f3 = /* @__PURE__ */ ref(``), p5, m5 = (e12) => {
    f3.value = e12, clearTimeout(p5), p5 = setTimeout(() => f3.value = ``, 2200);
  };
  function h4() {
    d4.value ? (u2.value = true, m5(`Subscribed: ` + l4.value.trim()), l4.value = ``) : m5(`Enter a valid email`);
  }
  return (e12, a3) => (openBlock(), createElementBlock(`div`, lQ, [createBaseVNode(`footer`, { class: normalizeClass([`ft`, `ft--` + s6.value]) }, [createBaseVNode(`div`, uQ, [createBaseVNode(`div`, dQ, [s6.value === `mobile` ? (openBlock(), createElementBlock(Fragment, { key: 0 }, renderList(t$12, (e13, t$13) => withDirectives(unref(t5), { key: e13.title, open: c5.value[t$13], "onUpdate:open": (e14) => c5.value[t$13] = e14, class: `ft__acc`, ghost: ``, divider: false }, { label: withCtx(() => [createBaseVNode(`span`, fQ, toDisplayString(e13.title), 1)]), default: withCtx(() => [createBaseVNode(`ul`, pQ, [(openBlock(true), createElementBlock(Fragment, null, renderList(e13.links, (e14) => (openBlock(), createElementBlock(`li`, { key: e14 }, [createBaseVNode(`a`, { href: `#`, class: `ft__link c3-font--body--sm`, onClick: withModifiers((t6) => m5(`Opens ` + e14), [`prevent`]) }, toDisplayString(e14), 9, mQ)]))), 128))])]) })), 64)) : (openBlock(), createElementBlock(Fragment, { key: 1 }, renderList(t$12, (e13) => createBaseVNode(`nav`, { key: e13.title, class: `ft__col`, "aria-label": e13.title }, [createBaseVNode(`h2`, gQ, toDisplayString(e13.title), 1), createBaseVNode(`ul`, _Q, [(openBlock(true), createElementBlock(Fragment, null, renderList(e13.links, (e14) => (openBlock(), createElementBlock(`li`, { key: e14 }, [createBaseVNode(`a`, { href: `#`, class: `ft__link c3-font--body--sm`, onClick: withModifiers((t6) => m5(`Opens ` + e14), [`prevent`]) }, toDisplayString(e14), 9, vQ)]))), 128))])], 8, hQ)), 64))]), createBaseVNode(`div`, yQ, [createBaseVNode(`div`, bQ, [createBaseVNode(`div`, xQ, [a3[6] || (a3[6] = createBaseVNode(`h2`, { class: `ft__title c3-font--label--lg` }, `Need help?`, -1)), a3[7] || (a3[7] = createBaseVNode(`a`, { href: `tel:88001000577`, class: `ft__phone c3-font--heading--sm` }, `8 (800) 100 05 77`, -1)), createBaseVNode(`a`, { href: `#`, class: `ft__contact c3-font--body--md`, onClick: a3[0] || (a3[0] = withModifiers((e13) => m5(`Opens mail to support`), [`prevent`])) }, [withDirectives(unref(t$r), { icon: `mail-01`, size: `sm` }), a3[5] || (a3[5] = createTextVNode(`support.ru@coral-club.com`, -1))])]), a3[8] || (a3[8] = createBaseVNode(`p`, { class: `ft__copy c3-font--body--xs` }, `1999 - 2024 © Coral Club. All rights reserved. Official website of Coral Club`, -1))]), createBaseVNode(`div`, SQ, [createBaseVNode(`form`, { class: `ft__news`, onSubmit: (ev) => {
    ev.preventDefault();
    h4();
  } }, [a3[10] || (a3[10] = createBaseVNode(`h2`, { class: `ft__title c3-font--label--lg` }, `Newsletter Subscription`, -1)), createBaseVNode(`div`, CQ, [withDirectives(unref(SubscriptionField), { modelValue: l4.value, "onUpdate:modelValue": a3[1] || (a3[1] = (e13) => l4.value = e13), class: `ft__email`, type: `email`, placeholder: `Your email`, "field-attrs": { size: `md` }, autocomplete: `email`, "aria-label": `Your email` }), withDirectives(unref(t$i), { roundedFull: ``, type: `submit`, size: `md`, class: `ft__send` }, { default: withCtx(() => [...a3[9] || (a3[9] = [createTextVNode(`Send`, -1)])]) })])], 32), createBaseVNode(`div`, wQ, [s6.value === `mobile` ? (openBlock(), createElementBlock(`h2`, TQ, `Social networks`)) : createCommentVNode(``, true), createBaseVNode(`div`, EQ, [(openBlock(), createElementBlock(Fragment, null, renderList(r4, (e13) => createBaseVNode(`a`, { key: e13.k, href: `#`, class: `ft__soc`, "aria-label": e13.k, onClick: withModifiers((t6) => m5(`Opens ` + e13.k), [`prevent`]), innerHTML: e13.svg }, null, 8, e$)), 64))])]), createBaseVNode(`div`, t$, [s6.value === `mobile` ? (openBlock(), createElementBlock(`h2`, n$, `Download the app`)) : createCommentVNode(``, true), s6.value === `desktop` ? (openBlock(), createElementBlock(`span`, r$, [createBaseVNode(`a`, { href: `#`, class: `ft__getapp c3-font--label--md`, "aria-describedby": `ftQr`, onClick: a3[2] || (a3[2] = withModifiers(() => {
  }, [`prevent`])) }, [createBaseVNode(`span`, { class: `ft__svg ft__svg--24`, innerHTML: unref(n8) }, null, 8, i$), a3[11] || (a3[11] = createTextVNode(`Get our mobile App`, -1))]), createBaseVNode(`span`, a$, [createBaseVNode(`img`, { src: unref(EZ), alt: `QR code to download the Coral Club app`, width: `130`, height: `130` }, null, 8, o$), a3[12] || (a3[12] = createBaseVNode(`span`, { class: `ft__qrtext` }, [createTextVNode(`Point the camera`), createBaseVNode(`br`), createTextVNode(`to download the app`)], -1))])])) : createCommentVNode(``, true), createBaseVNode(`div`, s$, [(openBlock(), createElementBlock(Fragment, null, renderList(i8, (e13) => createBaseVNode(`a`, { key: e13.k, href: `#`, class: `ft__store`, "aria-label": `Download on ` + e13.k, onClick: withModifiers((t6) => m5(`Opens ` + e13.k), [`prevent`]), innerHTML: e13.svg }, null, 8, c$)), 64))])])])])]), createBaseVNode(`div`, l$, [createBaseVNode(`div`, u$, [createBaseVNode(`div`, d$, [createBaseVNode(`button`, { type: `button`, class: `ft__contact c3-font--body--md`, onClick: withModifiers((ev) => {
    var _a3;
    ev.preventDefault();
    ev.stopPropagation();
    m5(`Region & language`);
    (_a3 = e12.onRegion) == null ? void 0 : _a3.call(e12);
  }, [`prevent`]) }, [withDirectives(unref(t$r), { icon: `location-globe`, size: `md` }), createTextVNode(`Region & language`, -1)]), a3[14] || (a3[14] = createBaseVNode(`span`, { class: `ft__div`, "aria-hidden": `true` }, null, -1)), createBaseVNode(`a`, { href: `#`, class: `ft__contact c3-font--body--md`, onClick: a3[4] || (a3[4] = withModifiers((e13) => m5(`Opens coralclubglobal.com`), [`prevent`])) }, `coralclubglobal.com`)]), createBaseVNode(`span`, { class: `ft__dsa`, role: `img`, "aria-label": `Direct Selling Association`, innerHTML: unref(cQ) }, null, 8, f$)])])], 2), f3.value ? (openBlock(), createElementBlock(`div`, p$, toDisplayString(f3.value), 1)) : createCommentVNode(``, true)]));
} };
function regionListSource(regions, copy, locale) {
  const l4 = copy.locales.includes(locale) ? locale : copy.defaultLocale;
  const text = copy.strings[l4];
  const nameFor = (country, region) => {
    var _a3;
    return (_a3 = copy.countries[country.code === "global-delivery" ? "country/global-delivery" : region.id === "global-delivery" ? `global_delivery/${country.code.toUpperCase()}_GLOBAL` : `country/${country.code}`]) == null ? void 0 : _a3[text.languageTags[l4]];
  };
  return regions.map((region) => ({
    ...region,
    label: text.regions[region.id] ?? region.label,
    countries: region.countries.map((country) => {
      const translations = country.translations.map((option) => {
        const preview = copy.locales.includes(option.value) ? option.value : null;
        return {
          ...option,
          previewLocale: preview,
          href: option.href ? withLocale(option.href, option.value, copy.strings[preview || "en"]) : option.href,
          label: preview ? copy.strings[preview].languages[preview] : option.label,
          short: text.shorts[preview] ?? text.shorts.en
        };
      });
      return { ...country, label: nameFor(country, region) ?? country.label, translations, translationOptions: translations };
    })
  }));
}
function withLocale(href, locale, copy) {
  if (!copy.query) return href;
  try {
    const url = new URL(href);
    url.searchParams.set("language", copy.query[locale] ?? locale);
    return url.href;
  } catch {
    return href;
  }
}
const regionCopy = {
  "locales": [
    "en",
    "de",
    "ru"
  ],
  "defaultLocale": "en",
  "strings": {
    "en": {
      "title": "Region & Language",
      "close": "Close",
      "start": "Open Region & Language",
      "hint": "Hover a country to choose a language. On mobile, languages are shown inline. Closing does not reset your choice.",
      "mobile": "Mobile",
      "desktop": "Desktop",
      "responsive": "Responsive",
      "chosen": "Country",
      "mode": "Device",
      "brand": "coralclub",
      "reset": "Reset selection",
      "sample": "Demo: {country} · {language}",
      "selectLanguage": "Choose the interface language: {language}",
      "selectCountry": "Country: {country}",
      "hintTable": "Available languages: English, German, Russian.",
      "regions": {
        "africa": "Africa",
        "asia": "Asia",
        "oceania": "Australia and Oceania",
        "europe": "Europe",
        "north-america": "North America",
        "south-america": "South America",
        "global-delivery": "Global Delivery"
      },
      "languages": {
        "en": "English",
        "de": "Deutsch",
        "ru": "Русский"
      },
      "shorts": {
        "en": "Eng",
        "de": "Deu",
        "ru": "Рус"
      },
      "languageTags": {
        "en": "en",
        "de": "de",
        "ru": "ru"
      }
    },
    "de": {
      "title": "Region & Sprache",
      "close": "Schließen",
      "start": "Region & Sprache öffnen",
      "hint": "Bewegen Sie den Mauszeiger über ein Land, um eine Sprache zu wählen. Auf Mobilgeräten erscheinen die Sprachen direkt in der Zeile. Schließen setzt Ihre Auswahl nicht zurück.",
      "mobile": "Mobil",
      "desktop": "Desktop",
      "responsive": "Responsiv",
      "chosen": "Land",
      "mode": "Geräteansicht",
      "brand": "coralclub",
      "reset": "Auswahl zurücksetzen",
      "sample": "Demo: {country} · {language}",
      "selectLanguage": "Sprache der Oberfläche wählen: {language}",
      "selectCountry": "Land: {country}",
      "hintTable": "Verfügbare Sprachen: Englisch, Deutsch, Russisch.",
      "regions": {
        "africa": "Afrika",
        "asia": "Asien",
        "oceania": "Australien und Pazifik",
        "europe": "Europa",
        "north-america": "Nordamerika",
        "south-america": "Südamerika",
        "global-delivery": "Global Delivery"
      },
      "languages": {
        "en": "Englisch",
        "de": "Deutsch",
        "ru": "Russisch"
      },
      "shorts": {
        "en": "Eng",
        "de": "Deu",
        "ru": "Рус"
      },
      "languageTags": {
        "en": "en",
        "de": "de",
        "ru": "ru"
      }
    },
    "ru": {
      "title": "Регион и язык",
      "close": "Закрыть",
      "start": "Открыть выбор региона и языка",
      "hint": "Наведите указатель на страну, чтобы выбрать язык. На мобильном языки видны сразу в строке. Закрытие не сбрасывает выбор.",
      "mobile": "Мобильная",
      "desktop": "Компьютер",
      "responsive": "Адаптивная",
      "chosen": "Страна",
      "mode": "Вид",
      "brand": "coralclub",
      "reset": "Сбросить выбор",
      "sample": "Демо: {country} · {language}",
      "selectLanguage": "Выбрать язык интерфейса: {language}",
      "selectCountry": "Страна: {country}",
      "hintTable": "Доступные языки: английский, немецкий, русский.",
      "regions": {
        "africa": "Африка",
        "asia": "Азия",
        "oceania": "Австралия и Океания",
        "europe": "Европа",
        "north-america": "Северная Америка",
        "south-america": "Южная Америка",
        "global-delivery": "Global Delivery"
      },
      "languages": {
        "en": "Английский",
        "de": "Немецкий",
        "ru": "Русский"
      },
      "shorts": {
        "en": "Eng",
        "de": "Deu",
        "ru": "Рус"
      },
      "languageTags": {
        "en": "en",
        "de": "de",
        "ru": "ru"
      }
    }
  },
  "countries": {
    "country/dz": {
      "en": "Algeria",
      "ru": "Алжир",
      "de": "Algerien"
    },
    "country/ao": {
      "en": "Angola",
      "ru": "Ангола",
      "de": "Angola"
    },
    "country/bf": {
      "en": "Burkina Faso",
      "ru": "Буркина-Фасо",
      "de": "Burkina Faso"
    },
    "country/bi": {
      "en": "Burundi",
      "ru": "Бурунди",
      "de": "Burundi"
    },
    "country/ga": {
      "en": "Gabon",
      "ru": "Габон",
      "de": "Gabun"
    },
    "country/gm": {
      "en": "Gambia",
      "ru": "Гамбия",
      "de": "Gambia"
    },
    "country/gh": {
      "en": "Ghana",
      "ru": "Гана",
      "de": "Ghana"
    },
    "country/gn": {
      "en": "Guinea",
      "ru": "Гвинея",
      "de": "Guinea"
    },
    "country/gw": {
      "en": "Guinea-Bissau",
      "ru": "Гвинея-Бисау",
      "de": "Guinea-Bissau"
    },
    "country/cm": {
      "en": "Cameroon",
      "ru": "Камерун",
      "de": "Kamerun"
    },
    "country/ls": {
      "en": "Lesotho",
      "ru": "Лесото",
      "de": "Lesotho"
    },
    "country/lr": {
      "en": "Liberia",
      "ru": "Либерия",
      "de": "Liberia"
    },
    "country/mr": {
      "en": "Mauritania",
      "ru": "Мавритания",
      "de": "Mauretanien"
    },
    "country/mg": {
      "en": "Madagascar",
      "ru": "Мадагаскар",
      "de": "Madagaskar"
    },
    "country/mw": {
      "en": "Malawi",
      "ru": "Малави",
      "de": "Malawi"
    },
    "country/ma": {
      "en": "Morocco",
      "ru": "Марокко",
      "de": "Marokko"
    },
    "country/mz": {
      "en": "Mozambique",
      "ru": "Мозамбик",
      "de": "Mosambik"
    },
    "country/ne": {
      "en": "Niger",
      "ru": "Нигер",
      "de": "Niger"
    },
    "country/ng": {
      "en": "Nigeria",
      "ru": "Нигерия",
      "de": "Nigeria"
    },
    "country/rw": {
      "en": "Rwanda",
      "ru": "Руанда",
      "de": "Ruanda"
    },
    "country/sz": {
      "en": "Swaziland",
      "ru": "Свазиленд",
      "de": "Swasiland"
    },
    "country/sc": {
      "en": "Seychelles",
      "ru": "Сейшельские острова",
      "de": "Seychellen"
    },
    "country/sn": {
      "en": "Senegal",
      "ru": "Сенегал",
      "de": "Senegal"
    },
    "country/tg": {
      "en": "Togo",
      "ru": "Того",
      "de": "Togo"
    },
    "country/tn": {
      "en": "Tunisia",
      "ru": "Тунис",
      "de": "Tunesien"
    },
    "country/za": {
      "en": "South Africa",
      "ru": "ЮАР",
      "de": "Südafrika"
    },
    "country/bd": {
      "en": "Bangladesh",
      "ru": "Бангладеш",
      "de": "Bangladesch"
    },
    "country/bh": {
      "en": "Bahrain",
      "ru": "Бахрейн",
      "de": "Bahrain"
    },
    "country/bn": {
      "en": "Brunei",
      "ru": "Бруней",
      "de": "Brunei Darussalam"
    },
    "country/bt": {
      "en": "Bhutan",
      "ru": "Бутан",
      "de": "Bhutan"
    },
    "country/il": {
      "en": "Israel",
      "ru": "Израиль",
      "de": "Israel"
    },
    "country/in": {
      "en": "India",
      "ru": "Индия",
      "de": "Indien"
    },
    "country/id": {
      "en": "Indonesia",
      "ru": "Индонезия",
      "de": "Indonesien"
    },
    "country/jo": {
      "en": "Jordan",
      "ru": "Иордания",
      "de": "Jordanien"
    },
    "country/kz": {
      "en": "Kazakhstan",
      "ru": "Казахстан",
      "de": "Kasachstan"
    },
    "country/kh": {
      "en": "Cambodia",
      "ru": "Камбоджа",
      "de": "Kambodscha"
    },
    "country/qa": {
      "en": "Qatar",
      "ru": "Катар",
      "de": "Katar"
    },
    "country/kw": {
      "en": "Kuwait",
      "ru": "Кувейт",
      "de": "Kuwait"
    },
    "country/kg": {
      "en": "Kyrgyzstan",
      "ru": "Кыргызстан",
      "de": "Kirgisistan"
    },
    "country/la": {
      "en": "Laos",
      "ru": "Лаос",
      "de": "Laos"
    },
    "country/lb": {
      "en": "Lebanon",
      "ru": "Ливан",
      "de": "Libanon"
    },
    "country/mn": {
      "en": "Mongolia",
      "ru": "Монголия",
      "de": "Mongolei"
    },
    "country/ae": {
      "en": "United Arab Emirates",
      "ru": "ОАЭ",
      "de": "Vereinigte Arabische Emirate"
    },
    "country/om": {
      "en": "Oman",
      "ru": "Оман",
      "de": "Oman"
    },
    "country/kr": {
      "en": "Korea (Republic of)",
      "ru": "Республика Корея",
      "de": "Korea, Republik (Südkorea)"
    },
    "country/sa": {
      "en": "Saudi Arabia",
      "ru": "Саудовская Аравия",
      "de": "Saudi-Arabien"
    },
    "country/sg": {
      "en": "Singapore",
      "ru": "Сингапур",
      "de": "Singapur"
    },
    "country/tj": {
      "en": "Tajikistan",
      "ru": "Таджикистан",
      "de": "Tadschikistan"
    },
    "country/th": {
      "en": "Thailand",
      "ru": "Таиланд",
      "de": "Thailand"
    },
    "country/tw": {
      "en": "Taiwan",
      "ru": "Тайвань",
      "de": "Taiwan"
    },
    "country/tr": {
      "en": "Turkey",
      "ru": "Турция",
      "de": "Türkei"
    },
    "country/uz": {
      "en": "Uzbekistan",
      "ru": "Узбекистан",
      "de": "Usbekistan"
    },
    "country/ph": {
      "en": "Philippines",
      "ru": "Филиппины",
      "de": "Philippinen"
    },
    "country/lk": {
      "en": "Sri Lanka",
      "ru": "Шри-Ланка",
      "de": "Sri Lanka"
    },
    "country/jp": {
      "en": "Japan",
      "ru": "Япония",
      "de": "Japan"
    },
    "country/au": {
      "en": "Australia",
      "ru": "Австралия",
      "de": "Australien"
    },
    "country/ki": {
      "en": "Kiribati",
      "ru": "Кирибати",
      "de": "Kiribati"
    },
    "country/fm": {
      "en": "Micronesia",
      "ru": "Микронезия",
      "de": "Mikronesien"
    },
    "country/nr": {
      "en": "Nauru",
      "ru": "Науру",
      "de": "Nauru"
    },
    "country/nz": {
      "en": "New Zealand",
      "ru": "Новая Зеландия",
      "de": "Neuseeland"
    },
    "country/pw": {
      "en": "Palau",
      "ru": "Палау",
      "de": "Palau"
    },
    "country/pg": {
      "en": "Papua New Guinea",
      "ru": "Папуа-Новая Гвинея",
      "de": "Papua-Neuguinea"
    },
    "country/sb": {
      "en": "Solomon Islands",
      "ru": "Соломоновы острова",
      "de": "Salomonen"
    },
    "country/to": {
      "en": "Tonga",
      "ru": "Тонга",
      "de": "Tonga"
    },
    "country/tv": {
      "en": "Tuvalu",
      "ru": "Тувалу",
      "de": "Tuvalu"
    },
    "country/global-delivery": {
      "en": "Global Delivery",
      "ru": "Global Delivery",
      "de": "Global Delivery"
    },
    "country/at": {
      "en": "Austria",
      "ru": "Австрия",
      "de": "Österreich"
    },
    "country/al": {
      "en": "Albania",
      "ru": "Албания",
      "de": "Albanien"
    },
    "country/ad": {
      "en": "Andorra",
      "ru": "Андорра",
      "de": "Andorra"
    },
    "country/am": {
      "en": "Armenia",
      "ru": "Армения",
      "de": "Armenien"
    },
    "country/by": {
      "en": "Belarus",
      "ru": "Беларусь",
      "de": "Weißrussland"
    },
    "country/be": {
      "en": "Belgium",
      "ru": "Бельгия",
      "de": "Belgien"
    },
    "country/bg": {
      "en": "Bulgaria",
      "ru": "Болгария",
      "de": "Bulgarien"
    },
    "country/ba": {
      "en": "Bosnia and Herzegovina",
      "ru": "Босния и Герцеговина",
      "de": "Bosnien und Herzegowina"
    },
    "country/gb": {
      "en": "United Kingdom",
      "ru": "Великобритания",
      "de": "Vereinigtes Königreich"
    },
    "country/hu": {
      "en": "Hungary",
      "ru": "Венгрия",
      "de": "Ungarn"
    },
    "country/de": {
      "en": "Germany",
      "ru": "Германия",
      "de": "Deutschland"
    },
    "country/gr": {
      "en": "Greece",
      "ru": "Греция",
      "de": "Griechenland"
    },
    "country/ge": {
      "en": "Georgia",
      "ru": "Грузия",
      "de": "Georgien"
    },
    "country/dk": {
      "en": "Denmark",
      "ru": "Дания",
      "de": "Dänemark"
    },
    "country/ie": {
      "en": "Ireland",
      "ru": "Ирландия",
      "de": "Irland"
    },
    "country/is": {
      "en": "Iceland",
      "ru": "Исландия",
      "de": "Island"
    },
    "country/es": {
      "en": "Spain",
      "ru": "Испания",
      "de": "Spanien"
    },
    "country/it": {
      "en": "Italy",
      "ru": "Италия",
      "de": "Italien"
    },
    "country/ic": {
      "en": "Canary Islands",
      "ru": "Канарские острова",
      "de": "Kanarische Inseln"
    },
    "country/cy": {
      "en": "Cyprus",
      "ru": "Кипр",
      "de": "Zypern"
    },
    "country/lv": {
      "en": "Latvia",
      "ru": "Латвия",
      "de": "Lettland"
    },
    "country/lt": {
      "en": "Lithuania",
      "ru": "Литва",
      "de": "Litauen"
    },
    "country/li": {
      "en": "Liechtenstein",
      "ru": "Лихтенштейн",
      "de": "Liechtenstein"
    },
    "country/lu": {
      "en": "Luxembourg",
      "ru": "Люксембург",
      "de": "Luxemburg"
    },
    "country/mk": {
      "en": "Macedonia",
      "ru": "Македония",
      "de": "Mazedonien"
    },
    "country/mt": {
      "en": "Malta",
      "ru": "Мальта",
      "de": "Malta"
    },
    "country/md": {
      "en": "Moldavia",
      "ru": "Молдова",
      "de": "Republik Moldau"
    },
    "country/mc": {
      "en": "Monaco",
      "ru": "Монако",
      "de": "Monaco"
    },
    "country/nl": {
      "en": "Netherlands",
      "ru": "Нидерланды",
      "de": "Niederlande"
    },
    "country/no": {
      "en": "Norway",
      "ru": "Норвегия",
      "de": "Norwegen"
    },
    "country/je": {
      "en": "Channel Islands",
      "ru": "Нормандские острова",
      "de": "Channel Islands"
    },
    "country/pl": {
      "en": "Poland",
      "ru": "Польша",
      "de": "Polen"
    },
    "country/pt": {
      "en": "Portugal",
      "ru": "Португалия",
      "de": "Portugal"
    },
    "country/ru-by": {
      "en": "Belarus",
      "ru": "Беларусь",
      "de": "Weißrussland"
    },
    "country/ro": {
      "en": "Romania",
      "ru": "Румыния",
      "de": "Rumänien"
    },
    "country/sm": {
      "en": "San Marino",
      "ru": "Сан-Марино",
      "de": "San Marino"
    },
    "country/rs": {
      "en": "Serbia",
      "ru": "Сербия",
      "de": "Serbien"
    },
    "country/sk": {
      "en": "Slovakia",
      "ru": "Словакия",
      "de": "Slowakei"
    },
    "country/si": {
      "en": "Slovenia",
      "ru": "Словения",
      "de": "Slowenien"
    },
    "country/fi": {
      "en": "Finland",
      "ru": "Финляндия",
      "de": "Finnland"
    },
    "country/fr": {
      "en": "France",
      "ru": "Франция",
      "de": "Frankreich"
    },
    "country/hr": {
      "en": "Croatia",
      "ru": "Хорватия",
      "de": "Kroatien"
    },
    "country/me": {
      "en": "Montenegro",
      "ru": "Черногория",
      "de": "Montenegro"
    },
    "country/cz": {
      "en": "Czech Republic",
      "ru": "Чехия",
      "de": "Tschechische Republik"
    },
    "country/ch": {
      "en": "Switzerland",
      "ru": "Швейцария",
      "de": "Schweiz"
    },
    "country/se": {
      "en": "Sweden",
      "ru": "Швеция",
      "de": "Schweden"
    },
    "country/ee": {
      "en": "Estonia",
      "ru": "Эстония",
      "de": "Estland"
    },
    "country/ag": {
      "en": "Antigua and Barbuda",
      "ru": "Антигуа и Барбуда",
      "de": "Antigua und Barbuda"
    },
    "country/bs": {
      "en": "Bahamas",
      "ru": "Багамские острова",
      "de": "Bahamas"
    },
    "country/bb": {
      "en": "Barbados",
      "ru": "Барбадос",
      "de": "Barbados"
    },
    "country/ht": {
      "en": "Haiti",
      "ru": "Гаити",
      "de": "Haiti"
    },
    "country/gd": {
      "en": "Grenada",
      "ru": "Гренада",
      "de": "Grenada"
    },
    "country/dm": {
      "en": "Dominica",
      "ru": "Доминика",
      "de": "Dominica"
    },
    "country/do": {
      "en": "Dominican Republic",
      "ru": "Доминиканская Республика",
      "de": "Dominikanische Republik"
    },
    "country/ca": {
      "en": "Canada",
      "ru": "Канада",
      "de": "Kanada"
    },
    "country/pa": {
      "en": "Panama",
      "ru": "Панама",
      "de": "Panama"
    },
    "country/us": {
      "en": "United States",
      "ru": "США",
      "de": "USA"
    },
    "country/tt": {
      "en": "Trinidad and Tobago",
      "ru": "Тринидад и Тобаго",
      "de": "Trinidad und Tobago"
    },
    "country/jm": {
      "en": "Jamaica",
      "ru": "Ямайка",
      "de": "Jamaika"
    },
    "country/gy": {
      "en": "Guyana",
      "ru": "Гайана",
      "de": "Guyana"
    },
    "country/sr": {
      "en": "Suriname",
      "ru": "Суринам",
      "de": "Suriname"
    },
    "global_delivery/AM_GLOBAL": {
      "en": "Armenia",
      "ru": "Армения",
      "de": "Armenien"
    },
    "global_delivery/CY_GLOBAL": {
      "en": "Cyprus",
      "ru": "Кипр",
      "de": "Zypern"
    },
    "global_delivery/EE_GLOBAL": {
      "en": "Estonia",
      "ru": "Эстония",
      "de": "Estland"
    },
    "global_delivery/FI_GLOBAL": {
      "en": "Finland",
      "ru": "Финляндия",
      "de": "Finnland"
    },
    "global_delivery/IL_GLOBAL": {
      "en": "Israel",
      "ru": "Израиль",
      "de": "Israel"
    },
    "global_delivery/IT_GLOBAL": {
      "en": "Italy",
      "ru": "Италия",
      "de": "Italien"
    },
    "global_delivery/KZ_GLOBAL": {
      "en": "Kazakhstan",
      "ru": "Казахстан",
      "de": "Kasachstan"
    },
    "global_delivery/KR_GLOBAL": {
      "en": "Korea (Republic of)",
      "ru": "Республика Корея",
      "de": "Korea, Republik (Südkorea)"
    },
    "global_delivery/KG_GLOBAL": {
      "en": "Kyrgyzstan",
      "ru": "Кыргызстан",
      "de": "Kirgisistan"
    },
    "global_delivery/LV_GLOBAL": {
      "en": "Latvia",
      "ru": "Латвия",
      "de": "Lettland"
    },
    "global_delivery/LT_GLOBAL": {
      "en": "Lithuania",
      "ru": "Литва",
      "de": "Litauen"
    },
    "global_delivery/MD_GLOBAL": {
      "en": "Moldavia",
      "ru": "Молдова",
      "de": "Republik Moldau"
    },
    "global_delivery/PT_GLOBAL": {
      "en": "Portugal",
      "ru": "Португалия",
      "de": "Portugal"
    },
    "global_delivery/SK_GLOBAL": {
      "en": "Slovakia",
      "ru": "Словакия",
      "de": "Slowakei"
    },
    "global_delivery/ES_GLOBAL": {
      "en": "Spain",
      "ru": "Испания",
      "de": "Spanien"
    },
    "global_delivery/UZ_GLOBAL": {
      "en": "Uzbekistan",
      "ru": "Узбекистан",
      "de": "Usbekistan"
    }
  }
};
const Root = {
  name: "FooterWithRegionLanguage",
  setup() {
    const MODAL = new URLSearchParams(location.search).has("modal");
    const open = /* @__PURE__ */ ref(MODAL);
    const requestRegion = () => {
      if (MODAL) return;
      try {
        parent.postMessage({ type: "footer:region-open" }, "*");
      } catch (e11) {
        open.value = true;
      }
      parent !== window && parent.postMessage ? null : open.value = true;
    };
    const value = /* @__PURE__ */ ref({ country: "gb", region: "europe", language: "en" });
    const activeLocale = () => regionCopy.locales.includes(value.value.language) ? value.value.language : regionCopy.defaultLocale;
    const regions = () => regionListSource(DEMO_REGIONS, regionCopy, activeLocale());
    if (MODAL) {
      const pick = (next) => {
        if (!next) return;
        const country = next.country || next.code;
        const language = next.language || next.value;
        if (!country || !language) return;
        value.value = { country, region: next.region || value.value.region, language };
      };
      window.__footerRegionPick = pick;
      return () => h$4(Fragment, null, [h$4(RegionLanguage, {
        open: open.value,
        "onUpdate:open": (next) => {
          open.value = next;
        },
        bare: true,
        modelValue: value.value,
        "onUpdate:modelValue": (next) => {
          value.value = next;
        },
        /* A language chip reports its choice only through these two events; without the
           handlers the state never changed and the chip looked dead on the second click. */
        onChange: pick,
        "onPick-language": pick,
        regions: regions(),
        initialRegion: "europe",
        lang: activeLocale(),
        title: regionCopy.strings[activeLocale()].title,
        closeLabel: regionCopy.strings[activeLocale()].close,
        formatLanguage: (option, code) => option.previewLocale ? regionCopy.strings[code].languages[option.previewLocale] : option.label
      })]);
    }
    return () => h$4("div", { class: "footer-region-root", style: open.value ? void 0 : { height: "0" } }, [
      h$4(Footer, { onRegion: requestRegion }),
      h$4("div", { class: "region-footer-layer", "data-region-footer": "", style: { display: open.value ? "flex" : "none" } }, [h$4(RegionLanguage, {
        open: open.value,
        "onUpdate:open": (next) => {
          open.value = next;
        },
        modelValue: value.value,
        "onUpdate:modelValue": (next) => {
          value.value = next;
        },
        regions: regions(),
        initialRegion: "europe",
        lang: activeLocale(),
        title: regionCopy.strings[activeLocale()].title,
        closeLabel: regionCopy.strings[activeLocale()].close,
        formatLanguage: (option, code) => option.previewLocale ? regionCopy.strings[code].languages[option.previewLocale] : option.label
      })])
    ]);
  }
};
const app = createApp(Root);
app.mount("#app");
export {
  Root
};
