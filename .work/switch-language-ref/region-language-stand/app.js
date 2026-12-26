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
  return str.replace(camelizeRE, (c3) => c3.slice(1).toUpperCase());
});
const hyphenateRE = /\B([A-Z])/g;
const hyphenate = /* @__PURE__ */ cacheStringFunction(
  (str) => str.replace(hyphenateRE, "-$1").toLowerCase()
);
const capitalize = /* @__PURE__ */ cacheStringFunction((str) => {
  return str.charAt(0).toUpperCase() + str.slice(1);
});
const toHandlerKey = /* @__PURE__ */ cacheStringFunction((str) => {
  const s3 = str ? `on${capitalize(str)}` : ``;
  return s3;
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
  const n6 = parseFloat(val);
  return isNaN(n6) ? val : n6;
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
function looseCompareArrays(a2, b2, seen2) {
  if (a2.length !== b2.length) return false;
  let equal = true;
  for (let i8 = 0; equal && i8 < a2.length; i8++) {
    equal = looseEqual(a2[i8], b2[i8], seen2);
  }
  return equal;
}
function looseCompareCollections(a2, b2, seen2) {
  if (a2.size !== b2.size) return false;
  const candidates = Array.from(b2);
  const matched = new Uint8Array(candidates.length);
  for (const item of a2) {
    let index = -1;
    for (let i8 = 0; i8 < candidates.length; i8++) {
      if (!matched[i8] && looseEqual(item, candidates[i8], seen2)) {
        index = i8;
        break;
      }
    }
    if (index < 0) return false;
    matched[index] = 1;
  }
  return true;
}
function looseCompareObjects(a2, b2, seen2) {
  let aValidType = isMap(a2);
  let bValidType = isMap(b2);
  if (aValidType || bValidType) {
    return aValidType && bValidType ? looseCompareCollections(a2, b2, seen2) : false;
  }
  aValidType = isSet(a2);
  bValidType = isSet(b2);
  if (aValidType || bValidType) {
    return aValidType && bValidType ? looseCompareCollections(a2, b2, seen2) : false;
  }
  const aKeysCount = Object.keys(a2).length;
  const bKeysCount = Object.keys(b2).length;
  if (aKeysCount !== bKeysCount) {
    return false;
  }
  for (const key in a2) {
    const aHasKey = hasOwn(a2, key);
    const bHasKey = hasOwn(b2, key);
    if (aHasKey && !bHasKey || !aHasKey && bHasKey || !looseEqual(a2[key], b2[key], seen2)) {
      return false;
    }
  }
  return toComparableString(a2) === toComparableString(b2);
}
function looseCompareNested(a2, b2, seen2, compare) {
  if (!seen2) {
    seen2 = [/* @__PURE__ */ new Map(), /* @__PURE__ */ new Map()];
  }
  const [seenA, seenB] = seen2;
  if (seenA.has(a2) || seenB.has(b2)) {
    return seenA.get(a2) === b2 && seenB.get(b2) === a2;
  }
  seenA.set(a2, b2);
  seenB.set(b2, a2);
  const equal = compare(a2, b2, seen2);
  seenA.delete(a2);
  seenB.delete(b2);
  return equal;
}
function looseEqual(a2, b2, seen2) {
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
    return aValidType && bValidType ? looseCompareNested(a2, b2, seen2, looseCompareArrays) : false;
  }
  aValidType = isObject(a2);
  bValidType = isObject(b2);
  if (aValidType || bValidType) {
    if (!aValidType || !bValidType) {
      return false;
    }
    return looseCompareNested(a2, b2, seen2, looseCompareObjects);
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
      [`Set(${val.size})`]: [...val.values()].map((v2) => stringifySymbol(v2))
    };
  } else if (isSymbol(val)) {
    return stringifySymbol(val);
  } else if (isObject(val) && !isArray(val) && !isPlainObject(val)) {
    return String(val);
  }
  return val;
};
const stringifySymbol = (v2, i8 = "") => {
  var _a3;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    isSymbol(v2) ? `Symbol(${(_a3 = v2.description) != null ? _a3 : i8})` : v2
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
      let i8, l3;
      if (this.scopes) {
        const scopes = this.scopes.slice();
        for (i8 = 0, l3 = scopes.length; i8 < l3; i8++) {
          scopes[i8].pause();
        }
      }
      for (i8 = 0, l3 = this.effects.length; i8 < l3; i8++) {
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
        let i8, l3;
        if (this.scopes) {
          const scopes = this.scopes.slice();
          for (i8 = 0, l3 = scopes.length; i8 < l3; i8++) {
            scopes[i8].resume();
          }
        }
        const effects = this.effects.slice();
        for (i8 = 0, l3 = effects.length; i8 < l3; i8++) {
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
      let i8, l3;
      for (i8 = 0, l3 = this.effects.length; i8 < l3; i8++) {
        this.effects[i8].stop();
      }
      this.effects.length = 0;
      for (i8 = 0, l3 = this.cleanups.length; i8 < l3; i8++) {
        this.cleanups[i8]();
      }
      this.cleanups.length = 0;
      if (this.scopes) {
        const scopes = this.scopes.slice();
        for (i8 = 0, l3 = scopes.length; i8 < l3; i8++) {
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
      for (let l3 = dep.computed.deps; l3; l3 = l3.nextDep) {
        removeSub(l3, true);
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
      for (let l3 = computed2.deps; l3; l3 = l3.nextDep) {
        addSub(l3);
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
      (v2) => v2.map(getWrapper(this)),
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
const getProto = (v2) => Reflect.getPrototypeOf(v2);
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
    forceTrigger = source.some((s3) => /* @__PURE__ */ isReactive(s3) || /* @__PURE__ */ isShallow(s3));
    getter = () => source.map((s3) => {
      if (/* @__PURE__ */ isRef(s3)) {
        return s3.value;
      } else if (/* @__PURE__ */ isReactive(s3)) {
        return reactiveGetter(s3);
      } else if (isFunction(s3)) {
        return call ? call(s3, 2) : s3();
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
      if (immediateFirstRun || deep || forceTrigger || (isMultiSource ? newValue.some((v2, i8) => hasChanged(v2, oldValue[i8])) : hasChanged(newValue, oldValue))) {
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
function traverse(value, depth = Infinity, seen2) {
  if (depth <= 0 || !isObject(value) || value["__v_skip"]) {
    return value;
  }
  seen2 = seen2 || /* @__PURE__ */ new Map();
  if ((seen2.get(value) || 0) >= depth) {
    return value;
  }
  seen2.set(value, depth);
  depth--;
  if (/* @__PURE__ */ isRef(value)) {
    traverse(value.value, depth, seen2);
  } else if (isArray(value)) {
    if (/* @__PURE__ */ isReactive(value) && !/* @__PURE__ */ isReadonly(value) && !/* @__PURE__ */ isShallow(value)) {
      const raw = /* @__PURE__ */ toRaw(value);
      track(raw, "iterate", ARRAY_ITERATE_KEY);
      for (let i8 = 0; i8 < raw.length; i8++) {
        const item = raw[i8];
        traverse(/* @__PURE__ */ isRef(item) ? item : toReactive(item), depth, seen2);
      }
    } else {
      for (let i8 = 0; i8 < value.length; i8++) {
        traverse(value[i8], depth, seen2);
      }
    }
  } else if (isSet(value) || isMap(value)) {
    value.forEach((v2) => {
      traverse(v2, depth, seen2);
    });
  } else if (isPlainObject(value)) {
    for (const key in value) {
      traverse(value[key], depth, seen2);
    }
    const raw = /* @__PURE__ */ toRaw(value);
    for (const key of Object.getOwnPropertySymbols(raw)) {
      if (Object.prototype.propertyIsEnumerable.call(raw, key)) {
        traverse(value[key], depth, seen2);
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
function flushPreFlushCbs(instance, minUid, seen2, i8 = flushIndex + 1) {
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
function flushPostFlushCbs(seen2, skip, minUid = 0) {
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
function flushJobs(seen2) {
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
const TeleportEndKey = /* @__PURE__ */ Symbol("_vte");
const isTeleport = (type) => type.__isTeleport;
const leaveCbKey = /* @__PURE__ */ Symbol("_leaveCb");
function findNonCommentChild(children) {
  let child = children[0];
  if (children.length > 1) {
    for (const c3 of children) {
      if (c3.type !== Comment) {
        child = c3;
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
    for (let i8 = 0, l3 = source.length; i8 < l3; i8++) {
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
      for (let i8 = 0, l3 = keys.length; i8 < l3; i8++) {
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
      const n6 = accessCache[key];
      if (n6 !== void 0) {
        switch (n6) {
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
      const c3 = computed({
        get,
        set
      });
      Object.defineProperty(ctx, key, {
        enumerable: true,
        configurable: true,
        get: () => c3.value,
        set: (v2) => c3.value = v2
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
        set: (v2) => injected.value = v2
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
      set config(v2) {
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
function updateHOCHostEl({ vnode, parent, suspense }, el2) {
  while (parent) {
    const root = parent.subTree;
    if (root.suspense && root.suspense.activeBranch === vnode) {
      root.suspense.vnode.el = root.el = el2;
      vnode = root;
    }
    if (root === vnode) {
      (vnode = parent.vnode).el = el2;
      parent = parent.parent;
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
        const { bm, m: m5, parent, root, type } = instance;
        const isAsyncWrapperVNode = isAsyncWrapper(initialVNode);
        toggleRecurse(instance, false);
        if (bm) {
          invokeArrayFns(bm);
        }
        if (!isAsyncWrapperVNode && (vnodeHook = props && props.onVnodeBeforeMount)) {
          invokeVNodeHook(vnodeHook, parent, initialVNode);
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
            () => invokeVNodeHook(vnodeHook, parent, scopedInitialVNode),
            parentSuspense
          );
        }
        if (initialVNode.shapeFlag & 256 || parent && isAsyncWrapper(parent.vnode) && parent.vnode.shapeFlag & 256) {
          instance.a && queuePostRenderEffect(instance.a, parentSuspense);
        }
        instance.isMounted = true;
        initialVNode = container = anchor = null;
      } else {
        let { next, bu, u: u2, parent, vnode } = instance;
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
          invokeVNodeHook(vnodeHook, parent, next, vnode);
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
            () => invokeVNodeHook(vnodeHook, parent, next, vnode),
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
  let i8, j2, u2, v2, c3;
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
      v2 = result.length - 1;
      while (u2 < v2) {
        c3 = u2 + v2 >> 1;
        if (arr[result[c3]] < arrI) {
          u2 = c3 + 1;
        } else {
          v2 = c3;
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
  v2 = result[u2 - 1];
  while (u2-- > 0) {
    result[u2] = v2;
    v2 = p5[v2];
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
function createComponentInstance(vnode, parent, suspense) {
  const type = vnode.type;
  const appContext = (parent ? parent.appContext : vnode.appContext) || emptyAppContext;
  const instance = {
    uid: uid++,
    vnode,
    type,
    parent,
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
    provides: parent ? parent.provides : Object.create(appContext.provides),
    ids: parent ? parent.ids : ["", 0, 0],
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
  instance.root = parent ? parent.root : instance;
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
    return (v2) => {
      if (setters.length > 1) setters.forEach((set) => set(v2));
      else setters[0](v2);
    };
  };
  internalSetCurrentInstance = registerGlobalSetter(
    `__VUE_INSTANCE_SETTERS__`,
    (v2) => currentInstance = v2
  );
  setInSSRSetupState = registerGlobalSetter(
    `__VUE_SSR_SETTERS__`,
    (v2) => isInSSRComponentSetup = v2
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
const classify = (str) => str.replace(classifyRE, (c3) => c3.toUpperCase()).replace(/[-_]/g, "");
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
  const c3 = /* @__PURE__ */ computed$1(getterOrOptions, debugOptions, isInSSRComponentSetup);
  return c3;
};
function h$4(type, propsOrChildren, children) {
  try {
    setBlockTracking(-1);
    const l3 = arguments.length;
    if (l3 === 2) {
      if (isObject(propsOrChildren) && !isArray(propsOrChildren)) {
        if (isVNode(propsOrChildren)) {
          return createVNode(type, null, [propsOrChildren]);
        }
        return createVNode(type, propsOrChildren);
      } else {
        return createVNode(type, null, propsOrChildren);
      }
    } else {
      if (l3 > 3) {
        children = Array.prototype.slice.call(arguments, 2);
      } else if (l3 === 3 && isVNode(children)) {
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
const tt$2 = typeof window !== "undefined" && window.trustedTypes;
if (tt$2) {
  try {
    policy = /* @__PURE__ */ tt$2.createPolicy("vue", {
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
  insert: (child, parent, anchor) => {
    parent.insertBefore(child, anchor || null);
  },
  remove: (child) => {
    const parent = child.parentNode;
    if (parent) {
      parent.removeChild(child);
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
  insertStaticContent(content, parent, anchor, namespace, start, end) {
    const before = anchor ? anchor.previousSibling : parent.lastChild;
    if (start && (start === end || start.nextSibling)) {
      while (true) {
        parent.insertBefore(start.cloneNode(true), anchor);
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
      parent.insertBefore(template, anchor);
    }
    return [
      // first
      before ? before.nextSibling : parent.firstChild,
      // last
      anchor ? anchor.previousSibling : parent.lastChild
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
    val.forEach((v2) => setStyle(style, name, v2));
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
function addEventListener(el2, event, handler, options) {
  el2.addEventListener(event, handler, options);
}
function removeEventListener(el2, event, handler, options) {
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
      addEventListener(el2, name, invoker, options);
    } else if (existingInvoker) {
      removeEventListener(el2, name, existingInvoker, options);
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
const p$8 = /* @__PURE__ */ Promise.resolve();
const getNow = () => cachedNow || (p$8.then(() => cachedNow = 0), cachedNow = Date.now());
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
const scriptRel = "modulepreload";
const assetsURL = function(dep) {
  return "/" + dep;
};
const seen = {};
const __vitePreload = function preload(baseModule, deps, importerUrl) {
  let promise = Promise.resolve();
  if (deps && deps.length > 0) {
    let allSettled2 = function(promises) {
      return Promise.all(
        promises.map(
          (p5) => Promise.resolve(p5).then(
            (value) => ({ status: "fulfilled", value }),
            (reason) => ({ status: "rejected", reason })
          )
        )
      );
    };
    document.getElementsByTagName("link");
    const cspNonceMeta = document.querySelector(
      "meta[property=csp-nonce]"
    );
    const cspNonce = (cspNonceMeta == null ? void 0 : cspNonceMeta.nonce) || (cspNonceMeta == null ? void 0 : cspNonceMeta.getAttribute("nonce"));
    promise = allSettled2(
      deps.map((dep) => {
        dep = assetsURL(dep);
        if (dep in seen) return;
        seen[dep] = true;
        const isCss = dep.endsWith(".css");
        const cssSelector = isCss ? '[rel="stylesheet"]' : "";
        if (document.querySelector(`link[href="${dep}"]${cssSelector}`)) {
          return;
        }
        const link = document.createElement("link");
        link.rel = isCss ? "stylesheet" : scriptRel;
        if (!isCss) {
          link.as = "script";
        }
        link.crossOrigin = "";
        link.href = dep;
        if (cspNonce) {
          link.setAttribute("nonce", cspNonce);
        }
        document.head.appendChild(link);
        if (isCss) {
          return new Promise((res, rej) => {
            link.addEventListener("load", res);
            link.addEventListener(
              "error",
              () => rej(new Error(`Unable to preload CSS for ${dep}`))
            );
          });
        }
      })
    );
  }
  function handlePreloadError(err) {
    const e11 = new Event("vite:preloadError", {
      cancelable: true
    });
    e11.payload = err;
    window.dispatchEvent(e11);
    if (!e11.defaultPrevented) {
      throw err;
    }
  }
  return promise.then((res) => {
    for (const item of res || []) {
      if (item.status !== "rejected") continue;
      handlePreloadError(item.reason);
    }
    return baseModule().catch(handlePreloadError);
  });
};
var n$b = /* @__PURE__ */ JSON.parse('[{"country":"US","countryAlternative":["EN"],"language":"en","languageAlternative":["us"],"firstDay":"Su","zone":"America/New_York","phoneCode":"1","phoneMask":"+1-***-***-****","unit":{"millimeter":"inch","centimeter":"inch","meter":"foot","kilometer":"mile","square-meter":"square-foot","hectare":"acre","gram":"ounce","kilogram":"pound","tonne":"ton","milliliter":"fluid-ounce","liter":"gallon","celsius":"fahrenheit","kilometer-per-hour":"mile-per-hour"}},{"country":"AD","language":"ca","firstDay":"Mo","zone":"Europe/Andorra","phoneCode":"376","phoneMask":"+376-***-***"},{"country":"AL","language":"sq","firstDay":"Mo","zone":"Europe/Tirane","phoneCode":"355","phoneWithin":"0","phoneMask":["+355-**-***-***","+355-***-***-***"]},{"country":"AM","language":"hy","firstDay":"Mo","zone":"Asia/Yerevan","phoneCode":"374","phoneWithin":"0","phoneMask":"+374-**-***-***"},{"country":"AZ","language":"az","firstDay":"Mo","zone":"Asia/Baku","phoneCode":"994","phoneWithin":"0","phoneMask":"+994-**-***-**-**"},{"country":"BA","language":"bs","firstDay":"Mo","zone":"Europe/Sarajevo","phoneCode":"387","phoneWithin":"0","phoneMask":["+387-**-***-***","+387-**-***-****"]},{"country":"BD","language":"bn","firstDay":"Su","zone":"Asia/Dhaka","phoneCode":"880","phoneWithin":"0","phoneMask":["+880-**-***-***","+880-**-***-****","+880-**-****-****"]},{"country":"BG","language":"bg","firstDay":"Mo","zone":"Europe/Sofia","phoneCode":"359","phoneWithin":"0","phoneMask":["+359-**-***-***","+359-***-***-***"]},{"country":"BT","language":"dz","firstDay":"Su","zone":"Asia/Thimphu","phoneCode":"975","phoneMask":["+975-*-***-***","+975-**-***-***"]},{"country":"BY","countryAlternative":["BY_BY"],"language":"be","firstDay":"Mo","zone":"Europe/Minsk","phoneCode":"375","phoneWithin":"8","phoneMask":"+375-**-***-**-**","nameFormat":"lsf"},{"country":"CN","language":"zh","firstDay":"Mo","zone":"Asia/Shanghai","phoneCode":"86","phoneWithin":"0","phoneMask":["+86-***-****-***","+86-***-****-****","+86-**-*****-*****"],"nameFormat":"lf"},{"country":"CZ","language":"cs","languageAlternative":["cz"],"firstDay":"Mo","zone":"Europe/Prague","phoneCode":"420","phoneMask":"+420-***-***-***"},{"country":"DE","language":"de","firstDay":"Mo","zone":"Europe/Berlin","phoneCode":"49","phoneWithin":"0","phoneMask":["+49-***-***","+49-***-****","+49-**-***-***","+49-***-***-***","+49-***-***-****","+49-****-***-****","+49-****-***-*****"]},{"country":"DK","language":"da","firstDay":"Mo","zone":"Europe/Copenhagen","phoneCode":"45","phoneMask":"+45-**-**-**-**"},{"country":"EE","language":"et","firstDay":"Mo","zone":"Europe/Tallinn","phoneCode":"372","phoneMask":["+372-***-****","+372-****-****"]},{"country":"ER","language":"ti","languageAlternative":["aa"],"firstDay":"Mo","zone":"Africa/Asmara","phoneCode":"291","phoneWithin":"0","phoneMask":"+291-*-***-***"},{"country":"ES","countryAlternative":["IC"],"language":"es","firstDay":"Mo","zone":"Europe/Madrid","phoneCode":"34","phoneMask":"+34-***-***-***"},{"country":"ET","language":"am","firstDay":"Su","zone":"Africa/Addis_Ababa","phoneCode":"251","phoneWithin":"0","phoneMask":"+251-**-***-****"},{"country":"FI","language":"fi","firstDay":"Mo","zone":"Europe/Helsinki","phoneCode":"358","phoneWithin":"0","phoneMask":["+358-**-***-**","+358-**-***-***","+358-***-***-**-*","+358-***-***-**-**"]},{"country":"FO","language":"fo","firstDay":"Mo","zone":"Atlantic/Faroe","phoneCode":"298","phoneMask":"+298-***-***"},{"country":"FR","language":"fr","firstDay":"Mo","zone":"Europe/Paris","phoneCode":"33","phoneWithin":"0","phoneMask":"+33-***-***-***"},{"country":"GB","countryAlternative":["UK"],"language":"en","firstDay":"Mo","zone":"Europe/London","phoneCode":"44","phoneWithin":"0","phoneMask":"+44-**-****-****","unit":{"kilometer":"mile","kilometer-per-hour":"mile-per-hour"}},{"country":"GE","language":"ka","firstDay":"Mo","zone":"Asia/Tbilisi","phoneCode":"995","phoneWithin":"0","phoneMask":"+995-***-***-***"},{"country":"GL","language":"kl","firstDay":"Mo","zone":"America/Nuuk","phoneCode":"299","phoneMask":"+299-**-**-**"},{"country":"GR","language":"el","firstDay":"Mo","zone":"Europe/Athens","phoneCode":"30","phoneMask":"+30-***-***-****"},{"country":"HR","language":"hr","firstDay":"Mo","zone":"Europe/Zagreb","phoneCode":"385","phoneWithin":"0","phoneMask":["+385-**-***-***","+385-**-***-****"]},{"country":"HT","language":"ht","firstDay":"Mo","zone":"America/Port-au-Prince","phoneCode":"509","phoneMask":"+509-**-**-****"},{"country":"HU","language":"hu","firstDay":"Mo","zone":"Europe/Budapest","phoneCode":"36","phoneWithin":"06","phoneMask":["+36-*-***-****","+36-***-***-***"],"nameFormat":"lf"},{"country":"ID","language":"id","languageAlternative":["in"],"firstDay":"Su","zone":"Asia/Jakarta","phoneCode":"62","phoneWithin":"0","phoneMask":["+62-**-***-**","+62-**-***-***","+62-**-***-****","+62-***-***-****","+62-***-****-****","+62-***-****-*****"]},{"country":"IL","language":"he","languageAlternative":["il","iw"],"firstDay":"Su","zone":"Asia/Jerusalem","phoneCode":"972","phoneWithin":"0","phoneMask":["+972-*-***-****","+972-**-***-****"]},{"country":"IN","language":"hi","firstDay":"Su","zone":"Asia/Kolkata","phoneCode":"91","phoneWithin":"0","phoneMask":"+91-****-***-***"},{"country":"IR","language":"fa","firstDay":"Sa","zone":"Asia/Tehran","phoneCode":"98","phoneWithin":"0","phoneMask":"+98-***-***-****"},{"country":"IS","language":"is","firstDay":"Mo","zone":"Atlantic/Reykjavik","phoneCode":"354","phoneMask":"+354-***-****"},{"country":"IT","language":"it","firstDay":"Mo","zone":"Europe/Rome","phoneCode":"39","phoneMask":["+39-**-***-***","+39-***-***-***","+39-***-****-***","+39-***-****-****"]},{"country":"JP","language":"ja","firstDay":"Su","zone":"Asia/Tokyo","phoneCode":"81","phoneWithin":"0","phoneMask":["+81-***-***-***","+81-**-****-****"],"nameFormat":"lf"},{"country":"KG","language":"ky","firstDay":"Mo","zone":"Asia/Bishkek","phoneCode":"996","phoneWithin":"0","phoneMask":"+996-***-***-***"},{"country":"KH","language":"km","firstDay":"Su","zone":"Asia/Phnom_Penh","phoneCode":"855","phoneWithin":"0","phoneMask":["+855-**-***-***","+855-**-***-****"],"nameFormat":"lf"},{"country":"KR","language":"ko","firstDay":"Su","zone":"Asia/Seoul","phoneCode":"82","phoneWithin":"0","phoneMask":["+82-*-***-****","+82-**-***-****","+82-**-****-****"],"nameFormat":"lf"},{"country":"KP","language":"ko","firstDay":"Mo","zone":"Asia/Pyongyang","phoneCode":"850","phoneWithin":"0","phoneMask":["+850-***-***","+850-**-***-***","+850-***-****-***"],"nameFormat":"lf"},{"country":"KZ","language":"kk","firstDay":"Mo","zone":"Asia/Almaty","phoneCode":"7","phoneWithin":"8","phoneWithinSkip":true,"phoneMask":["+7-6-**-***-**-**","+7-7-**-***-**-**"],"nameFormat":"lsf"},{"country":"LA","language":"lo","firstDay":"Su","zone":"Asia/Vientiane","phoneCode":"856","phoneWithin":"0","phoneMask":["+856-**-***-***","+856-**-***-****","+856-**-**-***-***"]},{"country":"LK","language":"si","firstDay":"Mo","zone":"Asia/Colombo","phoneCode":"94","phoneWithin":"0","phoneMask":"+94-**-***-****"},{"country":"LT","language":"lt","firstDay":"Mo","zone":"Europe/Vilnius","phoneCode":"370","phoneWithin":"0","phoneMask":"+370-***-**-***"},{"country":"LU","language":"lb","firstDay":"Mo","zone":"Europe/Luxembourg","phoneCode":"352","phoneMask":["+352-**-**-**","+352-***-****","+352-**-***-***","+352-***-***-***","+352-***-***-****","+352-***-****-****"]},{"country":"LV","language":"lv","firstDay":"Mo","zone":"Europe/Riga","phoneCode":"371","phoneMask":"+371-**-***-***"},{"country":"MH","language":"mh","firstDay":"Su","zone":"Pacific/Majuro","phoneCode":"692","phoneMask":"+692-***-****"},{"country":"MK","language":"mk","firstDay":"Mo","zone":"Europe/Skopje","phoneCode":"389","phoneWithin":"0","phoneMask":"+389-**-***-***"},{"country":"MM","language":"my","firstDay":"Su","zone":"Asia/Yangon","phoneCode":"95","phoneWithin":"0","phoneMask":["+95-***-***","+95-*-***-***","+95-**-***-***","+95-*-****-****","+95-*-***-***-***"],"unit":{"millimeter":"inch","centimeter":"inch","meter":"foot","kilometer":"mile","square-meter":"square-foot","hectare":"acre","gram":"ounce","kilogram":"pound","tonne":"ton","milliliter":"fluid-ounce","liter":"gallon","kilometer-per-hour":"mile-per-hour"}},{"country":"MN","language":"mn","firstDay":"Mo","zone":"Asia/Ulaanbaatar","phoneCode":"976","phoneWithin":"0","phoneMask":"+976-**-**-****","nameFormat":"lf"},{"country":"MT","language":"mt","firstDay":"Su","zone":"Europe/Malta","phoneCode":"356","phoneMask":"+356-****-****"},{"country":"MV","language":"dv","firstDay":"Su","zone":"Indian/Maldives","phoneCode":"960","phoneMask":"+960-***-****"},{"country":"MW","language":"ny","firstDay":"Mo","zone":"Africa/Blantyre","phoneCode":"265","phoneWithin":"0","phoneMask":["+265-*-***-***","+265-*-****-****"]},{"country":"MY","language":"ms","firstDay":"Mo","zone":"Asia/Kuala_Lumpur","phoneCode":"60","phoneWithin":"0","phoneMask":["+60-*-***-****","+60-**-***-****","+60-**-****-****"]},{"country":"NL","language":"nl","firstDay":"Mo","zone":"Europe/Amsterdam","phoneCode":"31","phoneWithin":"0","phoneMask":"+31-**-***-****"},{"country":"NO","language":"no","languageAlternative":["nb","nn"],"firstDay":"Mo","zone":"Europe/Oslo","phoneCode":"47","phoneMask":"+47-***-**-***"},{"country":"NP","language":"ne","firstDay":"Su","zone":"Asia/Kathmandu","phoneCode":"977","phoneWithin":"0","phoneMask":["+977-**-***-***","+977-***-***-****"]},{"country":"NR","language":"na","firstDay":"Mo","zone":"Pacific/Nauru","phoneCode":"674","phoneWithin":"0","phoneMask":"+674-***-****"},{"country":"PH","language":"tl","languageAlternative":["fil"],"firstDay":"Su","zone":"Asia/Manila","phoneCode":"63","phoneWithin":"0","phoneMask":["+63-**-***-***","+63-*-****-****","+63-***-***-****"]},{"country":"PK","language":"ur","firstDay":"Su","zone":"Asia/Karachi","phoneCode":"92","phoneWithin":"0","phoneMask":"+92-***-***-****"},{"country":"PL","language":"pl","firstDay":"Mo","zone":"Europe/Warsaw","phoneCode":"48","phoneMask":"+48-***-***-***"},{"country":"PT","language":"pt","firstDay":"Su","zone":"Europe/Lisbon","phoneCode":"351","phoneMask":"+351-**-***-****"},{"country":"RO","language":"ro","firstDay":"Mo","zone":"Europe/Bucharest","phoneCode":"40","phoneWithin":"0","phoneMask":"+40-**-***-****"},{"country":"RS","language":"sr","firstDay":"Mo","zone":"Europe/Belgrade","phoneCode":"381","phoneWithin":"0","phoneMask":["+381-**-***-***","+381-**-***-****"]},{"country":"RU","language":"ru","firstDay":"Mo","zone":"Europe/Moscow","phoneCode":"7","phoneWithin":"8","phoneMask":"+7-***-***-**-**","nameFormat":"lsf"},{"country":"RW","language":"rw","firstDay":"Mo","zone":"Africa/Kigali","phoneCode":"250","phoneWithin":"0","phoneMask":"+250-***-***-***"},{"country":"SA","language":"ar","firstDay":"Su","zone":"Asia/Riyadh","phoneCode":"966","phoneWithin":"0","phoneMask":["+966-*-***-****","+966-**-***-****"]},{"country":"SE","language":"sv","firstDay":"Mo","zone":"Europe/Stockholm","phoneCode":"46","phoneWithin":"0","phoneMask":["+46-**-***-**","+46-*-***-****","+46-**-***-****","+46-**-****-****"]},{"country":"SI","language":"sl","firstDay":"Mo","zone":"Europe/Ljubljana","phoneCode":"386","phoneWithin":"0","phoneMask":"+386-**-***-***"},{"country":"SK","language":"sk","firstDay":"Mo","zone":"Europe/Bratislava","phoneCode":"421","phoneWithin":"0","phoneMask":"+421-***-***-***"},{"country":"SO","language":"so","firstDay":"Mo","zone":"Africa/Mogadishu","phoneCode":"252","phoneWithin":"0","phoneMask":["+252-*-***-***","+252-**-***-***","+252-**-***-****"]},{"country":"TH","language":"th","firstDay":"Su","zone":"Asia/Bangkok","phoneCode":"66","phoneWithin":"0","phoneMask":["+66-*-***-****","+66-**-***-****"]},{"country":"TJ","language":"tg","firstDay":"Mo","zone":"Asia/Dushanbe","phoneCode":"992","phoneWithin":"8","phoneMask":"+992-**-***-****"},{"country":"TM","language":"tk","firstDay":"Mo","zone":"Asia/Ashgabat","phoneCode":"993","phoneWithin":"8","phoneMask":"+993-*-***-****"},{"country":"TO","language":"to","firstDay":"Mo","zone":"Pacific/Tongatapu","phoneCode":"676","phoneMask":["+676-*****","+676-***-****"]},{"country":"TR","language":"tr","firstDay":"Mo","zone":"Europe/Istanbul","phoneCode":"90","phoneWithin":"0","phoneMask":"+90-***-***-****"},{"country":"TZ","language":"sw","firstDay":"Mo","zone":"Africa/Dar_es_Salaam","phoneCode":"255","phoneWithin":"0","phoneMask":"+255-**-***-****"},{"country":"UA","language":"uk","languageAlternative":["ua"],"firstDay":"Mo","zone":"Europe/Kyiv","phoneCode":"380","phoneWithin":"0","phoneMask":"+380-**-***-**-**","nameFormat":"lsf"},{"country":"UZ","language":"uz","firstDay":"Mo","zone":"Asia/Tashkent","phoneCode":"998","phoneMask":"+998-**-***-****"},{"country":"VA","language":"it","languageAlternative":["la"],"firstDay":"Mo","zone":"Europe/Vatican","phoneCode":"379","phoneMask":["+379-*****","+39-06-698-*****"]},{"country":"VN","language":"vi","firstDay":"Mo","zone":"Asia/Ho_Chi_Minh","phoneCode":"84","phoneWithin":"0","phoneMask":["+84-**-****-***","+84-***-****-***"],"nameFormat":"lsf"},{"country":"VU","language":"bi","firstDay":"Mo","zone":"Pacific/Efate","phoneCode":"678","phoneMask":["+678-*****","+678-**-*****"]},{"country":"WS","language":"sm","firstDay":"Su","zone":"Pacific/Apia","phoneCode":"685","phoneMask":["+685-*****","+685-**-****","+685-**-*****"]},{"country":"ZA","language":"en","languageAlternative":["zu","af","xh"],"firstDay":"Su","zone":"Africa/Johannesburg","phoneCode":"27","phoneWithin":"0","phoneMask":"+27-**-***-****"},{"country":"AE","language":"ar","firstDay":"Mo","zone":"Asia/Dubai","phoneCode":"971","phoneWithin":"0","phoneMask":["+971-*-***-****","+971-**-***-****"]},{"country":"AF","language":"fa","firstDay":"Sa","zone":"Asia/Kabul","phoneCode":"93","phoneWithin":"0","phoneMask":"+93-**-***-****"},{"country":"AG","language":"en","firstDay":"Su","zone":"America/Antigua","phoneCode":"1-268","phoneMask":"+1-268-***-****"},{"country":"AI","language":"en","firstDay":"Mo","zone":"America/Anguilla","phoneCode":"1-264","phoneMask":"+1-264-***-****"},{"country":"AO","language":"pt","firstDay":"Mo","zone":"Africa/Luanda","phoneCode":"244","phoneMask":"+244-***-***-***"},{"country":"AQ","language":"en","firstDay":"Mo","zone":"Antarctica/Troll","phoneCode":"672","phoneMask":"+672-*-**-***"},{"country":"AR","language":"es","firstDay":"Mo","zone":"America/Argentina/Buenos_Aires","phoneCode":"54","phoneWithin":"0","phoneMask":"+54-***-***-****"},{"country":"AS","language":"en","firstDay":"Su","zone":"Pacific/Pago_Pago","phoneCode":"1-684","phoneMask":"+1-684-***-****"},{"country":"AT","language":"de","firstDay":"Mo","zone":"Europe/Vienna","phoneCode":"43","phoneWithin":"0","phoneMask":["+43-***-***","+43-***-****","+43-**-***-***","+43-***-***-***","+43-***-***-****","+43-***-***-*****","+43-****-***-*****","+43-****-****-*****"]},{"country":"AU","language":"en","firstDay":"Mo","zone":"Australia/Sydney","phoneCode":"61","phoneWithin":"0","phoneMask":"+61-*-****-****"},{"country":"AW","language":"nl","firstDay":"Mo","zone":"America/Aruba","phoneCode":"297","phoneMask":"+297-***-****"},{"country":"AX","language":"sv","firstDay":"Mo","zone":"Europe/Mariehamn","phoneCode":"358-18","phoneWithin":"0","phoneWithinSkip":true,"phoneMask":["+358-18-*****","+358-18-******"]},{"country":"BB","language":"en","firstDay":"Mo","zone":"America/Barbados","phoneCode":"1-246","phoneMask":"+1-246-***-****"},{"country":"BE","language":"nl","firstDay":"Mo","zone":"Europe/Brussels","phoneCode":"32","phoneWithin":"0","phoneMask":["+32-*-***-**-**","+32-***-***-***"]},{"country":"BF","language":"fr","firstDay":"Mo","zone":"Africa/Ouagadougou","phoneCode":"226","phoneMask":"+226-**-**-****"},{"country":"BH","language":"ar","firstDay":"Sa","zone":"Asia/Bahrain","phoneCode":"973","phoneMask":"+973-****-****"},{"country":"BI","language":"fr","firstDay":"Mo","zone":"Africa/Bujumbura","phoneCode":"257","phoneMask":"+257-**-**-****"},{"country":"BJ","language":"fr","firstDay":"Mo","zone":"Africa/Porto-Novo","phoneCode":"229","phoneMask":["+229-**-**-****","+229-**-**-**-**-**"]},{"country":"GP","language":"fr","firstDay":"Mo","zone":"America/Guadeloupe","phoneCode":"590","phoneWithin":"0","phoneMask":"+590-***-**-**-**"},{"country":"BL","language":"fr","firstDay":"Mo","zone":"America/St_Barthelemy","phoneCode":"590","phoneWithin":"0","phoneMask":"+590-***-**-**-**"},{"country":"BM","language":"en","firstDay":"Mo","zone":"Atlantic/Bermuda","phoneCode":"1-441","phoneMask":"+1-441-***-****"},{"country":"BN","language":"ms","firstDay":"Mo","zone":"Asia/Brunei","phoneCode":"673","phoneMask":"+673-***-****"},{"country":"BO","language":"es","firstDay":"Mo","zone":"America/La_Paz","phoneCode":"591","phoneWithin":"0","phoneMask":"+591-*-***-****"},{"country":"BQ","language":"nl","firstDay":"Mo","zone":"America/Kralendijk","phoneCode":"599-7","phoneWithin":"0","phoneWithinSkip":true,"phoneMask":["+599-3-***-****","+599-4-***-****","+599-7-***-****"]},{"country":"BR","language":"pt","firstDay":"Su","zone":"America/Sao_Paulo","phoneCode":"55","phoneWithin":"0","phoneMask":["+55-**-****-****","+55-**-*****-****"]},{"country":"BS","language":"en","firstDay":"Su","zone":"America/Nassau","phoneCode":"1-242","phoneMask":"+1-242-***-****"},{"country":"BV","language":"no","firstDay":"Mo","zone":"Europe/Oslo","phoneCode":"47","phoneMask":"+47-***-**-***"},{"country":"BW","language":"en","firstDay":"Su","zone":"Africa/Gaborone","phoneCode":"267","phoneMask":["+267-***-****","+267-**-***-***"]},{"country":"BZ","language":"en","firstDay":"Su","zone":"America/Belize","phoneCode":"501","phoneWithin":"0","phoneMask":"+501-***-****"},{"country":"CA","language":"en","firstDay":"Su","zone":"America/Toronto","phoneCode":"1","phoneMask":["+1-204-***-****","+1-226-***-****","+1-236-***-****","+1-249-***-****","+1-250-***-****","+1-257-***-****","+1-263-***-****","+1-289-***-****","+1-306-***-****","+1-343-***-****","+1-354-***-****","+1-365-***-****","+1-367-***-****","+1-368-***-****","+1-382-***-****","+1-403-***-****","+1-416-***-****","+1-418-***-****","+1-428-***-****","+1-431-***-****","+1-437-***-****","+1-438-***-****","+1-450-***-****","+1-468-***-****","+1-474-***-****","+1-506-***-****","+1-514-***-****","+1-519-***-****","+1-548-***-****","+1-579-***-****","+1-581-***-****","+1-584-***-****","+1-587-***-****","+1-604-***-****","+1-613-***-****","+1-622-***-****","+1-639-***-****","+1-647-***-****","+1-672-***-****","+1-683-***-****","+1-705-***-****","+1-709-***-****","+1-742-***-****","+1-753-***-****","+1-778-***-****","+1-780-***-****","+1-782-***-****","+1-807-***-****","+1-819-***-****","+1-825-***-****","+1-867-***-****","+1-873-***-****","+1-879-***-****","+1-902-***-****","+1-905-***-****","+1-942-***-****"]},{"country":"CC","language":"en","firstDay":"Mo","zone":"Indian/Cocos","phoneCode":"61","phoneWithin":"0","phoneMask":"+61-*-****-****"},{"country":"CD","language":"fr","firstDay":"Mo","zone":"Africa/Kinshasa","phoneCode":"243","phoneWithin":"0","phoneMask":"+243-***-***-***"},{"country":"CF","language":"fr","firstDay":"Mo","zone":"Africa/Bangui","phoneCode":"236","phoneMask":"+236-**-**-****"},{"country":"CG","language":"fr","firstDay":"Mo","zone":"Africa/Brazzaville","phoneCode":"242","phoneMask":"+242-**-***-****"},{"country":"CH","language":"de","firstDay":"Mo","zone":"Europe/Zurich","phoneCode":"41","phoneWithin":"0","phoneMask":"+41-**-***-****"},{"country":"CI","language":"fr","firstDay":"Mo","zone":"Africa/Abidjan","phoneCode":"225","phoneMask":"+225-**-**-**-****"},{"country":"CK","language":"en","firstDay":"Mo","zone":"Pacific/Rarotonga","phoneCode":"682","phoneMask":"+682-**-***"},{"country":"CL","language":"es","firstDay":"Mo","zone":"America/Santiago","phoneCode":"56","phoneMask":"+56-*-****-****"},{"country":"CM","language":"fr","firstDay":"Mo","zone":"Africa/Douala","phoneCode":"237","phoneMask":"+237-***-***-***"},{"country":"CO","language":"es","firstDay":"Su","zone":"America/Bogota","phoneCode":"57","phoneMask":"+57-***-***-****"},{"country":"CR","language":"es","firstDay":"Mo","zone":"America/Costa_Rica","phoneCode":"506","phoneMask":"+506-****-****"},{"country":"CU","language":"es","firstDay":"Mo","zone":"America/Havana","phoneCode":"53","phoneWithin":"0","phoneMask":"+53-*-***-****"},{"country":"CV","language":"pt","firstDay":"Mo","zone":"Atlantic/Cape_Verde","phoneCode":"238","phoneMask":"+238-***-**-**"},{"country":"CW","countryAlternative":["AN"],"language":"nl","firstDay":"Mo","zone":"America/Curacao","phoneCode":"599","phoneWithin":"0","phoneMask":["+599-***-****","+599-*-***-****"]},{"country":"CX","language":"en","firstDay":"Mo","zone":"Indian/Christmas","phoneCode":"61","phoneWithin":"0","phoneMask":"+61-*-****-****"},{"country":"CY","language":"el","firstDay":"Mo","zone":"Asia/Nicosia","phoneCode":"357","phoneMask":"+357-**-***-***"},{"country":"DJ","language":"fr","firstDay":"Sa","zone":"Africa/Djibouti","phoneCode":"253","phoneMask":"+253-**-**-**-**"},{"country":"DM","language":"en","firstDay":"Su","zone":"America/Dominica","phoneCode":"1-767","phoneMask":"+1-767-***-****"},{"country":"DO","language":"es","firstDay":"Su","zone":"America/Santo_Domingo","phoneCode":"1-809","phoneMask":["+1-809-***-****","+1-829-***-****","+1-849-***-****"]},{"country":"DZ","language":"ar","firstDay":"Sa","zone":"Africa/Algiers","phoneCode":"213","phoneWithin":"0","phoneMask":["+213-**-***-***","+213-**-***-****"]},{"country":"EC","language":"es","firstDay":"Mo","zone":"America/Guayaquil","phoneCode":"593","phoneWithin":"0","phoneMask":["+593-*-***-****","+593-**-***-****"]},{"country":"EG","language":"ar","firstDay":"Sa","zone":"Africa/Cairo","phoneCode":"20","phoneWithin":"0","phoneMask":["+20-*-****-****","+20-***-***-****"]},{"country":"MA","language":"ar","firstDay":"Mo","zone":"Africa/Casablanca","phoneCode":"212","phoneWithin":"0","phoneMask":"+212-**-****-***"},{"country":"EH","language":"ar","firstDay":"Mo","zone":"Africa/El_Aaiun","phoneCode":"212","phoneWithin":"0","phoneMask":"+212-**-****-***"},{"country":"FJ","language":"en","firstDay":"Mo","zone":"Pacific/Fiji","phoneCode":"679","phoneMask":"+679-**-*****"},{"country":"FK","language":"en","firstDay":"Mo","zone":"Atlantic/Stanley","phoneCode":"500","phoneMask":"+500-*****"},{"country":"FM","language":"en","firstDay":"Mo","zone":"Pacific/Pohnpei","phoneCode":"691","phoneMask":"+691-***-****"},{"country":"GA","language":"fr","firstDay":"Mo","zone":"Africa/Libreville","phoneCode":"241","phoneWithin":"0","phoneMask":["+241-*-**-**-**","+241-**-**-**-**"]},{"country":"GD","language":"en","firstDay":"Mo","zone":"America/Grenada","phoneCode":"1-473","phoneMask":"+1-473-***-****"},{"country":"GF","language":"fr","firstDay":"Mo","zone":"America/Cayenne","phoneCode":"594","phoneWithin":"0","phoneMask":"+594-*****-****"},{"country":"GG","language":"en","firstDay":"Mo","zone":"Europe/Guernsey","phoneCode":"44-1481","phoneWithin":"0","phoneWithinSkip":true,"phoneMask":["+44-1481-******","+44-7781-******","+44-7839-******","+44-7911-******"]},{"country":"GH","language":"en","firstDay":"Mo","zone":"Africa/Accra","phoneCode":"233","phoneWithin":"0","phoneMask":"+233-***-***-***"},{"country":"GI","language":"en","firstDay":"Mo","zone":"Europe/Gibraltar","phoneCode":"350","phoneMask":"+350-***-*****"},{"country":"GM","language":"en","firstDay":"Mo","zone":"Africa/Banjul","phoneCode":"220","phoneMask":"+220-***-**-**"},{"country":"GN","language":"fr","firstDay":"Mo","zone":"Africa/Conakry","phoneCode":"224","phoneMask":"+224-***-**-**-**"},{"country":"GQ","language":"es","firstDay":"Mo","zone":"Africa/Malabo","phoneCode":"240","phoneMask":"+240-**-***-****"},{"country":"GT","language":"es","firstDay":"Su","zone":"America/Guatemala","phoneCode":"502","phoneMask":"+502-*-***-****"},{"country":"GU","language":"en","firstDay":"Su","zone":"Pacific/Guam","phoneCode":"1-671","phoneMask":"+1-671-***-****"},{"country":"GW","language":"pt","firstDay":"Mo","zone":"Africa/Bissau","phoneCode":"245","phoneMask":["+245-*-******","+245-***-***-***"]},{"country":"GY","language":"en","firstDay":"Mo","zone":"America/Guyana","phoneCode":"592","phoneWithin":"0","phoneMask":"+592-***-****"},{"country":"HK","language":"zh","firstDay":"Su","zone":"Asia/Hong_Kong","phoneCode":"852","phoneMask":"+852-****-****","nameFormat":"lf"},{"country":"HM","language":"en","firstDay":"Mo","zone":"Indian/Kerguelen","phoneCode":"672","phoneMask":"+672-*-**-***"},{"country":"HN","language":"es","firstDay":"Su","zone":"America/Tegucigalpa","phoneCode":"504","phoneMask":"+504-****-****"},{"country":"IE","language":"en","firstDay":"Mo","zone":"Europe/Dublin","phoneCode":"353","phoneWithin":"0","phoneMask":["+353-**-***-**","+353-**-***-***","+353-***-***-***"]},{"country":"IM","language":"en","firstDay":"Mo","zone":"Europe/Isle_of_Man","phoneCode":"44-1624","phoneWithin":"0","phoneWithinSkip":true,"phoneMask":["+44-1624-******","+44-7524-******","+44-7624-******","+44-7924-******"]},{"country":"IO","language":"en","firstDay":"Mo","zone":"Indian/Chagos","phoneCode":"246","phoneMask":"+246-***-****"},{"country":"IQ","language":"ar","firstDay":"Sa","zone":"Asia/Baghdad","phoneCode":"964","phoneWithin":"0","phoneMask":["+964-*-***-****","+964-**-***-****","+964-***-***-****"]},{"country":"JE","language":"en","firstDay":"Mo","zone":"Europe/Jersey","phoneCode":"44-1534","phoneWithin":"0","phoneWithinSkip":true,"phoneMask":["+44-1534-******","+44-7700-******","+44-7797-******","+44-7829-******"]},{"country":"JM","language":"en","firstDay":"Su","zone":"America/Jamaica","phoneCode":"1-876","phoneMask":["+1-876-***-****","+1-658-***-****"]},{"country":"JO","language":"ar","firstDay":"Sa","zone":"Asia/Amman","phoneCode":"962","phoneWithin":"0","phoneMask":["+962-*-***-****","+962-*-****-****"]},{"country":"KE","language":"en","firstDay":"Su","zone":"Africa/Nairobi","phoneCode":"254","phoneWithin":"0","phoneMask":"+254-***-******"},{"country":"KI","language":"en","firstDay":"Mo","zone":"Pacific/Tarawa","phoneCode":"686","phoneWithin":"0","phoneMask":["+686-**-***","+686-****-****"]},{"country":"KM","language":"ar","firstDay":"Mo","zone":"Indian/Comoro","phoneCode":"269","phoneMask":"+269-**-*****"},{"country":"KN","language":"en","firstDay":"Mo","zone":"America/St_Kitts","phoneCode":"1-869","phoneMask":"+1-869-***-****"},{"country":"KW","language":"ar","firstDay":"Sa","zone":"Asia/Kuwait","phoneCode":"965","phoneMask":"+965-****-****"},{"country":"KY","language":"en","firstDay":"Mo","zone":"America/Cayman","phoneCode":"1-345","phoneMask":"+1-345-***-****"},{"country":"LB","language":"ar","firstDay":"Mo","zone":"Asia/Beirut","phoneCode":"961","phoneWithin":"0","phoneMask":["+961-*-***-***","+961-**-***-***"]},{"country":"LC","language":"en","firstDay":"Mo","zone":"America/St_Lucia","phoneCode":"1-758","phoneMask":"+1-758-***-****"},{"country":"LI","language":"de","firstDay":"Mo","zone":"Europe/Vaduz","phoneCode":"423","phoneMask":["+423-***-**-**","+423-***-***-***"]},{"country":"LR","language":"en","firstDay":"Mo","zone":"Africa/Monrovia","phoneCode":"231","phoneWithin":"0","phoneMask":["+231-**-***-**","+231-**-***-***","+231-**-***-****"],"unit":{"millimeter":"inch","centimeter":"inch","meter":"foot","kilometer":"mile","square-meter":"square-foot","hectare":"acre","gram":"ounce","kilogram":"pound","tonne":"ton","milliliter":"fluid-ounce","liter":"gallon","kilometer-per-hour":"mile-per-hour"}},{"country":"LS","language":"en","firstDay":"Mo","zone":"Africa/Maseru","phoneCode":"266","phoneMask":"+266-*-***-****"},{"country":"LY","language":"ar","firstDay":"Sa","zone":"Africa/Tripoli","phoneCode":"218","phoneWithin":"0","phoneMask":["+218-**-***-***","+218-**-***-****"]},{"country":"MC","language":"fr","firstDay":"Mo","zone":"Europe/Monaco","phoneCode":"377","phoneMask":["+377-**-***-***","+377-***-***-***"]},{"country":"MD","language":"ro","firstDay":"Mo","zone":"Europe/Chisinau","phoneCode":"373","phoneWithin":"0","phoneMask":"+373-****-****"},{"country":"ME","language":"sr","firstDay":"Mo","zone":"Europe/Podgorica","phoneCode":"382","phoneWithin":"0","phoneMask":"+382-**-***-***"},{"country":"MF","language":"fr","firstDay":"Mo","zone":"America/Marigot","phoneCode":"590","phoneWithin":"0","phoneMask":"+590-***-**-**-**"},{"country":"MG","language":"fr","firstDay":"Mo","zone":"Indian/Antananarivo","phoneCode":"261","phoneWithin":"0","phoneMask":"+261-**-**-*****"},{"country":"ML","language":"fr","firstDay":"Mo","zone":"Africa/Bamako","phoneCode":"223","phoneMask":"+223-**-**-****"},{"country":"MO","language":"zh","firstDay":"Su","zone":"Asia/Macau","phoneCode":"853","phoneMask":"+853-****-****","nameFormat":"lf"},{"country":"MP","language":"en","firstDay":"Mo","zone":"Pacific/Saipan","phoneCode":"1-670","phoneMask":"+1-670-***-****"},{"country":"MQ","language":"fr","firstDay":"Mo","zone":"America/Martinique","phoneCode":"596","phoneWithin":"0","phoneMask":"+596-***-**-**-**"},{"country":"MR","language":"ar","firstDay":"Mo","zone":"Africa/Nouakchott","phoneCode":"222","phoneMask":"+222-**-**-****"},{"country":"MS","language":"en","firstDay":"Mo","zone":"America/Montserrat","phoneCode":"1-664","phoneMask":"+1-664-***-****"},{"country":"MU","language":"en","firstDay":"Mo","zone":"Indian/Mauritius","phoneCode":"230","phoneMask":["+230-***-****","+230-****-****"]},{"country":"MX","language":"es","firstDay":"Su","zone":"America/Mexico_City","phoneCode":"52","phoneMask":"+52-***-***-****"},{"country":"MZ","language":"pt","firstDay":"Su","zone":"Africa/Maputo","phoneCode":"258","phoneMask":["+258-**-***-***","+258-**-***-****"]},{"country":"NA","language":"en","firstDay":"Mo","zone":"Africa/Windhoek","phoneCode":"264","phoneWithin":"0","phoneMask":["+264-**-***-***","+264-**-***-****"]},{"country":"NC","language":"fr","firstDay":"Mo","zone":"Pacific/Noumea","phoneCode":"687","phoneMask":"+687-**-****"},{"country":"NE","language":"fr","firstDay":"Mo","zone":"Africa/Niamey","phoneCode":"227","phoneMask":"+227-**-**-****"},{"country":"NF","language":"en","firstDay":"Mo","zone":"Pacific/Norfolk","phoneCode":"672-3","phoneMask":"+672-3-**-***"},{"country":"NG","language":"en","firstDay":"Mo","zone":"Africa/Lagos","phoneCode":"234","phoneWithin":"0","phoneMask":["+234-**-***-**","+234-**-***-***","+234-***-***-****"]},{"country":"NI","language":"es","firstDay":"Su","zone":"America/Managua","phoneCode":"505","phoneMask":"+505-****-****"},{"country":"NU","language":"en","firstDay":"Mo","zone":"Pacific/Niue","phoneCode":"683","phoneMask":["+683-****","+683-***-****"]},{"country":"NZ","language":"en","firstDay":"Mo","zone":"Pacific/Auckland","phoneCode":"64","phoneWithin":"0","phoneMask":["+64-**-***-***","+64-***-***-***","+64-***-***-****"]},{"country":"OM","language":"ar","firstDay":"Su","zone":"Asia/Muscat","phoneCode":"968","phoneMask":"+968-**-***-***"},{"country":"PA","language":"es","firstDay":"Su","zone":"America/Panama","phoneCode":"507","phoneMask":["+507-***-****","+507-****-****"]},{"country":"PE","language":"es","firstDay":"Su","zone":"America/Lima","phoneCode":"51","phoneWithin":"0","phoneMask":["+51-*-***-****","+51-***-***-***"]},{"country":"PF","language":"fr","firstDay":"Mo","zone":"Pacific/Tahiti","phoneCode":"689","phoneMask":"+689-**-**-**-**"},{"country":"PG","language":"en","firstDay":"Mo","zone":"Pacific/Port_Moresby","phoneCode":"675","phoneMask":["+675-***-****","+675-***-**-***"]},{"country":"PM","language":"fr","firstDay":"Mo","zone":"America/Miquelon","phoneCode":"508","phoneMask":"+508-**-**-**"},{"country":"PN","language":"en","firstDay":"Mo","zone":"Pacific/Pitcairn","phoneCode":"64","phoneWithin":"0","phoneMask":"+64-**-***-***"},{"country":"PR","language":"es","firstDay":"Su","zone":"America/Puerto_Rico","phoneCode":"1-787","phoneMask":["+1-787-***-****","+1-939-***-****"]},{"country":"PS","language":"ar","firstDay":"Sa","zone":"Asia/Hebron","phoneCode":"970","phoneWithin":"0","phoneMask":["+970-*-***-****","+970-**-***-****"]},{"country":"PW","language":"en","firstDay":"Mo","zone":"Pacific/Palau","phoneCode":"680","phoneMask":"+680-***-****"},{"country":"PY","language":"es","firstDay":"Su","zone":"America/Asuncion","phoneCode":"595","phoneWithin":"0","phoneMask":["+595-**-***-***","+595-***-***-***"]},{"country":"QA","language":"ar","firstDay":"Sa","zone":"Asia/Qatar","phoneCode":"974","phoneMask":"+974-****-****"},{"country":"RE","language":"fr","firstDay":"Mo","zone":"Indian/Reunion","phoneCode":"262","phoneWithin":"0","phoneMask":"+262-*****-****"},{"country":"SB","language":"en","firstDay":"Mo","zone":"Pacific/Guadalcanal","phoneCode":"677","phoneMask":["+677-*****","+677-***-****"]},{"country":"SC","language":"en","firstDay":"Mo","zone":"Indian/Mahe","phoneCode":"248","phoneMask":"+248-*-***-***"},{"country":"SD","language":"ar","firstDay":"Sa","zone":"Africa/Khartoum","phoneCode":"249","phoneWithin":"0","phoneMask":"+249-**-***-****"},{"country":"SG","language":"en","firstDay":"Su","zone":"Asia/Singapore","phoneCode":"65","phoneMask":"+65-****-****"},{"country":"SH","language":"en","firstDay":"Mo","zone":"Atlantic/St_Helena","phoneCode":"290","phoneMask":["+290-****","+290-*****"]},{"country":"SJ","language":"no","firstDay":"Mo","zone":"Arctic/Longyearbyen","phoneCode":"47","phoneMask":"+47-***-**-***"},{"country":"SL","language":"en","firstDay":"Mo","zone":"Africa/Freetown","phoneCode":"232","phoneWithin":"0","phoneMask":"+232-**-******"},{"country":"SM","language":"it","firstDay":"Mo","zone":"Europe/San_Marino","phoneCode":"378","phoneMask":"+378-****-******"},{"country":"SN","language":"fr","firstDay":"Mo","zone":"Africa/Dakar","phoneCode":"221","phoneMask":"+221-**-***-****"},{"country":"SR","language":"nl","firstDay":"Mo","zone":"America/Paramaribo","phoneCode":"597","phoneWithin":"0","phoneMask":["+597-***-***","+597-***-****"]},{"country":"SS","language":"en","firstDay":"Mo","zone":"Africa/Juba","phoneCode":"211","phoneWithin":"0","phoneMask":"+211-**-***-****"},{"country":"ST","language":"pt","firstDay":"Mo","zone":"Africa/Sao_Tome","phoneCode":"239","phoneMask":"+239-**-*****"},{"country":"SV","language":"es","firstDay":"Su","zone":"America/El_Salvador","phoneCode":"503","phoneMask":"+503-**-**-****"},{"country":"SX","language":"en","firstDay":"Mo","zone":"America/Lower_Princes","phoneCode":"1-721","phoneMask":"+1-721-***-****"},{"country":"SY","language":"ar","firstDay":"Sa","zone":"Asia/Damascus","phoneCode":"963","phoneWithin":"0","phoneMask":["+963-**-***-***","+963-**-****-***"]},{"country":"SZ","language":"en","firstDay":"Mo","zone":"Africa/Mbabane","phoneCode":"268","phoneMask":"+268-**-**-****"},{"country":"TC","language":"en","firstDay":"Mo","zone":"America/Grand_Turk","phoneCode":"1-649","phoneMask":"+1-649-***-****"},{"country":"TD","language":"fr","firstDay":"Mo","zone":"Africa/Ndjamena","phoneCode":"235","phoneMask":"+235-**-**-**-**"},{"country":"TG","language":"fr","firstDay":"Mo","zone":"Africa/Lome","phoneCode":"228","phoneMask":"+228-**-***-***"},{"country":"TK","language":"en","firstDay":"Mo","zone":"Pacific/Fakaofo","phoneCode":"690","phoneMask":["+690-****","+690-*****"]},{"country":"TL","language":"pt","firstDay":"Mo","zone":"Asia/Dili","phoneCode":"670","phoneMask":["+670-***-****","+670-****-****"]},{"country":"TN","language":"ar","firstDay":"Mo","zone":"Africa/Tunis","phoneCode":"216","phoneMask":"+216-**-***-***"},{"country":"TT","language":"en","firstDay":"Su","zone":"America/Port_of_Spain","phoneCode":"1-868","phoneMask":"+1-868-***-****"},{"country":"TV","language":"en","firstDay":"Mo","zone":"Pacific/Funafuti","phoneCode":"688","phoneMask":["+688-*****","+688-**-****"]},{"country":"TW","language":"zh","firstDay":"Su","zone":"Asia/Taipei","phoneCode":"886","phoneWithin":"0","phoneMask":["+886-****-****","+886-*-****-****"],"nameFormat":"lf"},{"country":"UG","language":"en","firstDay":"Mo","zone":"Africa/Kampala","phoneCode":"256","phoneWithin":"0","phoneMask":"+256-***-***-***"},{"country":"UY","language":"es","firstDay":"Mo","zone":"America/Montevideo","phoneCode":"598","phoneWithin":"0","phoneMask":"+598-*-***-**-**"},{"country":"VC","language":"en","firstDay":"Mo","zone":"America/St_Vincent","phoneCode":"1-784","phoneMask":"+1-784-***-****"},{"country":"VE","language":"es","firstDay":"Su","zone":"America/Caracas","phoneCode":"58","phoneWithin":"0","phoneMask":"+58-***-***-****"},{"country":"VG","language":"en","firstDay":"Mo","zone":"America/Tortola","phoneCode":"1-284","phoneMask":"+1-284-***-****"},{"country":"VI","language":"en","firstDay":"Su","zone":"America/St_Thomas","phoneCode":"1-340","phoneMask":"+1-340-***-****"},{"country":"WF","language":"fr","firstDay":"Mo","zone":"Pacific/Wallis","phoneCode":"681","phoneMask":"+681-**-****"},{"country":"XK","language":"sq","firstDay":"Mo","zone":"Europe/Belgrade","phoneCode":"383","phoneWithin":"0","phoneMask":["+383-**-***-***","+383-**-***-****"]},{"country":"YE","language":"ar","firstDay":"Su","zone":"Asia/Aden","phoneCode":"967","phoneWithin":"0","phoneMask":["+967-*-***-***","+967-**-***-***","+967-***-***-***"]},{"country":"YT","language":"fr","firstDay":"Mo","zone":"Indian/Mayotte","phoneCode":"262","phoneWithin":"0","phoneMask":"+262-*****-****"},{"country":"ZM","language":"en","firstDay":"Mo","zone":"Africa/Lusaka","phoneCode":"260","phoneWithin":"0","phoneMask":"+260-**-***-****"},{"country":"ZW","language":"en","firstDay":"Su","zone":"Africa/Harare","phoneCode":"263","phoneWithin":"0","phoneMask":["+263-*-******","+263-**-***-***","+263-**-***-****"]}]');
function t$q(e11) {
  return Array.isArray(e11);
}
function r$3(e11) {
  return !!(e11 && typeof e11 == "object");
}
function i$7(e11) {
  return r$3(e11) && !t$q(e11);
}
function a$3(e11, t6, n6) {
  (n6 || t6 !== void 0) && e11.push(t6);
}
function o$4(e11, n6, i8) {
  if (!r$3(e11)) return [];
  let o4 = [];
  if (t$q(e11)) {
    let t6 = e11.length;
    if (t6 === 0) return o4;
    for (let r4 = 0; r4 < t6; r4++) a$3(o4, n6(e11[r4], r4, e11), i8);
  } else if (e11 instanceof Map) {
    if (e11.size === 0) return o4;
    for (let [t6, r4] of e11) a$3(o4, n6(r4, t6, e11), i8);
  } else if (e11 instanceof Set) {
    if (e11.size === 0) return o4;
    for (let t6 of e11) a$3(o4, n6(t6, t6, e11), i8);
  } else for (let t6 in e11) Object.hasOwn(e11, t6) && a$3(o4, n6(e11[t6], t6, e11), i8);
  return o4;
}
function s$3(e11) {
  return String(e11 ?? "");
}
function l$3() {
  return typeof window < "u" && !!window.document;
}
function u$8(e11) {
  return typeof e11 == "function";
}
function d$5(e11, t6) {
  return !!((r$3(e11) || u$8(e11)) && Object.hasOwn(e11, t6));
}
function f$5(e11) {
  return e11 == null;
}
var ee$1 = [
  "",
  "undefined",
  "null",
  "0",
  "false",
  "[]"
];
function p$7(e11, n6) {
  if (e11) switch (typeof e11) {
    case "function":
    case "symbol":
      return true;
    case "object":
      if (t$q(e11)) return e11.length > 0;
      if (e11 instanceof RegExp) return true;
      if (e11 instanceof Date) return !Number.isNaN(e11.getTime());
      if (e11 instanceof Map || e11 instanceof Set) return e11.size > 0;
      for (let t6 in e11) if (d$5(e11, t6) && !f$5(e11[t6])) return true;
      return false;
    case "string":
      return n6 && e11 === "0" ? true : !ee$1.includes(e11.trim());
    default:
      return !!e11;
  }
  return false;
}
function h$3(e11) {
  return typeof e11 == "string";
}
function _$1(e11) {
  if (u$8(globalThis.structuredClone)) try {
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
var re$1 = 45, ie$1 = 2, ae$1 = 5, v$1 = (_a = class {
  constructor() {
  }
  static get() {
    return this.list ?? (this.list = _$1(n$b));
  }
  static getByCodeFull(e11) {
    if (!h$3(e11) || e11.length !== ae$1 || e11.charCodeAt(ie$1) !== re$1) return;
    let t6 = e11.slice(0, ie$1), n6 = e11.slice(3), r4 = this.get(), i8 = r4.length;
    if (i8 !== 0) for (let e12 = 0; e12 < i8; e12++) {
      let i9 = r4[e12];
      if (i9.language === t6 && i9.country === n6 || i9.country === t6 && i9.language === n6) return i9;
    }
  }
  static getByCountry(e11) {
    var _a3;
    if (!e11) return;
    let t6 = this.get(), n6 = t6.length;
    if (n6 !== 0) for (let r4 = 0; r4 < n6; r4++) {
      let n7 = t6[r4];
      if (n7.country === e11 || ((_a3 = n7.countryAlternative) == null ? void 0 : _a3.includes(e11))) return n7;
    }
  }
  static getByLanguage(e11) {
    var _a3;
    if (!e11) return;
    let t6 = this.get(), n6 = t6.length;
    if (n6 !== 0) for (let r4 = 0; r4 < n6; r4++) {
      let n7 = t6[r4];
      if (n7.language === e11 || ((_a3 = n7.languageAlternative) == null ? void 0 : _a3.includes(e11))) return n7;
    }
  }
  static add(e11, t6) {
    let n6 = this.getIndex(e11), r4 = this.get();
    if (n6 !== -1) {
      let e12 = r4[n6];
      return r4[n6] = {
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
    let t6 = this.get(), n6 = t6.length;
    if (n6 === 0) return -1;
    for (let r4 = 0; r4 < n6; r4++) if (t6[r4].country === e11) return r4;
    return -1;
  }
  static getUnit(e11, t6) {
    return e11 || t6 ? { unit: {
      ...e11,
      ...t6
    } } : {};
  }
}, __publicField(_a, "list"), _a), oe$1 = /^[A-Z]{2}(?:_[A-Z]{2})?$/, se$1 = /^(?:([A-Z]{2}(?:_[A-Z]{2})?)[-_][a-z]{2,3}$|[a-zA-Z]{2,3}(?:[-_][a-zA-Z]{3,4})*[-_]([a-zA-Z]{2}(?:_[a-zA-Z]{2})?)(?:$|[-_]))/;
function y$1(e11, t6) {
  var _a3, _b2, _c2;
  if (!h$3(e11)) return "";
  let n6 = e11.trim();
  if (!n6) return "";
  if (oe$1.test(n6)) return t6 ? n6 : ((_a3 = v$1.getByCountry(n6)) == null ? void 0 : _a3.country) ?? "";
  let r4 = n6.match(se$1), i8 = (r4 == null ? void 0 : r4[1]) ?? ((_b2 = r4 == null ? void 0 : r4[2]) == null ? void 0 : _b2.toUpperCase());
  return t6 && i8 ? i8 : ((_c2 = v$1.getByCountry(i8 ?? n6)) == null ? void 0 : _c2.country) ?? "";
}
var ce$1 = /^[a-z]{2,3}$/, le$2 = /^(?![A-Z]{2}_[A-Z]{2}$)(?:[A-Z]{2}(?:_[A-Z]{2})?[-_]([a-z]{2,3})$|([a-zA-Z]{2,3})(?:[-_][a-zA-Z0-9]{1,8})+$)/;
function b$1(e11, t6) {
  var _a3, _b2;
  if (!h$3(e11)) return "";
  let n6 = e11.trim();
  if (!n6) return "";
  let r4 = n6.match(le$2), i8 = (r4 == null ? void 0 : r4[1]) ?? ((_a3 = r4 == null ? void 0 : r4[2]) == null ? void 0 : _a3.toLowerCase());
  if (t6) {
    if (i8) return i8;
    if (ce$1.test(n6)) return n6;
  }
  return ((_b2 = v$1.getByLanguage(i8 ?? n6)) == null ? void 0 : _b2.language) ?? "";
}
function ue$2(e11) {
  let t6 = y$1(e11);
  if (!t6) return "";
  let n6 = b$1(e11);
  return n6 ? `${n6}-${t6}` : "";
}
var de$2 = /[a-zA-Z]{2,3}[-_][a-zA-Z0-9]/;
function fe$1(e11) {
  if (!h$3(e11)) return;
  if (de$2.test(e11)) {
    let t7 = v$1.getByCodeFull(ue$2(e11));
    if (t7) return t7;
  }
  let t6 = y$1(e11);
  if (t6) {
    let e12 = v$1.getByCountry(t6);
    if (e12) return e12;
  }
  let n6 = b$1(e11);
  if (n6) return v$1.getByLanguage(n6);
}
var pe$1 = 64, me$1 = /^[a-zA-Z]{2,3}(?:[-_][a-zA-Z0-9]{1,8})*$/;
function x$1(e11) {
  if (!h$3(e11)) return;
  let t6 = e11.trim();
  if (!(!t6 || t6.length > pe$1 || !me$1.test(t6))) return t6;
}
function he$1(e11, t6, n6) {
  if (!e11) return "";
  if (t6) {
    if (n6) return `${t6}-${e11.country}`;
    let r4 = b$1(t6);
    if (r4) return `${r4}-${e11.country}`;
  }
  return `${e11.language}-${e11.country}`;
}
function ge$1(e11, t6) {
  let n6 = t6 && b$1(t6) || e11.language, r4 = he$1(e11, n6, true);
  return {
    ...e11,
    standard: r4,
    firstDay: e11.firstDay || "Mo",
    location: x$1(t6) ?? r4,
    locationCountry: t6 && y$1(t6) || e11.country,
    locationLanguage: n6
  };
}
function S$1(e11, ...t6) {
  return u$8(e11) ? e11(...t6) : e11;
}
function C$1(e11, n6 = {}) {
  let { isArrayString: i8 = true, isBooleanString: a2 = false, trim: o4 = true } = n6;
  if (h$3(e11)) return o4 ? e11.trim() : e11;
  if (f$5(e11)) return "";
  if (i8 && t$q(e11) && !e11.some((e12) => r$3(e12))) return e11.join(",");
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
function _e$1() {
  return l$3() && location.href.startsWith("data:");
}
function et$2(e11, t6 = "", n6) {
  let r4 = C$1(e11);
  if (!n6 || n6 <= 0) return r4.split(t6);
  if (n6 === 1) return [r4];
  let i8 = r4.split(t6);
  return i8.length <= n6 ? i8 : [...i8.slice(0, n6 - 1), i8.slice(n6 - 1).join(t6)];
}
var tt$1 = class tt {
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
    let n6 = this.get(e11);
    return n6 ? n6.handlers.push(t6) : this.handlers.push({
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
      let n6 = this.get(e11);
      n6 && (n6.handlers = n6.handlers.filter((e12) => e12 !== t6), n6.handlers.length === 0 && (this.handlers = this.handlers.filter((e12) => e12 !== n6)));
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
function nt$2(e11, t6 = void 0) {
  let n6 = {};
  if (r$3(e11)) for (let [r4, i8] of Object.entries(e11)) !w$1(r4) && !Object.is(i8, t6) && i8 !== t6 && (n6[r4] = i8);
  return n6;
}
var rt$2 = 500, it$2 = class it {
  constructor(e11, t6 = new tt$1()) {
    __publicField(this, "handler");
    __publicField(this, "causes", []);
    this.handler = t6, e11 && this.addList(e11);
  }
  get(e11, t6) {
    return this.causes.find((n6) => n6.group === t6 && n6.code === e11);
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
    return this.causes = this.causes.filter((n6) => n6.code !== e11 || n6.group !== t6), this;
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
    return t6 ? (t6.priority ?? rt$2) > (e11.priority ?? rt$2) ? {
      ...nt$2(e11),
      ...nt$2(t6)
    } : {
      ...nt$2(t6),
      ...nt$2(e11)
    } : e11;
  }
  on(e11) {
    return this.handler.on(this.assign(e11)), this;
  }
}, at$2 = {
  "&": "&amp;",
  "<": "&lt;",
  ">": "&gt;",
  '"': "&quot;",
  "'": "&#39;"
}, ot$2 = /[&<>"']/, st$2 = /[&<>"']/g;
function T$2(e11) {
  let t6 = s$3(e11);
  return t6.length === 0 || !ot$2.test(t6) ? t6 : t6.replace(st$2, (e12) => at$2[e12] ?? e12);
}
var ct$2 = /<\/(script)/gi, lt$2 = /<!--/g;
function ut$2(e11, t6) {
  let n6 = T$2(e11), r4 = JSON.stringify(t6);
  return r4 = r4 ? r4.replace(ct$2, "<\\/$1").replace(lt$2, "\\u003c!--") : "null", `<script id="${n6}" type="application/json">${r4}<\/script>`;
}
function dt$1(e11, t6, n6 = true) {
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
      n6 && t7.remove();
    }
  }
  return t6;
}
function E$2(e11) {
  let t6 = /* @__PURE__ */ Object.create(null);
  return i$7(e11) ? Object.assign(t6, e11) : t6;
}
var ft$1 = "__ui:server-storage__", pt$1 = "__ui:server:storage:id__", D$2 = (_b = class {
  static get(e11, t6, n6 = false, r4 = true) {
    let i8 = this.getStorage(t6 !== void 0, `get:${e11}`, r4);
    if (e11 in i8) return i8[e11].value;
    if (t6 !== void 0) return this.set(e11, t6, n6, i8);
  }
  static set(e11, t6, n6 = false, r4) {
    let i8 = r4 ?? this.getStorage(true, `set:${e11}`), a2 = S$1(t6);
    return i8[e11] = {
      value: a2,
      hydration: n6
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
    return ut$2(pt$1, this.getDataForHydration());
  }
  static getDataForHydration() {
    let e11 = this.getStorage(false, "hydration"), t6 = E$2();
    for (let n6 in e11) e11[n6].hydration && (t6[n6] = e11[n6].value);
    return t6;
  }
  static getStorage(e11 = true, t6, n6 = true) {
    if (l$3()) return this.getStorageDom();
    let r4, i8;
    if (this.listener) try {
      r4 = this.listener();
    } catch (e12) {
      i8 = e12;
    }
    if (!r4) return n6 && !this.hideError && O$2.on({
      group: "storage",
      code: "context",
      details: {
        status: t6,
        error: i8
      }
    }), e11 && !this.storage && (this.storage = E$2()), this.storage ?? E$2();
    if (!(ft$1 in r4)) {
      if (!e11) return E$2();
      r4[ft$1] = E$2();
    }
    return r4[ft$1];
  }
  static getStorageDom() {
    if (!this.storage) {
      let e11 = E$2();
      this.storage = e11;
      let t6 = dt$1(pt$1, {});
      if (i$7(t6)) for (let n6 in t6) Object.hasOwn(t6, n6) && (e11[n6] = {
        value: t6[n6],
        hydration: true
      });
    }
    return this.storage;
  }
}, __publicField(_b, "storage"), __publicField(_b, "listener"), __publicField(_b, "hideError"), _b), mt$1 = [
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
], ht$1 = "__ui:error-center-instance__", O$2 = class O {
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
    return D$2.get(ht$1, () => new it$2(mt$1), false, false);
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
}, gt$1 = /^[+-]?(?:0|[1-9]\d*)\.\d+$/, _t$1 = /^[+-]?(?:0|[1-9]\d*)$/;
function en$1(e11, t6 = false) {
  if (h$3(e11)) {
    let n6 = e11.trim();
    switch (n6) {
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
        if (n6.startsWith("{") && n6.endsWith("}") || n6.startsWith("[") && n6.endsWith("]")) try {
          return JSON.parse(n6);
        } catch (e12) {
          O$2.on({
            group: "transformation",
            code: "error",
            details: e12
          });
        }
        else if (gt$1.test(n6)) {
          let e12 = parseFloat(n6);
          if (Number.isFinite(e12)) return e12;
        } else if (_t$1.test(n6)) {
          let e12 = parseInt(n6, 10);
          if (Number.isSafeInteger(e12)) return e12;
        } else if (t6 && l$3()) {
          let e12 = window;
          if (d$5(e12, n6) && u$8(e12[n6])) return e12[n6];
        }
    }
  }
  return e11;
}
var tn$1 = "ui-storage", nn$1 = () => D$2.get("__ui:data-storage__", () => ({})), k$3 = class k {
  constructor(e11, t6 = false, n6 = O$2.getItem()) {
    __publicField(this, "name");
    __publicField(this, "isSession");
    __publicField(this, "errorCenter");
    __publicField(this, "value");
    __publicField(this, "age");
    this.name = e11, this.isSession = t6, this.errorCenter = n6;
    let r4 = `${t6 ? "session" : "storage"}#${e11}`, i8 = nn$1();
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
    return `${tn$1}__${this.name}`;
  }
  static setPrefix(e11) {
    tn$1 = e11;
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
    if (l$3() && !_e$1()) try {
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
        if (i$7(t6)) return t6;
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
}, rn$2 = class rn {
  constructor() {
    __publicField(this, "storage", new k$3("__ui:cookie-block__"));
  }
  get() {
    return this.storage.get() ?? false;
  }
  set(e11 = true) {
    this.storage.set(e11);
  }
}, an$2 = "__ui:cookie-block__", on$1 = class on {
  static get() {
    return this.getItem().get();
  }
  static set(e11 = true) {
    this.getItem().set(e11);
  }
  static getItem() {
    return D$2.get(an$2, () => new rn$2());
  }
}, sn$1 = "__ui:cookie-storage__", cn$2 = 604800, ln$1 = /[;\r\n]/g, un$2 = (_c = class {
  static get(e11, t6, n6) {
    var _a3;
    let r4 = ((_a3 = this.getListener) == null ? void 0 : _a3.call(this, e11)) ?? this.initItems()[e11];
    return r4 === void 0 && t6 !== void 0 ? this.setItem(e11, S$1(t6), n6, false) : en$1(r4);
  }
  static set(e11, t6, n6) {
    return this.setItem(e11, S$1(t6), n6);
  }
  static remove(e11, t6) {
    this.set(e11, "", {
      ...t6,
      age: -1
    });
  }
  static update() {
    this.hasDom() && (D$2.remove(sn$1), this.initItems());
  }
  static reset() {
    this.getListener = void 0, this.getListenerRaw = void 0, this.setListener = void 0, D$2.remove(sn$1);
  }
  static init(e11, t6, n6) {
    this.getListener = e11, this.getListenerRaw = t6, this.setListener = n6;
  }
  static hasDom() {
    return l$3() && !_e$1();
  }
  static setItem(e11, t6, n6, r4 = true) {
    if (on$1.get()) return t6;
    let i8 = C$1(t6, {
      isArrayString: false,
      isBooleanString: true
    });
    if (!r4 && i8 === "") return t6;
    if (this.initItems()[e11] = i8 === "" ? void 0 : t6, this.setListener) this.setListener(e11, i8, this.format(e11, i8, n6), n6);
    else if (this.hasDom()) try {
      document.cookie = this.format(e11, i8, n6);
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
  static format(e11, t6, n6) {
    return [
      `${encodeURIComponent(e11)}=${encodeURIComponent(t6)}`,
      this.toMaxAge(t6, n6 == null ? void 0 : n6.age),
      this.toSameSite(n6 == null ? void 0 : n6.sameSite),
      this.toPath(n6 == null ? void 0 : n6.path),
      this.toDomain(n6 == null ? void 0 : n6.domain),
      this.toSecure(n6 == null ? void 0 : n6.secure, n6 == null ? void 0 : n6.sameSite, n6 == null ? void 0 : n6.partitioned),
      this.toHttpOnly(n6 == null ? void 0 : n6.httpOnly),
      this.toPartitioned(n6 == null ? void 0 : n6.partitioned),
      ...this.toArguments(n6 == null ? void 0 : n6.arguments)
    ].filter(Boolean).join("; ");
  }
  static initItems() {
    return D$2.get(sn$1, () => {
      var _a3;
      if (this.hasDom()) try {
        return this.parse(document.cookie);
      } catch {
        return /* @__PURE__ */ Object.create(null);
      }
      let e11 = (_a3 = this.getListenerRaw) == null ? void 0 : _a3.call(this);
      return p$7(e11) ? this.parse(e11) : /* @__PURE__ */ Object.create(null);
    });
  }
  static parse(e11) {
    let t6 = /* @__PURE__ */ Object.create(null);
    if (!p$7(e11)) return t6;
    let n6 = et$2(e11, ";"), r4 = n6.length;
    for (let e12 = 0; e12 < r4; e12++) {
      let [r5, i8] = et$2(n6[e12].trim(), "=", 2);
      if (r5 && i8) {
        let e13 = this.decode(r5);
        Object.hasOwn(t6, e13) || (t6[e13] = this.decode(i8));
      }
    }
    return t6;
  }
  static toArguments(e11) {
    return e11 === void 0 ? [] : t$q(e11) ? e11.map((e12) => e12.replace(ln$1, "")) : Object.entries(e11).map(([e12, t6]) => `${e12}=${C$1(t6)}`.replace(ln$1, ""));
  }
  static toDomain(e11) {
    let t6 = e11 == null ? void 0 : e11.replace(ln$1, "");
    return t6 ? `Domain=${encodeURIComponent(t6)}` : void 0;
  }
  static toHttpOnly(e11) {
    return e11 ? "HttpOnly" : void 0;
  }
  static toMaxAge(e11, t6) {
    return `Max-Age=${encodeURIComponent(e11 === "" ? -1 : t6 ?? cn$2)}`;
  }
  static toPartitioned(e11) {
    return e11 ? "Partitioned" : void 0;
  }
  static toPath(e11) {
    return `Path=${(e11 == null ? void 0 : e11.replace(ln$1, "")) || "/"}`;
  }
  static toSameSite(e11) {
    return `SameSite=${encodeURIComponent(e11 ?? "Strict")}`;
  }
  static toSecure(e11, t6, n6) {
    return e11 || (t6 == null ? void 0 : t6.toLowerCase()) === "none" || n6 ? "Secure" : void 0;
  }
}, __publicField(_c, "getListener"), __publicField(_c, "getListenerRaw"), __publicField(_c, "setListener"), _c), dn$2 = () => D$2.get("__ui:cookie-items__", () => ({})), fn$1 = class e {
  constructor(e11) {
    __publicField(this, "name");
    __publicField(this, "value");
    __publicField(this, "options", {});
    this.name = e11;
    let t6 = dn$2();
    if (e11 in t6) return t6[e11];
    this.value = un$2.get(this.name), t6[e11] = this;
  }
  get(e11, t6) {
    return this.value === void 0 && e11 !== void 0 && this.set(e11, t6), this.value;
  }
  set(e11, t6) {
    this.value = S$1(e11), Object.assign(this.options, t6), this.update();
  }
  static getInstance(t6) {
    return dn$2()[t6] ?? new e(t6);
  }
  remove(e11) {
    this.set(void 0, e11);
  }
  update() {
    un$2.set(this.name, this.value, this.options);
  }
}, pn$1 = "ui-geo-code", mn$1 = "en-GB", hn$1 = class hn {
  constructor(e11) {
    __publicField(this, "valueDefault");
    __publicField(this, "storage", new k$3("__ui:geo-code__"));
    __publicField(this, "location");
    this.valueDefault = e11, this.location = this.findLocation();
  }
  get() {
    return this.location;
  }
  set(e11, t6) {
    return this.location = x$1(e11) ?? mn$1, t6 && (this.storage.set(this.location), this.getCookie().set(this.location)), this;
  }
  getCountry() {
    return y$1(this.location, true);
  }
  getLanguage() {
    return b$1(this.location, true);
  }
  setValueDefault(e11) {
    return this.valueDefault = e11, this.location = this.findLocation(), this;
  }
  getCookie() {
    return fn$1.getInstance(pn$1);
  }
  findLocation() {
    return x$1(this.getCookie().get()) ?? this.findLocationDom() ?? x$1(S$1(this.valueDefault)) ?? mn$1;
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
}, gn$1 = 60, _n$1 = 2, er$1 = "0", tr$1 = class tr {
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
    let t6 = Math.abs(this.value), n6 = Math.trunc(t6 / gn$1).toString().padStart(_n$1, er$1), r4 = (t6 % gn$1).toString().padStart(_n$1, er$1);
    return this.value > 0 ? `-${n6}:${r4}` : `+${n6}:${r4}`;
  }
  normalize(e11) {
    return Number.isFinite(e11) && Math.trunc(e11) || 0;
  }
}, nr$1 = class nr {
  constructor() {
    __publicField(this, "location", new hn$1());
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
    return ge$1(fe$1(e11) ?? this.getList()[0], e11);
  }
  getByCodeFull(e11) {
    return v$1.getByCodeFull(e11);
  }
  getByCountry(e11) {
    return v$1.getByCountry(e11);
  }
  getByLanguage(e11) {
    return v$1.getByLanguage(e11);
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
    return v$1.get();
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
    return v$1.add(e11, t6), this.updateItem(), this;
  }
  addList(e11) {
    return e11 && (v$1.addList(e11), this.updateItem()), this;
  }
  find(e11) {
    return this.getByCode(e11);
  }
  toStandard(e11, t6, n6) {
    return he$1(e11, t6, n6);
  }
  getTimezoneObject() {
    return this.timezone ?? (this.timezone = new tr$1());
  }
  updateItem() {
    this.item = this.getByCode(this.location.get());
  }
}, rr$1 = "__ui:geo-instance__", A$3 = class A {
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
  static toStandard(e11, t6, n6) {
    return this.getObject().toStandard(e11, t6, n6);
  }
};
function ir(e11) {
  return l$3() && e11 === window;
}
function j$3(e11) {
  if (!f$5(e11)) return l$3() ? h$3(e11) ? document.querySelector(e11) ?? void 0 : ir(e11) ? document.body ?? void 0 : e11 : h$3(e11) ? void 0 : e11;
}
function ar$1(e11) {
  return ir(e11) ? e11 : j$3(e11);
}
function or(e11) {
  var _a3;
  return (e11 == null ? void 0 : e11.isConnected) || !!((_a3 = j$3(e11)) == null ? void 0 : _a3.closest("html"));
}
function M$3(e11) {
  return t$q(e11) ? e11 : [e11];
}
var sr = class {
  constructor(e11, t6 = ["click"], n6, r4, i8) {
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
    this.listener = n6, this.options = r4, this.detail = i8, this.element = ar$1(e11), this.elementControl = j$3(e11), this.type = M$3(t6);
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
    return this.elementControlEdit || (this.elementControl = j$3(e11)), this.element = t6, this.reset(), this;
  }
  setElementControl(e11) {
    return this.elementControl = j$3(e11), this.elementControlEdit = !f$5(this.elementControl), this.elementControlEdit || (this.elementControl = j$3(this.element)), this;
  }
  setListener(e11) {
    return this.listener = e11, this;
  }
  setOptions(e11) {
    return this.activity ? (this.stop(), this.options = e11, this.start()) : this.options = e11, this;
  }
  setType(e11) {
    return this.type = M$3(e11), this.reset(), this;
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
    return this.activity && (this.activity = false, this.activityItems.forEach(({ element: e11, type: t6, listener: n6, observer: r4 }) => {
      r4 ? r4.disconnect() : n6 ? e11 == null ? void 0 : e11.removeEventListener(t6, n6, this.options) : e11 == null ? void 0 : e11.removeEventListener(t6, this.listenerRecent, this.options);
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
      let e11 = false, t6 = this.activityItems, n6 = (n7) => {
        e11 || (e11 = true, requestAnimationFrame(() => {
          this.activity && this.activityItems === t6 && this.listenerRecent(n7), e11 = false;
        }));
      };
      return this.element.addEventListener("scroll", n6, this.options), this.element.addEventListener("resize", n6, this.options), this.activityItems.push({
        element: this.element,
        type: "scroll",
        listener: n6
      }, {
        element: this.element,
        type: "resize",
        listener: n6
      }), true;
    }
    return false;
  }
}, ei$1 = /^[+-]?[0-9]+(\.[0-9]+)?$/;
function N$3(e11) {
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
async function F$3(...[e11, ...t6]) {
  return await S$1(e11, ...t6);
}
function I$3(e11, t6) {
  return e11.includes(t6);
}
function R$3(e11, t6) {
  if (r$3(e11) && t6) {
    for (let n6 in e11) if (Object.hasOwn(e11, n6) && !w$1(n6) && t6(e11[n6], n6, e11) === false) break;
  }
}
var oa = /^([\s\S]+)([-+]\d{2}:?\d{2}|Z)$/i, sa = /^(\d{4})(\d{2})(\d{2})$/, ca = /^(\d{4})(\d{2})$/, la = /^(\d{4})(\d{2})(\d{2}) (\d{2}):(\d{2}):(\d{2})$/, ua = /^\d{4}-\d{2}-\d{2}$/, da = /^\d{4}-\d{2}$/, fa = /^\d{4}$/, pa = /^\d{2}:\d{2}$/, ma = /^\d{2}:\d{2}:\d{2}$/;
function z$3(e11) {
  if (e11 instanceof Date) return e11;
  if (f$5(e11)) return /* @__PURE__ */ new Date();
  if (typeof e11 == "number") return new Date(e11);
  let t6 = e11.trim();
  if (t6 === "") return /* @__PURE__ */ new Date(NaN);
  let n6 = oa.exec(t6), r4, i8, a2, o4;
  return n6 ? (r4 = n6[1].trim(), i8 = n6[2]) : (r4 = t6, i8 = A$3.getTimezoneFormat(true)), a2 = (o4 = sa.exec(r4)) ? `${o4[1]}-${o4[2]}-${o4[3]}T00:00:00` : (o4 = ca.exec(r4)) ? `${o4[1]}-${o4[2]}-01T00:00:00` : (o4 = la.exec(r4)) ? `${o4[1]}-${o4[2]}-${o4[3]}T${o4[4]}:${o4[5]}:${o4[6]}` : ua.test(r4) ? `${r4}T00:00:00` : da.test(r4) ? `${r4}-01T00:00:00` : fa.test(r4) ? `${r4}-01-01T00:00:00` : pa.test(r4) ? `2000-01-01T${r4}:00` : ma.test(r4) ? `2000-01-01T${r4}` : r4.replace(" ", "T"), /* @__PURE__ */ new Date(`${a2.trim()}${i8}`);
}
function ha(e11, t6) {
  return e11 ? o$4(e11, (e12) => e12 == null ? void 0 : e12[t6], true) : [];
}
var ga = /[^-+\d., ]+/g, _a2 = /( [0-9]{3}[ ,.]|[0-9] [0-9])/, eo = / /g, to = /,/g, no$1 = /,[0-9]{3}[,.]/, ro$1 = /[.][0-9]{3}[,.]/, io$1 = /[.]/g;
function B$3(e11) {
  if (typeof e11 == "bigint") return e11;
  if (typeof e11 == "number") return Number.isFinite(e11) && e11 || 0;
  if (h$3(e11) && p$7(e11)) {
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
], go = 32, V$3 = class e2 {
  constructor(t6 = A$3.getLocation(), n6) {
    __publicField(this, "geo");
    __publicField(this, "errorCenter");
    this.geo = A$3.find(t6);
    let r4 = this.getLocation();
    if (r4 in W$2) return W$2[r4];
    this.errorCenter = n6 ?? (l$3() ? O$2.getItem() : void 0), e2.setLocationItem(t6, r4), e2.setItem(r4, this);
  }
  static isItem(e11 = A$3.getLocation()) {
    return this.getLocation(e11) in W$2;
  }
  static getInstance(t6 = A$3.getLocation()) {
    let n6 = this.getLocation(t6);
    return n6 in W$2 ? W$2[n6] : new e2(t6);
  }
  static getLocation(e11 = A$3.getLocation()) {
    if (e11 in U$2) return U$2[e11];
    let t6 = A$3.find(e11);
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
    H$2 = e11, Object.keys(U$2).length > H$2 && (U$2 = /* @__PURE__ */ Object.create(null)), Object.keys(W$2).length > H$2 && (W$2 = /* @__PURE__ */ Object.create(null));
  }
  display(e11, t6) {
    var _a3;
    let n6 = { type: "language" }, r4;
    t6 && (h$3(t6) ? n6.type = t6 : n6 = {
      ...n6,
      ...t6
    });
    try {
      this.hasIntl() && Intl.DisplayNames !== void 0 && (e11 ? r4 = new Intl.DisplayNames(this.getLocation(), n6).of(e11) : n6.type === "language" ? r4 = new Intl.DisplayNames(this.getLocation(), n6).of(this.geo.language) : n6.type === "region" && (r4 = new Intl.DisplayNames(this.getLocation(), n6).of(this.geo.country)));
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
    let n6 = {
      type: "language",
      style: t6
    };
    return this.display(A$3.getByCode(e11).language, n6);
  }
  countryName(e11, t6) {
    let n6 = {
      type: "region",
      style: t6
    };
    return this.display(e11, n6);
  }
  fullName(e11, t6, n6, r4) {
    var _a3;
    let i8 = ((_a3 = this.geo) == null ? void 0 : _a3.nameFormat) ?? "fl", a2 = r4 && t6 ? `${t6[0].toUpperCase()}.` : t6, o4 = r4 && n6 ? `${n6[0].toUpperCase()}.` : n6, s3;
    switch (i8) {
      case "fsl":
        s3 = `${a2}${o4 ? ` ${o4}` : ""} ${e11}`;
        break;
      case "lf":
        s3 = `${e11} ${a2}`;
        break;
      case "lsf":
        s3 = `${e11}${o4 ? ` ${o4}` : ""} ${a2}`;
        break;
      default:
        s3 = `${a2} ${e11}`;
    }
    return s3;
  }
  number(e11, t6) {
    var _a3;
    return ((_a3 = this.numberObject(t6)) == null ? void 0 : _a3.format(B$3(e11))) || e11.toString();
  }
  decimal() {
    var _a3, _b2;
    return ((_b2 = (_a3 = this.numberObject()) == null ? void 0 : _a3.formatToParts(1.2).find((e11) => e11.type === "decimal")) == null ? void 0 : _b2.value) || ".";
  }
  currency(e11, t6, n6 = false) {
    let r4 = {
      style: "currency",
      currencyDisplay: "symbol",
      ...h$3(t6) ? { currency: t6 } : t6 || {}
    }, i8 = e11.toString().replace(ao$1, (...e12) => (r4.currency = String(e12[2]).toUpperCase(), String(e12[1])));
    if (n6) {
      let t7 = this.numberObject(r4);
      return t7 ? ha(t7.formatToParts(B$3(e11)).filter((e12) => !I$3(co, e12.type)), "value").join("") : e11.toString();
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
    let n6 = {
      style: "unit",
      ...h$3(t6) ? { unit: t6 } : t6 || {}
    }, r4 = e11.toString().replace(oo, (...e12) => (n6.unit = String(e12[2]).toLowerCase(), String(e12[1])));
    return this.number(r4, n6);
  }
  sizeFile(e11, t6 = "byte") {
    let n6 = B$3(e11);
    if (n6 > 1024 && h$3(t6)) switch (t6) {
      case "byte":
        return this.sizeFile(n6 / 1024, "kilobyte");
      case "kilobyte":
        return this.sizeFile(n6 / 1024, "megabyte");
      case "megabyte":
        return this.sizeFile(n6 / 1024, "gigabyte");
      case "gigabyte":
        return this.sizeFile(n6 / 1024, "terabyte");
      case "terabyte":
        return this.sizeFile(n6 / 1024, "petabyte");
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
    return this.percent(B$3(e11) / 100, t6);
  }
  plural(e11, t6, n6, r4) {
    var _a3;
    let i8 = B$3(e11), a2 = t6.split("|");
    if (a2.length > 1) try {
      if (this.hasIntl() && Intl.PluralRules !== void 0) {
        let e12 = new Intl.PluralRules(this.getLocation(), n6).select(i8), t7;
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
  date(e11, t6, n6, r4) {
    let i8 = z$3(e11), a2 = h$3(n6), o4 = this.dateOptions(t6, a2 ? n6 : "short");
    return r4 && (o4.hour12 = false), a2 || Object.assign(o4, n6), i8.toLocaleString(this.getLocation(), o4);
  }
  relative(e11, t6, n6) {
    let r4 = z$3(e11), i8 = n6 || /* @__PURE__ */ new Date(), a2 = {
      numeric: "auto",
      ...h$3(t6) ? { style: t6 } : t6 || {}
    }, o4 = "second", s3 = (r4.getTime() - i8.getTime()) / 1e3;
    return Math.abs(s3) >= 60 && (o4 = "minute", s3 /= 60, Math.abs(s3) >= 60 && (o4 = "hour", s3 /= 60, Math.abs(s3) >= 24 && (o4 = "day", s3 /= 24, Math.abs(s3) >= 30 && (o4 = "month", s3 /= 30, Math.abs(s3) >= 12 && (o4 = "year", s3 /= 12))))), this.relativeByValue(s3, o4, a2);
  }
  relativeLimit(e11, t6, n6, r4, i8, a2, o4) {
    let s3 = z$3(e11), c3 = n6 || /* @__PURE__ */ new Date(), l3 = new Date(c3), u2 = new Date(c3);
    return l3.setDate(c3.getDate() - t6), u2.setDate(c3.getDate() + t6), s3 >= l3 && s3 <= u2 ? this.relative(s3, r4, c3) : this.date(s3, a2, i8, o4);
  }
  relativeByValue(e11, t6, n6) {
    var _a3;
    let r4 = {
      numeric: "auto",
      ...h$3(n6) ? { style: n6 } : n6 || {}
    };
    try {
      if (this.hasIntl() && Intl.RelativeTimeFormat !== void 0) return new Intl.RelativeTimeFormat(this.getLocation(), r4).format(Math.round(B$3(e11)), t6);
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
      if (this.hasIntlDateTimeFormat()) return new Intl.DateTimeFormat(this.getLocation(), { month: t6 || "long" }).format(z$3(e11));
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
        let n6 = new Date(2e3, 0, 1), r4 = new Intl.DateTimeFormat(this.getLocation(), { month: e11 || "long" });
        for (let e12 = 0; e12 < 12; e12++) n6.setMonth(e12), t6.push({
          label: r4.format(n6).replace(so, (e13) => e13.toUpperCase()),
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
      if (this.hasIntlDateTimeFormat()) return new Intl.DateTimeFormat(this.getLocation(), { weekday: t6 || "long" }).format(z$3(e11));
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
        let n6 = new Date(2e3, 0, 2), r4 = new Intl.DateTimeFormat(this.getLocation(), { weekday: e11 || "long" }), i8 = this.geo.firstDay === "Mo" ? 1 : this.geo.firstDay === "Sa" ? -1 : this.geo.firstDay === "Fr" ? -2 : 0;
        n6.setDate(n6.getDate() + i8);
        for (let e12 = 0; e12 < 7; e12++) t6.push({
          label: r4.format(n6).replace(so, (e13) => e13.toUpperCase()),
          value: n6.getDay()
        }), n6.setDate(n6.getDate() + 1);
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
      let n6 = new Intl.Collator(this.getLocation());
      return [...e11].sort((e12, r4) => n6.compare(...t6(e12, r4)));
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
    e11 in W$2 || (Object.keys(W$2).length >= H$2 && (W$2 = /* @__PURE__ */ Object.create(null)), H$2 > 0 && (W$2[e11] = t6));
  }
  static setLocationItem(e11, t6) {
    e11 in U$2 || (Object.keys(U$2).length >= H$2 && (U$2 = /* @__PURE__ */ Object.create(null)), H$2 > 0 && (U$2[e11] = t6));
  }
  dateOptions(e11, t6 = "short") {
    let n6 = {};
    return I$3(lo, e11) && (n6.year = "numeric"), I$3(uo, e11) && (n6.month = t6), I$3(fo, e11) && (n6.day = "2-digit"), I$3(po, e11) && (n6.hour = "2-digit"), I$3(mo, e11) && (n6.minute = "2-digit"), I$3(ho, e11) && (n6.second = "2-digit"), n6;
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
}, H$2 = go, U$2 = /* @__PURE__ */ Object.create(null), W$2 = /* @__PURE__ */ Object.create(null);
var ds = /[^\w-. ]+/g, fs = /[ ._]+/g, ps = new RegExp("(?<=[A-Z])[A-Z]", "g"), ms = /-+([a-zA-Z0-9])/g, hs = /^[A-Z]/, gs = /-+$/;
function K$3(e11) {
  if (!e11) return "";
  let t6 = e11.trim();
  return t6 ? t6.replace(ds, "").replace(fs, "-").replace(ps, (e12) => e12.toLowerCase()).replace(ms, (e12, t7) => t7.toUpperCase()).replace(hs, (e12) => e12.toLowerCase()).replace(gs, "") : "";
}
var el = 120, tl$1 = "--LOAD--", nl = /^@/, rl = (_d = class {
  static is(e11) {
    return e11 in this.icons || this.getName(e11) in this.icons;
  }
  static async get(e11, t6 = "", n6 = 18e4) {
    let r4 = this.getRaw(e11, t6);
    if (h$3(r4)) return r4 === tl$1 && n6 > 0 ? (await this.wait(), this.get(e11, t6, n6 - el)) : r4 === tl$1 ? "" : r4;
    try {
      let t7 = await S$1(r4), n7 = i$7(t7) ? t7.default : t7;
      if (!h$3(n7)) {
        let e12 = /* @__PURE__ */ TypeError("Icon loader must resolve to a string or a module with a string default export");
        return O$2.on({
          group: "icons",
          code: "invalid",
          details: e12
        }), "";
      }
      return this.add(e11, n7), n7;
    } catch (e12) {
      return O$2.on({
        group: "icons",
        code: "error",
        details: e12
      }), "";
    }
  }
  static getAsync(e11, t6 = "") {
    let n6 = this.getRaw(e11, t6);
    return h$3(n6) && n6 !== tl$1 ? n6 : "";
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
function dl(e11, t6, n6) {
  let r4 = j$3(e11), i8 = ul(t6);
  if (!r4 || !("setAttribute" in r4) || !i8) return false;
  let a2 = S$1(n6);
  return f$5(a2) ? (r4.removeAttribute(i8), true) : typeof a2 == "boolean" ? ((function(e12, t7, n7) {
    t7.startsWith("aria-") ? e12.setAttribute(t7, n7 ? "true" : "false") : n7 ? e12.setAttribute(t7, "") : e12.removeAttribute(t7);
  })(r4, i8, a2), true) : h$3(a2) || typeof a2 == "number" && Number.isFinite(a2) || typeof a2 == "bigint" ? (r4.setAttribute(i8, a2.toString()), true) : false;
}
function fl(e11, t6, n6) {
  if (f$5(t6) || w$1(t6)) return false;
  let r4 = j$3(e11);
  if (!r4) return false;
  let a2 = Reflect.get(r4, t6), s3 = S$1(n6);
  return i$7(a2) && i$7(s3) ? ((function(e12, t7) {
    o$4(t7, (t8, n7) => {
      w$1(n7) || (e12[n7] = S$1(t8));
    });
  })(a2, s3), true) : Reflect.set(r4, t6, s3);
}
var pl = /\s*!important\s*$/i;
function ml(e11, t6) {
  let n6 = j$3(e11);
  if (!n6 || !("style" in n6) || !n6.style) return false;
  let r4 = n6.style, a2 = S$1(t6);
  return h$3(a2) ? (r4.cssText = a2, true) : i$7(a2) ? (R$3(a2, (e12, t7) => {
    let n7 = S$1(e12), i8 = t7.startsWith("--") ? t7 : ul(t7);
    f$5(n7) ? r4.removeProperty(i8) : r4.setProperty(i8, ...(function(e13) {
      let t8 = String(e13);
      return pl.test(t8) ? [t8.replace(pl, ""), "important"] : [t8, void 0];
    })(n7));
  }), true) : false;
}
function hl(e11, t6, n6) {
  if (!t6 || w$1(t6)) return false;
  let r4 = j$3(e11);
  return r4 ? t6 === "style" && ml(r4, n6) || !(t6 in r4) && dl(r4, t6.toString(), n6) ? true : fl(r4, t6, n6) : false;
}
function J$3(e11, t6 = "div", n6, r4) {
  if (!l$3()) return;
  let a2 = document.createElement(t6);
  return u$8(n6) ? n6(a2) : i$7(n6) && o$4(n6, (e12, t7) => {
    hl(a2, t7, e12);
  }), a2;
}
var rd = /[-.*+?^${}()|[\]\\/]/g;
function Q$2(e11) {
  return s$3(e11).replace(rd, (e12) => e12 === "-" ? "\\x2d" : `\\${e12}`);
}
function tp(e11, t6 = "ig", n6 = ":value") {
  let r4 = Q$2(e11);
  return new RegExp(n6.replace(/:value/g, () => r4), t6);
}
function gm(e11) {
  return typeof File == "function" && e11 instanceof File;
}
function ah(e11, t6, n6) {
  if (h$3(e11)) {
    let r4 = J$3(void 0, "img");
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
function sh(e11, t6 = 0, n6 = "auto", r4, i8) {
  if (!l$3() || !(t6 > 0)) return;
  let a2 = ah(e11);
  if (a2) {
    let { naturalWidth: e12, naturalHeight: o4 } = a2;
    if (e12 > 0 && o4 > 0 && (e12 > t6 && (n6 === "auto" || n6 === "width") || o4 > t6 && (n6 === "auto" || n6 === "height"))) {
      let s3 = oh(a2, n6), c3 = document.createElement("canvas"), l3 = c3.getContext("2d");
      if (l3) {
        c3.width = Math.max(1, Math.round(s3 ? t6 : e12 / o4 * t6)), c3.height = Math.max(1, Math.round(s3 ? o4 / e12 * t6 : t6)), l3.imageSmoothingEnabled = true, l3.imageSmoothingQuality = "high", l3.drawImage(a2, 0, 0, c3.width, c3.height);
        try {
          return i8 === void 0 ? c3.toDataURL(r4) : c3.toDataURL(r4, i8);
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
    let n6 = j$3(e11);
    if (n6) return p$7(n6.id) || n6.setAttribute("id", ig()), t6 ? `#${CSS.escape(n6.id)}${t6}`.trim() : n6.id;
  }
  return ig();
}
function lg(e11) {
  return r$3(e11) ? (t$q(e11) ? e11 : Object.values(e11))[0] : e11;
}
function h_(e11, t6) {
  return t6 in e11 && typeof e11[t6] == "number" ? e11[t6] : 0;
}
function g_(e11, t6, n6 = "smooth") {
  if (!l$3() || !r$3(e11) || !r$3(t6) || !u$8(e11.getBoundingClientRect) || !u$8(t6.getBoundingClientRect)) return;
  let i8 = e11.getBoundingClientRect(), a2 = t6.getBoundingClientRect(), o4 = h_(e11, "clientTop"), s3 = h_(e11, "clientLeft"), c3 = a2.top - (i8.top + o4), d4 = a2.left - (i8.left + s3);
  u$8(e11.scrollBy) ? e11.scrollBy({
    top: c3,
    left: d4,
    behavior: n6
  }) : "scrollTop" in e11 && "scrollLeft" in e11 && (e11.scrollTop += c3, e11.scrollLeft += d4);
}
function p1(e11, t6) {
  if (!l$3() || !(e11 instanceof HTMLElement)) return false;
  let n6 = e11.tagName.toLowerCase();
  return !!(n6 === "input" || n6 === "textarea" || n6 === "select" || e11.isContentEditable || e11.contentEditable === "true" || e11.getAttribute("contenteditable") === "true" || e11.getAttribute("contenteditable") === "") && (!e11.readOnly && !e11.disabled);
}
function m1(e11, t6) {
  if (!e11 || e11.isComposing) return false;
  let n6 = e11;
  return n6.key !== "Enter" && n6.key !== " " && n6.key !== "Spacebar" && n6.code !== "Enter" && n6.code !== "NumpadEnter" && n6.code !== "Space" && n6.keyCode !== 13 && n6.keyCode !== 32 ? false : t6 === void 0 ? !p1(e11.target) : !t6;
}
function g1(e11) {
  return p$7(e11) || N$3(e11);
}
function a0(e11, n6) {
  if (f$5(e11)) return false;
  if (t$q(n6)) {
    let t6 = n6.length;
    if (t6 === 0) return false;
    if (n6.includes(e11)) return true;
    if (N$3(e11)) {
      let r4 = B$3(e11);
      for (let e12 = 0; e12 < t6; e12++) {
        let t7 = n6[e12];
        if (N$3(t7) && B$3(t7) === r4) return true;
      }
    }
    return false;
  }
  return N$3(e11) && N$3(n6) ? B$3(e11) === B$3(n6) : e11 === n6;
}
function lv(e11, t6 = 1) {
  let n6 = async () => await F$3(e11) ?? void 0;
  return l$3() && t6 > 0 ? new Promise((e12, r4) => {
    let i8 = 0, a2 = () => {
      requestAnimationFrame(async () => {
        try {
          ++i8 < t6 ? a2() : e12(await n6());
        } catch (e13) {
          r4(e13);
        }
      });
    };
    a2();
  }) : n6();
}
function pv(e11) {
  let t6 = K$3(e11);
  return t6.length === 0 ? "" : t6.charAt(0).toUpperCase() + t6.slice(1);
}
function mv(e11) {
  return pv(e11);
}
function ey(e11, t6, n6) {
  return t6 ? new V$3(n6).number(e11) : e11;
}
function ty(e11, t6, n6, r4) {
  let i8 = B$3(e11), a2 = B$3(t6);
  return (t6 || t6 === 0) && a2 < i8 ? `${ey(a2, n6, r4)}+` : ey(i8, n6, r4);
}
function rn$1(e11, t6, n6) {
  let r4 = t6 == null ? void 0 : t6.id, i8 = t6 == null ? void 0 : t6.index, a2 = "";
  return h$3(e11) && (a2 += e11), n6 && (a2 += `.${n6}`), i8 && h$3(i8) && (a2 += `.${i8}`), r4 && (a2 += `.${r4}`), a2 || void 0;
}
function an$1(e11, t6, n6, r4) {
  let i8 = t6, a2 = t6 && "key" in t6;
  return t6 && a2 || (i8 = {
    ...t6,
    key: rn$1(e11, t6, r4)
  }), h$4(e11, i8, n6);
}
function G$2(e11, t6) {
  if (!e11) return { ...t6 };
  if (!t6) return { ...e11 };
  let n6 = {
    ...e11,
    ...t6
  };
  return e11.class && t6.class && (n6.class = [e11.class, t6.class]), e11.style && t6.style && (n6.style = [e11.style, t6.style]), n6;
}
function K$2(e11) {
  return /* @__PURE__ */ isRef(e11) ? e11.value : e11;
}
var cn$1 = class cn {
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
      let n6 = this.caching[e11];
      return n6 || (n6 = computed(() => this.computeModification(e11)), this.caching[e11] = n6), t6 ? mergeProps(n6.value, t6) : n6.value;
    }
    return t6;
  }
  render(e11, t6, n6, r4) {
    let i8 = this.renderOne(e11, t6, n6, r4);
    return i8 ? [i8] : [];
  }
  renderOne(e11, t6, n6, r4) {
    if (this.is(e11)) {
      let i8 = r4 ?? e11;
      return an$1(this.get(e11), this.getModification(i8, t6), n6, i8);
    }
  }
  renderAdd(e11, t6, n6, r4, i8) {
    return e11.push(...this.render(t6, n6, r4, i8)), this;
  }
  computeModification(e11) {
    var _a3;
    let t6 = K$2((_a3 = this.modification) == null ? void 0 : _a3[e11]);
    if (t6 && i$7(t6)) {
      let e12 = {};
      return o$4(t6, (t7, n6) => {
        e12[n6] = K$2(t7);
      }), e12;
    }
    return {};
  }
}, un$1 = class un {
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
    return o$4(e11.split(".", 2), (e12) => K$3(e12));
  }
}, dn$1 = class dn {
  constructor(e11, t6, n6) {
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
    this.props = t6, this.options = n6, this.naming = new un$1(e11), p$7(n6 == null ? void 0 : n6.components) && (this.components = new cn$1(n6.components, n6.compMod)), this.emits = n6 == null ? void 0 : n6.emits, this.attrs = useAttrs(), this.slots = useSlots();
  }
  getAttrs() {
    let { class: e11, style: t6, ...n6 } = this.attrs ?? {};
    return n6;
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
  initSlot(e11, t6, n6 = {}) {
    var _a3;
    if (u$8((_a3 = this.slots) == null ? void 0 : _a3[e11])) {
      let r4 = renderSlot(this.slots, String(e11), n6);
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
        let n6 = e12.item;
        e12.item = void 0, this.eventStops.delete(t6), this.eventStops.size === 0 && (this.eventStops = void 0), n6 == null ? void 0 : n6.stop();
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
  registerEventItem(e11, t6, n6) {
    return this.hasEventItem(e11) || (this.eventStops || (this.eventStops = /* @__PURE__ */ new Map()), this.eventStops.set(e11, { callback: t6 })), n6 && this.startEventItem(e11), this;
  }
  registerWatch(...e11) {
    for (let t6 of e11) t6 && (this.watchStops || (this.watchStops = []), this.watchStops.push(t6));
    return this;
  }
  startAnimationFrame(e11, t6) {
    if (this.stopAnimationFrame(), l$3()) {
      let t7, n6 = false;
      t7 = requestAnimationFrame((r4) => {
        n6 = true, t7 !== void 0 && (this.removeAnimationFrame(t7), t7 = void 0), e11(r4);
      }), n6 || this.registerAnimationFrame(t7);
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
  startTimeout(e11, t6 = 0, n6 = tr2) {
    this.stopTimeout(n6);
    let r4 = setTimeout(() => {
      this.removeTimeout(n6, r4), e11();
    }, t6);
    return this.timeoutStops || (this.timeoutStops = /* @__PURE__ */ new Map()), this.timeoutStops.set(n6, r4), this;
  }
}, rr = class {
  constructor(e11, t6, n6, r4, i8, a2, o4, s3 = true) {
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
    this.props = e11, this.element = t6, this.naming = n6, this.components = r4, this.slots = i8, this.emits = a2, this.constructors = o4, s3 && getCurrentInstance() && (onMounted(() => {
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
    return d$5(this.instances, e11) && !!this.instances[e11];
  }
  getInstance(e11) {
    var _a3;
    let t6 = this.instances[e11];
    if (!t6) {
      let n6 = this.getConstructor(e11);
      n6 && ((_a3 = this.scope) == null ? void 0 : _a3.active) && this.scope.run(() => {
        var _a4, _b2;
        let r4 = ((_b2 = (_a4 = this.constructorItems[e11]) == null ? void 0 : _a4.parameters) == null ? void 0 : _b2.call(_a4)) ?? [];
        t6 = new n6(...r4), this.instances[e11] = t6, this.isLifecycle(t6) && (t6.setScope(this.scope), this.isMounted.value && this.callLifecycle("onMounted", [t6]));
      });
    }
    return t6;
  }
  callInstance(e11, t6, n6) {
    var _a3;
    let r4 = (_a3 = this.constructorItems[e11]) == null ? void 0 : _a3.canCreate;
    if (this.hasInstance(e11) || f$5(r4) || S$1(r4)) {
      let n7 = this.getInstance(e11);
      if (n7) return t6(n7);
    }
    return S$1(n6);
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
    R$3(this.constructorItems, (e11, t6) => {
      (e11 == null ? void 0 : e11.conditions) && watch(e11.conditions, (e12) => {
        e12 && this.getInstance(t6);
      }, { immediate: true });
    });
  }
};
function q$2(e11) {
  return /* @__PURE__ */ isRef(e11) ? e11 : /* @__PURE__ */ ref(e11);
}
var J$2 = class J {
  static run(e11) {
    return this.getScope().run(e11);
  }
  static getScope() {
    return D$2.get("__ui:effect-scope-global__", () => effectScope(true));
  }
}, Y$2 = class Y {
  static get() {
    return D$2.get("__ui:geo-ref__", () => /* @__PURE__ */ shallowRef(A$3.get()));
  }
  static set(e11) {
    A$3.set(e11, true), this.get().value = A$3.get();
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
    A$3.setValueDefault(e11), this.get().value = A$3.get();
  }
  static getProjection(e11, t6) {
    return D$2.get(e11, () => {
      let e12 = () => computed(() => this.get().value[t6]);
      return J$2.run(e12) ?? e12();
    });
  }
}, ar = class extends sr {
  constructor(e11, t6, n6 = ["click"], r4, i8, a2) {
    let o4 = q$2(e11), s3 = q$2(t6);
    super(o4.value, n6, r4, i8, a2), s3.value && this.setElementControl(s3.value), watch(o4, (e12) => this.setElement(e12)), watch(s3, (e12) => this.setElementControl(e12)), getCurrentScope() && onScopeDispose(() => this.stop());
  }
};
function lr(e11) {
  return K$2(S$1(e11));
}
var ur = class {
  constructor(e11) {
    __publicField(this, "selected");
    __publicField(this, "index", computed(() => {
      let e11 = lr(this.selected);
      if (!t$q(e11)) return e11;
      let t6 = /* @__PURE__ */ new Set();
      for (let n6 of e11) t6.add(this.getKey(n6));
      return t6;
    }));
    this.selected = e11;
  }
  has(e11) {
    let t6 = this.index.value;
    return t6 instanceof Set ? t6.has(this.getKey(e11)) : a0(e11, t6);
  }
  getKey(e11) {
    return N$3(e11) ? B$3(e11) : e11;
  }
}, dr = class e3 {
  constructor(e11, t6, n6, r4, i8, a2, o4, s3, c3, l3 = 0, u2 = 9999999, d4) {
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
    __publicField(this, "data", computed(() => o$4(K$2(this.list) || [], (e11, t6) => this.initItem(t6, e11))));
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
      let e11 = this.getFocus(), t6 = this.getHighlight(), n6 = !f$5(this.getSelected());
      return o$4(this.data.value, (r4) => {
        var _a3;
        let i8 = n6 && this.selection.has(r4.index);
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
      let e11 = Number(K$2(this.min) || 0);
      return e11 > 0 && this.selectedListInGroup.value.length >= e11;
    }));
    __publicField(this, "isSelectedMax", computed(() => {
      let e11 = Number(K$2(this.max) || 9999999);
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
    this.list = e11, this.focus = t6, this.highlight = n6, this.highlightLengthStart = r4, this.filterMode = i8, this.selected = a2, this.keyValue = o4, this.keyLabel = s3, this.lite = c3, this.min = l3, this.max = u2, this.parent = d4, /* @__PURE__ */ isRef(e11) && watch(e11, () => {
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
    let n6 = this.mapItems.value, r4 = n6.findIndex((t7) => t7.index === e11.index);
    if (r4 !== -1) {
      let e12 = r4 + t6;
      if (e12 in n6) return n6[e12];
    }
    if (t6 > 0) return n6[0];
    if (t6 < 0) return n6[n6.length - 1];
  }
  getItemNext(e11) {
    return this.getItemByStep(e11, 1);
  }
  getItemPrev(e11) {
    return this.getItemByStep(e11, -1);
  }
  getIndexByStep(e11, t6) {
    let n6 = this.getItemByIndex(e11);
    if (n6) return this.getItemByStep(n6.item, t6);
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
    return t6.index in this.subList && K$2((_a3 = this.subList[t6.index]) == null ? void 0 : _a3.list) === K$2(t6.value) || (this.subList[t6.index] = new e3(t6.value, this.focus, this.highlight, this.highlightLengthStart, this.filterMode, this.selected, this.keyValue, this.keyLabel, this.lite, this.min, this.max, t6.index)), this.subList[t6.index];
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
  getIndex(e11, t6, n6, r4) {
    return !f$5(e11) && !r$3(e11) ? e11 : !f$5(t6) && !r$3(t6) ? t6 : n6 && r4;
  }
  initItem(e11, t6) {
    var _a3, _b2;
    if (i$7(t6)) {
      let n6 = t6[((_a3 = this.keyValue) == null ? void 0 : _a3.value) ?? "value"], r4 = t6[((_b2 = this.keyLabel) == null ? void 0 : _b2.value) ?? "label"] ?? n6, i8 = this.getIndex(t6.index, n6, e11, r4);
      return {
        ...t6,
        parent: this.parent,
        index: i8,
        type: t6.type ?? "item",
        label: r4,
        value: n6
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
}, ei = "__ui:router-item-ref__", X$2 = class X {
  static get() {
    return D$2.get(ei);
  }
  static set(e11) {
    D$2.set(ei, () => e11);
  }
  static getHref(e11, t6, n6, r4) {
    if (e11) {
      let i8 = this.getLink(e11, t6, n6, r4);
      if (i8) return { href: i8 };
    }
    return {};
  }
  static getLink(e11, t6, n6, r4) {
    var _a3;
    return (_a3 = this.get()) == null ? void 0 : _a3.resolve({
      name: e11,
      params: t6,
      query: n6,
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
    return i$7(e11) && "name" in e11 && h$3(e11.name) ? this.getHref(e11.name, e11.params, e11.query, e11.hash) : {};
  }
};
var no = (e11 = { rootMargin: "128px 0px" }) => {
  let t6 = {}, n6 = l$3() && "IntersectionObserver" in window ? new IntersectionObserver((e12) => {
    e12.forEach((e13) => {
      var _a3;
      let n7 = ag(e13.target);
      (_a3 = t6[n7]) == null ? void 0 : _a3.forEach((t7) => {
        t7.status.value = e13.isIntersecting, t7.ratio.value = e13.intersectionRatio, t7.entry.value = e13;
      });
    });
  }, e11) : void 0;
  return {
    intersectionObserver: n6,
    getItem(e12, n7) {
      if (!e12) return;
      let r4 = ag(e12);
      for (let e13 of t6[r4] ?? []) if (!n7 || e13.status === n7) return e13;
    },
    addLazyItem(e12) {
      let r4 = /* @__PURE__ */ shallowRef(!n6);
      if (n6) {
        let i8;
        i8 = watch(e12, (e13, a2, o4) => {
          if (e13) {
            let a3 = ag(e13), s3 = t6[a3] ?? /* @__PURE__ */ new Set(), c3 = s3.values().next().value, l3 = {
              status: r4,
              ratio: /* @__PURE__ */ shallowRef((c3 == null ? void 0 : c3.ratio.value) ?? 0),
              entry: /* @__PURE__ */ shallowRef(c3 == null ? void 0 : c3.entry.value),
              stopWatch: () => i8 == null ? void 0 : i8()
            };
            t6[a3] = s3, s3.add(l3), c3 && (r4.value = c3.status.value), s3.size === 1 && n6.observe(e13), o4(() => {
              s3.delete(l3), s3.size === 0 && (n6.unobserve(e13), delete t6[a3]);
            });
          }
        }, { immediate: true });
      }
      return r4;
    },
    removeLazyItem: (e12) => {
      var _a3;
      if (e12) {
        let n7 = ag(e12);
        n7 in t6 && ((_a3 = t6[n7]) == null ? void 0 : _a3.forEach((e13) => e13.stopWatch()));
      }
    },
    disconnectLazy: () => n6 == null ? void 0 : n6.disconnect()
  };
}, ro = () => D$2.get("__ui:lazy-item-by-margin-ref__", () => []), io = (e11) => {
  let t6 = ro(), n6 = t6.find((t7) => t7.rootMargin === e11);
  if (n6) return n6.item;
  let r4 = no({ rootMargin: e11 });
  return t6.push({
    rootMargin: e11,
    item: r4
  }), r4;
}, ao = (e11, t6 = "128px 0px") => {
  let n6 = io(t6), r4 = effectScope(), i8 = r4.run(() => n6.addLazyItem(e11));
  return {
    lazyItemStatus: i8,
    get lazyItem() {
      return n6.getItem(e11.value, i8);
    },
    removeLazyItem: () => {
      r4.stop();
    }
  };
};
function us(e11 = getCurrentScope()) {
  let t6 = 0, n6 = () => (e11 == null ? void 0 : e11.active) !== false, r4 = (t7) => {
    if (n6()) return e11 ? e11.run(t7) : t7();
  };
  return {
    scope: e11,
    is: n6,
    run: r4,
    runAsync: async (e12) => {
      if (!n6()) return;
      let i8 = ++t6, a2 = () => i8 === t6 && n6();
      try {
        let t7 = await r4(() => e12(a2));
        return a2() ? t7 : void 0;
      } catch (e13) {
        if (a2()) throw e13;
      }
    }
  };
}
var $$2 = "functional";
function ac(e11, t6) {
  return l$3() ? watchEffect((t7) => {
    let n6 = true;
    t7(() => {
      n6 = false;
    }), e11(() => n6, t7);
  }, t6) : () => {
  };
}
function oc(e11, t6, n6, r4) {
  let i8 = /* @__PURE__ */ shallowRef(S$1(t6)), { is: a2, run: o4 } = us(), c3 = true, l3 = async (t7) => {
    try {
      let r5 = await F$3(e11);
      t7() && a2() && r5 !== n6 && (i8.value = r5);
    } catch (e12) {
      t7() && a2() && (i8.value = void 0, O$2.on({
        group: $$2,
        code: "computed-async",
        details: e12
      }));
    }
  }, u2 = () => {
    c3 && a2() && (c3 = false, o4(() => ac(l3)));
  };
  return computed(() => (u2(), i8.value), r4);
}
function tl(e11, t6 = {}, n6 = "value", r4 = false) {
  let i8 = h$3(t6), a2 = i8 ? t6 : n6, o4 = i8 ? void 0 : t6;
  return f$5(e11) ? { ...o4 } : i$7(e11) && (d$5(e11, a2) || r4) ? G$2(o4, e11) : G$2(o4, { [a2]: e11 });
}
var t$p = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => alertCircle_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, n$a = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => arrowBottomLeftLg_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, r$2 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => arrowBottomRightLg_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, i$6 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => arrowDownLg_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, a$2 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => arrowLeftLg_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, o$3 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => arrowRightLg_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, s$2 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => arrowSortingH_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, c$4 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => arrowSortingV_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, l$2 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => arrowTopLeftLg_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, u$7 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => arrowTopRightLg_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, d$4 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => arrowUpLg_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, f$4 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => bank_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, p$6 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => barChart01_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, m$4 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => barChart02_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, h$2 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => bonusPossible01_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, g = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => bonusPossible02_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, _ = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => book_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, v = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => bookmarkCheck_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, y = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => bookmarkMinus_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, b = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => bookmarkPlus_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, x = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => bookmark_svg$1);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, S = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => briefcase01_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, C = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => briefcase02_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, w = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => briefcase03_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, T$1 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => browser_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, E$1 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => calendar_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, D$1 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => camera_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, O$1 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => cart01_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, k$2 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => cart02_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, A$2 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => catalog01_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, j$2 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => catalog02_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, M$2 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => changeDown_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, N$2 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => changeUp_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, P$2 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => checkCircle_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, F$2 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => checkMd_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, I$2 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => checkSm_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, L$2 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => chevronDown_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, R$2 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => chevronLeft_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, z$2 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => chevronRight_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, B$2 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => chevronUp_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, V$2 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => circle_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, H$1 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => clock_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, U$1 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => cloudDown_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, W$1 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => cloudUp_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, G$1 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => cloud_svg$1);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, K$1 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => component_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, q$1 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => copy_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, J$1 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => creditCard_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Y$1 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => crown01_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, X$1 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => dashboard01_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Z$1 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => dashboard02_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Q$1 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => dataflow01_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, $$1 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => dataflow02_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, ee = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => deliveryPackage01_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, te = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => deliveryPackage02_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, ne = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => deliveryPackage03_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, re = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => deliveryTruck_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, ie = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => diamond01_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, ae = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => diamond02_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, oe = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => dotsH_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, se = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => dotsV_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, ce = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => download_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, le$1 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => edit01_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, ue$1 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => edit02_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, de$1 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => edit03_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, fe = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => eyeOff_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, pe = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => eyeOn_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, me = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => file01_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, he = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => file02_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, ge = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => filterAsc_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, _e = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => filterDesc_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, ve = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => folder01_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, ye = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => folder02_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, be = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => folder03_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, xe = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => folderAdd01_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Se = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => folderRemove01_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Ce = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => gift01_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, we = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => gift02_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Te = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => grabber01_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Ee = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => heart_svg$1);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, De = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => helpCircle_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Oe = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => home01_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, ke = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => home02_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Ae = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => image01_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, je = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => image02_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Me = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => image03_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Ne = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => infoCircle_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Pe = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => layout01_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Fe = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => layout02_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Ie = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => layout03_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Le = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => layout04_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Re = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => layoutColumn_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, ze = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => layoutFeed_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Be = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => layoutGrid_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Ve = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => layoutList_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, He = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => lightBulb01_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Ue = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => lightBulb02_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, We = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => link01_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Ge = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => link02_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Ke = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => locationGlobe_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, qe = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => locationMap_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Je = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => locationPin_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Ye = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => locationPointerOff_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Xe = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => locationPointer_svg$1);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Ze = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => login_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Qe = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => logout_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, $e = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => mail01_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, et$1 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => mail02_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, tt2 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => maximize01_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, nt$1 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => maximize_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, rt$1 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => menu01_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, it$1 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => menu02_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, at$1 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => menu03_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, ot$1 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => messageDots01_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, st$1 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => messageDots02_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, ct$1 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => messageText01_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, lt$1 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => messageText02_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, ut$1 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => minimize02_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, dt = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => minimize_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, ft = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => minusCircle_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, pt = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => minusMd_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, mt = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => minusSm_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, ht = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => minusSquare_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, gt = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => mobile_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, _t = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => monitor_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, vt = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => mouse_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, yt = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => notificationOff_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, bt = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => notificationOn_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, xt = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => notification_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, St = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => paperClip_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Ct = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => phone_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, wt = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => placeholder_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Tt = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => plusCircle_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Et = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => plusMd_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Dt = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => plusSm_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Ot = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => plusSquare_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, kt = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => receipt_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, At = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => refresh_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, jt = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => safe_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Mt = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => save_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Nt = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => searchMd_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Pt = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => searchXl_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Ft = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => send01_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, It = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => send02_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Lt = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => settings01_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Rt = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => settings02_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, zt = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => settings03_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Bt = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => share01_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Vt = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => share02_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Ht = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => bookmark_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Ut = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => cloud_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Wt = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => heart_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Gt = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => locationPointer_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Kt = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => xClear_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, qt = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => square_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Jt = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => statusDot02_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Yt = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => statusDot_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Xt = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => tag_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Zt = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => thumbsDown_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, Qt = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => thumbsUp_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, $t = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => trashFull_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, en = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => trashX_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, tn = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => trash_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, nn = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => upload_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, rn2 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => user01_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, an = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => user02_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, on2 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => userAdd_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, sn = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => userCheck_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, cn2 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => userDown_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, ln = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => userGroup_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, un2 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => userId_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, dn2 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => userLeft_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, fn = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => userRemove_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, pn = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => userRight_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, mn = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => userUp_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, hn2 = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => wallet_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, gn = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => xCircle_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, _n = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => xMd_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, vn = async () => {
  var _a3;
  return (_a3 = await __vitePreload(async () => {
    const { default: __vite_default__ } = await Promise.resolve().then(() => xSm_svg);
    return { default: __vite_default__ };
  }, true ? void 0 : void 0)) == null ? void 0 : _a3.default;
}, yn = () => {
  rl.add("alert-circle", t$p), rl.add("arrow-bottom-left-lg", n$a), rl.add("arrow-bottom-right-lg", r$2), rl.add("arrow-down-lg", i$6), rl.add("arrow-left-lg", a$2), rl.add("arrow-right-lg", o$3), rl.add("arrow-sorting-h", s$2), rl.add("arrow-sorting-v", c$4), rl.add("arrow-top-left-lg", l$2), rl.add("arrow-top-right-lg", u$7), rl.add("arrow-up-lg", d$4), rl.add("bank", f$4), rl.add("bar-chart-01", p$6), rl.add("bar-chart-02", m$4), rl.add("bonus-possible-01", h$2), rl.add("bonus-possible-02", g), rl.add("book", _), rl.add("bookmark-check", v), rl.add("bookmark-minus", y), rl.add("bookmark-plus", b), rl.add("bookmark", x), rl.add("briefcase-01", S), rl.add("briefcase-02", C), rl.add("briefcase-03", w), rl.add("browser", T$1), rl.add("calendar", E$1), rl.add("camera", D$1), rl.add("cart-01", O$1), rl.add("cart-02", k$2), rl.add("catalog-01", A$2), rl.add("catalog-02", j$2), rl.add("change-down", M$2), rl.add("change-up", N$2), rl.add("check-circle", P$2), rl.add("check-md", F$2), rl.add("check-sm", I$2), rl.add("chevron-down", L$2), rl.add("chevron-left", R$2), rl.add("chevron-right", z$2), rl.add("chevron-up", B$2), rl.add("circle", V$2), rl.add("clock", H$1), rl.add("cloud-down", U$1), rl.add("cloud-up", W$1), rl.add("cloud", G$1), rl.add("component", K$1), rl.add("copy", q$1), rl.add("credit-card", J$1), rl.add("crown-01", Y$1), rl.add("dashboard-01", X$1), rl.add("dashboard-02", Z$1), rl.add("dataflow-01", Q$1), rl.add("dataflow-02", $$1), rl.add("delivery-package-01", ee), rl.add("delivery-package-02", te), rl.add("delivery-package-03", ne), rl.add("delivery-truck", re), rl.add("diamond-01", ie), rl.add("diamond-02", ae), rl.add("dots-h", oe), rl.add("dots-v", se), rl.add("download", ce), rl.add("edit-01", le$1), rl.add("edit-02", ue$1), rl.add("edit-03", de$1), rl.add("eye-off", fe), rl.add("eye-on", pe), rl.add("file-01", me), rl.add("file-02", he), rl.add("filter-asc", ge), rl.add("filter-desc", _e), rl.add("folder-01", ve), rl.add("folder-02", ye), rl.add("folder-03", be), rl.add("folder-add-01", xe), rl.add("folder-remove-01", Se), rl.add("gift-01", Ce), rl.add("gift-02", we), rl.add("grabber-01", Te), rl.add("heart", Ee), rl.add("help-circle", De), rl.add("home-01", Oe), rl.add("home-02", ke), rl.add("image-01", Ae), rl.add("image-02", je), rl.add("image-03", Me), rl.add("info-circle", Ne), rl.add("layout-01", Pe), rl.add("layout-02", Fe), rl.add("layout-03", Ie), rl.add("layout-04", Le), rl.add("layout-column", Re), rl.add("layout-feed", ze), rl.add("layout-grid", Be), rl.add("layout-list", Ve), rl.add("light-bulb-01", He), rl.add("light-bulb-02", Ue), rl.add("link-01", We), rl.add("link-02", Ge), rl.add("location-globe", Ke), rl.add("location-map", qe), rl.add("location-pin", Je), rl.add("location-pointer-off", Ye), rl.add("location-pointer", Xe), rl.add("login", Ze), rl.add("logout", Qe), rl.add("mail-01", $e), rl.add("mail-02", et$1), rl.add("maximize-01", tt2), rl.add("maximize", nt$1), rl.add("menu-01", rt$1), rl.add("menu-02", it$1), rl.add("menu-03", at$1), rl.add("message-dots-01", ot$1), rl.add("message-dots-02", st$1), rl.add("message-text-01", ct$1), rl.add("message-text-02", lt$1), rl.add("minimize-02", ut$1), rl.add("minimize", dt), rl.add("minus-circle", ft), rl.add("minus-md", pt), rl.add("minus-sm", mt), rl.add("minus-square", ht), rl.add("mobile", gt), rl.add("monitor", _t), rl.add("mouse", vt), rl.add("notification-off", yt), rl.add("notification-on", bt), rl.add("notification", xt), rl.add("paper-clip", St), rl.add("phone", Ct), rl.add("placeholder", wt), rl.add("plus-circle", Tt), rl.add("plus-md", Et), rl.add("plus-sm", Dt), rl.add("plus-square", Ot), rl.add("receipt", kt), rl.add("refresh", At), rl.add("safe", jt), rl.add("save", Mt), rl.add("search-md", Nt), rl.add("search-xl", Pt), rl.add("send-01", Ft), rl.add("send-02", It), rl.add("settings-01", Lt), rl.add("settings-02", Rt), rl.add("settings-03", zt), rl.add("share-01", Bt), rl.add("share-02", Vt), rl.add("solid-bookmark", Ht), rl.add("solid-cloud", Ut), rl.add("solid-heart", Wt), rl.add("solid-location-pointer", Gt), rl.add("solid-x-clear", Kt), rl.add("square", qt), rl.add("status-dot-02", Jt), rl.add("status-dot", Yt), rl.add("tag", Xt), rl.add("thumbs-down", Zt), rl.add("thumbs-up", Qt), rl.add("trash-full", $t), rl.add("trash-x", en), rl.add("trash", tn), rl.add("upload", nn), rl.add("user-01", rn2), rl.add("user-02", an), rl.add("user-add", on2), rl.add("user-check", sn), rl.add("user-down", cn2), rl.add("user-group", ln), rl.add("user-id", un2), rl.add("user-left", dn2), rl.add("user-remove", fn), rl.add("user-right", pn), rl.add("user-up", mn), rl.add("wallet", hn2), rl.add("x-circle", gn), rl.add("x-md", _n), rl.add("x-sm", vn);
};
var e$2S = (e11) => `${e11}-a--static`;
var n$9 = class n {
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
  static control(e11, t6, n6, r4) {
    return {
      ...this.isDataToData("id", e11),
      ...this.controls(t6),
      ...this.haspopup(n6),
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
  static modal(e11 = true, t6, n6) {
    return {
      ...this.ariaModal(e11),
      ...this.labelledby(t6),
      ...this.describedby(n6)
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
  static valueMinMax(e11, t6, n6) {
    return {
      ...this.isDefinedToData("aria-valuenow", e11),
      ...this.isDefinedToData("aria-valuemin", t6),
      ...this.isDefinedToData("aria-valuemax", n6)
    };
  }
  static isDataToData(e11, t6) {
    return t6 ? { [e11]: t6 } : {};
  }
  static isDefinedToData(t6, n6) {
    return !f$5(n6) && n6 !== "" && !Number.isNaN(n6) ? { [t6]: n6 } : {};
  }
  static toBooleanOrToken(e11) {
    return h$3(e11) ? e11 : this.isTrueOrFalse(e11);
  }
};
var t$o = class t {
  constructor(e11, t6) {
    __publicField(this, "props");
    __publicField(this, "progress");
    this.props = e11, this.progress = t6;
  }
  get aria() {
    return n$9.disabled(!this.isEnabled);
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
  constructor(e11, t6, n6) {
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
    __publicField(this, "onKeydown", (e11, n6) => {
      this.isDisabled() || this.isTargetHref(e11) || m1(e11) && (this.onClick(e11, n6), e11.preventDefault());
    });
    this.props = e11, this.enabled = t6, this.emits = n6;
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
    return i$7(t6) && "name" in t6 ? X$2.rawToHref(t6) : h$3(t6) && t6 || i$7(t6) && "path" in t6 ? { href: ((_b2 = X$2.get()) == null ? void 0 : _b2.resolve(t6).href) ?? ((_c2 = this.props) == null ? void 0 : _c2.href) } : { href: (_d2 = this.props) == null ? void 0 : _d2.href };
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
    return t6 && this.isEnabled() ? (X$2.push(t6), true) : false;
  }
};
var u$6 = {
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
    this.props = e11, this.isActive = t6, this.visible = /* @__PURE__ */ ref(this.isActive() && B$3(this.props.delay ?? u$6.delay) <= 0);
  }
  static is(e11, t6) {
    return !!(t6 || e11.active);
  }
  setVisible(e11, t6) {
    let n6 = B$3(t6 ?? 0);
    n6 > 0 ? this.startTimeout(() => {
      this.visible.value = e11;
    }, n6) : this.visible.value = e11;
  }
  toHide() {
    this.setVisible(false, this.props.delayHide ?? u$6.delayHide);
  }
  toVisible() {
    this.setVisible(true, this.props.delay ?? u$6.delay);
  }
}, f$3 = "skeleton-status", p$5 = class i2 extends rr {
  constructor(a2, o4, s3, c3, l3, u2, d4, p5 = true) {
    super(a2, o4, s3, c3, l3, u2, d4, p5);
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
    this.classesSkeleton = i2.getClassesList(this.naming.getName()), getCurrentInstance() && (this.status = inject(f$3, void 0), provide(f$3, computed(() => this.isVisible())));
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
    return n$9.busy(this.isActive() || this.isVisible());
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
  constructor(e11, t6, n6) {
    __publicField(this, "props");
    __publicField(this, "naming");
    __publicField(this, "classesList");
    __publicField(this, "classesSkeleton");
    __publicField(this, "status", getCurrentInstance() ? inject(f$3, void 0) : void 0);
    this.props = e11, this.naming = t6, this.classesList = n6, this.classesSkeleton = p$5.getClassesListByDesign(t6.getDesign());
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
var c$3 = class c {
  constructor(e11, t6, n6, r4, i8, a2, o4, s3, c3, l3) {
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
    this.props = e11, this.naming = t6, this.classesExtra = n6, this.slots = r4, this.elementsExtra = i8, this.labelReplacing = a2, this.alternativeSlots = o4, this.skeleton = s3, this.tag = c3, this.ignoreLabelIfSlot = l3;
  }
  static is(e11, t6) {
    return !!(g1(e11 == null ? void 0 : e11.label) || t6 && ("default" in t6 && u$8(t6.default) || "label" in t6 && u$8(t6.label)));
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
  render(n6, r4 = {}) {
    var _a3;
    if (!this.is) return [];
    let i8 = [
      ...this.initLabel(),
      ...this.initLabelReplacing(),
      ...this.initSlot()
    ];
    return this.elementsExtra && i8.push(...this.elementsExtra()), n6 && i8.push(...n6), i8.length > 0 ? [an$1(((_a3 = lr(this.tag)) == null ? void 0 : _a3.trim()) || "span", mergeProps({
      id: this.id,
      class: this.getClassName()
    }, r4), i8, "label")] : [];
  }
  hasSlot() {
    return this.slots ? this.alternativeSlots ? "label" in this.slots && u$8(this.slots.label) : "default" in this.slots && u$8(this.slots.default) : false;
  }
  getClassName() {
    let e11 = [this.naming.getSubClass("label")], t6 = this.getSkeleton();
    return this.classesExtra && (t$q(this.classesExtra) ? e11.push(...this.classesExtra) : e11.push(this.classesExtra)), t6 && e11.push(t6.classes), e11;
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
    return this.ignoreLabelIfSlot && this.hasSlot() ? [] : g1((_a3 = this.labelReplacing) == null ? void 0 : _a3.value) ? [an$1("span", { innerHTML: this.labelReplacing.value }, void 0, "highlight")] : [];
  }
  initSlot() {
    if (this.slots) {
      if (this.alternativeSlots) {
        if ("label" in this.slots && u$8(this.slots.label)) return [this.slots.label({})];
      } else if ("default" in this.slots && u$8(this.slots.default)) return [this.slots.default({})];
    }
    return [];
  }
};
var i$3 = class i4 {
  constructor(e11, t6, n6, r4) {
    __publicField(this, "props");
    __publicField(this, "naming");
    __publicField(this, "components");
    __publicField(this, "extra");
    __publicField(this, "renderIcon", () => this.components && this.isIcon() ? this.components.render("icon", this.iconBind) : []);
    this.props = e11, this.naming = t6, this.components = n6, this.extra = r4;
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
  constructor(e11, t6, n6, r4, i8, a2, o4 = false, s3 = false) {
    super(e11, t6, n6, r4);
    __publicField(this, "props");
    __publicField(this, "naming");
    __publicField(this, "components");
    __publicField(this, "extra");
    __publicField(this, "turn");
    __publicField(this, "dir");
    __publicField(this, "start");
    __publicField(this, "end");
    this.props = e11, this.naming = t6, this.components = n6, this.extra = r4, this.turn = i8, this.dir = a2, this.start = o4, this.end = s3;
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
  constructor(e11, t6, n6, r4, i8, a2) {
    super(e11, t6, n6, r4, () => this.isTurn(), () => this.isDir(), true);
    __publicField(this, "props");
    __publicField(this, "naming");
    __publicField(this, "components");
    __publicField(this, "extra");
    __publicField(this, "extraIcon");
    __publicField(this, "extraTrailing");
    __publicField(this, "render", () => [...this.renderIcon(), ...this.renderIconTrailing()]);
    __publicField(this, "renderIconTrailing", () => this.components && this.isIconTrailing() ? this.components.render("icon", this.trailingBind, void 0, "iconTrailing") : []);
    this.props = e11, this.naming = t6, this.components = n6, this.extra = r4, this.extraIcon = i8, this.extraTrailing = a2;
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
    let n6 = this.getExtra(), r4 = lr(this.extraIcon);
    return n6 && r4 ? mergeProps(n6, r4) : r4 ?? n6;
  }
  getExtraTrailing() {
    let n6 = this.getExtra(), r4 = lr(this.extraTrailing);
    return n6 && r4 ? mergeProps(n6, r4) : r4 ?? n6;
  }
};
var s$1 = class s extends er {
  constructor(e11, t6, n6, r4, i8) {
    super();
    __publicField(this, "props");
    __publicField(this, "naming");
    __publicField(this, "components");
    __publicField(this, "extra");
    __publicField(this, "index");
    __publicField(this, "element", /* @__PURE__ */ shallowRef());
    __publicField(this, "exposeItems");
    __publicField(this, "hasInitElement", true);
    __publicField(this, "binds", computed(() => nt$2(this.toBinds())));
    __publicField(this, "render", (e11, t6, n6 = () => this.is, r4) => this.initRender(e11, t6, n6, r4));
    this.props = e11, this.naming = t6, this.components = n6, this.extra = r4, this.index = i8;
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
      let n6 = ((_b2 = (_a3 = this.element.value) == null ? void 0 : _a3[e11.method ?? e11.name]) == null ? void 0 : _b2.call(_a3, ...t6)) ?? e11.defaultValue;
      if (n6 === void 0 && e11.type !== "boolean") return n6;
      switch (e11.type) {
        case "boolean":
          return !!n6;
        case "number":
          return Number(n6);
        case "string":
          return String(n6);
        default:
          return n6;
      }
    };
  }
  getExtra() {
    return lr(this.extra);
  }
  getProps() {
    return nt$2(S$1(this.props) ?? {});
  }
  getPropsAttrs() {
    return this.propsAttrsName ? this.getProps()[this.propsAttrsName] : void 0;
  }
  initRender(e11, t6, n6 = () => this.is, r4) {
    return this.components && n6() ? this.components.render(this.name, this.getAttrs(t6), e11, r4 ?? this.index) : [];
  }
  toBinds() {
    let e11 = mergeProps(nt$2(this.getExtra() ?? {}), nt$2(this.getPropsAttrs() ?? {}), { class: this.getClassName() });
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
var o$2 = class o extends s$1 {
  constructor() {
    super(...arguments);
    __publicField(this, "name", "progress");
    __publicField(this, "propsAttrsName");
    __publicField(this, "hasInitElement", false);
    __publicField(this, "hasRendered", false);
    __publicField(this, "aria", computed(() => n$9.disabled(this.is)));
    __publicField(this, "render", (e11, t6, n6, r4) => {
      let i8 = this.initRender(e11, t6, n6 ?? (() => this.is || this.hasRendered), r4);
      return i8.length > 0 && (this.hasRendered = true), i8;
    });
  }
  static is(e11) {
    let t6 = e11 == null ? void 0 : e11.loading;
    return i$7(t6) ? t6.visible === void 0 || !!t6.visible : !!t6;
  }
  get is() {
    return o.is(this.getProps());
  }
  getClassName() {
    return this.naming.getSubClass("loading");
  }
  getExtra() {
    let e11 = this.getProps().loading, i8 = super.getExtra();
    return i$7(e11) && e11.visible === void 0 && e11.value === void 0 ? tl(mergeProps(e11, { visible: true }), i8, "visible", true) : tl(e11, i8, "visible", true);
  }
};
var e$2R = class e4 {
  constructor(e11, t6, n6) {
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
    this.naming = e11, this.enabled = t6, this.components = n6;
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
        item: t$o,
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
        item: c$3,
        canCreate: () => c$3.is(this.props, this.slots),
        parameters: () => [
          this.props,
          this.naming,
          void 0,
          this.slots
        ]
      },
      progress: {
        item: o$2,
        canCreate: () => o$2.is(this.props),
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
        item: e$2R,
        canCreate: () => e$2R.is(this.props),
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
    let e11 = { ...n$9.label(this.props.ariaLabel) }, t6 = this.callInstance("progress", (e12) => e12.aria.value);
    return t6 && Object.assign(e11, t6), this.isTagNotButton() ? {
      tabindex: "0",
      ...e11,
      ...n$9.role("button"),
      ...n$9.disabled(!this.i("enabled").isEnabled)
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
    let e11 = this.callInstance("icon", (e12) => e12.isIcon(), false), t6 = this.callInstance("skeleton", (e12) => e12.classes), n6 = {
      [this.naming.getStatusClass("icon")]: e11,
      [e$2S(this.naming.getDesign())]: true
    };
    return t6 && Object.assign(n6, t6), n6;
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
}, m$3 = class m extends dn$1 {
  constructor(e11, t6, n6, r4 = p$4) {
    super(e11, t6, n6);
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
var f$2 = class f extends rr {
  constructor() {
    super(...arguments);
    __publicField(this, "constructorItems", {
      enabled: {
        item: t$o,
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
      ...n$9.role(this.role),
      ...n$9.label(this.props.ariaLabel),
      ...this.i("enabled").isDisabled ? n$9.disabled(true) : {},
      ...this.ariaState
    } : n$9.hidden();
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
      if (e11 === "switch" || e11 === "checkbox") return n$9.checked(this.isActive());
      if (e11 === "button") return n$9.pressed(this.isActive());
    }
    return {};
  }
}, p$3 = { animationType: "type1" }, m$2 = class m2 extends dn$1 {
  constructor(e11, t6, n6, r4 = f$2) {
    super(e11, t6, n6);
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
var e$2Q = "constructor";
var i7 = 1280, a$1 = /^image\//, o$1 = class o2 {
  static isImage(e11) {
    return a$1.test(e11.type);
  }
  static getFileReader(e11) {
    return new Promise((n6) => {
      let r4 = new FileReader();
      r4.onerror = () => n6(this.onError(r4.error)), r4.onabort = () => n6(this.onError(r4.error)), r4.onload = () => n6(h$3(r4.result) ? r4.result : ""), r4.readAsDataURL(e11);
    });
  }
  static async getImageDataUrl(e11) {
    return this.isImage(e11) ? await this.getFileReader(e11) : "";
  }
  static async createImage(e11) {
    if (e11) try {
      let t6 = e11 instanceof File ? await this.getImageDataUrl(e11) : e11;
      return t6 ? await new Promise((n6, r4) => {
        let i8 = new Image();
        i8.onerror = () => n6(void 0), i8.onload = () => {
          try {
            n6({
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
      group: e$2Q,
      code: "image-file",
      details: t6
    }), "";
  }
};
var T = /* @__PURE__ */ (function(e11) {
  return e11.pdf = "pdf", e11.file = "file", e11.array = "array", e11.image = "image", e11.flag = "flag", e11.flagCompressed = "flag-compressed", e11.color = "color", e11.public = "public", e11.filled = "filled", e11.outlined = "outlined", e11.round = "round", e11.sharp = "sharp", e11.twoTone = "two-tone", e11.material = "material", e11.icon = "icon", e11;
})({}), E = /* @__PURE__ */ (function(e11) {
  return e11.x = "x", e11.y = "y", e11;
})({}), D = 7680, O2 = class {
  constructor(e11) {
    __publicField(this, "name");
    __publicField(this, "size", {
      width: 0,
      height: 0
    });
    __publicField(this, "offset", {
      width: D,
      height: D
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
      width: D,
      height: D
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
    let t6 = this.items, n6 = 0;
    for (let r4 of t6) r4.reset(), (!e11 || r4.isIn(e11)) && (t6[n6++] = r4);
    t6.length = n6;
  }
  static get items() {
    return D$2.get(le, () => []);
  }
  static find(e11) {
    return this.items.find((t6) => t6.is(e11));
  }
  static init(e11) {
    let t6 = new O2(e11);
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
        let n6 = k$1.get(e11.group), r4 = n6.width, i8 = n6.height, a2 = t6.offsetWidth, o4 = t6.offsetHeight;
        e11.setPercent(a2 > 0 && r4 > 0 ? e11.width / r4 * (n6.offsetWidth / a2) : 0, o4 > 0 && i8 > 0 ? e11.height / i8 * (n6.offsetHeight / o4) : 0);
      }
    });
  }
  static makeSize() {
    this.objectsAdaptive.forEach((e11) => {
      let t6 = e11.getElement();
      if (t6) {
        let n6 = t6.offsetWidth, r4 = t6.offsetHeight, i8 = k$1.get(e11.group).makeWidth(e11.width).makeHeight(e11.height);
        n6 > 0 && i8.makeOffsetWidth(n6), r4 > 0 && i8.makeOffsetHeight(r4);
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
  constructor(e11, t6, n6, r4) {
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
          case E.x:
            return t6.width ? t6.height * (this.elementSize.value.width * this.percent.value.width / t6.width) : 0;
          case E.y:
            return t6.height ? t6.width * (this.elementSize.value.height * this.percent.value.height / t6.height) : 0;
        }
      }
      return 0;
    }));
    __publicField(this, "factor", computed(() => {
      if (this.element.value) {
        let e11 = this.size.value, { width: t6, height: n6 } = this.elementSize.value;
        if (this.type === E.x && e11 > n6) return n6 / e11;
        if (this.type === E.y && e11 > t6) return t6 / e11;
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
    this.props = e11, this.element = t6, this.data = n6, this.isMounted = r4;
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
      case E.x:
        return `${100 * this.percent.value.width * t6}% auto`;
      case E.y:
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
    if (this.width && this.percent.value.width > 0) return E.x;
    if (this.height && this.percent.value.height > 0) return E.y;
  }
  get width() {
    return B$3(this.props.objectWidth ?? 0);
  }
  get height() {
    return B$3(this.props.objectHeight ?? 0);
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
    return t$q(t6) && t6.length > 0 && t6.length < 5;
  }
  get backgroundSize() {
    let e11 = this.size, t6 = e11.width === 0 ? 100 : e11.width, n6 = e11.height === 0 ? 100 : e11.height;
    return {
      width: `${100 / t6 * 100}%`,
      height: `${100 / n6 * 100}%`
    };
  }
  get coordinator() {
    let e11 = this.props.coordinator;
    if (this.is() && e11) {
      let t6 = this.getValue(e11[0]), n6 = e11.length > 1 ? this.getValue(e11[1]) : t6;
      return [
        t6,
        n6,
        e11.length > 2 ? this.getValue(e11[2]) : t6,
        e11.length > 3 ? this.getValue(e11[3]) : n6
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
    return N$3(e11) ? Math.min(100, Math.max(0, Number(e11))) : 0;
  }
}, N$1 = /%$/, P$1 = /["\\\n\r\f]/g, F$1 = class F {
  constructor(e11, t6, n6, r4) {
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
    this.props = e11, this.adaptive = t6, this.coordinator = n6, this.data = r4;
  }
  static is(e11) {
    return !!(e11 && I$3([
      T.file,
      T.image,
      T.array,
      T.icon,
      T.flag,
      T.public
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
    let n6 = this.data();
    if (n6.isImage()) {
      let r4 = n6.image.value;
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
    return p$7(e11) ? N$1.test(e11.toString()) ? this.getSize(e11, e11) : e11.toString() : null;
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
      let n6 = new URL(t6, z$1);
      return (n6.protocol === "https:" || n6.protocol === "http:") && n6.pathname.toLowerCase().endsWith(".pdf");
    }
    return gm(e11) && e11.type === "application/pdf";
  }
  static async get(e11) {
    if (!this.isPdf(e11)) return "";
    let t6 = h$3(e11) ? e11 : await o$1.getFileReader(e11);
    return t6 ? this.getSource(t6) : "";
  }
  static getSource(e11) {
    let [t6, n6] = et$2(e11, "#", 2), r4 = new URLSearchParams(n6);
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
    return this.isValid(e11) ? T.image : void 0;
  }
}, U = class t2 {
  constructor(t6, n6, r4, i8, a2) {
    __publicField(this, "props");
    __publicField(this, "lazy");
    __publicField(this, "type");
    __publicField(this, "uint8Array");
    __publicField(this, "isMounted");
    __publicField(this, "image");
    this.props = t6, this.lazy = n6, this.type = r4, this.uint8Array = i8, this.isMounted = a2;
    let o4 = oc(async () => ({
      source: this.props.value,
      image: await this.init()
    }), () => ({
      source: this.props.value,
      image: this.initSsr()
    }));
    this.image = computed(() => {
      let e11 = o4.value;
      if (this.type().get() !== T.pdf || (e11 == null ? void 0 : e11.source) === this.props.value) return e11 == null ? void 0 : e11.image;
    });
  }
  static is(e11) {
    return t2.isImage(e11) || e11 === T.pdf || e11 === T.public || e11 === T.icon || e11 === T.flag;
  }
  static isImage(e11) {
    return !!(e11 && I$3([
      T.file,
      T.image,
      T.array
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
      case T.pdf:
        if (h$3(e11) || e11 instanceof File) return await lv(), await B$1.get(e11);
        break;
      case T.array:
        return await this.uint8Array().createImage();
      case T.image:
      case T.file:
        try {
          if (!this.isMounted.value || L$1.is(this.props) && this.lazy().isLazy()) return this.initSsr();
          if (h$3(e11) || e11 instanceof File) return await o$1.createImage(H.getName(e11) ?? e11);
        } catch {
          O$2.on({
            group: e$2Q,
            code: "image-data"
          });
        }
        break;
      case T.public:
      case T.icon:
      case T.flag:
        if (h$3(e11)) return await rl.get(e11, this.props.url);
    }
  }
  initSsr() {
    let e11 = this.props.value;
    if (e11) switch (this.type().get()) {
      case T.image:
      case T.file:
        return h$3(e11) && (!this.props.lazy || this.props.tagImg) ? H.getName(e11) ?? e11 : void 0;
      case T.public:
      case T.icon:
      case T.flag:
        if (h$3(e11)) return rl.getAsync(e11, this.props.url);
    }
  }
}, W = class extends er {
  constructor(e11, t6, n6, r4) {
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
    this.data = e11, this.responsive = t6, this.type = n6, this.emits = r4;
  }
  static is(e11) {
    return U.isImage(e11);
  }
}, G = class t3 {
  constructor(e11, t6, n6, r4, i8) {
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
      if (t$q(this.props.picture)) return this.props.picture;
      let e11 = true, t6 = o$4(this.props.picture, (t7, n6) => {
        let r4 = N$3(n6);
        return r4 || (e11 = false), {
          key: n6,
          srcset: t7,
          media: `(width >= ${r4 ? `${n6}px` : n6})`
        };
      });
      return e11 ? t6.reverse() : t6;
    }));
    this.props = e11, this.background = t6, this.lazy = n6, this.position = r4, this.type = i8;
  }
  static is(e11) {
    return !!(e11 == null ? void 0 : e11.tagImg);
  }
  static isPicture(e11) {
    return t3.is(e11) && !!(e11 == null ? void 0 : e11.picture);
  }
  get styles() {
    let { x: e11, y: t6 } = this.position(), n6 = {
      "object-position": `${e11} ${t6}`,
      "--sys-transform-originX": e11,
      "--sys-transform-originY": t6
    };
    return this.isSize() && (n6["--sys-transform-scale"] = this.getSize()), n6;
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
    return N$3(e11) ? `${e11}w` : String(e11);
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
  constructor(e11, t6, n6) {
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
    this.props = e11, this.type = t6, this.emits = n6;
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
  constructor(e11, t6, n6) {
    __publicField(this, "props");
    __publicField(this, "data");
    __publicField(this, "type");
    __publicField(this, "item", computed(() => this.getIcon() || this.getFlag() || this.getPdf()));
    this.props = e11, this.data = t6, this.type = n6;
  }
  static is(e11) {
    return t4.isIcon(e11) || e11 === T.flagCompressed || e11 === T.pdf;
  }
  static isIcon(e11) {
    return !!(e11 && I$3([
      T.filled,
      T.outlined,
      T.round,
      T.sharp,
      T.twoTone,
      T.material
    ], e11));
  }
  get() {
    return this.item.value;
  }
  getFlag() {
    let e11 = this.props.value;
    if (this.type().get() === T.flagCompressed && e11) return String(e11).replace("f-", "").toUpperCase();
  }
  getIcon() {
    let e11 = this.type().get(), n6 = this.props.value;
    if (t4.isIcon(e11) && h$3(n6)) return n6.replace(rt, "");
  }
  getPdf() {
    if (this.type().get() === T.pdf) {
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
      let n6 = new Image();
      n6.onerror = () => t6(void 0), n6.onload = () => {
        t6({
          image: n6,
          src: e11,
          width: n6.naturalWidth,
          height: n6.naturalHeight
        });
      }, n6.src = e11;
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
          if (B$1.isPdf(e11)) return T.pdf;
          if (gm(e11)) return T.file;
          if (X2.is(e11)) return T.array;
        }
        if (h$3(e11) && p$7(e11)) {
          if (it2.test(e11)) return T.image;
          if (at.test(e11)) return T.color;
          if (ot.test(e11)) return T.public;
          if (Z.test(e11)) return T.material;
          if (st.test(e11)) return T.flag;
          if (ct.test(e11)) return T.flagCompressed;
          let t6 = lt.exec(e11);
          return t6 ? t6[1] : rl.is(e11) ? T.public : T.outlined;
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
      ...n$9.role("img"),
      ...p$7(this.props.alt) ? n$9.label(this.props.alt) : n$9.hidden()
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
      case T.outlined:
        t6["material-symbols-outlined"] = true;
        break;
      case T.round:
        t6["material-symbols-rounded"] = true;
        break;
      case T.sharp:
        t6["material-symbols-sharp"] = true;
        break;
      case T.filled:
      case T.material:
        t6["material-icons"] = true;
        break;
      case T.twoTone:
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
      case T.file:
      case T.image:
      case T.array:
        return {
          "background-image": this.i("background").image,
          "background-size": this.i("background").size.value,
          "background-position-x": this.i("position").x,
          "background-position-y": this.i("position").y
        };
      case T.icon:
        return { "background-image": this.i("background").image };
      case T.flag:
        return {
          "background-image": this.i("background").image,
          "background-size": "contain"
        };
      case T.public:
        return { "mask-image": this.i("background").image };
      case T.color:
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
}, ut = class extends dn$1 {
  constructor(e11, t6, n6, r4 = $) {
    super(e11, t6, n6);
    __publicField(this, "item");
    __publicField(this, "renderImg", () => h$4("span", this.propsImage, this.renderImgItem()));
    __publicField(this, "renderImgItem", () => h$4("img", mergeProps({ ...this.item.i("img").binds.value }, this.item.responsiveBinds ?? {})));
    __publicField(this, "renderPicture", () => {
      let e11 = this.item.i("img").picture.value, t6 = [];
      return e11 && e11.forEach((e12) => t6.push(h$4("source", e12))), t6.push(this.renderImgItem()), h$4("picture", this.propsImage, t6);
    });
    __publicField(this, "renderValue", () => {
      let e11 = this.item.i("type").get();
      return e11 === T.pdf ? h$4("object", this.item.valueBinds) : e11 === T.flagCompressed ? h$4("span", { class: `ui-sys-flags ui-sys-flags--${this.item.i("text").get()}` }) : this.item.callInstance("text", (e12) => e12.get());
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
var t$n = {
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
}, n$8 = {
  ...de,
  padding: "none"
};
var u$5 = /* @__PURE__ */ defineComponent({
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
  }, n$8),
  emits: ["load"],
  setup(n6, { expose: r4, emit: c3 }) {
    let u2 = c3, d4 = n6, f3 = computed(() => ({ main: {
      "c3-image": true,
      "c3-image--turn": d4.turn,
      "c3-image--disabled": d4.disabled,
      "c3-image--hide": d4.hide,
      "c3-image--adaptive": d4.adaptive,
      "c3-image--static": d4.static,
      [`c3-image--size--${d4.size}`]: I$3(t$n.size, d4.size),
      [`c3-image--padding--${d4.padding}`]: I$3(t$n.padding, d4.padding)
    } })), p5 = computed(() => ({})), m5 = new ut("c3.image", d4, {
      emits: u2,
      classes: f3,
      styles: p5
    }), h3 = m5.render();
    return r4(m5.expose()), (e11, n7) => (openBlock(), createBlock(unref(h3)));
  }
});
var t$m = u$5;
var t$l = t$m;
var t$k = {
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
}, n$7 = {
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
  }, n$7),
  emits: [
    "load",
    "click",
    "clickLite"
  ],
  setup(n6, { expose: r4, emit: l3 }) {
    let d4 = l3, f3 = n6, p5 = computed(() => ({ main: {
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
      [`c3-icon--animationType--${f3.animationType}`]: I$3(t$k.animationType, f3.animationType),
      "c3-icon--animationShow": f3.animationShow,
      "c3-icon--circle": f3.circle,
      "c3-icon--box": f3.box,
      "c3-icon--rect": f3.rect,
      [`c3-icon--size--${f3.size}`]: I$3(t$k.size, f3.size),
      [`c3-icon--padding--${f3.padding}`]: I$3(t$k.padding, f3.padding),
      "c3-icon--secondary": f3.secondary,
      "c3-icon--inverse": f3.inverse,
      "c3-icon--success": f3.success,
      "c3-icon--error": f3.error
    } })), m5 = computed(() => ({})), h3 = new m$2("c3.icon", f3, {
      emits: d4,
      classes: p5,
      styles: m5,
      components: { image: t$l }
    }), g2 = h3.render();
    return r4(h3.expose()), (e11, n7) => (openBlock(), createBlock(unref(g2)));
  }
});
var t$j = d$2;
var t$i = t$j;
var s2 = class {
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
    if (!d$5(this.list.value, e11)) return;
    let n6 = this.list.value[e11];
    if (n6) return S$1(n6);
  }
  initText(e11) {
    e11 && (this.list.value = {
      ...this.list.value,
      ...nt$2(e11)
    });
  }
}, c$2 = class r {
  constructor(e11) {
    __publicField(this, "props");
    __publicField(this, "texts", {});
    this.props = e11;
  }
  static get list() {
    return this.getObject().list;
  }
  static getObject() {
    return D$2.get("__ui:text-include-instance__", () => new s2());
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
    let t6 = d$5(this.texts, e11) ? this.texts[e11] : void 0;
    if (!t6) {
      let n6 = K$3(String(e11).replace(/^text/, ""));
      t6 = () => {
        let t7 = this.getProps();
        return this.getText(n6, t7 && d$5(t7, e11) ? t7[e11] : void 0);
      }, this.texts[e11] = t6;
    }
    return t6();
  }
  getProps() {
    return lr(this.props);
  }
  getText(e11, n6) {
    return n6 ? S$1(n6) : r.getObject().getGlobalText(e11);
  }
};
var f$1 = {
  clientOnly: true,
  max: 100,
  delay: 360,
  delayHide: 200,
  linear: true,
  indeterminate: "type1",
  position: "top"
}, p$2 = class p2 extends nr2 {
  constructor(e11, t6, n6) {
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
        let t6 = B$3(e11 ? this.props.delay ?? f$1.delay : this.props.delayHide ?? f$1.delayHide);
        t6 > 0 ? this.startTimeout(() => this.update(), t6) : this.update();
      }
    });
    this.props = e11, this.isValue = t6, this.isRender = n6;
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
  constructor(e11, t6, n6, r4, i8, a2, o4, s3 = true) {
    super(e11, t6, n6, r4, i8, a2, o4, s3);
    __publicField(this, "constructorItems", {
      text: {
        item: c$2,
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
      ...n$9.role(this.role),
      ...n$9.label(this.label),
      ...this.isValue() ? n$9.valueMinMax(Math.min(this.value, this.max), 0, this.max) : {}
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
    let e11 = B$3(this.props.max ?? f$1.max);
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
    return B$3(this.props.value ?? 0);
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
    return N$3(this.props.value) && this.value >= 0;
  }
}, h$1 = class h extends dn$1 {
  constructor(e11, t6, n6, r4 = m$1) {
    super(e11, t6, n6);
    __publicField(this, "item");
    __publicField(this, "renderCircle", () => {
      var _a3, _b2;
      return this.props.circular ? [h$4("circle", {
        class: (_a3 = this.classes) == null ? void 0 : _a3.value.circleSub,
        cx: "24",
        cy: "24",
        r: "20",
        ...n$9.hidden()
      }), h$4("circle", {
        class: (_b2 = this.classes) == null ? void 0 : _b2.value.circle,
        cx: "24",
        cy: "24",
        r: "20",
        ...n$9.hidden()
      })] : [];
    });
    __publicField(this, "renderPoint", () => this.props.linear && !this.props.circular && this.props.point && (this.item.isValue() || this.props.indeterminate === "type1") ? [h$4("span", {
      ...this.getKeyClass("point"),
      ...n$9.hidden()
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
      let n6 = [...this.renderCircle(), ...this.renderPoint()];
      return h$4(this.item.tag, mergeProps(this.getAttrs(), this.item.binds, {
        ref: this.element,
        class: (_a3 = this.classes) == null ? void 0 : _a3.value.main,
        style: (_b2 = this.styles) == null ? void 0 : _b2.value
      }), n6);
    }
  }
  initStyles() {
    return this.item.styles;
  }
};
var t$h = {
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
}, n$6 = {
  ...f$1,
  point: true,
  linear: true,
  indeterminate: "type3",
  position: "top",
  size: "sm"
};
var u$4 = /* @__PURE__ */ defineComponent({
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
  }, n$6),
  setup(n6, { expose: r4, emit: c3 }) {
    let u2 = c3, d4 = n6, f3 = computed(() => ({ main: {
      "c3-progress": true,
      "c3-progress--point": d4.point,
      "c3-progress--linear": d4.linear && !d4.circular,
      "c3-progress--circular": d4.circular,
      [`c3-progress--indeterminate--${d4.indeterminate}`]: I$3(t$h.indeterminate, d4.indeterminate),
      [`c3-progress--position--${d4.position}`]: I$3(t$h.position, d4.position),
      "c3-progress--dense": d4.dense,
      "c3-progress--inverse": d4.inverse,
      [`c3-progress--size--${d4.size}`]: I$3(t$h.size, d4.size),
      [`c3-palette c3-palette--${d4.palette}`]: I$3(t$h.palette, d4.palette)
    } })), p5 = computed(() => ({})), m5 = new h$1("c3.progress", d4, {
      emits: u2,
      classes: f3,
      styles: p5
    }), h3 = m5.render();
    return r4(m5.expose()), (e11, n7) => (openBlock(), createBlock(unref(h3)));
  }
});
var t$g = u$4;
var t$f = t$g;
var n$5 = class n3 {
  constructor(e11) {
    __publicField(this, "element");
    __publicField(this, "onScrollToX", (t6) => {
      let n6 = lr(this.element);
      n6 && !t6.ctrlKey && t6.deltaX === 0 && t6.deltaY !== 0 && this.isNotScrollSnap() && this.isScrollable(n6, t6.deltaY) && (t6.preventDefault(), n6.scrollLeft += Number(t6.deltaY));
    });
    this.element = e11;
  }
  get binds() {
    return { onWheel: this.onScrollToX };
  }
  isNotScrollSnap() {
    let n6 = lr(this.element);
    return n6 && l$3() ? getComputedStyle(n6).scrollSnapType !== "x mandatory" : true;
  }
  isScrollable(e11, t6) {
    let n6 = e11.scrollWidth - e11.clientWidth;
    return n6 <= 0 ? false : t6 > 0 ? e11.scrollLeft < n6 : e11.scrollLeft > 0;
  }
};
var n$4 = class n4 extends s$1 {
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
      ...nt$2({
        bleed: t6.horizontalScrollBleed,
        align: t6.horizontalScrollAlign
      })
    };
  }
};
var c$1 = class e9 extends er {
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
}, l$1 = class l extends rr {
  constructor(e11, t6, n6, r4, i8, a2, o4) {
    super(e11, t6, n6, r4, i8, a2, o4);
    __publicField(this, "constructorItems", {
      scroll: {
        item: n$5,
        parameters: () => [this.element]
      },
      selected: {
        item: c$1,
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
      classItemSelected: c$1.getClassName(this.naming),
      binds: { class: e11 }
    };
  }
  get tag() {
    return this.props.tag || "div";
  }
}, u$3 = {
  tag: "div",
  bleed: true,
  align: "stretch"
}, d$1 = class d2 extends dn$1 {
  constructor(e11, t6, n6, r4 = l$1) {
    super(e11, t6, n6);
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
var t$e = { align: [
  "block",
  "center",
  "left",
  "right"
] }, n$3 = {
  ...u$3,
  bleed: true,
  align: "stretch"
};
var u$2 = /* @__PURE__ */ defineComponent({
  name: "C3HorizontalScroll",
  __name: "C3HorizontalScroll",
  props: /* @__PURE__ */ mergeDefaults({
    bleed: { type: Boolean },
    tag: {},
    align: {}
  }, n$3),
  setup(n6, { expose: r4, emit: c3 }) {
    let u2 = c3, d4 = n6, f3 = computed(() => ({ main: {
      "c3-horizontalScroll": true,
      "c3-horizontalScroll--bleed": d4.bleed,
      [`c3-horizontalScroll--align--${d4.align}`]: I$3(t$e.align, d4.align)
    } })), p5 = computed(() => ({})), m5 = new d$1("c3.horizontalScroll", d4, {
      emits: u2,
      classes: f3,
      styles: p5
    }), h3 = m5.render();
    return r4(m5.expose()), (e11, n7) => (openBlock(), createBlock(unref(h3)));
  }
});
var t$d = u$2;
var t$c = t$d;
var r$1 = {};
var t$b = {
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
}, n$2 = {
  ...r$1,
  size: "md",
  primary: true
};
var f2 = /* @__PURE__ */ defineComponent({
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
  }, n$2),
  emits: ["click", "clickLite"],
  setup(n6, { expose: r4, emit: u2 }) {
    let f3 = u2, p5 = n6, m5 = computed(() => ({ main: {
      "c3-button": true,
      "c3-button--focus": p5.focus,
      "c3-button--disabled": p5.disabled,
      "c3-button--selected": p5.selected,
      "c3-button--readonly": p5.readonly,
      [`c3-button--adaptive--${p5.adaptive}`]: I$3(t$b.adaptive, p5.adaptive),
      [`c3-button--container--${p5.container}`]: I$3(t$b.container, p5.container),
      "c3-button--inverse": p5.inverse,
      "c3-button--grid": p5.grid,
      [`c3-button--textAlign--${p5.textAlign}`]: I$3(t$b.textAlign, p5.textAlign),
      [`c3-button--size--${p5.size}`]: I$3(t$b.size, p5.size),
      "c3-button--primary": p5.primary && !p5.secondary && !p5.outlined && !p5.ghost && !p5.link,
      "c3-button--secondary": p5.secondary,
      "c3-button--outlined": p5.outlined,
      "c3-button--ghost": p5.ghost,
      "c3-button--link": p5.link,
      "c3-button--roundedFull": p5.roundedFull,
      [`c3-palette c3-palette--${p5.palette}`]: I$3(t$b.palette, p5.palette)
    } })), h3 = computed(() => ({})), g2 = new m$3("c3.button", p5, {
      emits: f3,
      classes: m5,
      styles: h3,
      components: {
        icon: t$i,
        progress: t$f
      }
    }), _2 = g2.render();
    return r4(g2.expose()), (e11, n7) => (openBlock(), createBlock(unref(_2)));
  }
});
var t$a = f2;
var t$9 = t$a;
var o3 = class {
  constructor(e11, r4, o4) {
    __publicField(this, "index");
    __publicField(this, "emits");
    __publicField(this, "syncValue");
    __publicField(this, "nameCamelCase");
    __publicField(this, "nameModel");
    __publicField(this, "stopWatch");
    __publicField(this, "update", (e11) => {
      this.isValue() && (this.syncValue.value = e11);
    });
    this.index = e11, this.emits = r4, this.syncValue = o4, this.nameCamelCase = K$3(e11), this.nameModel = `model${mv(e11)}`, /* @__PURE__ */ isRef(o4) && (this.stopWatch = watch(o4, (e12) => {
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
    if (u$8(this.emits)) {
      let t6 = this.emits;
      t6(`update:${this.nameCamelCase}`, e11), t6(`update:${this.nameModel}`, e11);
    }
  }
};
function e$2P(e11) {
  return String(e11).replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, "\\a ").replace(/\r/g, "\\d ");
}
var k3 = class extends er {
  constructor(e11, t6, n6, r4) {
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
    this.data = e11, this.focus = t6, this.scroll = n6, this.selected = r4;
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
    return this.item.value = f$5(e11) ? void 0 : M$3(e11)[0], this;
  }
  toScroll() {
    let e11 = this.getElement(), t6 = this.scroll().elementHtml;
    return e11 && t6 && g_(t6, e11), this;
  }
  getElement() {
    var _a3;
    let e11 = this.get();
    if (!f$5(e11)) {
      let t6 = e$2P(e11);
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
      return this.data().data.value.forEach((n6) => {
        let r4 = n6.value, i8 = f$5(r4) ? "none" : String(r4);
        !f$5(r4) && !j.has(i8) ? e11[r4] = `${this.idDefault}-${t6++}-${i8}` : t6++;
      }), e11;
    }));
    this.data = e11;
  }
  getIdByValue(e11) {
    if (f$5(e11)) return "";
    let t6 = this.ids.value;
    return d$5(t6, e11) ? t6[e11] ?? String(e11) : String(e11);
  }
}, N = 384, P = class extends nr2 {
  constructor(e11, t6, n6) {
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
      let n6 = this.getItem(e11), r4 = this.getItem(t6);
      if (n6 && r4) {
        let e12 = this.getItemClassName(), t7 = n6.getBoundingClientRect(), i8 = r4.getBoundingClientRect(), a2 = i8.left - t7.left, o4 = `${a2}px ${a2 >= 0 ? "-" : "+"} var(--${e12}-gap, 0px)`;
        n6.style.setProperty(this.getStyleLeft(), o4), n6.style.setProperty(this.getStyleWidth(), `${i8.width}px`), this.reset(n6);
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
    this.element = e11, this.naming = t6, this.selected = n6;
  }
  getElement() {
    return lr(this.element);
  }
  getItem(e11) {
    var _a3;
    let t6 = t$q(e11) ? e11[0] : e11;
    if (f$5(t6)) return;
    let n6 = e$2P(t6);
    return ((_a3 = this.getElement()) == null ? void 0 : _a3.querySelector(`[data-value="${n6}"]`)) || void 0;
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
    let n6 = this.initSelected();
    this.item.value = n6, this.actualItem.value = n6;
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
    if (i$7(e11)) return e11[this.props.keyValue ?? "value"];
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
        item: o3,
        parameters: () => ["selected", this.emits]
      },
      scroll: {
        item: n$4,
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
      ...n$9.role("tablist"),
      ...n$9.orientation("horizontal")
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
}, B2 = class extends dn$1 {
  constructor(e11, t6, n6, r4 = R) {
    super(e11, t6, n6);
    __publicField(this, "item");
    __publicField(this, "renderItem", (e11, t6) => {
      var _a3, _b2;
      let n6 = this.item.i("selected").isSelected(t6.index), r4 = (_a3 = this.classes) == null ? void 0 : _a3.value.item, i8 = this.props.tag === void 0 ? {} : { tag: this.props.tag };
      return (_b2 = this.components) == null ? void 0 : _b2.renderOne(this.itemComponent, mergeProps(this.props.itemAttrs ?? {}, t6, e11.binds, i8, {
        key: t6.index,
        id: this.item.i("ids").getIdByValue(t6.value),
        onClick: this.item.onClick,
        class: [r4, n6 ? e11.classItemSelected : void 0]
      }));
    });
    __publicField(this, "renderList", (e11) => {
      let t6 = [];
      return this.initSlot("leading", t6), this.item.i("data").fullData.value.forEach((n6) => {
        let r4 = this.renderItem(e11, n6);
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
var r2 = class r3 extends s$1 {
  constructor() {
    super(...arguments);
    __publicField(this, "name", "badge");
    __publicField(this, "propsAttrsName", "badgeAttrs");
  }
  static is(e11) {
    return !!(g1(e11 == null ? void 0 : e11.badge) || (e11 == null ? void 0 : e11.badgeDot));
  }
  get is() {
    return r3.is(this.getProps());
  }
  getExtra() {
    let t6 = this.getProps(), n6 = super.getExtra();
    return t6.badgeDot ? {
      ...n6,
      dot: t6.badgeDot
    } : tl(t6.badge, n6, "label", true);
  }
};
var p$1 = class p3 extends rr {
  constructor() {
    super(...arguments);
    __publicField(this, "constructorItems", {
      badge: {
        item: r2,
        canCreate: () => r2.is(this.props),
        parameters: () => [
          this.props,
          this.naming,
          this.components,
          { overlap: "static" }
        ]
      },
      enabled: {
        item: t$o,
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
        item: c$3,
        canCreate: () => c$3.is(this.props, this.slots),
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
        item: o$2,
        canCreate: () => o$2.is(this.props),
        parameters: () => [
          this.props,
          this.naming,
          this.components,
          { circular: true }
        ]
      },
      ripple: {
        item: e$2R,
        canCreate: () => e$2R.is(this.props),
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
      ...n$9.role(this.props.role),
      ...n$9.labelledby(this.callInstance("label", (e11) => e11.is ? e11.id : void 0)),
      ...n$9.selected(!!this.props.selected),
      ...n$9.disabled(!!this.props.disabled)
    }, n6 = this.callInstance("progress", (e11) => e11.aria.value);
    return n6 && Object.assign(t6, n6), t6;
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
}, m4 = { role: "tab" }, h2 = class extends dn$1 {
  constructor(e11, t6, n6, r4 = p$1) {
    super(e11, t6, n6);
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
var a = class extends c$3 {
  constructor(t6, n6, r4, i8, a2, o4) {
    super(t6, n6, r4, i8, a2, computed(() => this.getNumber()), void 0, o4);
  }
  getNumber() {
    let e11 = this.getProps();
    if (N$3(e11.label)) return ty(e11.label, e11.labelMax, e11.formatting, e11.formatting ? e11.language || Y$2.getLanguage().value : void 0).toString();
  }
};
var c2 = class extends rr {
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
    return this.props.ariaLabel ? n$9.hidden() : {};
  }
  get autoHide() {
    return !this.props.dot && !this.callInstance("icon", (e11) => e11.isIcon(), false) && !this.callInstance("label", (e11) => e11.is, false);
  }
  get binds() {
    return n$9.label(this.props.ariaLabel);
  }
  get classes() {
    return { [this.naming.getStatusClass("hideAuto")]: this.autoHide };
  }
}, l2 = class extends dn$1 {
  constructor(e11, t6, n6, r4 = c2) {
    super(e11, t6, n6);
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
}, u$1 = {
  overlap: "rectangular",
  vertical: "top",
  horizontal: "right"
};
var t$8 = {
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
}, n$1 = {
  ...u$1,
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
  }, n$1),
  setup(n6, { expose: r4, emit: l$12 }) {
    let d4 = l$12, f3 = n6, p5 = computed(() => ({ main: {
      "c3-badge": true,
      "c3-badge--selected": f3.selected,
      "c3-badge--hide": f3.hide,
      "c3-badge--dot": f3.dot,
      [`c3-badge--overlap--${f3.overlap}`]: I$3(t$8.overlap, f3.overlap),
      [`c3-badge--vertical--${f3.vertical}`]: I$3(t$8.vertical, f3.vertical),
      [`c3-badge--horizontal--${f3.horizontal}`]: I$3(t$8.horizontal, f3.horizontal),
      "c3-badge--primary": f3.primary && !f3.secondary && !f3.outlined,
      "c3-badge--secondary": f3.secondary,
      "c3-badge--outlined": f3.outlined,
      [`c3-badge--size--${f3.size}`]: I$3(t$8.size, f3.size),
      [`c3-palette c3-palette--${f3.palette}`]: I$3(t$8.palette, f3.palette)
    } })), m5 = computed(() => ({})), h3 = new l2("c3.badge", f3, {
      emits: d4,
      classes: p5,
      styles: m5,
      components: { icon: t$i },
      compMod: { icon: { box: true } }
    }), g2 = h3.render();
    return r4(h3.expose()), (e11, n7) => (openBlock(), createBlock(unref(g2)));
  }
});
var t$7 = d3;
var t$6 = t$7;
var t$5 = {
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
}, n5 = { ...m4 };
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
  }, n5),
  emits: ["click", "clickLite"],
  setup(n6, { expose: r4, emit: d4 }) {
    let p5 = d4, m5 = n6, h$12 = computed(() => ({ main: {
      "c3-tabItem": true,
      "c3-tabItem--focus": m5.focus,
      "c3-tabItem--open": m5.open,
      "c3-tabItem--selected": m5.selected,
      "c3-tabItem--readonly": m5.readonly,
      "c3-tabItem--disabled": m5.disabled,
      [`c3-tabItem--adaptive--${m5.adaptive}`]: I$3(t$5.adaptive, m5.adaptive),
      [`c3-tabItem--container--${m5.container}`]: I$3(t$5.container, m5.container),
      [`c3-palette c3-palette--${m5.palette}`]: I$3(t$5.palette, m5.palette)
    } })), g2 = computed(() => ({})), _2 = new h2("c3.tabItem", m5, {
      emits: p5,
      classes: h$12,
      styles: g2,
      components: {
        icon: t$i,
        badge: t$6,
        progress: t$f
      }
    }), v2 = _2.render();
    return r4(_2.expose()), (e11, n7) => (openBlock(), createBlock(unref(v2)));
  }
});
var t$4 = p4;
var t$3 = t$4;
var t$2 = {
  ...z,
  divider: true
};
var u = /* @__PURE__ */ defineComponent({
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
  }, t$2),
  emits: [
    "click",
    "clickLite",
    "update:selected",
    "update:modelSelected"
  ],
  setup(n6, { expose: r4, emit: l3 }) {
    let u2 = l3, d4 = n6, f3 = computed(() => ({ main: {
      "c3-tabsNavigation": true,
      "c3-tabsNavigation--divider": d4.divider
    } })), p5 = computed(() => ({})), m5 = new V("c3.tabsNavigation", d4, {
      emits: u2,
      classes: f3,
      styles: p5,
      components: {
        horizontalScroll: t$c,
        tabItem: t$3
      }
    }), h3 = m5.render();
    return r4(m5.expose()), (e11, n7) => (openBlock(), createBlock(unref(h3)));
  }
});
var t$1 = u;
var t5 = t$1;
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
function resolveOption({ regions: regions2, country, language }) {
  const ordered = [...regions2.filter((region) => region.id === "global-delivery"), ...regions2.filter((region) => region.id !== "global-delivery")];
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
    const selectable = (option) => __props.hovered || __props.inline || __props.current || option.active;
    const chipWidths = { es: 52, en: 64, de: 64, ru: 72 };
    function choose(option, event) {
      event.stopPropagation();
      if (selectable(option)) emit2("pick", option.value);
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
    lang: { type: String, default: "en" }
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
        class: normalizeClass(["lang-window lang-dialog", { "lang-window--mobile": phone.value }]),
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
            createVNode(unref(t$9), {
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
                createVNode(unref(t$9), {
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
          createVNode(unref(t5), {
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
                    hovered: !phone.value && hovered.value === country.code && country.code !== __props.modelValue.country,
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
const SwitchLanguage = /* @__PURE__ */ _export_sfc(_sfc_main, [["__scopeId", "data-v-3f7de4c7"]]);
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
  "regions": {
    "en": {
      "africa": "Africa",
      "asia": "Asia",
      "oceania": "Australia and Oceania",
      "europe": "Europe",
      "north-america": "North America",
      "south-america": "South America",
      "global-delivery": "Global Delivery"
    },
    "de": {
      "africa": "Afrika",
      "asia": "Asien",
      "oceania": "Australien und Pazifik",
      "europe": "Europa",
      "north-america": "Nordamerika",
      "south-america": "Südamerika",
      "global-delivery": "Global Delivery"
    },
    "ru": {
      "africa": "Африка",
      "asia": "Азия",
      "oceania": "Австралия и Океания",
      "europe": "Европа",
      "north-america": "Северная Америка",
      "south-america": "Южная Америка",
      "global-delivery": "Global Delivery"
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
const brand = '<svg xmlns="http://www.w3.org/2000/svg" width="129" height="28" viewBox="0 0 129 28" fill="currentColor">\n<path fill="currentColor" d="M120.482 5.85398C118.084 5.85398 116.255 6.73041 114.963 8.48327L114.963 0L111.558 5.82097e-07V21.9108H114.963V19.6575C116.255 21.4486 118.079 22.3188 120.482 22.3188C122.657 22.3188 124.486 21.5361 126.031 19.9398C127.576 18.3434 128.333 16.3712 128.333 14.0858C128.333 11.7696 127.577 9.82935 126.031 8.23304C124.485 6.63672 122.657 5.85398 120.482 5.85398ZM116.383 17.6877C115.436 16.7175 114.968 15.528 114.968 14.0882C114.968 12.6485 115.441 11.459 116.383 10.5197C117.328 9.54954 118.526 9.07989 119.946 9.07989C121.366 9.07989 122.563 9.54954 123.509 10.5197C124.452 11.459 124.923 12.6505 124.923 14.0944C124.923 15.5342 124.451 16.7237 123.509 17.6938C122.563 18.6331 121.364 19.1028 119.946 19.1028C118.527 19.1028 117.328 18.6331 116.383 17.6938"/>\n<path fill="currentColor" d="M91.2824 3.82868e-07L87.8764 9.65182e-07V21.9108L91.2824 21.9108V3.82868e-07Z"/>\n<path fill="currentColor" d="M108.594 21.9108V6.25581L105.188 6.25581L105.188 15.3012C105.188 17.4769 103.627 19.0892 101.42 19.0892C99.0373 19.0892 97.652 17.6852 97.652 15.3493V6.26075L94.246 6.26075V15.9397C94.246 19.925 96.6076 22.3188 100.677 22.3188C102.546 22.3188 104.087 21.668 105.193 20.1407V21.9108H108.594Z"/>\n<path fill="currentColor" d="M78.6526 5.85399C76.3502 5.85399 74.3642 6.63674 72.7563 8.23306C71.1485 9.82937 70.3279 11.7696 70.3279 14.0858C70.3279 16.402 71.1472 18.3435 72.7563 19.9398C74.3655 21.5361 76.3502 22.3188 78.6526 22.3188C80.919 22.3188 82.8175 21.5361 84.379 19.9398C84.9106 19.4008 85.3656 18.7969 85.7322 18.1438L82.9641 16.5548C82.7415 16.9523 82.4647 17.3196 82.1409 17.647C81.7025 18.1133 81.1645 18.4839 80.5636 18.7336C79.9626 18.9833 79.3126 19.1062 78.6577 19.0942C75.8164 19.0942 73.7391 16.9123 73.7391 14.0858C73.7391 11.2593 75.8164 9.07744 78.6577 9.07744C79.3127 9.06558 79.9627 9.18878 80.5637 9.43867C81.1646 9.68857 81.7025 10.0593 82.1409 10.5258C82.4649 10.8531 82.7417 11.2204 82.9641 11.618L85.7373 10.0291C85.3698 9.37526 84.913 8.77128 84.379 8.23306C82.8175 6.63058 80.919 5.85399 78.6526 5.85399Z"/>\n<path fill="currentColor" d="M67.9959 2.40221e-07L64.5898 8.22538e-07V21.9108H67.9959V2.40221e-07Z"/>\n<path fill="currentColor" d="M52.7022 5.85399C55.0985 5.85399 56.9276 6.73042 58.2203 8.48329V6.26447L61.6263 6.26447L61.6263 21.9195H58.2203V19.6575C56.9276 21.4424 55.0985 22.3188 52.7022 22.3188C50.5258 22.3188 48.6981 21.5361 47.1533 19.9398C45.6085 18.3435 44.8508 16.3712 44.8508 14.0858C44.8508 11.7696 45.6072 9.82937 47.1533 8.23306C48.6993 6.63674 50.5258 5.85399 52.7022 5.85399ZM56.8015 17.6877C57.7482 16.7176 58.2164 15.528 58.2164 14.0883C58.2164 12.6485 57.7431 11.459 56.8015 10.5197C55.8561 9.54955 54.6573 9.0799 53.2386 9.07991C51.8198 9.07991 50.621 9.54955 49.6756 10.5197C48.7324 11.459 48.2607 12.6506 48.2607 14.0944C48.2607 15.5342 48.7328 16.7237 49.6756 17.6938C50.621 18.6331 51.8198 19.1028 53.2386 19.1028C54.6573 19.1028 55.8561 18.6331 56.8015 17.6938"/>\n<path fill="currentColor" d="M25.2108 5.85399C22.9097 5.85399 20.9237 6.63674 19.3146 8.23306C17.7055 9.82937 16.8861 11.7696 16.8861 14.0858C16.8861 16.402 17.7068 18.3435 19.3146 19.9398C20.9224 21.5361 22.9161 22.3188 25.2108 22.3188C27.5055 22.3188 29.4992 21.5361 31.1071 19.9398C32.7149 18.3435 33.5355 16.402 33.5355 14.0858C33.5355 11.7696 32.7162 9.82937 31.1071 8.23305C29.4979 6.63674 27.5132 5.85399 25.2108 5.85399ZM25.2108 19.0942C22.3708 19.0942 20.2921 16.9123 20.2921 14.0858C20.2921 11.2593 22.3707 9.07867 25.2108 9.07867C28.0509 9.07867 30.1308 11.2605 30.1308 14.0858C30.1308 16.9111 28.0522 19.0942 25.2108 19.0942Z"/>\n<path fill="currentColor" d="M39.2735 21.9121V13.8898C39.2735 11.2014 40.5148 9.24265 43.9555 9.27223V5.891C41.9644 6.0759 40.4119 6.94001 39.2735 8.47962V6.2608L35.8675 6.2608L35.8675 21.9158L39.2735 21.9121Z"/>\n<path fill="currentColor" d="M8.32471 5.85399C6.02358 5.85399 4.0363 6.63674 2.42847 8.23306C0.820636 9.82937 -4.14166e-07 11.7696 0 14.0858C4.14166e-07 16.402 0.820638 18.3435 2.42847 19.9398C4.0363 21.5361 6.03001 22.3188 8.32471 22.3188C10.5911 22.3188 12.4896 21.5361 14.0525 19.9398C14.5836 19.4008 15.0382 18.7969 15.4043 18.1438L12.6324 16.5548C12.4092 16.9519 12.1324 17.3192 11.8092 17.647C11.3704 18.1132 10.8322 18.4837 10.231 18.7334C9.62987 18.9831 8.97977 19.1061 8.32471 19.0942C5.48335 19.0942 3.40603 16.9123 3.40603 14.0858C3.40603 11.2593 5.48463 9.07867 8.32471 9.07867C8.97977 9.06673 9.62987 9.18975 10.231 9.43942C10.8322 9.68909 11.3704 10.0596 11.8092 10.5258C12.1328 10.8531 12.4092 11.2204 12.6311 11.618L15.4043 10.0291C15.0388 9.37558 14.5842 8.77161 14.0524 8.23305C12.4896 6.63058 10.5911 5.85399 8.32471 5.85399Z"/>\n</svg>\n';
const DIAGNOSTICS = new URLSearchParams(location.search).has("diagnostics");
yn();
const supportedLocales = regionCopy.locales;
const supported = (locale) => supportedLocales.includes(locale == null ? void 0 : locale.toLowerCase());
const activeLocale = () => supported(State.value.value.language) ? State.value.value.language.toLowerCase() : regionCopy.defaultLocale;
const format = (phrase, values) => phrase.replace(/\{(\w+)\}/g, (_2, key) => values[key] ?? "");
const copy = (locale) => regionCopy.strings[supported(locale) ? locale : regionCopy.defaultLocale];
const countryKey = (country, region) => country.code === "global-delivery" ? "country/global-delivery" : region.id === "global-delivery" ? `global_delivery/${country.code.toUpperCase()}_GLOBAL` : `country/${country.code}`;
const countryLabel = (country, region, locale) => {
  var _a3;
  return (_a3 = regionCopy.countries[countryKey(country, region)]) == null ? void 0 : _a3[copy(locale).languageTags[locale]];
};
const State = {
  open: /* @__PURE__ */ ref(true),
  value: /* @__PURE__ */ ref({ country: "gb", language: "en" }),
  region: /* @__PURE__ */ ref("europe"),
  presentation: /* @__PURE__ */ ref("auto"),
  changes: 0
};
function DeviceControls() {
  const p5 = State.presentation;
  const t6 = () => copy(activeLocale());
  return h$4("div", { class: "stand-device" }, [
    h$4("span", { "aria-hidden": "true", class: "stand-device__title" }, t6().mode),
    h$4("div", { class: "stand-device__options", role: "group", "aria-label": t6().mode }, [
      ...["desktop", "mobile", "auto"].map((k4) => h$4("button", { type: "button", key: k4, "aria-pressed": p5.value === k4, onClick: () => {
        p5.value = k4;
      } }, t6()[k4]))
    ])
  ]);
}
function Header() {
  const t6 = copy(activeLocale());
  return h$4("header", { class: "stand-head" }, [
    h$4("span", { class: "stand-brand" }, t6.brand),
    h$4("nav", { class: "stand-topnav", "aria-label": "Component stand" }, [
      h$4("a", { href: "../index.html#region-language", target: "_top" }, "← E-shop 2.0")
    ])
  ]);
}
function Practice() {
  const locale = activeLocale();
  const t6 = () => copy(locale);
  const localName = () => resolveOption({ regions: regionsFor(locale), ...State.value.value });
  const reset = () => {
    State.value.value = { country: "gb", region: "europe", language: "en" };
    State.region.value = "europe";
  };
  return h$4("section", { class: "stand-practice", "aria-label": t6().chosen }, [
    h$4("p", { class: "stand-practice__choice" }, [
      t6().chosen + ": ",
      h$4("strong", { "data-region-note": "choice" }, format(t6().sample, { country: localName().label ?? State.value.value.country, language: t6().languages[locale] })),
      " ",
      h$4("small", { "data-region-note": "selection-code" }, State.value.value.country + " / " + State.value.value.language)
    ]),
    h$4("p", { class: "stand-practice__hint" }, t6().hint),
    h$4("p", { class: "stand-practice__hint" }, t6().hintTable),
    h$4("button", { type: "button", class: "stand-practice__reset", onClick: reset }, t6().reset),
    h$4("output", { class: "sr-only", "data-region-note": "focus", "aria-live": "polite" }, format(t6().sample, { country: localName().label ?? State.value.value.country, language: t6().languages[locale] })),
    ...DIAGNOSTICS ? [h$4("output", { "data-region-note": "events" }, State.changes)] : []
  ]);
}
function translated(regions2, locale) {
  const l3 = supported(locale) ? locale : regionCopy.defaultLocale;
  return regions2.map((region) => ({
    ...region,
    label: regionCopy.regions[l3][region.id] ?? region.label,
    countries: region.countries.map((country) => {
      const translationOptions = country.translations.map((option) => {
        const previewLocale = supported(option.value) ? option.value : null;
        return {
          ...option,
          previewLocale,
          label: previewLocale ? copy(previewLocale).languages[previewLocale] : option.label,
          short: copy(l3).shorts[previewLocale] ?? copy(l3).shorts.en,
          href: option.href ? withLocale(option.href, option.value, regionCopy.strings[previewLocale || "en"]) : option.href
        };
      });
      const name = countryLabel(country, region, l3) ?? country.label;
      return { ...country, label: name, translations: translationOptions, translationOptions };
    })
  }));
}
function withLocale(href, lang, t6) {
  if (!t6.query) return href;
  try {
    const uri = new URL(href);
    uri.searchParams.set("language", t6.query[lang] ?? lang);
    return uri.href;
  } catch {
    return href;
  }
}
const regions = window.CoralCountryPartition ? window.CoralCountryPartition(DEMO_REGIONS) : DEMO_REGIONS;
const regionsFor = (locale) => translated(regions, locale);
const setValue = (next) => {
  const safe = next ?? State.value.value;
  State.value.value = safe;
  State.region.value = safe.region || State.region.value;
};
const app = createApp({
  render: () => {
    const locale = activeLocale();
    const t6 = copy(locale), collection = regionsFor(locale);
    resolveOption({ regions: collection, ...State.value.value });
    return h$4("main", { class: "stand-region", dir: "ltr", lang: locale }, [
      h$4(Header),
      h$4("div", { class: "stand-region__layout" }, [
        h$4("section", { class: "stand-region__canvas", "aria-label": t6.title }, [
          h$4("div", { class: "stand-region__toolbar", hidden: State.presentation.value === "auto" }, [h$4(DeviceControls)]),
          h$4(SwitchLanguage, {
            open: State.open.value,
            "onUpdate:open": (next) => {
              State.open.value = next;
            },
            modelValue: State.value.value,
            "onUpdate:modelValue": setValue,
            onChange: (next) => {
              State.changes++;
              setValue(next);
            },
            regions: collection,
            initialRegion: State.region.value,
            title: t6.title,
            closeLabel: t6.close,
            lang: locale,
            brand,
            presentation: State.presentation.value,
            formatLanguage: (option, languageCode) => option.previewLocale ? t6.languages[option.previewLocale] : option.label
          }),
          ...!State.open.value ? [h$4("button", { type: "button", class: "stand-open", onClick: () => {
            State.open.value = true;
          } }, t6.start)] : []
        ]),
        h$4(Practice)
      ])
    ]);
  }
});
const element = document.querySelector("#region-language-app");
yn();
app.mount(element);
var e$2O = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='alert-circle'%3e%3cpath%20id='icon'%20d='M12.01%208V13M12.01%2016H12M22%2012C22%2017.5228%2017.5228%2022%2012%2022C6.47715%2022%202%2017.5228%202%2012C2%206.47715%206.47715%202%2012%202C17.5228%202%2022%206.47715%2022%2012Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const alertCircle_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$2O
}, Symbol.toStringTag, { value: "Module" }));
var e$2N = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='arrow-bottom-left-lg'%3e%3cpath%20id='icon'%20d='M17%207L7%2017M7%2017H17M7%2017V7'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const arrowBottomLeftLg_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$2N
}, Symbol.toStringTag, { value: "Module" }));
var e$2M = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='arrow-bottom-right-lg'%3e%3cpath%20id='icon'%20d='M7%207L17%2017M17%2017H7M17%2017V7'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const arrowBottomRightLg_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$2M
}, Symbol.toStringTag, { value: "Module" }));
var e$2L = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='arrow-down-lg'%3e%3cpath%20id='icon'%20d='M12%205V19M12%2019L19%2012M12%2019L5%2012'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const arrowDownLg_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$2L
}, Symbol.toStringTag, { value: "Module" }));
var e$2K = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='arrow-left-lg'%3e%3cpath%20id='icon'%20d='M5%2012L19%2012M19%2012L12%205M19%2012L12%2019'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const arrowLeftLg_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$2K
}, Symbol.toStringTag, { value: "Module" }));
var e$2J = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='arrow-right-lg'%3e%3cpath%20id='icon'%20d='M19%2012L5%2012M5%2012L12%2019M5%2012L12%205'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const arrowRightLg_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$2J
}, Symbol.toStringTag, { value: "Module" }));
var e$2I = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='arrow-sorting-h'%3e%3cpath%20id='icon'%20d='M20%207L4%207M4%207L8%2011M4%207L8%203M4%2017L20%2017M20%2017L16%2013M20%2017L16%2021'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const arrowSortingH_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$2I
}, Symbol.toStringTag, { value: "Module" }));
var e$2H = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='arrow-sorting-v'%3e%3cpath%20id='icon'%20d='M7%204L7%2020M7%2020L11%2016M7%2020L3%2016M17%2020V4M17%204L13%208M17%204L21%208'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const arrowSortingV_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$2H
}, Symbol.toStringTag, { value: "Module" }));
var e$2G = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='arrow-top-left-lg'%3e%3cpath%20id='icon'%20d='M17%2017L7%207M7%207H17M7%207V17'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const arrowTopLeftLg_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$2G
}, Symbol.toStringTag, { value: "Module" }));
var e$2F = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='arrow-top-right-lg'%3e%3cpath%20id='icon'%20d='M7%2017L17%207M17%207H7M17%207V17'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const arrowTopRightLg_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$2F
}, Symbol.toStringTag, { value: "Module" }));
var e$2E = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='arrow-up-lg'%3e%3cpath%20id='icon'%20d='M12%2019V5M12%205L5%2012M12%205L19%2012'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const arrowUpLg_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$2E
}, Symbol.toStringTag, { value: "Module" }));
var e$2D = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='bank'%3e%3cpath%20id='icon'%20d='M4%2021H20M6%2018V11M10%2018V11M14%2018V11M18%2018V11M20%207.91038H4C6%207%2012%203%2012%203C12%203%2018%207%2020%207.91038Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const bank_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$2D
}, Symbol.toStringTag, { value: "Module" }));
var e$2C = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='bar-chart-01'%3e%3cpath%20id='icon'%20d='M21%2021H3M4%2017H6C6.55228%2017%207%2016.5523%207%2016V8C7%207.44772%206.55228%207%206%207H4C3.44772%207%203%207.44772%203%208V16C3%2016.5523%203.44772%2017%204%2017ZM11%2017H13C13.5523%2017%2014%2016.5523%2014%2016V4C14%203.44772%2013.5523%203%2013%203H11C10.4477%203%2010%203.44772%2010%204V16C10%2016.5523%2010.4477%2017%2011%2017ZM18%2017H20C20.5523%2017%2021%2016.5523%2021%2016V11C21%2010.4477%2020.5523%2010%2020%2010H18C17.4477%2010%2017%2010.4477%2017%2011V16C17%2016.5523%2017.4477%2017%2018%2017Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'/%3e%3c/g%3e%3c/svg%3e";
const barChart01_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$2C
}, Symbol.toStringTag, { value: "Module" }));
var e$2B = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='bar-chart-02'%3e%3cpath%20id='icon'%20d='M22%2022H5.16667C3.41777%2022%202%2020.5822%202%2018.8333V3M7.5%2018C7.22386%2018%207%2017.7761%207%2017.5V5.5C7%205.22386%207.22386%205%207.5%205C7.77614%205%208%205.22386%208%205.5V17.5C8%2017.7761%207.77614%2018%207.5%2018ZM13.5%2018C13.2239%2018%2013%2017.7761%2013%2017.5V8.5C13%208.22386%2013.2239%208%2013.5%208C13.7761%208%2014%208.22386%2014%208.5V17.5C14%2017.7761%2013.7761%2018%2013.5%2018ZM19.5%2018C19.2239%2018%2019%2017.7761%2019%2017.5V12.5C19%2012.2239%2019.2239%2012%2019.5%2012C19.7761%2012%2020%2012.2239%2020%2012.5V17.5C20%2017.7761%2019.7761%2018%2019.5%2018Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'/%3e%3c/g%3e%3c/svg%3e";
const barChart02_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$2B
}, Symbol.toStringTag, { value: "Module" }));
var e$2A = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='bonus-possible-01'%3e%3cpath%20id='icon'%20d='M18.1414%205C19.9097%206.80375%2021%209.27455%2021%2012C21%2014.7255%2019.9097%2017.1962%2018.1414%2019M16%2012C16%2015.866%2012.866%2019%209%2019C5.13401%2019%202%2015.866%202%2012C2%208.13401%205.13401%205%209%205C12.866%205%2016%208.13401%2016%2012Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'/%3e%3c/g%3e%3c/svg%3e";
const bonusPossible01_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$2A
}, Symbol.toStringTag, { value: "Module" }));
var e$2z = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='bonus-possible-02'%3e%3cpath%20id='icon'%20d='M17%205.28988C19.8915%206.15043%2022%208.82898%2022%2012C22%2015.171%2019.8915%2017.8496%2017%2018.7101M16%2012C16%2015.866%2012.866%2019%209%2019C5.13401%2019%202%2015.866%202%2012C2%208.13401%205.13401%205%209%205C12.866%205%2016%208.13401%2016%2012Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const bonusPossible02_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$2z
}, Symbol.toStringTag, { value: "Module" }));
var e$2y = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='book'%3e%3cpath%20id='icon'%20d='M4%2019C4%2020.1046%204.89543%2021%206%2021H18C19.1046%2021%2020%2020.1046%2020%2019V5C20%203.89543%2019.1046%203%2018%203H6C4.89543%203%204%203.89543%204%205V19ZM4%2019C4%2017.8954%204.89543%2017%206%2017H17C18.6569%2017%2020%2015.6569%2020%2014M15%207H8M13%2011L8%2011'%20stroke='black'%20stroke-width='2'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const book_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$2y
}, Symbol.toStringTag, { value: "Module" }));
var e$2x = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='bookmark-check'%3e%3cpath%20id='icon'%20d='M15%207.99998L11.4%2012L9%209.99998M8.00003%203L16%203C18%203%2019%204.00001%2019%206.00001L19%2021L12%2017L5.00001%2021L5.00001%205.56507C5.00001%204%206.00003%203%208.00003%203Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const bookmarkCheck_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$2x
}, Symbol.toStringTag, { value: "Module" }));
var e$2w = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='bookmark-minus'%3e%3cpath%20id='icon'%20d='M9%209.99998H15M8.00003%203L16%203C18%203%2019%204.00001%2019%206.00001L19%2021L12%2017L5.00002%2021L5.00002%205.56507C5.00002%204%206.00003%203%208.00003%203Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const bookmarkMinus_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$2w
}, Symbol.toStringTag, { value: "Module" }));
var e$2v = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='bookmark-plus'%3e%3cpath%20id='icon'%20d='M9%209.99998H12M12%209.99998H15M12%209.99998V13M12%209.99998V6.99998M8.00003%203L16%203C18%203%2019%204.00001%2019%206.00001L19%2021L12%2017L5.00002%2021L5.00002%205.56507C5.00002%204%206.00003%203%208.00003%203Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const bookmarkPlus_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$2v
}, Symbol.toStringTag, { value: "Module" }));
var e$2u = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='bookmark'%3e%3cpath%20id='icon'%20d='M16%203.00002L8.00003%203.00002C6.00003%203.00002%205.00002%204.00002%205.00002%205.56509L5.00002%2021L12%2017L19%2021L19%206.00003C19%204.00003%2018%203.00002%2016%203.00002Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const bookmark_svg$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$2u
}, Symbol.toStringTag, { value: "Module" }));
var e$2t = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='briefcase-01'%3e%3cg%20id='icon'%3e%3cpath%20d='M5%2021H19C20.6569%2021%2022%2019.6568%2022%2018V10C22%208.34315%2020.6569%207%2019%207L5%207C3.34315%207%202%208.34314%202%2010V18C2%2019.6568%203.34315%2021%205%2021Z'%20stroke='black'%20stroke-width='2'/%3e%3cpath%20d='M8%205C8%203.89543%208.89543%203%2010%203H14C15.1046%203%2016%203.89543%2016%205V7H8V5Z'%20stroke='black'%20stroke-width='2'/%3e%3c/g%3e%3c/g%3e%3c/svg%3e";
const briefcase01_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$2t
}, Symbol.toStringTag, { value: "Module" }));
var e$2s = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='briefcase-02'%3e%3cpath%20id='icon'%20d='M10%2011H14M5%2021C3.34315%2021%202%2019.6568%202%2018V10C2%208.34314%203.34315%207%205%207L19%207C20.6569%207%2022%208.34315%2022%2010V18C22%2019.6568%2020.6569%2021%2019%2021H5ZM16%207V5C16%203.89543%2015.1046%203%2014%203H10C8.89543%203%208%203.89543%208%205V7H16Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'/%3e%3c/g%3e%3c/svg%3e";
const briefcase02_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$2s
}, Symbol.toStringTag, { value: "Module" }));
var e$2r = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='briefcase-03'%3e%3cpath%20id='icon'%20d='M2%2011C5.22942%2011%207.1552%2011.9777%209.88234%2013.6701C11.182%2014.4766%2012.818%2014.4766%2014.1177%2013.6701C16.8448%2011.9777%2018.7706%2011%2022%2011M5%2021C3.34315%2021%202%2019.6568%202%2018V10C2%208.34314%203.34315%207%205%207L19%207C20.6569%207%2022%208.34315%2022%2010V18C22%2019.6568%2020.6569%2021%2019%2021H5ZM16%207V5C16%203.89543%2015.1046%203%2014%203H10C8.89543%203%208%203.89543%208%205V7H16Z'%20stroke='black'%20stroke-width='2'/%3e%3c/g%3e%3c/svg%3e";
const briefcase03_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$2r
}, Symbol.toStringTag, { value: "Module" }));
var e$2q = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='browser'%3e%3cpath%20id='icon'%20d='M3%2010L21%2010M18%207H18.01M6%2021H18C19.6569%2021%2021%2019.6569%2021%2018V7C21%205.34315%2019.6569%204%2018%204H6C4.34315%204%203%205.34315%203%207V18C3%2019.6569%204.34315%2021%206%2021Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'/%3e%3c/g%3e%3c/svg%3e";
const browser_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$2q
}, Symbol.toStringTag, { value: "Module" }));
var e$2p = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='calendar'%3e%3cpath%20id='icon'%20d='M3%208C2.44772%208%202%208.44772%202%209C2%209.55229%202.44772%2010%203%2010L3%208ZM21%2010C21.5523%2010%2022%209.55229%2022%209C22%208.44772%2021.5523%208%2021%208V10ZM8%205C8%205.55228%208.44772%206%209%206C9.55228%206%2010%205.55228%2010%205H8ZM10%202C10%201.44772%209.55228%201%209%201C8.44772%201%208%201.44772%208%202H10ZM17%2014C17.5523%2014%2018%2013.5523%2018%2013C18%2012.4477%2017.5523%2012%2017%2012V14ZM12%2012C11.4477%2012%2011%2012.4477%2011%2013C11%2013.5523%2011.4477%2014%2012%2014V12ZM14%205C14%205.55228%2014.4477%206%2015%206C15.5523%206%2016%205.55228%2016%205H14ZM16%202C16%201.44772%2015.5523%201%2015%201C14.4477%201%2014%201.44772%2014%202H16ZM6%205H18V3H6V5ZM20%207V18H22V7H20ZM18%2020H6V22H18V20ZM4%2018V7H2V18H4ZM6%2020C4.89543%2020%204%2019.1046%204%2018H2C2%2020.2091%203.79086%2022%206%2022V20ZM20%2018C20%2019.1046%2019.1046%2020%2018%2020V22C20.2091%2022%2022%2020.2091%2022%2018H20ZM18%205C19.1046%205%2020%205.89543%2020%207H22C22%204.79086%2020.2091%203%2018%203V5ZM6%203C3.79086%203%202%204.79086%202%207H4C4%205.89543%204.89543%205%206%205V3ZM3%2010L21%2010V8L3%208L3%2010ZM10%205V2H8V5H10ZM17%2012H12V14H17V12ZM16%205V2H14V5H16Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const calendar_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$2p
}, Symbol.toStringTag, { value: "Module" }));
var e$2o = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='camera'%3e%3cpath%20id='icon'%20d='M13%2010C13.5523%2010%2014%209.55228%2014%209C14%208.44772%2013.5523%208%2013%208V10ZM9%208C8.44772%208%208%208.44772%208%209C8%209.55228%208.44772%2010%209%2010V8ZM20.9049%208.10477L20.3932%207.24563V7.24563L20.9049%208.10477ZM20.9049%2015.8952L21.4166%2015.0361L20.9049%2015.8952ZM5%206H14V4H5V6ZM16%208V16H18V8H16ZM14%2018H5V20H14V18ZM3%2016V8H1V16H3ZM5%2018C3.89543%2018%203%2017.1046%203%2016H1C1%2018.2091%202.79086%2020%205%2020V18ZM16%2016C16%2017.1046%2015.1046%2018%2014%2018V20C16.2091%2020%2018%2018.2091%2018%2016H16ZM14%206C15.1046%206%2016%206.89543%2016%208H18C18%205.79086%2016.2091%204%2014%204V6ZM5%204C2.79086%204%201%205.79086%201%208H3C3%206.89543%203.89543%206%205%206V4ZM13%208H9V10H13V8ZM23%2015.3168V8.68322H21V15.3168H23ZM23%208.68322C23%207.28911%2021.4643%206.6076%2020.3932%207.24563L21.4166%208.96392C21.332%209.01433%2021.2334%209.0074%2021.1642%208.97083C21.0928%208.93315%2021%208.83161%2021%208.68322H23ZM20.3932%2016.7544C21.4643%2017.3924%2023%2016.7109%2023%2015.3168H21C21%2015.1684%2021.0928%2015.0669%2021.1642%2015.0292C21.2334%2014.9926%2021.332%2014.9857%2021.4166%2015.0361L20.3932%2016.7544ZM20.3932%207.24563L16.3719%209.64086L17.3953%2011.3591L21.4166%208.96392L20.3932%207.24563ZM16.3719%2014.3591L20.3932%2016.7544L21.4166%2015.0361L17.3953%2012.6409L16.3719%2014.3591Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const camera_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$2o
}, Symbol.toStringTag, { value: "Module" }));
var e$2n = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='cart-01'%3e%3cpath%20id='icon'%20d='M7%2017H6C6%2017.5523%206.44772%2018%207%2018V17ZM18%2018C18.5523%2018%2019%2017.5523%2019%2017C19%2016.4477%2018.5523%2016%2018%2016V18ZM2%201C1.44772%201%201%201.44772%201%202C1%202.55228%201.44772%203%202%203V1ZM4%202L4.94868%201.68377C4.81257%201.27543%204.43043%201%204%201V2ZM20%2012L20.0774%2012.997C20.4941%2012.9646%2020.8467%2012.6766%2020.9615%2012.2747L20%2012ZM22%205L22.9615%205.27472C23.0477%204.973%2022.9873%204.64832%2022.7983%204.3978C22.6094%204.14729%2022.3138%204%2022%204V5ZM8.5%2019.5C7.94772%2019.5%207.5%2019.9477%207.5%2020.5C7.5%2021.0523%207.94772%2021.5%208.5%2021.5V19.5ZM8.51%2021.5C9.06228%2021.5%209.51%2021.0523%209.51%2020.5C9.51%2019.9477%209.06228%2019.5%208.51%2019.5V21.5ZM16.5%2019.5C15.9477%2019.5%2015.5%2019.9477%2015.5%2020.5C15.5%2021.0523%2015.9477%2021.5%2016.5%2021.5V19.5ZM16.51%2021.5C17.0623%2021.5%2017.51%2021.0523%2017.51%2020.5C17.51%2019.9477%2017.0623%2019.5%2016.51%2019.5V21.5ZM4.02986%205.24254L6.02986%2013.2425L7.97014%2012.7575L5.97014%204.75746L4.02986%205.24254ZM6%2013V17H8V13H6ZM7%2018H18V16H7V18ZM2%203H4V1H2V3ZM3.05132%202.31623L4.05132%205.31623L5.94868%204.68377L4.94868%201.68377L3.05132%202.31623ZM20%2012C19.9226%2011.003%2019.9225%2011.003%2019.9224%2011.003C19.9224%2011.003%2019.9222%2011.003%2019.9221%2011.003C19.9218%2011.0031%2019.9213%2011.0031%2019.9207%2011.0031C19.9194%2011.0032%2019.9176%2011.0034%2019.9151%2011.0036C19.9102%2011.004%2019.9028%2011.0045%2019.893%2011.0053C19.8735%2011.0068%2019.8445%2011.0091%2019.8066%2011.012C19.7307%2011.0179%2019.619%2011.0266%2019.4759%2011.0377C19.1897%2011.0599%2018.7778%2011.0918%2018.275%2011.1308C17.2694%2011.2088%2015.9002%2011.3148%2014.4458%2011.4272C11.5361%2011.652%208.28796%2011.9019%206.92613%2012.0027L7.07387%2013.9973C8.43961%2013.8961%2011.6915%2013.646%2014.5999%2013.4213C16.0545%2013.3089%2017.4239%2013.2028%2018.4296%2013.1248C18.9325%2013.0859%2019.3444%2013.0539%2019.6307%2013.0317C19.7738%2013.0206%2019.8855%2013.0119%2019.9614%2013.006C19.9993%2013.0031%2020.0284%2013.0008%2020.0479%2012.9993C20.0576%2012.9985%2020.065%2012.998%2020.07%2012.9976C20.0725%2012.9974%2020.0743%2012.9972%2020.0756%2012.9971C20.0762%2012.9971%2020.0767%2012.9971%2020.077%2012.997C20.0771%2012.997%2020.0772%2012.997%2020.0773%2012.997C20.0774%2012.997%2020.0774%2012.997%2020%2012ZM5%206H22V4H5V6ZM21.0385%204.72528L19.0385%2011.7253L20.9615%2012.2747L22.9615%205.27472L21.0385%204.72528ZM8.5%2021.5H8.51V19.5H8.5V21.5ZM8%2020.5C8%2020.2239%208.22386%2020%208.5%2020V22C9.32843%2022%2010%2021.3284%2010%2020.5H8ZM8.5%2020C8.77614%2020%209%2020.2239%209%2020.5H7C7%2021.3284%207.67157%2022%208.5%2022V20ZM9%2020.5C9%2020.7761%208.77614%2021%208.5%2021V19C7.67157%2019%207%2019.6716%207%2020.5H9ZM8.5%2021C8.22386%2021%208%2020.7761%208%2020.5H10C10%2019.6716%209.32843%2019%208.5%2019V21ZM16.5%2021.5H16.51V19.5H16.5V21.5ZM16%2020.5C16%2020.2239%2016.2239%2020%2016.5%2020V22C17.3284%2022%2018%2021.3284%2018%2020.5H16ZM16.5%2020C16.7761%2020%2017%2020.2239%2017%2020.5H15C15%2021.3284%2015.6716%2022%2016.5%2022V20ZM17%2020.5C17%2020.7761%2016.7761%2021%2016.5%2021V19C15.6716%2019%2015%2019.6716%2015%2020.5H17ZM16.5%2021C16.2239%2021%2016%2020.7761%2016%2020.5H18C18%2019.6716%2017.3284%2019%2016.5%2019V21Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const cart01_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$2n
}, Symbol.toStringTag, { value: "Module" }));
var e$2m = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='cart-02'%3e%3cpath%20id='icon'%20d='M21.6555%207.26312L22.6203%207.52624V7.52624L21.6555%207.26312ZM19.201%2016.2631L18.2362%2016L19.201%2016.2631ZM7%2017L6.01613%2017.1789L6.02196%2017.2109L6.02986%2017.2425L7%2017ZM2%202C1.44772%202%201%202.44772%201%203C1%203.55228%201.44772%204%202%204V2ZM8%2021L7.02986%2021.2425C7.14115%2021.6877%207.54113%2022%208%2022V21ZM4%203L4.94868%202.68377C4.81257%202.27543%204.43043%202%204%202V3ZM17%2022C17.5523%2022%2018%2021.5523%2018%2021C18%2020.4477%2017.5523%2020%2017%2020V22ZM5%207H20.6908V5H5V7ZM20.6908%207L18.2362%2016L20.1657%2016.5262L22.6203%207.52624L20.6908%207ZM18.2362%2016H7V18H18.2362V16ZM18.2362%2016V18C19.1381%2018%2019.9284%2017.3964%2020.1657%2016.5262L18.2362%2016ZM20.6908%207V7L22.6203%207.52624C22.9673%206.25396%2022.0095%205%2020.6908%205V7ZM4.01613%206.17889L6.01613%2017.1789L7.98387%2016.8211L5.98387%205.82111L4.01613%206.17889ZM6.02986%2017.2425L7.02986%2021.2425L8.97014%2020.7575L7.97014%2016.7575L6.02986%2017.2425ZM8%2022H17V20H8V22ZM2%204C2.00103%204%202.00207%204%202.00312%204C2.00416%204%202.0052%204%202.00625%204C2.0073%204%202.00835%204%202.00941%204C2.01047%204%202.01153%204%202.01259%204C2.01365%204%202.01472%204%202.01579%204C2.01686%204%202.01793%204%202.01901%204C2.02009%204%202.02117%204%202.02225%204C2.02334%204%202.02443%204%202.02552%204C2.02661%204%202.0277%204%202.0288%204C2.0299%204%202.031%204%202.03211%204C2.03321%204%202.03432%204%202.03543%204C2.03654%204%202.03766%204%202.03878%204C2.03989%204%202.04102%204%202.04214%204C2.04327%204%202.0444%204%202.04553%204C2.04666%204%202.04779%204%202.04893%204C2.05007%204%202.05121%204%202.05236%204C2.0535%204%202.05465%204%202.0558%204C2.05695%204%202.05811%204%202.05927%204C2.06043%204%202.06159%204%202.06275%204C2.06392%204%202.06509%204%202.06626%204C2.06743%204%202.0686%204%202.06978%204C2.07096%204%202.07214%204%202.07332%204C2.07451%204%202.07569%204%202.07688%204C2.07807%204%202.07927%204%202.08046%204C2.08166%204%202.08286%204%202.08406%204C2.08527%204%202.08647%204%202.08768%204C2.08889%204%202.0901%204%202.09132%204C2.09254%204%202.09375%204%202.09498%204C2.0962%204%202.09742%204%202.09865%204C2.09988%204%202.10111%204%202.10234%204C2.10358%204%202.10481%204%202.10605%204C2.10729%204%202.10854%204%202.10978%204C2.11103%204%202.11228%204%202.11353%204C2.11478%204%202.11604%204%202.1173%204C2.11855%204%202.11982%204%202.12108%204C2.12234%204%202.12361%204%202.12488%204C2.12615%204%202.12742%204%202.1287%204C2.12997%204%202.13125%204%202.13253%204C2.13382%204%202.1351%204%202.13639%204C2.13768%204%202.13897%204%202.14026%204C2.14155%204%202.14285%204%202.14415%204C2.14545%204%202.14675%204%202.14805%204C2.14936%204%202.15066%204%202.15197%204C2.15328%204%202.1546%204%202.15591%204C2.15723%204%202.15855%204%202.15987%204C2.16119%204%202.16251%204%202.16384%204C2.16517%204%202.1665%204%202.16783%204C2.16916%204%202.1705%204%202.17184%204C2.17317%204%202.17451%204%202.17586%204C2.1772%204%202.17855%204%202.1799%204C2.18124%204%202.1826%204%202.18395%204C2.1853%204%202.18666%204%202.18802%204C2.18938%204%202.19074%204%202.19211%204C2.19347%204%202.19484%204%202.19621%204C2.19758%204%202.19895%204%202.20033%204C2.2017%204%202.20308%204%202.20446%204C2.20584%204%202.20722%204%202.20861%204C2.20999%204%202.21138%204%202.21277%204C2.21416%204%202.21556%204%202.21695%204C2.21835%204%202.21974%204%202.22115%204C2.22255%204%202.22395%204%202.22536%204C2.22676%204%202.22817%204%202.22958%204C2.23099%204%202.2324%204%202.23382%204C2.23523%204%202.23665%204%202.23807%204C2.23949%204%202.24092%204%202.24234%204C2.24377%204%202.24519%204%202.24662%204C2.24806%204%202.24949%204%202.25092%204C2.25236%204%202.25379%204%202.25523%204C2.25667%204%202.25812%204%202.25956%204C2.26101%204%202.26245%204%202.2639%204C2.26535%204%202.2668%204%202.26826%204C2.26971%204%202.27116%204%202.27262%204C2.27408%204%202.27554%204%202.277%204C2.27847%204%202.27993%204%202.2814%204C2.28287%204%202.28434%204%202.28581%204C2.28728%204%202.28876%204%202.29023%204C2.29171%204%202.29319%204%202.29467%204C2.29615%204%202.29763%204%202.29912%204C2.3006%204%202.30209%204%202.30358%204C2.30507%204%202.30656%204%202.30805%204C2.30955%204%202.31104%204%202.31254%204C2.31404%204%202.31554%204%202.31704%204C2.31855%204%202.32005%204%202.32156%204C2.32306%204%202.32457%204%202.32608%204C2.32759%204%202.32911%204%202.33062%204C2.33214%204%202.33365%204%202.33517%204C2.33669%204%202.33821%204%202.33974%204C2.34126%204%202.34278%204%202.34431%204C2.34584%204%202.34737%204%202.3489%204C2.35043%204%202.35196%204%202.3535%204C2.35503%204%202.35657%204%202.35811%204C2.35965%204%202.36119%204%202.36273%204C2.36427%204%202.36582%204%202.36737%204C2.36891%204%202.37046%204%202.37201%204C2.37356%204%202.37511%204%202.37667%204C2.37822%204%202.37978%204%202.38134%204C2.3829%204%202.38446%204%202.38602%204C2.38758%204%202.38914%204%202.39071%204C2.39227%204%202.39384%204%202.39541%204C2.39698%204%202.39855%204%202.40012%204C2.4017%204%202.40327%204%202.40485%204C2.40642%204%202.408%204%202.40958%204C2.41116%204%202.41274%204%202.41432%204C2.41591%204%202.41749%204%202.41908%204C2.42067%204%202.42225%204%202.42384%204C2.42544%204%202.42703%204%202.42862%204C2.43021%204%202.43181%204%202.43341%204C2.435%204%202.4366%204%202.4382%204C2.4398%204%202.4414%204%202.44301%204C2.44461%204%202.44622%204%202.44782%204C2.44943%204%202.45104%204%202.45265%204C2.45426%204%202.45587%204%202.45748%204C2.4591%204%202.46071%204%202.46233%204C2.46394%204%202.46556%204%202.46718%204C2.4688%204%202.47042%204%202.47204%204C2.47366%204%202.47529%204%202.47691%204C2.47854%204%202.48017%204%202.48179%204C2.48342%204%202.48505%204%202.48668%204C2.48831%204%202.48995%204%202.49158%204C2.49322%204%202.49485%204%202.49649%204C2.49813%204%202.49976%204%202.5014%204C2.50304%204%202.50469%204%202.50633%204C2.50797%204%202.50962%204%202.51126%204C2.51291%204%202.51455%204%202.5162%204C2.51785%204%202.5195%204%202.52115%204C2.5228%204%202.52445%204%202.52611%204C2.52776%204%202.52942%204%202.53107%204C2.53273%204%202.53439%204%202.53605%204C2.53771%204%202.53937%204%202.54103%204C2.54269%204%202.54435%204%202.54601%204C2.54768%204%202.54934%204%202.55101%204C2.55268%204%202.55434%204%202.55601%204C2.55768%204%202.55935%204%202.56102%204C2.5627%204%202.56437%204%202.56604%204C2.56772%204%202.56939%204%202.57107%204C2.57274%204%202.57442%204%202.5761%204C2.57778%204%202.57946%204%202.58114%204C2.58282%204%202.5845%204%202.58618%204C2.58786%204%202.58955%204%202.59123%204C2.59292%204%202.5946%204%202.59629%204C2.59798%204%202.59967%204%202.60136%204C2.60305%204%202.60474%204%202.60643%204C2.60812%204%202.60981%204%202.61151%204C2.6132%204%202.61489%204%202.61659%204C2.61828%204%202.61998%204%202.62168%204C2.62338%204%202.62507%204%202.62677%204C2.62847%204%202.63017%204%202.63187%204C2.63358%204%202.63528%204%202.63698%204C2.63868%204%202.64039%204%202.64209%204C2.6438%204%202.64551%204%202.64721%204C2.64892%204%202.65063%204%202.65234%204C2.65404%204%202.65575%204%202.65746%204C2.65917%204%202.66089%204%202.6626%204C2.66431%204%202.66602%204%202.66774%204C2.66945%204%202.67116%204%202.67288%204C2.6746%204%202.67631%204%202.67803%204C2.67975%204%202.68146%204%202.68318%204C2.6849%204%202.68662%204%202.68834%204C2.69006%204%202.69178%204%202.6935%204C2.69522%204%202.69695%204%202.69867%204C2.70039%204%202.70211%204%202.70384%204C2.70556%204%202.70729%204%202.70901%204C2.71074%204%202.71247%204%202.71419%204C2.71592%204%202.71765%204%202.71938%204C2.7211%204%202.72283%204%202.72456%204C2.72629%204%202.72802%204%202.72975%204C2.73149%204%202.73322%204%202.73495%204C2.73668%204%202.73841%204%202.74015%204C2.74188%204%202.74361%204%202.74535%204C2.74708%204%202.74882%204%202.75055%204C2.75229%204%202.75402%204%202.75576%204C2.7575%204%202.75923%204%202.76097%204C2.76271%204%202.76445%204%202.76618%204C2.76792%204%202.76966%204%202.7714%204C2.77314%204%202.77488%204%202.77662%204C2.77836%204%202.7801%204%202.78184%204C2.78358%204%202.78533%204%202.78707%204C2.78881%204%202.79055%204%202.7923%204C2.79404%204%202.79578%204%202.79752%204C2.79927%204%202.80101%204%202.80276%204C2.8045%204%202.80625%204%202.80799%204C2.80974%204%202.81148%204%202.81323%204C2.81497%204%202.81672%204%202.81846%204C2.82021%204%202.82196%204%202.8237%204C2.82545%204%202.8272%204%202.82895%204C2.83069%204%202.83244%204%202.83419%204C2.83594%204%202.83768%204%202.83943%204C2.84118%204%202.84293%204%202.84468%204C2.84643%204%202.84818%204%202.84993%204C2.85167%204%202.85342%204%202.85517%204C2.85692%204%202.85867%204%202.86042%204C2.86217%204%202.86392%204%202.86567%204C2.86742%204%202.86917%204%202.87092%204C2.87267%204%202.87443%204%202.87618%204C2.87793%204%202.87968%204%202.88143%204C2.88318%204%202.88493%204%202.88668%204C2.88843%204%202.89018%204%202.89193%204C2.89369%204%202.89544%204%202.89719%204C2.89894%204%202.90069%204%202.90244%204C2.90419%204%202.90594%204%202.9077%204C2.90945%204%202.9112%204%202.91295%204C2.9147%204%202.91645%204%202.9182%204C2.91995%204%202.92171%204%202.92346%204C2.92521%204%202.92696%204%202.92871%204C2.93046%204%202.93221%204%202.93396%204C2.93571%204%202.93746%204%202.93921%204C2.94096%204%202.94271%204%202.94447%204C2.94622%204%202.94797%204%202.94972%204C2.95147%204%202.95322%204%202.95497%204C2.95671%204%202.95846%204%202.96021%204C2.96196%204%202.96371%204%202.96546%204C2.96721%204%202.96896%204%202.97071%204C2.97246%204%202.9742%204%202.97595%204C2.9777%204%202.97945%204%202.9812%204C2.98294%204%202.98469%204%202.98644%204C2.98819%204%202.98993%204%202.99168%204C2.99343%204%202.99517%204%202.99692%204C2.99866%204%203.00041%204%203.00215%204C3.0039%204%203.00564%204%203.00739%204C3.00913%204%203.01088%204%203.01262%204C3.01437%204%203.01611%204%203.01785%204C3.0196%204%203.02134%204%203.02308%204C3.02482%204%203.02656%204%203.02831%204C3.03005%204%203.03179%204%203.03353%204C3.03527%204%203.03701%204%203.03875%204C3.04049%204%203.04223%204%203.04397%204C3.04571%204%203.04745%204%203.04918%204C3.05092%204%203.05266%204%203.0544%204C3.05613%204%203.05787%204%203.05961%204C3.06134%204%203.06308%204%203.06481%204C3.06655%204%203.06828%204%203.07001%204C3.07175%204%203.07348%204%203.07521%204C3.07695%204%203.07868%204%203.08041%204C3.08214%204%203.08387%204%203.0856%204C3.08733%204%203.08906%204%203.09079%204C3.09252%204%203.09425%204%203.09598%204C3.0977%204%203.09943%204%203.10116%204C3.10288%204%203.10461%204%203.10633%204C3.10806%204%203.10978%204%203.11151%204C3.11323%204%203.11495%204%203.11667%204C3.1184%204%203.12012%204%203.12184%204C3.12356%204%203.12528%204%203.127%204C3.12872%204%203.13044%204%203.13215%204C3.13387%204%203.13559%204%203.1373%204C3.13902%204%203.14074%204%203.14245%204C3.14416%204%203.14588%204%203.14759%204C3.1493%204%203.15102%204%203.15273%204C3.15444%204%203.15615%204%203.15786%204C3.15957%204%203.16128%204%203.16298%204C3.16469%204%203.1664%204%203.1681%204C3.16981%204%203.17151%204%203.17322%204C3.17492%204%203.17663%204%203.17833%204C3.18003%204%203.18173%204%203.18343%204C3.18513%204%203.18683%204%203.18853%204C3.19023%204%203.19193%204%203.19362%204C3.19532%204%203.19701%204%203.19871%204C3.2004%204%203.2021%204%203.20379%204C3.20548%204%203.20717%204%203.20886%204C3.21055%204%203.21224%204%203.21393%204C3.21562%204%203.2173%204%203.21899%204C3.22068%204%203.22236%204%203.22405%204C3.22573%204%203.22741%204%203.22909%204C3.23078%204%203.23246%204%203.23414%204C3.23581%204%203.23749%204%203.23917%204C3.24085%204%203.24252%204%203.2442%204C3.24587%204%203.24755%204%203.24922%204C3.25089%204%203.25256%204%203.25423%204C3.2559%204%203.25757%204%203.25924%204C3.26091%204%203.26257%204%203.26424%204C3.2659%204%203.26757%204%203.26923%204C3.27089%204%203.27255%204%203.27421%204C3.27587%204%203.27753%204%203.27919%204C3.28085%204%203.2825%204%203.28416%204C3.28581%204%203.28747%204%203.28912%204C3.29077%204%203.29242%204%203.29407%204C3.29572%204%203.29737%204%203.29901%204C3.30066%204%203.30231%204%203.30395%204C3.30559%204%203.30724%204%203.30888%204C3.31052%204%203.31216%204%203.3138%204C3.31544%204%203.31707%204%203.31871%204C3.32034%204%203.32198%204%203.32361%204C3.32524%204%203.32688%204%203.3285%204C3.33013%204%203.33176%204%203.33339%204C3.33502%204%203.33664%204%203.33827%204C3.33989%204%203.34151%204%203.34313%204C3.34475%204%203.34637%204%203.34799%204C3.34961%204%203.35122%204%203.35284%204C3.35445%204%203.35606%204%203.35768%204C3.35929%204%203.3609%204%203.36251%204C3.36411%204%203.36572%204%203.36732%204C3.36893%204%203.37053%204%203.37213%204C3.37374%204%203.37534%204%203.37693%204C3.37853%204%203.38013%204%203.38172%204C3.38332%204%203.38491%204%203.3865%204C3.3881%204%203.38969%204%203.39127%204C3.39286%204%203.39445%204%203.39603%204C3.39762%204%203.3992%204%203.40078%204C3.40236%204%203.40394%204%203.40552%204C3.4071%204%203.40868%204%203.41025%204C3.41182%204%203.4134%204%203.41497%204C3.41654%204%203.41811%204%203.41967%204C3.42124%204%203.42281%204%203.42437%204C3.42593%204%203.42749%204%203.42905%204C3.43061%204%203.43217%204%203.43373%204C3.43528%204%203.43684%204%203.43839%204C3.43994%204%203.44149%204%203.44304%204C3.44459%204%203.44614%204%203.44768%204C3.44923%204%203.45077%204%203.45231%204C3.45385%204%203.45539%204%203.45693%204C3.45846%204%203.46%204%203.46153%204C3.46306%204%203.46459%204%203.46612%204C3.46765%204%203.46918%204%203.4707%204C3.47223%204%203.47375%204%203.47527%204C3.47679%204%203.47831%204%203.47983%204C3.48134%204%203.48286%204%203.48437%204C3.48588%204%203.4874%204%203.4889%204C3.49041%204%203.49192%204%203.49342%204C3.49493%204%203.49643%204%203.49793%204C3.49943%204%203.50093%204%203.50242%204C3.50392%204%203.50541%204%203.5069%204C3.5084%204%203.50988%204%203.51137%204C3.51286%204%203.51434%204%203.51583%204C3.51731%204%203.51879%204%203.52027%204C3.52175%204%203.52322%204%203.5247%204C3.52617%204%203.52764%204%203.52911%204C3.53058%204%203.53205%204%203.53351%204C3.53498%204%203.53644%204%203.5379%204C3.53936%204%203.54082%204%203.54228%204C3.54373%204%203.54518%204%203.54664%204C3.54809%204%203.54954%204%203.55098%204C3.55243%204%203.55387%204%203.55531%204C3.55676%204%203.5582%204%203.55963%204C3.56107%204%203.5625%204%203.56394%204C3.56537%204%203.5668%204%203.56823%204C3.56965%204%203.57108%204%203.5725%204C3.57392%204%203.57534%204%203.57676%204C3.57818%204%203.57959%204%203.58101%204C3.58242%204%203.58383%204%203.58524%204C3.58665%204%203.58805%204%203.58945%204C3.59086%204%203.59226%204%203.59366%204C3.59505%204%203.59645%204%203.59784%204C3.59924%204%203.60063%204%203.60201%204C3.6034%204%203.60479%204%203.60617%204C3.60755%204%203.60893%204%203.61031%204C3.61169%204%203.61306%204%203.61443%204C3.61581%204%203.61717%204%203.61854%204C3.61991%204%203.62127%204%203.62264%204C3.624%204%203.62536%204%203.62671%204C3.62807%204%203.62942%204%203.63077%204C3.63212%204%203.63347%204%203.63482%204C3.63616%204%203.63751%204%203.63885%204C3.64019%204%203.64153%204%203.64286%204C3.6442%204%203.64553%204%203.64686%204C3.64819%204%203.64951%204%203.65084%204C3.65216%204%203.65348%204%203.6548%204C3.65612%204%203.65743%204%203.65875%204C3.66006%204%203.66137%204%203.66268%204C3.66398%204%203.66529%204%203.66659%204C3.66789%204%203.66919%204%203.67048%204C3.67178%204%203.67307%204%203.67436%204C3.67565%204%203.67694%204%203.67822%204C3.67951%204%203.68079%204%203.68207%204C3.68335%204%203.68462%204%203.68589%204C3.68717%204%203.68844%204%203.6897%204C3.69097%204%203.69223%204%203.69349%204C3.69475%204%203.69601%204%203.69727%204C3.69852%204%203.69977%204%203.70102%204C3.70227%204%203.70352%204%203.70476%204C3.706%204%203.70724%204%203.70848%204C3.70971%204%203.71095%204%203.71218%204C3.71341%204%203.71464%204%203.71586%204C3.71709%204%203.71831%204%203.71953%204C3.72074%204%203.72196%204%203.72317%204C3.72438%204%203.72559%204%203.7268%204C3.728%204%203.72921%204%203.73041%204C3.73161%204%203.7328%204%203.73399%204C3.73519%204%203.73638%204%203.73757%204C3.73875%204%203.73994%204%203.74112%204C3.7423%204%203.74347%204%203.74465%204C3.74582%204%203.74699%204%203.74816%204C3.74933%204%203.75049%204%203.75165%204C3.75281%204%203.75397%204%203.75513%204C3.75628%204%203.75743%204%203.75858%204C3.75973%204%203.76087%204%203.76202%204C3.76316%204%203.76429%204%203.76543%204C3.76656%204%203.7677%204%203.76882%204C3.76995%204%203.77108%204%203.7722%204C3.77332%204%203.77444%204%203.77555%204C3.77667%204%203.77778%204%203.77889%204C3.77999%204%203.7811%204%203.7822%204C3.7833%204%203.7844%204%203.78549%204C3.78659%204%203.78768%204%203.78876%204C3.78985%204%203.79094%204%203.79202%204C3.7931%204%203.79417%204%203.79525%204C3.79632%204%203.79739%204%203.79846%204C3.79952%204%203.80059%204%203.80165%204C3.80271%204%203.80376%204%203.80481%204C3.80587%204%203.80691%204%203.80796%204C3.80901%204%203.81005%204%203.81109%204C3.81212%204%203.81316%204%203.81419%204C3.81522%204%203.81625%204%203.81727%204C3.81829%204%203.81931%204%203.82033%204C3.82135%204%203.82236%204%203.82337%204C3.82438%204%203.82538%204%203.82639%204C3.82739%204%203.82839%204%203.82938%204C3.83038%204%203.83137%204%203.83235%204C3.83334%204%203.83432%204%203.8353%204C3.83628%204%203.83726%204%203.83823%204C3.8392%204%203.84017%204%203.84114%204C3.8421%204%203.84306%204%203.84402%204C3.84498%204%203.84593%204%203.84688%204C3.84783%204%203.84878%204%203.84972%204C3.85066%204%203.8516%204%203.85253%204C3.85347%204%203.8544%204%203.85532%204C3.85625%204%203.85717%204%203.85809%204C3.85901%204%203.85993%204%203.86084%204C3.86175%204%203.86266%204%203.86356%204C3.86446%204%203.86536%204%203.86626%204C3.86715%204%203.86805%204%203.86893%204C3.86982%204%203.8707%204%203.87158%204C3.87246%204%203.87334%204%203.87421%204C3.87508%204%203.87595%204%203.87682%204C3.87768%204%203.87854%204%203.8794%204C3.88025%204%203.8811%204%203.88195%204C3.8828%204%203.88364%204%203.88448%204C3.88532%204%203.88616%204%203.88699%204C3.88782%204%203.88865%204%203.88947%204C3.8903%204%203.89112%204%203.89193%204C3.89275%204%203.89356%204%203.89437%204C3.89517%204%203.89598%204%203.89678%204C3.89758%204%203.89837%204%203.89916%204C3.89995%204%203.90074%204%203.90152%204C3.9023%204%203.90308%204%203.90385%204C3.90463%204%203.9054%204%203.90616%204C3.90693%204%203.90769%204%203.90845%204C3.90921%204%203.90996%204%203.91071%204C3.91146%204%203.9122%204%203.91294%204C3.91368%204%203.91442%204%203.91515%204C3.91588%204%203.91661%204%203.91733%204C3.91805%204%203.91877%204%203.91949%204C3.9202%204%203.92091%204%203.92162%204C3.92232%204%203.92302%204%203.92372%204C3.92442%204%203.92511%204%203.9258%204C3.92649%204%203.92717%204%203.92785%204C3.92853%204%203.92921%204%203.92988%204C3.93055%204%203.93122%204%203.93188%204C3.93254%204%203.9332%204%203.93385%204C3.9345%204%203.93515%204%203.9358%204C3.93644%204%203.93708%204%203.93772%204C3.93835%204%203.93898%204%203.93961%204C3.94023%204%203.94086%204%203.94147%204C3.94209%204%203.9427%204%203.94331%204C3.94392%204%203.94452%204%203.94512%204C3.94572%204%203.94632%204%203.94691%204C3.9475%204%203.94808%204%203.94866%204C3.94925%204%203.94982%204%203.95039%204C3.95097%204%203.95153%204%203.95209%204C3.95266%204%203.95322%204%203.95377%204C3.95432%204%203.95487%204%203.95541%204C3.95596%204%203.9565%204%203.95703%204C3.95757%204%203.9581%204%203.95862%204C3.95915%204%203.95967%204%203.96018%204C3.9607%204%203.96121%204%203.96172%204C3.96222%204%203.96273%204%203.96322%204C3.96372%204%203.96421%204%203.9647%204C3.96519%204%203.96567%204%203.96615%204C3.96663%204%203.9671%204%203.96757%204C3.96804%204%203.9685%204%203.96896%204C3.96942%204%203.96987%204%203.97032%204C3.97077%204%203.97121%204%203.97165%204C3.97209%204%203.97253%204%203.97296%204C3.97339%204%203.97381%204%203.97423%204C3.97465%204%203.97507%204%203.97548%204C3.97589%204%203.97629%204%203.97669%204C3.97709%204%203.97749%204%203.97788%204C3.97827%204%203.97865%204%203.97903%204C3.97941%204%203.97979%204%203.98016%204C3.98053%204%203.9809%204%203.98126%204C3.98162%204%203.98197%204%203.98232%204C3.98267%204%203.98302%204%203.98336%204C3.9837%204%203.98404%204%203.98437%204C3.9847%204%203.98502%204%203.98534%204C3.98566%204%203.98598%204%203.98629%204C3.9866%204%203.9869%204%203.9872%204C3.9875%204%203.9878%204%203.98809%204C3.98838%204%203.98866%204%203.98894%204C3.98922%204%203.9895%204%203.98977%204C3.99003%204%203.9903%204%203.99056%204C3.99082%204%203.99107%204%203.99132%204C3.99157%204%203.99181%204%203.99205%204C3.99229%204%203.99252%204%203.99275%204C3.99297%204%203.9932%204%203.99341%204C3.99363%204%203.99384%204%203.99405%204C3.99426%204%203.99446%204%203.99465%204C3.99485%204%203.99504%204%203.99523%204C3.99541%204%203.99559%204%203.99577%204C3.99594%204%203.99611%204%203.99628%204C3.99644%204%203.9966%204%203.99675%204C3.99691%204%203.99705%204%203.9972%204C3.99734%204%203.99748%204%203.99761%204C3.99774%204%203.99787%204%203.99799%204C3.99811%204%203.99823%204%203.99834%204C3.99845%204%203.99855%204%203.99865%204C3.99875%204%203.99884%204%203.99893%204C3.99902%204%203.9991%204%203.99918%204C3.99926%204%203.99933%204%203.9994%204C3.99946%204%203.99953%204%203.99958%204C3.99964%204%203.99969%204%203.99973%204C3.99978%204%203.99982%204%203.99985%204C3.99988%204%203.99991%204%203.99993%204C3.99996%204%203.99997%204%203.99998%204C3.99999%204%204%204%204%203C4%202%203.99999%202%203.99998%202C3.99997%202%203.99996%202%203.99993%202C3.99991%202%203.99988%202%203.99985%202C3.99982%202%203.99978%202%203.99973%202C3.99969%202%203.99964%202%203.99958%202C3.99953%202%203.99946%202%203.9994%202C3.99933%202%203.99926%202%203.99918%202C3.9991%202%203.99902%202%203.99893%202C3.99884%202%203.99875%202%203.99865%202C3.99855%202%203.99845%202%203.99834%202C3.99823%202%203.99811%202%203.99799%202C3.99787%202%203.99774%202%203.99761%202C3.99748%202%203.99734%202%203.9972%202C3.99705%202%203.99691%202%203.99675%202C3.9966%202%203.99644%202%203.99628%202C3.99611%202%203.99594%202%203.99577%202C3.99559%202%203.99541%202%203.99523%202C3.99504%202%203.99485%202%203.99465%202C3.99446%202%203.99426%202%203.99405%202C3.99384%202%203.99363%202%203.99341%202C3.9932%202%203.99297%202%203.99275%202C3.99252%202%203.99229%202%203.99205%202C3.99181%202%203.99157%202%203.99132%202C3.99107%202%203.99082%202%203.99056%202C3.9903%202%203.99003%202%203.98977%202C3.9895%202%203.98922%202%203.98894%202C3.98866%202%203.98838%202%203.98809%202C3.9878%202%203.9875%202%203.9872%202C3.9869%202%203.9866%202%203.98629%202C3.98598%202%203.98566%202%203.98534%202C3.98502%202%203.9847%202%203.98437%202C3.98404%202%203.9837%202%203.98336%202C3.98302%202%203.98267%202%203.98232%202C3.98197%202%203.98162%202%203.98126%202C3.9809%202%203.98053%202%203.98016%202C3.97979%202%203.97941%202%203.97903%202C3.97865%202%203.97827%202%203.97788%202C3.97749%202%203.97709%202%203.97669%202C3.97629%202%203.97589%202%203.97548%202C3.97507%202%203.97465%202%203.97423%202C3.97381%202%203.97339%202%203.97296%202C3.97253%202%203.97209%202%203.97165%202C3.97121%202%203.97077%202%203.97032%202C3.96987%202%203.96942%202%203.96896%202C3.9685%202%203.96804%202%203.96757%202C3.9671%202%203.96663%202%203.96615%202C3.96567%202%203.96519%202%203.9647%202C3.96421%202%203.96372%202%203.96322%202C3.96273%202%203.96222%202%203.96172%202C3.96121%202%203.9607%202%203.96018%202C3.95967%202%203.95915%202%203.95862%202C3.9581%202%203.95757%202%203.95703%202C3.9565%202%203.95596%202%203.95541%202C3.95487%202%203.95432%202%203.95377%202C3.95322%202%203.95266%202%203.95209%202C3.95153%202%203.95097%202%203.95039%202C3.94982%202%203.94925%202%203.94866%202C3.94808%202%203.9475%202%203.94691%202C3.94632%202%203.94572%202%203.94512%202C3.94452%202%203.94392%202%203.94331%202C3.9427%202%203.94209%202%203.94147%202C3.94086%202%203.94023%202%203.93961%202C3.93898%202%203.93835%202%203.93772%202C3.93708%202%203.93644%202%203.9358%202C3.93515%202%203.9345%202%203.93385%202C3.9332%202%203.93254%202%203.93188%202C3.93122%202%203.93055%202%203.92988%202C3.92921%202%203.92853%202%203.92785%202C3.92717%202%203.92649%202%203.9258%202C3.92511%202%203.92442%202%203.92372%202C3.92302%202%203.92232%202%203.92162%202C3.92091%202%203.9202%202%203.91949%202C3.91877%202%203.91805%202%203.91733%202C3.91661%202%203.91588%202%203.91515%202C3.91442%202%203.91368%202%203.91294%202C3.9122%202%203.91146%202%203.91071%202C3.90996%202%203.90921%202%203.90845%202C3.90769%202%203.90693%202%203.90616%202C3.9054%202%203.90463%202%203.90385%202C3.90308%202%203.9023%202%203.90152%202C3.90074%202%203.89995%202%203.89916%202C3.89837%202%203.89758%202%203.89678%202C3.89598%202%203.89517%202%203.89437%202C3.89356%202%203.89275%202%203.89193%202C3.89112%202%203.8903%202%203.88947%202C3.88865%202%203.88782%202%203.88699%202C3.88616%202%203.88532%202%203.88448%202C3.88364%202%203.8828%202%203.88195%202C3.8811%202%203.88025%202%203.8794%202C3.87854%202%203.87768%202%203.87682%202C3.87595%202%203.87508%202%203.87421%202C3.87334%202%203.87246%202%203.87158%202C3.8707%202%203.86982%202%203.86893%202C3.86805%202%203.86715%202%203.86626%202C3.86536%202%203.86446%202%203.86356%202C3.86266%202%203.86175%202%203.86084%202C3.85993%202%203.85901%202%203.85809%202C3.85717%202%203.85625%202%203.85532%202C3.8544%202%203.85347%202%203.85253%202C3.8516%202%203.85066%202%203.84972%202C3.84878%202%203.84783%202%203.84688%202C3.84593%202%203.84498%202%203.84402%202C3.84306%202%203.8421%202%203.84114%202C3.84017%202%203.8392%202%203.83823%202C3.83726%202%203.83628%202%203.8353%202C3.83432%202%203.83334%202%203.83235%202C3.83137%202%203.83038%202%203.82938%202C3.82839%202%203.82739%202%203.82639%202C3.82538%202%203.82438%202%203.82337%202C3.82236%202%203.82135%202%203.82033%202C3.81931%202%203.81829%202%203.81727%202C3.81625%202%203.81522%202%203.81419%202C3.81316%202%203.81212%202%203.81109%202C3.81005%202%203.80901%202%203.80796%202C3.80691%202%203.80587%202%203.80481%202C3.80376%202%203.80271%202%203.80165%202C3.80059%202%203.79952%202%203.79846%202C3.79739%202%203.79632%202%203.79525%202C3.79417%202%203.7931%202%203.79202%202C3.79094%202%203.78985%202%203.78876%202C3.78768%202%203.78659%202%203.78549%202C3.7844%202%203.7833%202%203.7822%202C3.7811%202%203.77999%202%203.77889%202C3.77778%202%203.77667%202%203.77555%202C3.77444%202%203.77332%202%203.7722%202C3.77108%202%203.76995%202%203.76882%202C3.7677%202%203.76656%202%203.76543%202C3.76429%202%203.76316%202%203.76202%202C3.76087%202%203.75973%202%203.75858%202C3.75743%202%203.75628%202%203.75513%202C3.75397%202%203.75281%202%203.75165%202C3.75049%202%203.74933%202%203.74816%202C3.74699%202%203.74582%202%203.74465%202C3.74347%202%203.7423%202%203.74112%202C3.73994%202%203.73875%202%203.73757%202C3.73638%202%203.73519%202%203.73399%202C3.7328%202%203.73161%202%203.73041%202C3.72921%202%203.728%202%203.7268%202C3.72559%202%203.72438%202%203.72317%202C3.72196%202%203.72074%202%203.71953%202C3.71831%202%203.71709%202%203.71586%202C3.71464%202%203.71341%202%203.71218%202C3.71095%202%203.70971%202%203.70848%202C3.70724%202%203.706%202%203.70476%202C3.70352%202%203.70227%202%203.70102%202C3.69977%202%203.69852%202%203.69727%202C3.69601%202%203.69475%202%203.69349%202C3.69223%202%203.69097%202%203.6897%202C3.68844%202%203.68717%202%203.68589%202C3.68462%202%203.68335%202%203.68207%202C3.68079%202%203.67951%202%203.67822%202C3.67694%202%203.67565%202%203.67436%202C3.67307%202%203.67178%202%203.67048%202C3.66919%202%203.66789%202%203.66659%202C3.66529%202%203.66398%202%203.66268%202C3.66137%202%203.66006%202%203.65875%202C3.65743%202%203.65612%202%203.6548%202C3.65348%202%203.65216%202%203.65084%202C3.64951%202%203.64819%202%203.64686%202C3.64553%202%203.6442%202%203.64286%202C3.64153%202%203.64019%202%203.63885%202C3.63751%202%203.63616%202%203.63482%202C3.63347%202%203.63212%202%203.63077%202C3.62942%202%203.62807%202%203.62671%202C3.62536%202%203.624%202%203.62264%202C3.62127%202%203.61991%202%203.61854%202C3.61717%202%203.61581%202%203.61443%202C3.61306%202%203.61169%202%203.61031%202C3.60893%202%203.60755%202%203.60617%202C3.60479%202%203.6034%202%203.60201%202C3.60063%202%203.59924%202%203.59784%202C3.59645%202%203.59505%202%203.59366%202C3.59226%202%203.59086%202%203.58945%202C3.58805%202%203.58665%202%203.58524%202C3.58383%202%203.58242%202%203.58101%202C3.57959%202%203.57818%202%203.57676%202C3.57534%202%203.57392%202%203.5725%202C3.57108%202%203.56965%202%203.56823%202C3.5668%202%203.56537%202%203.56394%202C3.5625%202%203.56107%202%203.55963%202C3.5582%202%203.55676%202%203.55531%202C3.55387%202%203.55243%202%203.55098%202C3.54954%202%203.54809%202%203.54664%202C3.54518%202%203.54373%202%203.54228%202C3.54082%202%203.53936%202%203.5379%202C3.53644%202%203.53498%202%203.53351%202C3.53205%202%203.53058%202%203.52911%202C3.52764%202%203.52617%202%203.5247%202C3.52322%202%203.52175%202%203.52027%202C3.51879%202%203.51731%202%203.51583%202C3.51434%202%203.51286%202%203.51137%202C3.50988%202%203.5084%202%203.5069%202C3.50541%202%203.50392%202%203.50242%202C3.50093%202%203.49943%202%203.49793%202C3.49643%202%203.49493%202%203.49342%202C3.49192%202%203.49041%202%203.4889%202C3.4874%202%203.48588%202%203.48437%202C3.48286%202%203.48134%202%203.47983%202C3.47831%202%203.47679%202%203.47527%202C3.47375%202%203.47223%202%203.4707%202C3.46918%202%203.46765%202%203.46612%202C3.46459%202%203.46306%202%203.46153%202C3.46%202%203.45846%202%203.45693%202C3.45539%202%203.45385%202%203.45231%202C3.45077%202%203.44923%202%203.44768%202C3.44614%202%203.44459%202%203.44304%202C3.44149%202%203.43994%202%203.43839%202C3.43684%202%203.43528%202%203.43373%202C3.43217%202%203.43061%202%203.42905%202C3.42749%202%203.42593%202%203.42437%202C3.42281%202%203.42124%202%203.41967%202C3.41811%202%203.41654%202%203.41497%202C3.4134%202%203.41182%202%203.41025%202C3.40868%202%203.4071%202%203.40552%202C3.40394%202%203.40236%202%203.40078%202C3.3992%202%203.39762%202%203.39603%202C3.39445%202%203.39286%202%203.39127%202C3.38969%202%203.3881%202%203.3865%202C3.38491%202%203.38332%202%203.38172%202C3.38013%202%203.37853%202%203.37693%202C3.37534%202%203.37374%202%203.37213%202C3.37053%202%203.36893%202%203.36732%202C3.36572%202%203.36411%202%203.36251%202C3.3609%202%203.35929%202%203.35768%202C3.35606%202%203.35445%202%203.35284%202C3.35122%202%203.34961%202%203.34799%202C3.34637%202%203.34475%202%203.34313%202C3.34151%202%203.33989%202%203.33827%202C3.33664%202%203.33502%202%203.33339%202C3.33176%202%203.33013%202%203.3285%202C3.32688%202%203.32524%202%203.32361%202C3.32198%202%203.32034%202%203.31871%202C3.31707%202%203.31544%202%203.3138%202C3.31216%202%203.31052%202%203.30888%202C3.30724%202%203.30559%202%203.30395%202C3.30231%202%203.30066%202%203.29901%202C3.29737%202%203.29572%202%203.29407%202C3.29242%202%203.29077%202%203.28912%202C3.28747%202%203.28581%202%203.28416%202C3.2825%202%203.28085%202%203.27919%202C3.27753%202%203.27587%202%203.27421%202C3.27255%202%203.27089%202%203.26923%202C3.26757%202%203.2659%202%203.26424%202C3.26257%202%203.26091%202%203.25924%202C3.25757%202%203.2559%202%203.25423%202C3.25256%202%203.25089%202%203.24922%202C3.24755%202%203.24587%202%203.2442%202C3.24252%202%203.24085%202%203.23917%202C3.23749%202%203.23581%202%203.23414%202C3.23246%202%203.23078%202%203.22909%202C3.22741%202%203.22573%202%203.22405%202C3.22236%202%203.22068%202%203.21899%202C3.2173%202%203.21562%202%203.21393%202C3.21224%202%203.21055%202%203.20886%202C3.20717%202%203.20548%202%203.20379%202C3.2021%202%203.2004%202%203.19871%202C3.19701%202%203.19532%202%203.19362%202C3.19193%202%203.19023%202%203.18853%202C3.18683%202%203.18513%202%203.18343%202C3.18173%202%203.18003%202%203.17833%202C3.17663%202%203.17492%202%203.17322%202C3.17151%202%203.16981%202%203.1681%202C3.1664%202%203.16469%202%203.16298%202C3.16128%202%203.15957%202%203.15786%202C3.15615%202%203.15444%202%203.15273%202C3.15102%202%203.1493%202%203.14759%202C3.14588%202%203.14416%202%203.14245%202C3.14074%202%203.13902%202%203.1373%202C3.13559%202%203.13387%202%203.13215%202C3.13044%202%203.12872%202%203.127%202C3.12528%202%203.12356%202%203.12184%202C3.12012%202%203.1184%202%203.11667%202C3.11495%202%203.11323%202%203.11151%202C3.10978%202%203.10806%202%203.10633%202C3.10461%202%203.10288%202%203.10116%202C3.09943%202%203.0977%202%203.09598%202C3.09425%202%203.09252%202%203.09079%202C3.08906%202%203.08733%202%203.0856%202C3.08387%202%203.08214%202%203.08041%202C3.07868%202%203.07695%202%203.07521%202C3.07348%202%203.07175%202%203.07001%202C3.06828%202%203.06655%202%203.06481%202C3.06308%202%203.06134%202%203.05961%202C3.05787%202%203.05613%202%203.0544%202C3.05266%202%203.05092%202%203.04918%202C3.04745%202%203.04571%202%203.04397%202C3.04223%202%203.04049%202%203.03875%202C3.03701%202%203.03527%202%203.03353%202C3.03179%202%203.03005%202%203.02831%202C3.02656%202%203.02482%202%203.02308%202C3.02134%202%203.0196%202%203.01785%202C3.01611%202%203.01437%202%203.01262%202C3.01088%202%203.00913%202%203.00739%202C3.00564%202%203.0039%202%203.00215%202C3.00041%202%202.99866%202%202.99692%202C2.99517%202%202.99343%202%202.99168%202C2.98993%202%202.98819%202%202.98644%202C2.98469%202%202.98294%202%202.9812%202C2.97945%202%202.9777%202%202.97595%202C2.9742%202%202.97246%202%202.97071%202C2.96896%202%202.96721%202%202.96546%202C2.96371%202%202.96196%202%202.96021%202C2.95846%202%202.95671%202%202.95497%202C2.95322%202%202.95147%202%202.94972%202C2.94797%202%202.94622%202%202.94447%202C2.94271%202%202.94096%202%202.93921%202C2.93746%202%202.93571%202%202.93396%202C2.93221%202%202.93046%202%202.92871%202C2.92696%202%202.92521%202%202.92346%202C2.92171%202%202.91995%202%202.9182%202C2.91645%202%202.9147%202%202.91295%202C2.9112%202%202.90945%202%202.9077%202C2.90594%202%202.90419%202%202.90244%202C2.90069%202%202.89894%202%202.89719%202C2.89544%202%202.89369%202%202.89193%202C2.89018%202%202.88843%202%202.88668%202C2.88493%202%202.88318%202%202.88143%202C2.87968%202%202.87793%202%202.87618%202C2.87443%202%202.87267%202%202.87092%202C2.86917%202%202.86742%202%202.86567%202C2.86392%202%202.86217%202%202.86042%202C2.85867%202%202.85692%202%202.85517%202C2.85342%202%202.85167%202%202.84993%202C2.84818%202%202.84643%202%202.84468%202C2.84293%202%202.84118%202%202.83943%202C2.83768%202%202.83594%202%202.83419%202C2.83244%202%202.83069%202%202.82895%202C2.8272%202%202.82545%202%202.8237%202C2.82196%202%202.82021%202%202.81846%202C2.81672%202%202.81497%202%202.81323%202C2.81148%202%202.80974%202%202.80799%202C2.80625%202%202.8045%202%202.80276%202C2.80101%202%202.79927%202%202.79752%202C2.79578%202%202.79404%202%202.7923%202C2.79055%202%202.78881%202%202.78707%202C2.78533%202%202.78358%202%202.78184%202C2.7801%202%202.77836%202%202.77662%202C2.77488%202%202.77314%202%202.7714%202C2.76966%202%202.76792%202%202.76618%202C2.76445%202%202.76271%202%202.76097%202C2.75923%202%202.7575%202%202.75576%202C2.75402%202%202.75229%202%202.75055%202C2.74882%202%202.74708%202%202.74535%202C2.74361%202%202.74188%202%202.74015%202C2.73841%202%202.73668%202%202.73495%202C2.73322%202%202.73149%202%202.72975%202C2.72802%202%202.72629%202%202.72456%202C2.72283%202%202.7211%202%202.71938%202C2.71765%202%202.71592%202%202.71419%202C2.71247%202%202.71074%202%202.70901%202C2.70729%202%202.70556%202%202.70384%202C2.70211%202%202.70039%202%202.69867%202C2.69695%202%202.69522%202%202.6935%202C2.69178%202%202.69006%202%202.68834%202C2.68662%202%202.6849%202%202.68318%202C2.68146%202%202.67975%202%202.67803%202C2.67631%202%202.6746%202%202.67288%202C2.67116%202%202.66945%202%202.66774%202C2.66602%202%202.66431%202%202.6626%202C2.66089%202%202.65917%202%202.65746%202C2.65575%202%202.65404%202%202.65234%202C2.65063%202%202.64892%202%202.64721%202C2.64551%202%202.6438%202%202.64209%202C2.64039%202%202.63868%202%202.63698%202C2.63528%202%202.63358%202%202.63187%202C2.63017%202%202.62847%202%202.62677%202C2.62507%202%202.62338%202%202.62168%202C2.61998%202%202.61828%202%202.61659%202C2.61489%202%202.6132%202%202.61151%202C2.60981%202%202.60812%202%202.60643%202C2.60474%202%202.60305%202%202.60136%202C2.59967%202%202.59798%202%202.59629%202C2.5946%202%202.59292%202%202.59123%202C2.58955%202%202.58786%202%202.58618%202C2.5845%202%202.58282%202%202.58114%202C2.57946%202%202.57778%202%202.5761%202C2.57442%202%202.57274%202%202.57107%202C2.56939%202%202.56772%202%202.56604%202C2.56437%202%202.5627%202%202.56102%202C2.55935%202%202.55768%202%202.55601%202C2.55434%202%202.55268%202%202.55101%202C2.54934%202%202.54768%202%202.54601%202C2.54435%202%202.54269%202%202.54103%202C2.53937%202%202.53771%202%202.53605%202C2.53439%202%202.53273%202%202.53107%202C2.52942%202%202.52776%202%202.52611%202C2.52445%202%202.5228%202%202.52115%202C2.5195%202%202.51785%202%202.5162%202C2.51455%202%202.51291%202%202.51126%202C2.50962%202%202.50797%202%202.50633%202C2.50469%202%202.50304%202%202.5014%202C2.49976%202%202.49813%202%202.49649%202C2.49485%202%202.49322%202%202.49158%202C2.48995%202%202.48831%202%202.48668%202C2.48505%202%202.48342%202%202.48179%202C2.48017%202%202.47854%202%202.47691%202C2.47529%202%202.47366%202%202.47204%202C2.47042%202%202.4688%202%202.46718%202C2.46556%202%202.46394%202%202.46233%202C2.46071%202%202.4591%202%202.45748%202C2.45587%202%202.45426%202%202.45265%202C2.45104%202%202.44943%202%202.44782%202C2.44622%202%202.44461%202%202.44301%202C2.4414%202%202.4398%202%202.4382%202C2.4366%202%202.435%202%202.43341%202C2.43181%202%202.43021%202%202.42862%202C2.42703%202%202.42544%202%202.42384%202C2.42225%202%202.42067%202%202.41908%202C2.41749%202%202.41591%202%202.41432%202C2.41274%202%202.41116%202%202.40958%202C2.408%202%202.40642%202%202.40485%202C2.40327%202%202.4017%202%202.40012%202C2.39855%202%202.39698%202%202.39541%202C2.39384%202%202.39227%202%202.39071%202C2.38914%202%202.38758%202%202.38602%202C2.38446%202%202.3829%202%202.38134%202C2.37978%202%202.37822%202%202.37667%202C2.37511%202%202.37356%202%202.37201%202C2.37046%202%202.36891%202%202.36737%202C2.36582%202%202.36427%202%202.36273%202C2.36119%202%202.35965%202%202.35811%202C2.35657%202%202.35503%202%202.3535%202C2.35196%202%202.35043%202%202.3489%202C2.34737%202%202.34584%202%202.34431%202C2.34278%202%202.34126%202%202.33974%202C2.33821%202%202.33669%202%202.33517%202C2.33365%202%202.33214%202%202.33062%202C2.32911%202%202.32759%202%202.32608%202C2.32457%202%202.32306%202%202.32156%202C2.32005%202%202.31855%202%202.31704%202C2.31554%202%202.31404%202%202.31254%202C2.31104%202%202.30955%202%202.30805%202C2.30656%202%202.30507%202%202.30358%202C2.30209%202%202.3006%202%202.29912%202C2.29763%202%202.29615%202%202.29467%202C2.29319%202%202.29171%202%202.29023%202C2.28876%202%202.28728%202%202.28581%202C2.28434%202%202.28287%202%202.2814%202C2.27993%202%202.27847%202%202.277%202C2.27554%202%202.27408%202%202.27262%202C2.27116%202%202.26971%202%202.26826%202C2.2668%202%202.26535%202%202.2639%202C2.26245%202%202.26101%202%202.25956%202C2.25812%202%202.25667%202%202.25523%202C2.25379%202%202.25236%202%202.25092%202C2.24949%202%202.24806%202%202.24662%202C2.24519%202%202.24377%202%202.24234%202C2.24092%202%202.23949%202%202.23807%202C2.23665%202%202.23523%202%202.23382%202C2.2324%202%202.23099%202%202.22958%202C2.22817%202%202.22676%202%202.22536%202C2.22395%202%202.22255%202%202.22115%202C2.21974%202%202.21835%202%202.21695%202C2.21556%202%202.21416%202%202.21277%202C2.21138%202%202.20999%202%202.20861%202C2.20722%202%202.20584%202%202.20446%202C2.20308%202%202.2017%202%202.20033%202C2.19895%202%202.19758%202%202.19621%202C2.19484%202%202.19347%202%202.19211%202C2.19074%202%202.18938%202%202.18802%202C2.18666%202%202.1853%202%202.18395%202C2.1826%202%202.18124%202%202.1799%202C2.17855%202%202.1772%202%202.17586%202C2.17451%202%202.17317%202%202.17184%202C2.1705%202%202.16916%202%202.16783%202C2.1665%202%202.16517%202%202.16384%202C2.16251%202%202.16119%202%202.15987%202C2.15855%202%202.15723%202%202.15591%202C2.1546%202%202.15328%202%202.15197%202C2.15066%202%202.14936%202%202.14805%202C2.14675%202%202.14545%202%202.14415%202C2.14285%202%202.14155%202%202.14026%202C2.13897%202%202.13768%202%202.13639%202C2.1351%202%202.13382%202%202.13253%202C2.13125%202%202.12997%202%202.1287%202C2.12742%202%202.12615%202%202.12488%202C2.12361%202%202.12234%202%202.12108%202C2.11982%202%202.11855%202%202.1173%202C2.11604%202%202.11478%202%202.11353%202C2.11228%202%202.11103%202%202.10978%202C2.10854%202%202.10729%202%202.10605%202C2.10481%202%202.10358%202%202.10234%202C2.10111%202%202.09988%202%202.09865%202C2.09742%202%202.0962%202%202.09498%202C2.09375%202%202.09254%202%202.09132%202C2.0901%202%202.08889%202%202.08768%202C2.08647%202%202.08527%202%202.08406%202C2.08286%202%202.08166%202%202.08046%202C2.07927%202%202.07807%202%202.07688%202C2.07569%202%202.07451%202%202.07332%202C2.07214%202%202.07096%202%202.06978%202C2.0686%202%202.06743%202%202.06626%202C2.06509%202%202.06392%202%202.06275%202C2.06159%202%202.06043%202%202.05927%202C2.05811%202%202.05695%202%202.0558%202C2.05465%202%202.0535%202%202.05236%202C2.05121%202%202.05007%202%202.04893%202C2.04779%202%202.04666%202%202.04553%202C2.0444%202%202.04327%202%202.04214%202C2.04102%202%202.03989%202%202.03878%202C2.03766%202%202.03654%202%202.03543%202C2.03432%202%202.03321%202%202.03211%202C2.031%202%202.0299%202%202.0288%202C2.0277%202%202.02661%202%202.02552%202C2.02443%202%202.02334%202%202.02225%202C2.02117%202%202.02009%202%202.01901%202C2.01793%202%202.01686%202%202.01579%202C2.01472%202%202.01365%202%202.01259%202C2.01153%202%202.01047%202%202.00941%202C2.00835%202%202.0073%202%202.00625%202C2.0052%202%202.00416%202%202.00312%202C2.00207%202%202.00103%202%202%202V4ZM4%203C3.05132%203.31623%203.05132%203.31624%203.05133%203.31625C3.05133%203.31627%203.05134%203.3163%203.05135%203.31633C3.05137%203.31639%203.05141%203.31651%203.05145%203.31664C3.05155%203.31691%203.05168%203.31732%203.05186%203.31786C3.05222%203.31895%203.05276%203.32057%203.05348%203.32271C3.05491%203.327%203.05703%203.33337%203.05981%203.34172C3.06538%203.3584%203.07357%203.38298%203.08408%203.41451C3.1051%203.47759%203.13542%203.56853%203.17257%203.67999C3.24688%203.90292%203.34855%204.20793%203.458%204.53627C3.67689%205.19295%203.92689%205.94295%204.05132%206.31623L5.94868%205.68377C5.82426%205.31049%205.57426%204.56049%205.35536%203.90381C5.24592%203.57547%205.14425%203.27046%205.06994%203.04754C5.03278%202.93607%205.00247%202.84513%204.98145%202.78206C4.97093%202.75052%204.96274%202.72595%204.95718%202.70926C4.9544%202.70092%204.95227%202.69455%204.95085%202.69026C4.95013%202.68812%204.94959%202.68649%204.94923%202.68541C4.94905%202.68486%204.94891%202.68446%204.94882%202.68418C4.94878%202.68405%204.94874%202.68394%204.94872%202.68388C4.94871%202.68384%204.9487%202.68382%204.94869%202.6838C4.94869%202.68378%204.94868%202.68377%204%203Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const cart02_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$2m
}, Symbol.toStringTag, { value: "Module" }));
var e$2l = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='catalog-01'%3e%3cpath%20id='icon'%20d='M7%206H17M7%2012H17M7%2018H14'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const catalog01_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$2l
}, Symbol.toStringTag, { value: "Module" }));
var e$2k = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='catalog-02'%3e%3cpath%20id='icon'%20d='M20.294%2017.7082C20.6852%2018.0981%2021.3183%2018.0971%2021.7082%2017.706C22.0981%2017.3148%2022.0971%2016.6817%2021.706%2016.2918L20.294%2017.7082ZM19.2931%2013.8865C18.902%2013.4966%2018.2688%2013.4976%2017.8789%2013.8888C17.489%2014.2799%2017.49%2014.9131%2017.8812%2015.303L19.2931%2013.8865ZM3%205C2.44772%205%202%205.44772%202%206C2%206.55228%202.44772%207%203%207V5ZM8%207C8.55228%207%209%206.55228%209%206C9%205.44772%208.55228%205%208%205V7ZM3%2011C2.44772%2011%202%2011.4477%202%2012C2%2012.5523%202.44771%2013%203%2013L3%2011ZM6%2013C6.55228%2013%207%2012.5523%207%2012C7%2011.4477%206.55228%2011%206%2011L6%2013ZM3%2017C2.44772%2017%202%2017.4477%202%2018C2%2018.5523%202.44772%2019%203%2019L3%2017ZM8%2019C8.55228%2019%209%2018.5523%209%2018C9%2017.4477%208.55228%2017%208%2017V19ZM18.8889%2011.4444C18.8889%2013.3468%2017.3468%2014.8889%2015.4444%2014.8889V16.8889C18.4513%2016.8889%2020.8889%2014.4513%2020.8889%2011.4444H18.8889ZM15.4444%2014.8889C13.5421%2014.8889%2012%2013.3468%2012%2011.4444H10C10%2014.4513%2012.4376%2016.8889%2015.4444%2016.8889V14.8889ZM12%2011.4444C12%209.54213%2013.5421%208%2015.4444%208V6C12.4376%206%2010%208.43756%2010%2011.4444H12ZM15.4444%208C17.3468%208%2018.8889%209.54213%2018.8889%2011.4444H20.8889C20.8889%208.43756%2018.4513%206%2015.4444%206V8ZM21.706%2016.2918L19.2931%2013.8865L17.8812%2015.303L20.294%2017.7082L21.706%2016.2918ZM3%207H8V5H3V7ZM3%2013L6%2013L6%2011L3%2011L3%2013ZM3%2019L8%2019V17L3%2017L3%2019Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const catalog02_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$2k
}, Symbol.toStringTag, { value: "Module" }));
var e$2j = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='change-down'%3e%3cpath%20id='icon'%20d='M21%2018V19C21.5523%2019%2022%2018.5523%2022%2018H21ZM15%2017C14.4477%2017%2014%2017.4477%2014%2018C14%2018.5523%2014.4477%2019%2015%2019V17ZM22%2012C22%2011.4477%2021.5523%2011%2021%2011C20.4477%2011%2020%2011.4477%2020%2012H22ZM3.70711%205.29289C3.31658%204.90237%202.68342%204.90237%202.29289%205.29289C1.90237%205.68342%201.90237%206.31658%202.29289%206.70711L3.70711%205.29289ZM9%2012L8.29289%2012.7071C8.49788%2012.9121%208.78173%2013.018%209.07089%2012.9975C9.36005%2012.9769%209.62607%2012.8319%209.8%2012.6L9%2012ZM12%208L12.7433%207.33104C12.5432%207.10873%2012.2541%206.98765%2011.9554%207.001C11.6566%207.01435%2011.3794%207.16073%2011.2%207.4L12%208ZM15%2019H21V17H15V19ZM22%2018V12H20V18H22ZM2.29289%206.70711L8.29289%2012.7071L9.70711%2011.2929L3.70711%205.29289L2.29289%206.70711ZM9.8%2012.6L12.8%208.6L11.2%207.4L8.2%2011.4L9.8%2012.6ZM11.2567%208.66896L20.2567%2018.669L21.7433%2017.331L12.7433%207.33104L11.2567%208.66896Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const changeDown_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$2j
}, Symbol.toStringTag, { value: "Module" }));
var e$2i = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='change-up'%3e%3cpath%20id='icon'%20d='M21%206H22C22%205.44772%2021.5523%205%2021%205V6ZM15%205C14.4477%205%2014%205.44772%2014%206C14%206.55228%2014.4477%207%2015%207V5ZM20%2012C20%2012.5523%2020.4477%2013%2021%2013C21.5523%2013%2022%2012.5523%2022%2012H20ZM2.29289%2017.2929C1.90237%2017.6834%201.90237%2018.3166%202.29289%2018.7071C2.68342%2019.0976%203.31658%2019.0976%203.70711%2018.7071L2.29289%2017.2929ZM9%2012L9.8%2011.4C9.62607%2011.1681%209.36005%2011.0231%209.07089%2011.0025C8.78173%2010.982%208.49788%2011.0879%208.29289%2011.2929L9%2012ZM12%2016L11.2%2016.6C11.3794%2016.8393%2011.6566%2016.9857%2011.9554%2016.999C12.2541%2017.0124%2012.5432%2016.8913%2012.7433%2016.669L12%2016ZM15%207H21V5H15V7ZM20%206V12H22V6H20ZM3.70711%2018.7071L9.70711%2012.7071L8.29289%2011.2929L2.29289%2017.2929L3.70711%2018.7071ZM8.2%2012.6L11.2%2016.6L12.8%2015.4L9.8%2011.4L8.2%2012.6ZM12.7433%2016.669L21.7433%206.66896L20.2567%205.33104L11.2567%2015.331L12.7433%2016.669Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const changeUp_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$2i
}, Symbol.toStringTag, { value: "Module" }));
var e$2h = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='check-circle'%3e%3cpath%20id='icon'%20d='M16%208.99999L11%2015L8%2012M22%2012C22%2017.5228%2017.5228%2022%2012%2022C6.47715%2022%202%2017.5228%202%2012C2%206.47715%206.47715%202%2012%202C17.5228%202%2022%206.47715%2022%2012Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const checkCircle_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$2h
}, Symbol.toStringTag, { value: "Module" }));
var e$2g = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='check-md'%3e%3cpath%20id='icon'%20d='M19%207L10%2017L5%2012'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const checkMd_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$2g
}, Symbol.toStringTag, { value: "Module" }));
var e$2f = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='check-sm'%3e%3cpath%20id='icon'%20d='M17%208L11%2016L7%2012'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const checkSm_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$2f
}, Symbol.toStringTag, { value: "Module" }));
var e$2e = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='chevron-down'%3e%3cpath%20id='icon'%20d='M6%209L12%2015L18%209'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const chevronDown_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$2e
}, Symbol.toStringTag, { value: "Module" }));
var e$2d = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='chevron-left'%3e%3cpath%20id='icon'%20d='M15%206L9%2012L15%2018'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const chevronLeft_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$2d
}, Symbol.toStringTag, { value: "Module" }));
var e$2c = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='chevron-right'%3e%3cpath%20id='icon'%20d='M9%2018L15%2012L9%206'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const chevronRight_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$2c
}, Symbol.toStringTag, { value: "Module" }));
var e$2b = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='chevron-up'%3e%3cpath%20id='icon'%20d='M18%2015L12%209L6%2015'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const chevronUp_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$2b
}, Symbol.toStringTag, { value: "Module" }));
var e$2a = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='circle'%3e%3cpath%20id='icon'%20d='M12%2022C17.5228%2022%2022%2017.5228%2022%2012C22%206.47715%2017.5228%202%2012%202C6.47715%202%202%206.47715%202%2012C2%2017.5228%206.47715%2022%2012%2022Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const circle_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$2a
}, Symbol.toStringTag, { value: "Module" }));
var e$29 = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='clock'%3e%3cpath%20id='icon'%20d='M11%206V12L15%2014.5M22%2012C22%2017.5228%2017.5228%2022%2012%2022C6.47715%2022%202%2017.5228%202%2012C2%206.47715%206.47715%202%2012%202C17.5228%202%2022%206.47715%2022%2012Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'/%3e%3c/g%3e%3c/svg%3e";
const clock_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$29
}, Symbol.toStringTag, { value: "Module" }));
var e$28 = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='cloud-down'%3e%3cpath%20id='icon'%20d='M6.0691%207.0865L6.25414%208.06923L6.95061%207.93809L7.05763%207.2375L6.0691%207.0865ZM17.9309%207.0865L16.9424%207.2375L17.0494%207.93809L17.7459%208.06923L17.9309%207.0865ZM3.39942%2016.7999C3.84101%2017.1316%204.46788%2017.0425%204.79957%2016.6009C5.13126%2016.1594%205.04217%2015.5325%204.60058%2015.2008L3.39942%2016.7999ZM19.3998%2015.2005C18.9583%2015.5323%2018.8692%2016.1591%2019.201%2016.6007C19.5327%2017.0422%2020.1596%2017.1312%2020.6012%2016.7995L19.3998%2015.2005ZM13%2011C13%2010.4477%2012.5523%2010%2012%2010C11.4477%2010%2011%2010.4477%2011%2011H13ZM12%2021L11.2929%2021.7071C11.6834%2022.0976%2012.3166%2022.0976%2012.7071%2021.7071L12%2021ZM16.7071%2017.7071C17.0976%2017.3166%2017.0976%2016.6834%2016.7071%2016.2929C16.3166%2015.9024%2015.6834%2015.9024%2015.2929%2016.2929L16.7071%2017.7071ZM8.70711%2016.2929C8.31658%2015.9024%207.68342%2015.9024%207.29289%2016.2929C6.90237%2016.6834%206.90237%2017.3166%207.29289%2017.7071L8.70711%2016.2929ZM5.88405%206.10377C3.10359%206.62732%201%209.06693%201%2012H3C3%2010.0464%204.40145%208.41809%206.25414%208.06923L5.88405%206.10377ZM12%201C8.49543%201%205.59398%203.57444%205.08056%206.9355L7.05763%207.2375C7.42413%204.83825%209.4983%203%2012%203V1ZM18.9194%206.9355C18.406%203.57444%2015.5046%201%2012%201V3C14.5017%203%2016.5759%204.83825%2016.9424%207.2375L18.9194%206.9355ZM17.7459%208.06923C19.5985%208.41809%2021%2010.0464%2021%2012H23C23%209.06693%2020.8964%206.62732%2018.1159%206.10377L17.7459%208.06923ZM1%2012C1%2013.9636%201.94434%2015.707%203.39942%2016.7999L4.60058%2015.2008C3.62676%2014.4693%203%2013.308%203%2012H1ZM21%2012C21%2013.3078%2020.3734%2014.469%2019.3998%2015.2005L20.6012%2016.7995C22.0559%2015.7065%2023%2013.9634%2023%2012H21ZM11%2011L11%2021H13L13%2011H11ZM15.2929%2016.2929L11.2929%2020.2929L12.7071%2021.7071L16.7071%2017.7071L15.2929%2016.2929ZM12.7071%2020.2929L8.70711%2016.2929L7.29289%2017.7071L11.2929%2021.7071L12.7071%2020.2929Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const cloudDown_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$28
}, Symbol.toStringTag, { value: "Module" }));
var e$27 = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='cloud-up'%3e%3cpath%20id='icon'%20d='M6.0691%207.0865L6.25414%208.06923L6.95061%207.93809L7.05763%207.2375L6.0691%207.0865ZM17.9309%207.0865L16.9424%207.2375L17.0494%207.93809L17.7459%208.06923L17.9309%207.0865ZM3.39942%2016.7999C3.84101%2017.1316%204.46788%2017.0425%204.79957%2016.6009C5.13126%2016.1594%205.04217%2015.5325%204.60058%2015.2008L3.39942%2016.7999ZM19.3998%2015.2005C18.9583%2015.5323%2018.8692%2016.1591%2019.201%2016.6007C19.5327%2017.0422%2020.1596%2017.1312%2020.6012%2016.7995L19.3998%2015.2005ZM11%2021C11%2021.5523%2011.4477%2022%2012%2022C12.5523%2022%2013%2021.5523%2013%2021H11ZM12%2011L12.7071%2010.2929C12.3166%209.90237%2011.6834%209.90237%2011.2929%2010.2929L12%2011ZM7.29289%2014.2929C6.90237%2014.6834%206.90237%2015.3166%207.29289%2015.7071C7.68342%2016.0976%208.31658%2016.0976%208.70711%2015.7071L7.29289%2014.2929ZM15.2929%2015.7071C15.6834%2016.0976%2016.3166%2016.0976%2016.7071%2015.7071C17.0976%2015.3166%2017.0976%2014.6834%2016.7071%2014.2929L15.2929%2015.7071ZM5.88405%206.10377C3.10359%206.62732%201%209.06693%201%2012H3C3%2010.0464%204.40145%208.41809%206.25414%208.06923L5.88405%206.10377ZM12%201C8.49543%201%205.59398%203.57444%205.08056%206.9355L7.05763%207.2375C7.42413%204.83825%209.4983%203%2012%203V1ZM18.9194%206.9355C18.406%203.57444%2015.5046%201%2012%201V3C14.5017%203%2016.5759%204.83825%2016.9424%207.2375L18.9194%206.9355ZM17.7459%208.06923C19.5985%208.41809%2021%2010.0464%2021%2012H23C23%209.06693%2020.8964%206.62732%2018.1159%206.10377L17.7459%208.06923ZM1%2012C1%2013.9636%201.94434%2015.707%203.39942%2016.7999L4.60058%2015.2008C3.62676%2014.4693%203%2013.308%203%2012H1ZM21%2012C21%2013.3078%2020.3734%2014.469%2019.3998%2015.2005L20.6012%2016.7995C22.0559%2015.7065%2023%2013.9634%2023%2012H21ZM13%2021V11H11V21H13ZM8.70711%2015.7071L12.7071%2011.7071L11.2929%2010.2929L7.29289%2014.2929L8.70711%2015.7071ZM11.2929%2011.7071L15.2929%2015.7071L16.7071%2014.2929L12.7071%2010.2929L11.2929%2011.7071Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const cloudUp_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$27
}, Symbol.toStringTag, { value: "Module" }));
var e$26 = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='cloud'%3e%3cpath%20id='icon'%20d='M7%2019C4.23858%2019%202%2016.7614%202%2014C2%2011.5567%203.75252%209.5227%206.0691%209.0865C6.50906%206.20635%208.99687%204%2012%204C15.0031%204%2017.4909%206.20635%2017.9309%209.0865C20.2475%209.5227%2022%2011.5567%2022%2014C22%2016.7614%2019.7614%2019%2017%2019C12.3698%2019%2011.6302%2019%207%2019Z'%20stroke='black'%20stroke-width='2'/%3e%3c/g%3e%3c/svg%3e";
const cloud_svg$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$26
}, Symbol.toStringTag, { value: "Module" }));
var e$25 = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='component'%3e%3cg%20id='icon'%3e%3cpath%20d='M8.11697%206.03056C7.66883%205.58242%207.66883%204.85584%208.11697%204.4077L11.1886%201.3361C11.6367%200.887965%2012.3633%200.887966%2012.8114%201.3361L15.883%204.4077C16.3312%204.85584%2016.3312%205.58242%2015.883%206.03056L12.8114%209.10216C12.3633%209.5503%2011.6367%209.5503%2011.1886%209.10216L8.11697%206.03056Z'%20fill='black'/%3e%3cpath%20d='M14.8979%2012.8114C14.4497%2012.3633%2014.4497%2011.6367%2014.8979%2011.1886L17.9694%208.11698C18.4176%207.66884%2019.1442%207.66884%2019.5923%208.11698L22.6639%2011.1886C23.112%2011.6367%2023.112%2012.3633%2022.6639%2012.8114L19.5923%2015.883C19.1442%2016.3312%2018.4176%2016.3312%2017.9694%2015.883L14.8979%2012.8114Z'%20fill='black'/%3e%3cpath%20d='M1.3361%2012.8114C0.887965%2012.3633%200.887966%2011.6367%201.3361%2011.1886L4.4077%208.11698C4.85584%207.66884%205.58241%207.66884%206.03055%208.11698L9.10215%2011.1886C9.55029%2011.6367%209.55028%2012.3633%209.10215%2012.8114L6.03055%2015.883C5.58241%2016.3312%204.85584%2016.3312%204.4077%2015.883L1.3361%2012.8114Z'%20fill='black'/%3e%3cpath%20d='M8.11697%2019.5923C7.66883%2019.1442%207.66883%2018.4176%208.11697%2017.9694L11.1886%2014.8978C11.6367%2014.4497%2012.3633%2014.4497%2012.8114%2014.8978L15.883%2017.9694C16.3312%2018.4176%2016.3312%2019.1442%2015.883%2019.5923L12.8114%2022.6639C12.3633%2023.112%2011.6367%2023.112%2011.1886%2022.6639L8.11697%2019.5923Z'%20fill='black'/%3e%3c/g%3e%3c/g%3e%3c/svg%3e";
const component_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$25
}, Symbol.toStringTag, { value: "Module" }));
var e$24 = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='copy'%3e%3cpath%20id='icon'%20d='M11.5%202H11C9.89543%202%209%202.89543%209%204V4.5M19.5%202H20C21.1046%202%2022%202.89543%2022%204V4.5M22%2012.5V13C22%2014.1046%2021.1046%2015%2020%2015H19.5M15%202H16M22%209V8M4%2022H14C15.1046%2022%2016%2021.1046%2016%2020V10C16%208.89543%2015.1046%208%2014%208H4C2.89543%208%202%208.89543%202%2010V20C2%2021.1046%202.89543%2022%204%2022Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'/%3e%3c/g%3e%3c/svg%3e";
const copy_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$24
}, Symbol.toStringTag, { value: "Module" }));
var e$23 = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='credit-card'%3e%3cpath%20id='icon'%20d='M18%2016C18.5523%2016%2019%2015.5523%2019%2015C19%2014.4477%2018.5523%2014%2018%2014V16ZM15%2014C14.4477%2014%2014%2014.4477%2014%2015C14%2015.5523%2014.4477%2016%2015%2016V14ZM4%206H20V4H4V6ZM21%207V17H23V7H21ZM20%2018H4V20H20V18ZM3%2017V7H1V17H3ZM4%2018C3.44772%2018%203%2017.5523%203%2017H1C1%2018.6569%202.34315%2020%204%2020V18ZM21%2017C21%2017.5523%2020.5523%2018%2020%2018V20C21.6569%2020%2023%2018.6569%2023%2017H21ZM20%206C20.5523%206%2021%206.44772%2021%207H23C23%205.34315%2021.6569%204%2020%204V6ZM4%204C2.34315%204%201%205.34315%201%207H3C3%206.44772%203.44772%206%204%206V4ZM3%2011H21V9H3V11ZM18%2014H15V16H18V14Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const creditCard_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$23
}, Symbol.toStringTag, { value: "Module" }));
var e$22 = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='crown-01'%3e%3cpath%20id='icon'%20d='M4.92536%2016.5894L3.94149%2016.7683H3.94149L4.92536%2016.5894ZM3.239%207.31451L4.22287%207.13562H4.22287L3.239%207.31451ZM4.04329%206.83463L3.41859%207.6155L3.41859%207.6155L4.04329%206.83463ZM7.51704%209.61363L6.89235%2010.3945L6.89235%2010.3945L7.51704%209.61363ZM8.2766%209.4468L9.17103%209.89402L9.17103%209.89402L8.2766%209.4468ZM11.5528%202.89443L10.6584%202.44721L10.6584%202.44721L11.5528%202.89443ZM12.4472%202.89443L11.5528%203.34164L11.5528%203.34164L12.4472%202.89443ZM15.7234%209.4468L16.6178%208.99959V8.99959L15.7234%209.4468ZM16.483%209.61363L17.1077%2010.3945L17.1077%2010.3945L16.483%209.61363ZM19.9567%206.83463L20.5814%207.6155L20.5814%207.6155L19.9567%206.83463ZM20.761%207.3145L19.7771%207.13562L20.761%207.3145ZM19.0746%2016.5894L18.0908%2016.4106L18.0908%2016.4106L19.0746%2016.5894ZM6%2020C5.44772%2020%205%2020.4477%205%2021C5%2021.5523%205.44772%2022%206%2022V20ZM18%2022C18.5523%2022%2019%2021.5523%2019%2021C19%2020.4477%2018.5523%2020%2018%2020V22ZM12.01%2014C12.5623%2014%2013.01%2013.5523%2013.01%2013C13.01%2012.4477%2012.5623%2012%2012.01%2012V14ZM12%2012C11.4477%2012%2011%2012.4477%2011%2013C11%2013.5523%2011.4477%2014%2012%2014V12ZM5.90923%2016.4106L4.22287%207.13562L2.25513%207.49339L3.94149%2016.7683L5.90923%2016.4106ZM3.41859%207.6155L6.89235%2010.3945L8.14174%208.83276L4.66798%206.05376L3.41859%207.6155ZM9.17103%209.89402L12.4472%203.34164L10.6584%202.44721L7.38217%208.99959L9.17103%209.89402ZM11.5528%203.34164L14.829%209.89402L16.6178%208.99959L13.3416%202.44721L11.5528%203.34164ZM17.1077%2010.3945L20.5814%207.6155L19.332%206.05376L15.8583%208.83276L17.1077%2010.3945ZM19.7771%207.13562L18.0908%2016.4106L20.0585%2016.7683L21.7449%207.49339L19.7771%207.13562ZM5.41729%2018H18.5827V16H5.41729V18ZM18.0908%2016.4106C18.134%2016.1728%2018.3411%2016%2018.5827%2016V18C19.3076%2018%2019.9288%2017.4816%2020.0585%2016.7683L18.0908%2016.4106ZM20.5814%207.6155C20.2204%207.90431%2019.6944%207.5905%2019.7771%207.13562L21.7449%207.49339C21.993%206.12877%2020.4151%205.18731%2019.332%206.05376L20.5814%207.6155ZM14.829%209.89402C15.2561%2010.7482%2016.362%2010.9911%2017.1077%2010.3945L15.8583%208.83276C16.1068%208.63391%2016.4755%208.71487%2016.6178%208.99959L14.829%209.89402ZM12.4472%203.34164C12.263%203.71016%2011.7371%203.71017%2011.5528%203.34164L13.3416%202.44722C12.7889%201.34164%2011.2111%201.34164%2010.6584%202.44721L12.4472%203.34164ZM6.89235%2010.3945C7.63805%2010.9911%208.74395%2010.7482%209.17103%209.89402L7.38218%208.99959C7.52453%208.71487%207.89317%208.63391%208.14174%208.83276L6.89235%2010.3945ZM4.22287%207.13562C4.30558%207.59049%203.77962%207.90432%203.41859%207.6155L4.66798%206.05376C3.58492%205.18731%202.00702%206.12878%202.25513%207.49339L4.22287%207.13562ZM3.94149%2016.7683C4.07117%2017.4816%204.69236%2018%205.41729%2018V16C5.65893%2016%205.866%2016.1728%205.90923%2016.4106L3.94149%2016.7683ZM6%2022H18V20H6V22ZM12.01%2012H12V14H12.01V12Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const crown01_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$22
}, Symbol.toStringTag, { value: "Module" }));
var e$21 = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='dashboard-01'%3e%3cpath%20id='icon'%20d='M1.91573%2019.4004C2.13685%2019.9065%202.72637%2020.1375%203.23246%2019.9164C3.73855%2019.6952%203.96956%2019.1057%203.74844%2018.5996L1.91573%2019.4004ZM20.2516%2018.5996C20.0304%2019.1057%2020.2615%2019.6952%2020.7675%2019.9164C21.2736%2020.1375%2021.8631%2019.9065%2022.0843%2019.4004L20.2516%2018.5996ZM12%2015L11.2929%2014.2929C11.0069%2014.5789%2010.9213%2015.009%2011.0761%2015.3827C11.2309%2015.7564%2011.5955%2016%2012%2016V15ZM12.02%2016C12.5723%2016%2013.02%2015.5523%2013.02%2015C13.02%2014.4477%2012.5723%2014%2012.02%2014V16ZM16.8052%2011.609C17.1957%2011.2185%2017.1957%2010.5853%2016.8052%2010.1948C16.4147%209.80429%2015.7815%209.80429%2015.391%2010.1948L16.8052%2011.609ZM3%2015C3%2010.0294%207.02944%206%2012%206V4C5.92487%204%201%208.92487%201%2015H3ZM12%206C16.9706%206%2021%2010.0294%2021%2015H23C23%208.92487%2018.0751%204%2012%204V6ZM3.74844%2018.5996C3.26737%2017.4986%203%2016.2818%203%2015H1C1%2016.5626%201.32642%2018.0516%201.91573%2019.4004L3.74844%2018.5996ZM21%2015C21%2016.2818%2020.7326%2017.4986%2020.2516%2018.5996L22.0843%2019.4004C22.6736%2018.0516%2023%2016.5626%2023%2015H21ZM12%2016H12.02V14H12V16ZM12%2015V17C13.1046%2017%2014%2016.1046%2014%2015H12ZM12%2015H10C10%2016.1046%2010.8954%2017%2012%2017V15ZM12%2015V13C10.8954%2013%2010%2013.8954%2010%2015H12ZM12%2015H14C14%2013.8954%2013.1046%2013%2012%2013V15ZM15.391%2010.1948L11.2929%2014.2929L12.7071%2015.7071L16.8052%2011.609L15.391%2010.1948Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const dashboard01_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$21
}, Symbol.toStringTag, { value: "Module" }));
var e$20 = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='dashboard-02'%3e%3cpath%20id='icon'%20d='M1.91573%2019.4004C2.13685%2019.9065%202.72637%2020.1375%203.23246%2019.9164C3.73855%2019.6952%203.96956%2019.1057%203.74844%2018.5996L1.91573%2019.4004ZM20.2516%2018.5996C20.0304%2019.1057%2020.2615%2019.6952%2020.7675%2019.9164C21.2736%2020.1375%2021.8631%2019.9065%2022.0843%2019.4004L20.2516%2018.5996ZM12%2015L11.4855%2014.1425C11.1001%2014.3738%2010.9163%2014.8338%2011.0363%2015.2669C11.1563%2015.7001%2011.5505%2016%2012%2016V15ZM12.02%2016C12.5723%2016%2013.02%2015.5523%2013.02%2015C13.02%2014.4477%2012.5723%2014%2012.02%2014V16ZM17.5145%2012.8575C17.9881%2012.5733%2018.1417%2011.9591%2017.8575%2011.4855C17.5734%2011.0119%2016.9591%2010.8583%2016.4855%2011.1425L17.5145%2012.8575ZM5.93709%2018.5007C6.21363%2018.9788%206.82536%2019.1421%207.30342%2018.8656C7.78148%2018.5891%207.94484%2017.9773%207.6683%2017.4993L5.93709%2018.5007ZM13.6668%2010.2843C14.1875%2010.4683%2014.7588%2010.1954%2014.9428%209.67466C15.1269%209.15394%2014.854%208.58262%2014.3332%208.39857L13.6668%2010.2843ZM3%2015C3%2010.0294%207.02944%206%2012%206V4C5.92487%204%201%208.92487%201%2015H3ZM12%206C16.9706%206%2021%2010.0294%2021%2015H23C23%208.92487%2018.0751%204%2012%204V6ZM3.74844%2018.5996C3.26737%2017.4986%203%2016.2818%203%2015H1C1%2016.5626%201.32642%2018.0516%201.91573%2019.4004L3.74844%2018.5996ZM21%2015C21%2016.2818%2020.7326%2017.4986%2020.2516%2018.5996L22.0843%2019.4004C22.6736%2018.0516%2023%2016.5626%2023%2015H21ZM12%2016H12.02V14H12V16ZM12%2015V17C13.1046%2017%2014%2016.1046%2014%2015H12ZM12%2015H10C10%2016.1046%2010.8954%2017%2012%2017V15ZM12%2015V13C10.8954%2013%2010%2013.8954%2010%2015H12ZM12%2015H14C14%2013.8954%2013.1046%2013%2012%2013V15ZM16.4855%2011.1425L11.4855%2014.1425L12.5145%2015.8575L17.5145%2012.8575L16.4855%2011.1425ZM7%2015C7%2012.2386%209.23858%2010%2012%2010V8C8.13401%208%205%2011.134%205%2015H7ZM7.6683%2017.4993C7.24346%2016.7649%207%2015.9124%207%2015H5C5%2016.2733%205.3409%2017.4701%205.93709%2018.5007L7.6683%2017.4993ZM12%2010C12.5862%2010%2013.1467%2010.1005%2013.6668%2010.2843L14.3332%208.39857C13.6021%208.14016%2012.8164%208%2012%208V10Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const dashboard02_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$20
}, Symbol.toStringTag, { value: "Module" }));
var e$1$ = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='dataflow-01'%3e%3cpath%20id='icon'%20d='M8%2012H9.5M9.5%2012C11.1569%2012%2012.5%2013.3431%2012.5%2015V17.5C12.5%2018.3284%2013.1716%2019%2014%2019H16M9.5%2012C11.1569%2012%2012.5%2010.6569%2012.5%209V6.5C12.5%205.67157%2013.1716%205%2014%205H16M18%208H20C21.1046%208%2022%207.10457%2022%206V4C22%202.89543%2021.1046%202%2020%202H18C16.8954%202%2016%202.89543%2016%204V6C16%207.10457%2016.8954%208%2018%208ZM4%2015H6C7.10457%2015%208%2014.1046%208%2013V11C8%209.89543%207.10457%209%206%209H4C2.89543%209%202%209.89543%202%2011V13C2%2014.1046%202.89543%2015%204%2015ZM18%2022H20C21.1046%2022%2022%2021.1046%2022%2020V18C22%2016.8954%2021.1046%2016%2020%2016H18C16.8954%2016%2016%2016.8954%2016%2018V20C16%2021.1046%2016.8954%2022%2018%2022Z'%20stroke='black'%20stroke-width='2'/%3e%3c/g%3e%3c/svg%3e";
const dataflow01_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1$
}, Symbol.toStringTag, { value: "Module" }));
var e$1_ = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='dataflow-02'%3e%3cpath%20id='icon'%20d='M4%2018V15C4%2013.3431%205.34315%2012%207%2012C8.65685%2012%2017%2012%2017%2012C18.6569%2012%2020%2013.3431%2020%2015V18M12%2018V7M3%2022H5C5.55228%2022%206%2021.5523%206%2021V19C6%2018.4477%205.55228%2018%205%2018H3C2.44772%2018%202%2018.4477%202%2019V21C2%2021.5523%202.44772%2022%203%2022ZM11%2022H13C13.5523%2022%2014%2021.5523%2014%2021V19C14%2018.4477%2013.5523%2018%2013%2018H11C10.4477%2018%2010%2018.4477%2010%2019V21C10%2021.5523%2010.4477%2022%2011%2022ZM19%2022H21C21.5523%2022%2022%2021.5523%2022%2021V19C22%2018.4477%2021.5523%2018%2021%2018H19C18.4477%2018%2018%2018.4477%2018%2019V21C18%2021.5523%2018.4477%2022%2019%2022ZM7%207H17C17.5523%207%2018%206.55228%2018%206V4C18%203.44772%2017.5523%203%2017%203H7C6.44771%203%206%203.44772%206%204V6C6%206.55228%206.44772%207%207%207Z'%20stroke='black'%20stroke-width='2'/%3e%3c/g%3e%3c/svg%3e";
const dataflow02_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1_
}, Symbol.toStringTag, { value: "Module" }));
var e$1Z = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='delivery-package-01'%3e%3cpath%20id='icon'%20d='M2%206V18L12%2022M2%206L12%2010M2%206L12%202L22%206M12%2010V22M12%2010L22%206M22%206V18L12%2022'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const deliveryPackage01_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1Z
}, Symbol.toStringTag, { value: "Module" }));
var e$1Y = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='delivery-package-02'%3e%3cpath%20id='icon'%20d='M12%202L12.3714%201.07152C12.133%200.976159%2011.867%200.976159%2011.6286%201.07152L12%202ZM2%206L1.62861%205.07152C1.24895%205.22339%201%205.5911%201%206H2ZM22%206H23C23%205.5911%2022.751%205.22339%2022.3714%205.07152L22%206ZM2%2018H1C1%2018.4089%201.24895%2018.7766%201.62861%2018.9285L2%2018ZM12%2022L11.6286%2022.9285C11.867%2023.0238%2012.133%2023.0238%2012.3714%2022.9285L12%2022ZM22%2018L22.3714%2018.9285C22.751%2018.7766%2023%2018.4089%2023%2018H22ZM16%2013C16%2013.5523%2016.4477%2014%2017%2014C17.5523%2014%2018%2013.5523%2018%2013H16ZM22.3714%205.07152L12.3714%201.07152L11.6286%202.92848L21.6286%206.92848L22.3714%205.07152ZM1.62861%2018.9285L11.6286%2022.9285L12.3714%2021.0715L2.37139%2017.0715L1.62861%2018.9285ZM12.3714%2022.9285L22.3714%2018.9285L21.6286%2017.0715L11.6286%2021.0715L12.3714%2022.9285ZM1%206V18H3V6H1ZM21%206V18H23V6H21ZM11%2010V22H13V10H11ZM1.62861%206.92848L11.6286%2010.9285L12.3714%209.07152L2.37139%205.07152L1.62861%206.92848ZM11.6286%201.07152L6.62861%203.07152L7.37139%204.92848L12.3714%202.92848L11.6286%201.07152ZM6.62861%203.07152L1.62861%205.07152L2.37139%206.92848L7.37139%204.92848L6.62861%203.07152ZM12.3714%2010.9285L17.3714%208.92848L16.6286%207.07152L11.6286%209.07152L12.3714%2010.9285ZM17.3714%208.92848L22.3714%206.92848L21.6286%205.07152L16.6286%207.07152L17.3714%208.92848ZM6.62861%204.92848L16.6286%208.92848L17.3714%207.07152L7.37139%203.07152L6.62861%204.92848ZM18%2013V8H16V13H18Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const deliveryPackage02_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1Y
}, Symbol.toStringTag, { value: "Module" }));
var e$1X = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='delivery-package-03'%3e%3cpath%20id='icon'%20d='M12%202L12.4104%201.08808C12.1494%200.970641%2011.8506%200.970641%2011.5896%201.08808L12%202ZM2%206.5L1.58964%205.58808C1.23078%205.74956%201%206.10649%201%206.5H2ZM22%206.5H23C23%206.10649%2022.7692%205.74956%2022.4104%205.58808L22%206.5ZM2%2017.5H1C1%2017.8935%201.23078%2018.2504%201.58964%2018.4119L2%2017.5ZM12%2022L11.5896%2022.9119C11.8506%2023.0294%2012.1494%2023.0294%2012.4104%2022.9119L12%2022ZM22%2017.5L22.4104%2018.4119C22.7692%2018.2504%2023%2017.8935%2023%2017.5H22ZM16%2014C16%2014.5523%2016.4477%2015%2017%2015C17.5523%2015%2018%2014.5523%2018%2014H16ZM22.4104%205.58808L12.4104%201.08808L11.5896%202.91192L21.5896%207.41192L22.4104%205.58808ZM1.58964%2018.4119L11.5896%2022.9119L12.4104%2021.0881L2.41036%2016.5881L1.58964%2018.4119ZM12.4104%2022.9119L22.4104%2018.4119L21.5896%2016.5881L11.5896%2021.0881L12.4104%2022.9119ZM1%206.5V17.5H3V6.5H1ZM21%206.5V17.5H23V6.5H21ZM11%2011V22H13V11H11ZM1.58964%207.41192L11.5896%2011.9119L12.4104%2010.0881L2.41036%205.58808L1.58964%207.41192ZM11.5896%201.08808L6.58964%203.33808L7.41036%205.16192L12.4104%202.91192L11.5896%201.08808ZM6.58964%203.33808L1.58964%205.58808L2.41036%207.41192L7.41036%205.16192L6.58964%203.33808ZM12.4104%2011.9119L17.4104%209.66192L16.5896%207.83808L11.5896%2010.0881L12.4104%2011.9119ZM17.4104%209.66192L22.4104%207.41192L21.5896%205.58808L16.5896%207.83808L17.4104%209.66192ZM6.58964%205.16192L16.5896%209.66192L17.4104%207.83808L7.41036%203.33808L6.58964%205.16192ZM18%2014V8.75H16V14H18Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const deliveryPackage03_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1X
}, Symbol.toStringTag, { value: "Module" }));
var e$1W = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='delivery-truck'%3e%3cpath%20id='icon'%20d='M18.599%207.82366L17.7903%208.41183V8.41183L18.599%207.82366ZM21.6175%2011.974L22.4262%2011.3859V11.3859L21.6175%2011.974ZM16.5%2011C15.9477%2011%2015.5%2011.4477%2015.5%2012C15.5%2012.5523%2015.9477%2013%2016.5%2013V11ZM21.5%2013C22.0523%2013%2022.5%2012.5523%2022.5%2012C22.5%2011.4477%2022.0523%2011%2021.5%2011V13ZM4%206H11V4H4V6ZM12%207V17H14V7H12ZM3%2015V7H1V15H3ZM6%2016H4V18H6V16ZM13%2016H10V18H13V16ZM1%2015C1%2016.6569%202.34315%2018%204%2018V16C3.44772%2016%203%2015.5523%203%2015H1ZM11%206C11.5523%206%2012%206.44772%2012%207H14C14%205.34315%2012.6569%204%2011%204V6ZM4%204C2.34315%204%201%205.34315%201%207H3C3%206.44772%203.44772%206%204%206V4ZM21%2013.1504V15H23V13.1504H21ZM13%208H16.9816V6H13V8ZM17.7903%208.41183L20.8087%2012.5622L22.4262%2011.3859L19.4078%207.23548L17.7903%208.41183ZM16%2016H13V18H16V16ZM20%2016H19.5V18H20V16ZM16.9816%208C17.3015%208%2017.6021%208.15308%2017.7903%208.41183L19.4078%207.23549C18.8432%206.45925%2017.9414%206%2016.9816%206V8ZM23%2013.1504C23%2012.5163%2022.7991%2011.8986%2022.4262%2011.3859L20.8087%2012.5622C20.933%2012.7331%2021%2012.939%2021%2013.1504H23ZM21%2015C21%2015.5523%2020.5523%2016%2020%2016V18C21.6569%2018%2023%2016.6569%2023%2015H21ZM19%2017C19%2017.5523%2018.5523%2018%2018%2018V20C19.6569%2020%2021%2018.6569%2021%2017H19ZM18%2018C17.4477%2018%2017%2017.5523%2017%2017H15C15%2018.6569%2016.3431%2020%2018%2020V18ZM17%2017C17%2016.4477%2017.4477%2016%2018%2016V14C16.3431%2014%2015%2015.3431%2015%2017H17ZM18%2016C18.5523%2016%2019%2016.4477%2019%2017H21C21%2015.3431%2019.6569%2014%2018%2014V16ZM9%2017C9%2017.5523%208.55228%2018%208%2018V20C9.65685%2020%2011%2018.6569%2011%2017H9ZM8%2018C7.44772%2018%207%2017.5523%207%2017H5C5%2018.6569%206.34315%2020%208%2020V18ZM7%2017C7%2016.4477%207.44772%2016%208%2016V14C6.34315%2014%205%2015.3431%205%2017H7ZM8%2016C8.55228%2016%209%2016.4477%209%2017H11C11%2015.3431%209.65685%2014%208%2014V16ZM16.5%2013H21.5V11L16.5%2011V13Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const deliveryTruck_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1W
}, Symbol.toStringTag, { value: "Module" }));
var e$1V = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='diamond-01'%3e%3cpath%20id='icon'%20d='M2%209H22M2%209L12%2021M2%209L6.70015%203.35982C6.89015%203.13182%207.1716%203%207.46837%203H16.5316C16.8284%203%2017.1099%203.13182%2017.2998%203.35982L22%209M22%209L12%2021M12%2021L8.5758%209.25989C8.52616%209.0897%208.52266%208.90936%208.56566%208.73736L10%203M12%2021L15.8946%209.31623C15.963%209.11096%2015.963%208.88904%2015.8946%208.68377L14%203'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const diamond01_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1V
}, Symbol.toStringTag, { value: "Module" }));
var e$1U = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='diamond-02'%3e%3cpath%20id='icon'%20d='M2%209H22M2%209L12%2021M2%209L6.70015%203.35982C6.89015%203.13182%207.1716%203%207.46837%203H16.5316C16.8284%203%2017.1099%203.13182%2017.2998%203.35982L22%209M22%209L12%2021M12%2021V9V3'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const diamond02_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1U
}, Symbol.toStringTag, { value: "Module" }));
var e$1T = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='dots-h'%3e%3cg%20id='icon'%3e%3cpath%20d='M12%2013C12.5523%2013%2013%2012.5523%2013%2012C13%2011.4477%2012.5523%2011%2012%2011C11.4477%2011%2011%2011.4477%2011%2012C11%2012.5523%2011.4477%2013%2012%2013Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M19%2013C19.5523%2013%2020%2012.5523%2020%2012C20%2011.4477%2019.5523%2011%2019%2011C18.4477%2011%2018%2011.4477%2018%2012C18%2012.5523%2018.4477%2013%2019%2013Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M5%2013C5.55228%2013%206%2012.5523%206%2012C6%2011.4477%205.55228%2011%205%2011C4.44772%2011%204%2011.4477%204%2012C4%2012.5523%204.44772%2013%205%2013Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/g%3e%3c/svg%3e";
const dotsH_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1T
}, Symbol.toStringTag, { value: "Module" }));
var e$1S = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='dots-v'%3e%3cg%20id='icon'%3e%3cpath%20d='M13%2012C13%2011.4477%2012.5523%2011%2012%2011C11.4477%2011%2011%2011.4477%2011%2012C11%2012.5523%2011.4477%2013%2012%2013C12.5523%2013%2013%2012.5523%2013%2012Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M13%2019C13%2018.4477%2012.5523%2018%2012%2018C11.4477%2018%2011%2018.4477%2011%2019C11%2019.5523%2011.4477%2020%2012%2020C12.5523%2020%2013%2019.5523%2013%2019Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3cpath%20d='M13%205C13%204.44772%2012.5523%204%2012%204C11.4477%204%2011%204.44772%2011%205C11%205.55228%2011.4477%206%2012%206C12.5523%206%2013%205.55228%2013%205Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/g%3e%3c/svg%3e";
const dotsV_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1S
}, Symbol.toStringTag, { value: "Module" }));
var e$1R = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='download'%3e%3cpath%20id='icon'%20d='M22%2014C22%2013.4477%2021.5523%2013%2021%2013C20.4477%2013%2020%2013.4477%2020%2014H22ZM4%2014C4%2013.4477%203.55228%2013%203%2013C2.44772%2013%202%2013.4477%202%2014H4ZM13%203C13%202.44772%2012.5523%202%2012%202C11.4477%202%2011%202.44772%2011%203L13%203ZM12%2015L11.2929%2015.7071C11.6834%2016.0976%2012.3166%2016.0976%2012.7071%2015.7071L12%2015ZM16.7071%2011.7071C17.0976%2011.3166%2017.0976%2010.6834%2016.7071%2010.2929C16.3166%209.90235%2015.6834%209.90235%2015.2929%2010.2929L16.7071%2011.7071ZM8.70711%2010.2929C8.31658%209.90235%207.68342%209.90235%207.29289%2010.2929C6.90237%2010.6834%206.90237%2011.3166%207.29289%2011.7071L8.70711%2010.2929ZM20%2014V18H22V14H20ZM18%2020H6V22H18V20ZM4%2018V14H2V18H4ZM6%2020C4.89543%2020%204%2019.1046%204%2018H2C2%2020.2091%203.79086%2022%206%2022V20ZM20%2018C20%2019.1046%2019.1046%2020%2018%2020V22C20.2091%2022%2022%2020.2091%2022%2018H20ZM11%203L11%2015H13L13%203L11%203ZM15.2929%2010.2929L11.2929%2014.2929L12.7071%2015.7071L16.7071%2011.7071L15.2929%2010.2929ZM12.7071%2014.2929L8.70711%2010.2929L7.29289%2011.7071L11.2929%2015.7071L12.7071%2014.2929Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const download_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1R
}, Symbol.toStringTag, { value: "Module" }));
var e$1Q = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='edit-01'%3e%3cpath%20id='icon'%20d='M16.2426%203.51474C17.0237%202.73369%2018.29%202.73369%2019.0711%203.51474L20.4853%204.92895C21.2663%205.71%2021.2663%206.97633%2020.4853%207.75738L7.914%2020.3287C7.75744%2020.4852%207.55337%2020.5854%207.33376%2020.6135L2.80762%2021.1924L3.38654%2016.6663C3.41463%2016.4467%203.51481%2016.2426%203.67136%2016.086L16.2426%203.51474Z'%20stroke='black'%20stroke-width='2'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const edit01_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1Q
}, Symbol.toStringTag, { value: "Module" }));
var e$1P = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='edit-02'%3e%3cpath%20id='icon'%20d='M13.4142%206.3432L17.6569%2010.5858M2.80762%2021.1924L7.33376%2020.6135C7.55337%2020.5854%207.75744%2020.4852%207.914%2020.3287L20.4853%207.75738C21.2663%206.97633%2021.2663%205.71%2020.4853%204.92895L19.0711%203.51474C18.29%202.73369%2017.0237%202.73369%2016.2426%203.51474L3.67136%2016.086C3.51481%2016.2426%203.41463%2016.4467%203.38654%2016.6663L2.80762%2021.1924Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const edit02_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1P
}, Symbol.toStringTag, { value: "Module" }));
var e$1O = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='edit-03'%3e%3cpath%20id='icon'%20d='M10.2322%2013.8094L17.6569%206.3848M2.80762%2021.1924L7.33376%2020.6135C7.55337%2020.5854%207.75744%2020.4852%207.914%2020.3287L20.4853%207.75738C21.2663%206.97633%2021.2663%205.71%2020.4853%204.92895L19.0711%203.51474C18.29%202.73369%2017.0237%202.73369%2016.2426%203.51474L3.67136%2016.086C3.51481%2016.2426%203.41463%2016.4467%203.38654%2016.6663L2.80762%2021.1924Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const edit03_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1O
}, Symbol.toStringTag, { value: "Module" }));
var e$1N = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='eye-off'%3e%3cpath%20id='icon'%20d='M2.24898%2011.3827L3.15401%2011.808H3.15401L2.24898%2011.3827ZM21.8202%2011.5351L20.9042%2011.9363L20.9042%2011.9363L21.8202%2011.5351ZM2.24898%2012.6173L3.15401%2012.192H3.15401L2.24898%2012.6173ZM21.8202%2012.4649L20.9042%2012.0637L20.9042%2012.0637L21.8202%2012.4649ZM3.70712%202.29289C3.31659%201.90237%202.68343%201.90237%202.2929%202.29289C1.90238%202.68342%201.90238%203.31658%202.2929%203.70711L3.70712%202.29289ZM20.2929%2021.7071C20.6834%2022.0976%2021.3166%2022.0976%2021.7071%2021.7071C22.0976%2021.3166%2022.0976%2020.6834%2021.7071%2020.2929L20.2929%2021.7071ZM3.15401%2011.808C3.74572%2010.549%205.01629%209.07837%206.65995%207.92036C8.30081%206.76433%2010.1993%206%2012%206V4C9.6619%204%207.36698%204.97572%205.50806%206.28538C3.65194%207.59307%202.1164%209.31377%201.34395%2010.9574L3.15401%2011.808ZM12%206C13.8328%206%2015.7664%206.79187%2017.4253%207.98093C19.0886%209.17308%2020.3523%2010.6761%2020.9042%2011.9363L22.7362%2011.1338C22.0041%209.46235%2020.4634%207.69783%2018.5904%206.35537C16.7132%205.00982%2014.3787%204%2012%204V6ZM12%2018C10.1993%2018%208.30081%2017.2357%206.65995%2016.0796C5.01629%2014.9216%203.74572%2013.451%203.15401%2012.192L1.34395%2013.0426C2.1164%2014.6862%203.65194%2016.4069%205.50806%2017.7146C7.36698%2019.0243%209.6619%2020%2012%2020V18ZM20.9042%2012.0637C20.3523%2013.3239%2019.0886%2014.8269%2017.4253%2016.0191C15.7664%2017.2081%2013.8328%2018%2012%2018V20C14.3787%2020%2016.7132%2018.9902%2018.5904%2017.6446C20.4634%2016.3022%2022.0041%2014.5376%2022.7362%2012.8662L20.9042%2012.0637ZM20.9042%2011.9363C20.9224%2011.9778%2020.9224%2012.0222%2020.9042%2012.0637L22.7362%2012.8662C22.9784%2012.3131%2022.9784%2011.6869%2022.7362%2011.1338L20.9042%2011.9363ZM1.34395%2010.9574C1.03326%2011.6184%201.03326%2012.3816%201.34395%2013.0426L3.15401%2012.192C3.09657%2012.0697%203.09657%2011.9303%203.15401%2011.808L1.34395%2010.9574ZM12.7071%2012.7071C12.3166%2013.0976%2011.6834%2013.0976%2011.2929%2012.7071L9.87869%2014.1213C11.0503%2015.2929%2012.9498%2015.2929%2014.1213%2014.1213L12.7071%2012.7071ZM11.2929%2012.7071C10.9024%2012.3166%2010.9024%2011.6834%2011.2929%2011.2929L9.87869%209.87868C8.70712%2011.0503%208.70712%2012.9497%209.87869%2014.1213L11.2929%2012.7071ZM2.2929%203.70711L20.2929%2021.7071L21.7071%2020.2929L3.70712%202.29289L2.2929%203.70711Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const eyeOff_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1N
}, Symbol.toStringTag, { value: "Module" }));
var e$1M = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='eye-on'%3e%3cpath%20id='Vector'%20d='M12%205C7.86118%205%203.61311%208.48009%202.24895%2011.3827C2.06488%2011.7743%202.06489%2012.2257%202.24895%2012.6173C3.61311%2015.5199%207.86118%2019%2012%2019C16.2115%2019%2020.5361%2015.3966%2021.8202%2012.4649C21.9504%2012.1677%2021.9504%2011.8323%2021.8202%2011.5351C20.5361%208.60338%2016.2115%205%2012%205Z'%20stroke='black'%20stroke-width='2'/%3e%3cpath%20id='Vector_2'%20d='M14%2012C14%2013.1046%2013.1046%2014%2012%2014C10.8954%2014%2010%2013.1046%2010%2012C10%2010.8954%2010.8954%2010%2012%2010C13.1046%2010%2014%2010.8954%2014%2012Z'%20stroke='black'%20stroke-width='2'/%3e%3c/g%3e%3c/svg%3e";
const eyeOn_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1M
}, Symbol.toStringTag, { value: "Module" }));
var e$1L = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='file-01'%3e%3cpath%20id='icon'%20d='M4%206C4%203.79086%205.79086%202%208%202H11.7574C12.553%202%2013.3161%202.31607%2013.8787%202.87868L19.1213%208.12132C19.6839%208.68393%2020%209.44699%2020%2010.2426V18C20%2020.2091%2018.2091%2022%2016%2022H8C5.79086%2022%204%2020.2091%204%2018V6Z'%20stroke='black'%20stroke-width='2'/%3e%3c/g%3e%3c/svg%3e";
const file01_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1L
}, Symbol.toStringTag, { value: "Module" }));
var e$1K = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='file-02'%3e%3cpath%20id='icon'%20d='M12%2012H9M9.01%2016H15M8%2022H16C18.2091%2022%2020%2020.2091%2020%2018V10.2426C20%209.44699%2019.6839%208.68393%2019.1213%208.12132L13.8787%202.87868C13.3161%202.31607%2012.553%202%2011.7574%202H8C5.79086%202%204%203.79086%204%206V18C4%2020.2091%205.79086%2022%208%2022Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'/%3e%3c/g%3e%3c/svg%3e";
const file02_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1K
}, Symbol.toStringTag, { value: "Module" }));
var e$1J = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='filter-asc'%3e%3cpath%20id='icon'%20d='M6%2012H18M4%206H20M9%2018H15'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const filterAsc_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1J
}, Symbol.toStringTag, { value: "Module" }));
var e$1I = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='filter-desc'%3e%3cpath%20id='icon'%20d='M18%2012L6%2012M20%2018L4%2018M15%206L9%206'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const filterDesc_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1I
}, Symbol.toStringTag, { value: "Module" }));
var e$1H = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='folder-01'%3e%3cpath%20id='icon'%20d='M12.618%207H19C20.6569%207%2022%208.34315%2022%2010V18C22%2019.6569%2020.6569%2021%2019%2021H5C3.34315%2021%202%2019.6569%202%2018V6C2%204.34315%203.34315%203%205%203H9.38197C9.76074%203%2010.107%203.214%2010.2764%203.55279L11.7236%206.44721C11.893%206.786%2012.2393%207%2012.618%207ZM12.618%207H7'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'/%3e%3c/g%3e%3c/svg%3e";
const folder01_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1H
}, Symbol.toStringTag, { value: "Module" }));
var e$1G = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='folder-02'%3e%3cpath%20id='icon'%20d='M5%2021H10H19C20.6569%2021%2022%2019.6569%2022%2018V10C22%208.34315%2020.6569%207%2019%207H12.618C12.2393%207%2011.893%206.786%2011.7236%206.44721L10.2764%203.55279C10.107%203.214%209.76074%203%209.38197%203H7.5H5C3.34315%203%202%204.34315%202%206V18C2%2019.6569%203.34315%2021%205%2021Z'%20stroke='black'%20stroke-width='2'/%3e%3c/g%3e%3c/svg%3e";
const folder02_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1G
}, Symbol.toStringTag, { value: "Module" }));
var e$1F = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='folder-03'%3e%3cpath%20id='icon'%20d='M2%2010H22M5%2021C3.34315%2021%202%2019.6569%202%2018V6C2%204.34315%203.34315%203%205%203H9.37868C9.7765%203%2010.158%203.15804%2010.4393%203.43934L12.5607%205.56066C12.842%205.84196%2013.2235%206%2013.6213%206H19C20.6569%206%2022%207.34315%2022%209V18C22%2019.6569%2020.6569%2021%2019%2021H5Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'/%3e%3c/g%3e%3c/svg%3e";
const folder03_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1F
}, Symbol.toStringTag, { value: "Module" }));
var e$1E = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='folder-add-01'%3e%3cpath%20id='icon'%20d='M12.618%207H19C20.6569%207%2022%208.34315%2022%2010V18C22%2019.6569%2020.6569%2021%2019%2021H5C3.34315%2021%202%2019.6569%202%2018V6C2%204.34315%203.34315%203%205%203H9.38197C9.76074%203%2010.107%203.214%2010.2764%203.55279L11.7236%206.44721C11.893%206.786%2012.2393%207%2012.618%207ZM12.618%207H7'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'/%3e%3cpath%20id='icon_2'%20d='M9%2014H15M12%2017L12%2011'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const folderAdd01_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1E
}, Symbol.toStringTag, { value: "Module" }));
var e$1D = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='folder-remove-01'%3e%3cpath%20id='icon'%20d='M10.2764%203.55279L9.38197%204L9.38197%204L10.2764%203.55279ZM11.7236%206.44721L12.618%206V6L11.7236%206.44721ZM7%206C6.44772%206%206%206.44772%206%207C6%207.55228%206.44772%208%207%208V6ZM9%2013C8.44772%2013%208%2013.4477%208%2014C8%2014.5523%208.44772%2015%209%2015V13ZM15%2015C15.5523%2015%2016%2014.5523%2016%2014C16%2013.4477%2015.5523%2013%2015%2013V15ZM3%2018V6H1V18H3ZM5%2020C3.89543%2020%203%2019.1046%203%2018H1C1%2020.2091%202.79086%2022%205%2022V20ZM5%202C2.79086%202%201%203.79086%201%206H3C3%204.89543%203.89543%204%205%204V2ZM12.618%208H19V6H12.618V8ZM21%2010V18H23V10H21ZM21%2018C21%2019.1046%2020.1046%2020%2019%2020V22C21.2091%2022%2023%2020.2091%2023%2018H21ZM19%208C20.1046%208%2021%208.89543%2021%2010H23C23%207.79086%2021.2091%206%2019%206V8ZM9.38197%204L10.8292%206.89443L12.618%206L11.1708%203.10557L9.38197%204ZM12.618%206V6L10.8292%206.89443C11.168%207.572%2011.8605%208%2012.618%208V6ZM11.1708%203.10557C10.832%202.428%2010.1395%202%209.38197%202V4L9.38197%204L11.1708%203.10557ZM7%208H12.618V6H7V8ZM19%2020H5V22H19V20ZM5%204H9.38197V2H5V4ZM9%2015H15V13H9V15Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const folderRemove01_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1D
}, Symbol.toStringTag, { value: "Module" }));
var e$1C = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='gift-01'%3e%3cpath%20id='icon'%20d='M2%2014C1.44772%2014%201%2014.4477%201%2015C1%2015.5523%201.44772%2016%202%2016V14ZM22%2016C22.5523%2016%2023%2015.5523%2023%2015C23%2014.4477%2022.5523%2014%2022%2014V16ZM11%2022C11%2022.5523%2011.4477%2023%2012%2023C12.5523%2023%2013%2022.5523%2013%2022H11ZM18.1213%207.12132L18.8284%207.82843L18.8284%207.82843L18.1213%207.12132ZM13.8787%202.87868L13.1716%202.17157V2.17157L13.8787%202.87868ZM4%209H20V7H4V9ZM3%2020V10H1V20H3ZM4%2021C3.44772%2021%203%2020.5523%203%2020H1C1%2021.6569%202.34315%2023%204%2023V21ZM20%209C20.5523%209%2021%209.44772%2021%2010H23C23%208.34315%2021.6569%207%2020%207V9ZM4%207C2.34315%207%201%208.34315%201%2010H3C3%209.44772%203.44772%209%204%209V7ZM2%2016H12V14H2V16ZM12%2016H22V14H12V16ZM11%208V15H13V8H11ZM11%2015V22H13V15H11ZM17.4142%203.58579C18.1953%204.36683%2018.1953%205.63317%2017.4142%206.41421L18.8284%207.82843C20.3905%206.26633%2020.3905%203.73367%2018.8284%202.17157L17.4142%203.58579ZM14.5858%203.58579C15.3668%202.80474%2016.6332%202.80474%2017.4142%203.58579L18.8284%202.17157C17.2663%200.609476%2014.7337%200.609476%2013.1716%202.17157L14.5858%203.58579ZM7.43934%206.56066C6.85355%205.97487%206.85355%205.02513%207.43934%204.43934L6.02513%203.02513C4.65829%204.39196%204.65829%206.60804%206.02513%207.97487L7.43934%206.56066ZM7.43934%204.43934C8.02513%203.85355%208.97487%203.85355%209.56066%204.43934L10.9749%203.02513C9.60804%201.65829%207.39196%201.65829%206.02513%203.02513L7.43934%204.43934ZM17.4142%206.41421C17.0235%206.80493%2016.5134%207%2016%207V9C17.0221%209%2018.0476%208.60928%2018.8284%207.82843L17.4142%206.41421ZM8.5%207C8.11457%207%207.73243%206.85375%207.43934%206.56066L6.02513%207.97487C6.70835%208.6581%207.60582%209%208.5%209V7ZM9.56066%204.43934C10.7982%205.67685%2011.0227%206.75559%2011.0516%207.30604L13.0488%207.20149C12.9955%206.18287%2012.5795%204.62975%2010.9749%203.02513L9.56066%204.43934ZM11.0516%207.30603C11.0605%207.47641%2011.0509%207.60479%2011.0416%207.68128C11.037%207.71948%2011.0324%207.7445%2011.0303%207.75505C11.0293%207.76031%2011.0288%207.76191%2011.0294%207.7597C11.0296%207.75859%2011.0301%207.75652%2011.0309%207.75347C11.0313%207.75194%2011.0317%207.75017%2011.0322%207.74815C11.0325%207.74714%2011.0328%207.74607%2011.0331%207.74494C11.0332%207.74437%2011.0334%207.74379%2011.0335%207.74319C11.0336%207.74289%2011.0337%207.74259%2011.0338%207.74228C11.0338%207.74213%2011.0339%207.74189%2011.0339%207.74182C11.034%207.74158%2011.034%207.74135%2012%208C12.966%208.25865%2012.966%208.25842%2012.9661%208.25818C12.9661%208.2581%2012.9662%208.25786%2012.9662%208.25769C12.9663%208.25737%2012.9664%208.25704%2012.9665%208.25671C12.9667%208.25604%2012.9668%208.25536%2012.967%208.25465C12.9674%208.25325%2012.9678%208.25177%2012.9682%208.25022C12.969%208.24711%2012.9699%208.24372%2012.9708%208.24004C12.9726%208.23268%2012.9747%208.22416%2012.977%208.21452C12.9815%208.19523%2012.9867%208.1714%2012.9923%208.14322C13.0034%208.08689%2013.016%208.01299%2013.0269%207.92307C13.0488%207.74329%2013.0644%207.49855%2013.0488%207.20149L11.0516%207.30603ZM13.1716%202.17157C11.6002%203.74299%2011.1788%206.02884%2011.0562%207.14448L13.0442%207.36304C13.1569%206.33761%2013.523%204.64853%2014.5858%203.58579L13.1716%202.17157ZM11.0562%207.14448C11.0286%207.39535%2011.0146%207.60238%2011.0074%207.74968C11.0039%207.82341%2011.002%207.88242%2011.001%207.92474C11.0006%207.9459%2011.0003%207.96292%2011.0002%207.97554C11.0001%207.98185%2011%207.98706%2011%207.99115C11%207.99319%2011%207.99496%2011%207.99643C11%207.99717%2011%207.99784%2011%207.99843C11%207.99873%2011%207.99901%2011%207.99927C11%207.9994%2011%207.99953%2011%207.99965C11%207.99971%2011%207.9998%2011%207.99983C11%207.99992%2011%208%2012%208C13%208%2013%208.00008%2013%208.00016C13%208.00019%2013%208.00027%2013%208.00032C13%208.00043%2013%208.00053%2013%208.00062C13%208.00081%2013%208.00099%2013%208.00114C13%208.00146%2013%208.0017%2013%208.00188C13%208.00223%2013%208.00231%2013%208.00212C13%208.00174%2013%208.00028%2013%207.99778C13.0001%207.99276%2013.0002%207.98358%2013.0005%207.97045C13.0011%207.94417%2013.0024%207.90221%2013.0051%207.84644C13.0105%207.73474%2013.0216%207.56865%2013.0442%207.36304L11.0562%207.14448ZM16.5%2021H4V23H16.5V21ZM21%2010V18.5H23V10H21ZM20%2023C21.6569%2023%2023%2021.6569%2023%2020H21C21%2020.5523%2020.5523%2021%2020%2021V23ZM21%2018.5V20H23V18.5H21ZM16.5%2023H20V21H16.5V23Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const gift01_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1C
}, Symbol.toStringTag, { value: "Module" }));
var e$1B = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='gift-02'%3e%3cpath%20id='icon'%20d='M22%2014C22.5523%2014%2023%2013.5523%2023%2013C23%2012.4477%2022.5523%2012%2022%2012V14ZM11%2022C11%2022.5523%2011.4477%2023%2012%2023C12.5523%2023%2013%2022.5523%2013%2022H11ZM18.1213%207.12132L18.8284%207.82843L18.8284%207.82843L18.1213%207.12132ZM13.8787%202.87868L13.1716%202.17157V2.17157L13.8787%202.87868ZM4%209H20V7H4V9ZM4%2021C3.44772%2021%203%2020.5523%203%2020H1C1%2021.6569%202.34315%2023%204%2023V21ZM20%209C20.5523%209%2021%209.44772%2021%2010H23C23%208.34315%2021.6569%207%2020%207V9ZM4%207C2.34315%207%201%208.34315%201%2010H3C3%209.44772%203.44772%209%204%209V7ZM2%2014H12V12H2V14ZM12%2014H22V12H12V14ZM11%208V13H13V8H11ZM11%2013V22H13V13H11ZM17.4142%203.58579C18.1953%204.36683%2018.1953%205.63317%2017.4142%206.41421L18.8284%207.82843C20.3905%206.26633%2020.3905%203.73367%2018.8284%202.17157L17.4142%203.58579ZM14.5858%203.58579C15.3668%202.80474%2016.6332%202.80474%2017.4142%203.58579L18.8284%202.17157C17.2663%200.609476%2014.7337%200.609476%2013.1716%202.17157L14.5858%203.58579ZM7.43934%206.56066C6.85355%205.97487%206.85355%205.02513%207.43934%204.43934L6.02513%203.02513C4.65829%204.39196%204.65829%206.60804%206.02513%207.97487L7.43934%206.56066ZM7.43934%204.43934C8.02513%203.85355%208.97487%203.85355%209.56066%204.43934L10.9749%203.02513C9.60804%201.65829%207.39196%201.65829%206.02513%203.02513L7.43934%204.43934ZM17.4142%206.41421C17.0235%206.80493%2016.5134%207%2016%207V9C17.0221%209%2018.0476%208.60928%2018.8284%207.82843L17.4142%206.41421ZM8.5%207C8.11457%207%207.73243%206.85375%207.43934%206.56066L6.02513%207.97487C6.70835%208.6581%207.60582%209%208.5%209V7ZM9.56066%204.43934C10.7982%205.67685%2011.0227%206.75559%2011.0516%207.30604L13.0488%207.20149C12.9955%206.18287%2012.5795%204.62975%2010.9749%203.02513L9.56066%204.43934ZM11.0516%207.30603C11.0605%207.47641%2011.0509%207.60479%2011.0416%207.68128C11.037%207.71948%2011.0324%207.7445%2011.0303%207.75505C11.0293%207.76031%2011.0288%207.76191%2011.0294%207.7597C11.0296%207.75859%2011.0301%207.75652%2011.0309%207.75347C11.0313%207.75194%2011.0317%207.75017%2011.0322%207.74815C11.0325%207.74714%2011.0328%207.74607%2011.0331%207.74494C11.0332%207.74437%2011.0334%207.74379%2011.0335%207.74319C11.0336%207.74289%2011.0337%207.74259%2011.0338%207.74228C11.0338%207.74213%2011.0339%207.74189%2011.0339%207.74182C11.034%207.74158%2011.034%207.74135%2012%208C12.966%208.25865%2012.966%208.25842%2012.9661%208.25818C12.9661%208.2581%2012.9662%208.25786%2012.9662%208.25769C12.9663%208.25737%2012.9664%208.25704%2012.9665%208.25671C12.9667%208.25604%2012.9668%208.25536%2012.967%208.25465C12.9674%208.25325%2012.9678%208.25177%2012.9682%208.25022C12.969%208.24711%2012.9699%208.24372%2012.9708%208.24004C12.9726%208.23268%2012.9747%208.22416%2012.977%208.21452C12.9815%208.19523%2012.9867%208.1714%2012.9923%208.14322C13.0034%208.08689%2013.016%208.01299%2013.0269%207.92307C13.0488%207.74329%2013.0644%207.49855%2013.0488%207.20149L11.0516%207.30603ZM13.1716%202.17157C11.6002%203.74299%2011.1788%206.02884%2011.0562%207.14448L13.0442%207.36304C13.1569%206.33761%2013.523%204.64853%2014.5858%203.58579L13.1716%202.17157ZM11.0562%207.14448C11.0286%207.39535%2011.0146%207.60238%2011.0074%207.74968C11.0039%207.82341%2011.002%207.88242%2011.001%207.92474C11.0006%207.9459%2011.0003%207.96292%2011.0002%207.97554C11.0001%207.98185%2011%207.98706%2011%207.99115C11%207.99319%2011%207.99496%2011%207.99643C11%207.99717%2011%207.99784%2011%207.99843C11%207.99873%2011%207.99901%2011%207.99927C11%207.9994%2011%207.99953%2011%207.99965C11%207.99971%2011%207.9998%2011%207.99983C11%207.99992%2011%208%2012%208C13%208%2013%208.00008%2013%208.00016C13%208.00019%2013%208.00027%2013%208.00032C13%208.00043%2013%208.00053%2013%208.00062C13%208.00081%2013%208.00099%2013%208.00114C13%208.00146%2013%208.0017%2013%208.00188C13%208.00223%2013%208.00231%2013%208.00212C13%208.00174%2013%208.00028%2013%207.99778C13.0001%207.99276%2013.0002%207.98358%2013.0005%207.97045C13.0011%207.94417%2013.0024%207.90221%2013.0051%207.84644C13.0105%207.73474%2013.0216%207.56865%2013.0442%207.36304L11.0562%207.14448ZM3%2020V13H1V20H3ZM3%2013V10H1V13H3ZM20%2023C21.6569%2023%2023%2021.6569%2023%2020H21C21%2020.5523%2020.5523%2021%2020%2021V23ZM21%2010V20H23V10H21ZM20%2021H4V23H20V21Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const gift02_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1B
}, Symbol.toStringTag, { value: "Module" }));
var e$1A = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='grabber-01'%3e%3cpath%20id='icon'%20d='M4%2016H20M4%208H20'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const grabber01_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1A
}, Symbol.toStringTag, { value: "Module" }));
var e$1z = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='heart'%3e%3cpath%20id='icon'%20d='M4.75%203.73688C2.11939%205.25566%201.21808%208.6194%202.73686%2011.25C4.16672%2013.7266%208.45548%2018.4091%2011.4616%2020.6177C11.7869%2020.8568%2012.2259%2020.8563%2012.5509%2020.6167C15.5473%2018.4076%2019.8466%2013.7262%2021.2763%2011.25C22.7951%208.6194%2021.8937%205.25566%2019.2631%203.73688C16.3567%202.05883%2014%203.50005%2012.0066%206.00003C10%203.50005%207.62877%202.07482%204.75%203.73688Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const heart_svg$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1z
}, Symbol.toStringTag, { value: "Module" }));
var e$1y = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='help-circle'%3e%3cpath%20id='icon'%20d='M9%209C10%206%2014.92%206%2014.92%209.5C14.92%2010.6987%2014.2486%2011.3227%2013.5498%2011.6475C12.7983%2011.9967%2012.4226%2012.1713%2012.2998%2012.2917C12.149%2012.4396%2012.1281%2012.4724%2012.0575%2012.6714C12%2012.8336%2012%2013.0891%2012%2013.6V14M12%2017H12.01M22%2012C22%2017.5228%2017.5228%2022%2012%2022C6.47715%2022%202%2017.5228%202%2012C2%206.47715%206.47715%202%2012%202C17.5228%202%2022%206.47715%2022%2012Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const helpCircle_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1y
}, Symbol.toStringTag, { value: "Module" }));
var e$1x = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='home-01'%3e%3cpath%20id='icon'%20d='M9%2021V15C9%2013.7634%209.76337%2013%2011%2013H13C14.2366%2013%2015%2013.7634%2015%2015V21M6%2021H18C20%2021%2021%2020%2021%2018.4349V12C21%2011%2021%2010%2020%209.03914C18.2974%207.64858%2012.5%203%2012%203C11.5%203%205.70268%207.64855%204%209.03914C3%2010%203%2011%203.00002%2012V18C3.00002%2020%204%2021%206%2021Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const home01_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1x
}, Symbol.toStringTag, { value: "Module" }));
var e$1w = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='home-02'%3e%3cpath%20id='icon'%20d='M15%2017H9.00002M6%2021H18C20%2021%2021%2020%2021%2018.4349V12C21%2011%2021%2010%2020%209.03914C18.2974%207.64858%2012.5%203%2012%203C11.5%203%205.70268%207.64855%204%209.03914C3%2010%203%2011%203.00002%2012V18C3.00002%2020%204%2021%206%2021Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const home02_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1w
}, Symbol.toStringTag, { value: "Module" }));
var e$1v = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='image-01'%3e%3cpath%20id='icon'%20d='M8.5%2012L9.3%2011.4C9.10404%2011.1387%208.79285%2010.9896%208.46644%2011.0006C8.14003%2011.0115%207.83954%2011.1812%207.66156%2011.455L8.5%2012ZM2%2022L1.16156%2021.455C0.961704%2021.7625%200.946172%2022.1547%201.12108%2022.477C1.296%2022.7993%201.63329%2023%202%2023V22ZM16.5%2014L17.324%2013.4335C17.1491%2013.179%2016.8665%2013.0197%2016.5582%2013.0017C16.25%2012.9837%2015.9507%2013.1091%2015.7474%2013.3415L16.5%2014ZM22%2022V23C22.3714%2023%2022.7121%2022.7942%2022.885%2022.4655C23.0579%2022.1369%2023.0344%2021.7395%2022.824%2021.4335L22%2022ZM7.7%2012.6L15.2%2022.6L16.8%2021.4L9.3%2011.4L7.7%2012.6ZM16%2021H2V23H16V21ZM2.83844%2022.545L9.33844%2012.545L7.66156%2011.455L1.16156%2021.455L2.83844%2022.545ZM15.676%2014.5665L21.176%2022.5665L22.824%2021.4335L17.324%2013.4335L15.676%2014.5665ZM13.7526%2018.6585L17.2526%2014.6585L15.7474%2013.3415L12.2474%2017.3415L13.7526%2018.6585ZM22%2021H16V23H22V21ZM21%205.5C21%206.88071%2019.8807%208%2018.5%208V10C20.9853%2010%2023%207.98528%2023%205.5H21ZM18.5%208C17.1193%208%2016%206.88071%2016%205.5H14C14%207.98528%2016.0147%2010%2018.5%2010V8ZM16%205.5C16%204.11929%2017.1193%203%2018.5%203V1C16.0147%201%2014%203.01472%2014%205.5H16ZM18.5%203C19.8807%203%2021%204.11929%2021%205.5H23C23%203.01472%2020.9853%201%2018.5%201V3Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const image01_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1v
}, Symbol.toStringTag, { value: "Module" }));
var e$1u = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='image-02'%3e%3cpath%20id='icon'%20d='M8.5%2011L9.2071%2010.2929C9.01424%2010.1%208.75096%209.99429%208.47827%2010.0002C8.20558%2010.0061%207.94715%2010.1232%207.76284%2010.3242L8.5%2011ZM18.5%2021L18.5%2022C18.9045%2022%2019.2691%2021.7564%2019.4239%2021.3827C19.5787%2021.009%2019.4931%2020.5789%2019.2071%2020.2929L18.5%2021ZM3%2017L2.26284%2016.3242C2.09378%2016.5087%201.99999%2016.7498%202%2017L3%2017ZM5.00001%2021L5%2022L5.00001%2021ZM3.00001%2019L2.00001%2019L3.00001%2019ZM19%2021L19%2022H19V21ZM3%205H2V5L3%205ZM7.79289%2011.7071L17.7929%2021.7071L19.2071%2020.2929L9.2071%2010.2929L7.79289%2011.7071ZM3.73715%2017.6757L9.23715%2011.6757L7.76284%2010.3242L2.26284%2016.3242L3.73715%2017.6757ZM18.5%2020L5.00001%2020L5%2022L18.5%2022L18.5%2020ZM4.00001%2019L4%2017L2%2017L2.00001%2019L4.00001%2019ZM5.00001%2020C4.44772%2020%204.00001%2019.5523%204.00001%2019L2.00001%2019C2.00002%2020.6568%203.34316%2022%205%2022L5.00001%2020ZM17%208.5C17%209.32843%2016.3284%2010%2015.5%2010V12C17.433%2012%2019%2010.433%2019%208.5H17ZM15.5%2010C14.6716%2010%2014%209.32843%2014%208.5H12C12%2010.433%2013.567%2012%2015.5%2012V10ZM14%208.5C14%207.67157%2014.6716%207%2015.5%207V5C13.567%205%2012%206.567%2012%208.5H14ZM15.5%207C16.3284%207%2017%207.67157%2017%208.5H19C19%206.567%2017.433%205%2015.5%205V7ZM5%204H19V2H5V4ZM20%205V19H22V5H20ZM19%2020L5.00001%2020L5%2022L19%2022L19%2020ZM4.00001%2019L4%205L2%205L2.00001%2019L4.00001%2019ZM20%2019C20%2019.5523%2019.5523%2020%2019%2020V22C20.6569%2022%2022%2020.6569%2022%2019H20ZM19%204C19.5523%204%2020%204.44772%2020%205H22C22%203.34315%2020.6569%202%2019%202V4ZM5%202C3.34315%202%202%203.34315%202%205H4C4%204.44772%204.44772%204%205%204V2Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const image02_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1u
}, Symbol.toStringTag, { value: "Module" }));
var e$1t = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='image-03'%3e%3cpath%20id='icon'%20d='M12%2013L12.7071%2012.2929C12.5196%2012.1054%2012.2652%2012%2012%2012C11.7348%2012%2011.4804%2012.1054%2011.2929%2012.2929L12%2013ZM6.12308%2011L6.92291%2010.3998C6.73888%2010.1545%206.45251%2010.0073%206.14597%2010.0003C5.83944%209.99324%205.54663%2010.1272%205.35156%2010.3638L6.12308%2011ZM2%2016L1.22848%2015.3638C1.08078%2015.5429%201%2015.7678%201%2016H2ZM4%204H20V2H4V4ZM21%205V19H23V5H21ZM20%2020H4V22H20V20ZM3%2019V5H1V19H3ZM4%2020C3.44772%2020%203%2019.5523%203%2019H1C1%2020.6569%202.34315%2022%204%2022V20ZM21%2019C21%2019.5523%2020.5523%2020%2020%2020V22C21.6569%2022%2023%2020.6569%2023%2019H21ZM20%204C20.5523%204%2021%204.44772%2021%205H23C23%203.34315%2021.6569%202%2020%202V4ZM4%202C2.34315%202%201%203.34315%201%205H3C3%204.44772%203.44772%204%204%204V2ZM17%209C17%209.55228%2016.5523%2010%2016%2010V12C17.6569%2012%2019%2010.6569%2019%209H17ZM16%2010C15.4477%2010%2015%209.55228%2015%209H13C13%2010.6569%2014.3431%2012%2016%2012V10ZM15%209C15%208.44772%2015.4477%208%2016%208V6C14.3431%206%2013%207.34315%2013%209H15ZM16%208C16.5523%208%2017%208.44772%2017%209H19C19%207.34315%2017.6569%206%2016%206V8ZM11.2929%2012.2929L3.29289%2020.2929L4.70711%2021.7071L12.7071%2013.7071L11.2929%2012.2929ZM20.7071%2020.2929L12.7071%2012.2929L11.2929%2013.7071L19.2929%2021.7071L20.7071%2020.2929ZM10.2998%2014.8998L6.92291%2010.3998L5.32324%2011.6002L8.70016%2016.1002L10.2998%2014.8998ZM4%2022H5V20H4V22ZM5.35156%2010.3638L1.22848%2015.3638L2.77152%2016.6362L6.8946%2011.6362L5.35156%2010.3638ZM1%2016V19H3V16H1Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const image03_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1t
}, Symbol.toStringTag, { value: "Module" }));
var e$1s = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='info-circle'%3e%3cpath%20id='icon'%20d='M12%2016V11M12%208H12.01M22%2012C22%2017.5228%2017.5228%2022%2012%2022C6.47715%2022%202%2017.5228%202%2012C2%206.47715%206.47715%202%2012%202C17.5228%202%2022%206.47715%2022%2012Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const infoCircle_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1s
}, Symbol.toStringTag, { value: "Module" }));
var e$1r = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='layout-01'%3e%3crect%20id='icon'%20x='3'%20y='3'%20width='18'%20height='18'%20rx='2'%20stroke='black'%20stroke-width='2'/%3e%3c/g%3e%3c/svg%3e";
const layout01_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1r
}, Symbol.toStringTag, { value: "Module" }));
var e$1q = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='layout-02'%3e%3cpath%20id='icon'%20d='M12%2021V3M21%2012L12%2012M5%2021H19C20.1046%2021%2021%2020.1046%2021%2019V5C21%203.89543%2020.1046%203%2019%203H5C3.89543%203%203%203.89543%203%205V19C3%2020.1046%203.89543%2021%205%2021Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const layout02_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1q
}, Symbol.toStringTag, { value: "Module" }));
var e$1p = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='layout-03'%3e%3cpath%20id='icon'%20d='M8%2021V3M17%2011L12%2011M17%2015H12M17%207L12%207M5%2021H19C20.1046%2021%2021%2020.1046%2021%2019V5C21%203.89543%2020.1046%203%2019%203H5C3.89543%203%203%203.89543%203%205V19C3%2020.1046%203.89543%2021%205%2021Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const layout03_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1p
}, Symbol.toStringTag, { value: "Module" }));
var e$1o = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='layout-04'%3e%3cpath%20id='icon'%20d='M21%209H3M17%2013L7%2013M17%2017L7%2017M5%2021H19C20.1046%2021%2021%2020.1046%2021%2019V5C21%203.89543%2020.1046%203%2019%203H5C3.89543%203%203%203.89543%203%205V19C3%2020.1046%203.89543%2021%205%2021Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const layout04_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1o
}, Symbol.toStringTag, { value: "Module" }));
var e$1n = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='layout-column'%3e%3cg%20id='icon'%3e%3cpath%20d='M5%2020C3.89543%2020%203%2019.2041%203%2018.2222L3%205.77778C3%204.79594%203.89543%204%205%204L8%204C9.10457%204%2010%204.79594%2010%205.77778L10%2018.2222C10%2019.2041%209.10457%2020%208%2020L5%2020Z'%20stroke='black'%20stroke-width='2'%20stroke-linejoin='round'/%3e%3cpath%20d='M16%2020C14.8954%2020%2014%2019.2041%2014%2018.2222L14%205.77778C14%204.79594%2014.8954%204%2016%204L19%204C20.1046%204%2021%204.79594%2021%205.77778L21%2018.2222C21%2019.2041%2020.1046%2020%2019%2020L16%2020Z'%20stroke='black'%20stroke-width='2'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/g%3e%3c/svg%3e";
const layoutColumn_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1n
}, Symbol.toStringTag, { value: "Module" }));
var e$1m = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='layout--feed'%3e%3cpath%20id='icon'%20d='M4%2016C3.44772%2016%203%2016.4477%203%2017C3%2017.5523%203.44772%2018%204%2018V16ZM20%2018C20.5523%2018%2021%2017.5523%2021%2017C21%2016.4477%2020.5523%2016%2020%2016V18ZM4%2020C3.44772%2020%203%2020.4477%203%2021C3%2021.5523%203.44772%2022%204%2022V20ZM12%2022C12.5523%2022%2013%2021.5523%2013%2021C13%2020.4477%2012.5523%2020%2012%2020V22ZM4%2018H20V16H4V18ZM4%2022H12V20H4V22ZM5%204H19V2H5V4ZM20%205V11H22V5H20ZM19%2012H5V14H19V12ZM4%2011V5H2V11H4ZM5%2012C4.44772%2012%204%2011.5523%204%2011H2C2%2012.6569%203.34315%2014%205%2014V12ZM20%2011C20%2011.5523%2019.5523%2012%2019%2012V14C20.6569%2014%2022%2012.6569%2022%2011H20ZM19%204C19.5523%204%2020%204.44772%2020%205H22C22%203.34315%2020.6569%202%2019%202V4ZM5%202C3.34315%202%202%203.34315%202%205H4C4%204.44772%204.44772%204%205%204V2Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const layoutFeed_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1m
}, Symbol.toStringTag, { value: "Module" }));
var e$1l = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='layout-grid'%3e%3cg%20id='icon'%3e%3cpath%20d='M3%205C3%203.89543%203.89543%203%205%203H8C9.10457%203%2010%203.89543%2010%205V8C10%209.10457%209.10457%2010%208%2010H5C3.89543%2010%203%209.10457%203%208V5Z'%20stroke='black'%20stroke-width='2'%20stroke-linejoin='round'/%3e%3cpath%20d='M3%2016C3%2014.8954%203.89543%2014%205%2014H8C9.10457%2014%2010%2014.8954%2010%2016V19C10%2020.1046%209.10457%2021%208%2021H5C3.89543%2021%203%2020.1046%203%2019V16Z'%20stroke='black'%20stroke-width='2'%20stroke-linejoin='round'/%3e%3cpath%20d='M14%205C14%203.89543%2014.8954%203%2016%203H19C20.1046%203%2021%203.89543%2021%205V8C21%209.10457%2020.1046%2010%2019%2010H16C14.8954%2010%2014%209.10457%2014%208V5Z'%20stroke='black'%20stroke-width='2'%20stroke-linejoin='round'/%3e%3cpath%20d='M14%2016C14%2014.8954%2014.8954%2014%2016%2014H19C20.1046%2014%2021%2014.8954%2021%2016V19C21%2020.1046%2020.1046%2021%2019%2021H16C14.8954%2021%2014%2020.1046%2014%2019V16Z'%20stroke='black'%20stroke-width='2'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/g%3e%3c/svg%3e";
const layoutGrid_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1l
}, Symbol.toStringTag, { value: "Module" }));
var e$1k = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='layout-list'%3e%3cg%20id='icon'%3e%3cpath%20d='M3%205C3%203.89543%203.89543%203%205%203H19C20.1046%203%2021%203.89543%2021%205V8C21%209.10457%2020.1046%2010%2019%2010H5C3.89543%2010%203%209.10457%203%208V5Z'%20stroke='black'%20stroke-width='2'%20stroke-linejoin='round'/%3e%3cpath%20d='M3%2016C3%2014.8954%203.89543%2014%205%2014H19C20.1046%2014%2021%2014.8954%2021%2016V19C21%2020.1046%2020.1046%2021%2019%2021H5C3.89543%2021%203%2020.1046%203%2019V16Z'%20stroke='black'%20stroke-width='2'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/g%3e%3c/svg%3e";
const layoutList_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1k
}, Symbol.toStringTag, { value: "Module" }));
var e$1j = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='lightbulb-01'%3e%3cpath%20id='icon'%20d='M12.01%2017C12.5623%2017%2013.01%2016.5523%2013.01%2016C13.01%2015.4477%2012.5623%2015%2012.01%2015V17ZM12%2015C11.4477%2015%2011%2015.4477%2011%2016C11%2016.5523%2011.4477%2017%2012%2017V15ZM14%2023C14.5523%2023%2015%2022.5523%2015%2022C15%2021.4477%2014.5523%2021%2014%2021V23ZM10%2021C9.44772%2021%209%2021.4477%209%2022C9%2022.5523%209.44772%2023%2010%2023V21ZM6.97614%2013.8745L7.69377%2013.1781L7.69377%2013.1781L6.97614%2013.8745ZM17.0239%2013.8745L16.3062%2013.1781L16.3062%2013.1781L17.0239%2013.8745ZM8.39854%2015.917L7.45074%2016.2359L7.45074%2016.2359L8.39854%2015.917ZM8.397%2015.9124L9.3448%2015.5936L9.3448%2015.5936L8.397%2015.9124ZM15.603%2015.9124L14.6552%2015.5936L14.6552%2015.5937L15.603%2015.9124ZM15.6015%2015.917L16.5493%2016.2359L16.5493%2016.2357L15.6015%2015.917ZM12.01%2015H12V17H12.01V15ZM14%2021H10V23H14V21ZM6%209C6%205.68629%208.68629%203%2012%203V1C7.58172%201%204%204.58172%204%209H6ZM12%203C15.3137%203%2018%205.68629%2018%209H20C20%204.58172%2016.4183%201%2012%201V3ZM13%2018H11V20H13V18ZM7.69377%2013.1781C6.64442%2012.0968%206%2010.6247%206%209H4C4%2011.1654%204.86161%2013.1315%206.25851%2014.5709L7.69377%2013.1781ZM18%209C18%2010.6247%2017.3556%2012.0968%2016.3062%2013.1781L17.7415%2014.5709C19.1384%2013.1315%2020%2011.1654%2020%209H18ZM11%2018C10.6528%2018%2010.3993%2017.8536%2010.1267%2017.4455C9.82088%2016.9875%209.60067%2016.3541%209.34634%2015.5981L7.45074%2016.2359C7.68299%2016.9262%207.98137%2017.8343%208.46354%2018.5563C8.97902%2019.3281%209.78293%2020%2011%2020V18ZM9.34634%2015.5981L9.3448%2015.5936L7.44919%2016.2313L7.45074%2016.2359L9.34634%2015.5981ZM14.6552%2015.5937L14.6536%2015.5983L16.5493%2016.2357L16.5509%2016.2311L14.6552%2015.5937ZM14.6537%2015.5981C14.3993%2016.3541%2014.1791%2016.9875%2013.8733%2017.4455C13.6007%2017.8536%2013.3472%2018%2013%2018V20C14.2171%2020%2015.021%2019.3281%2015.5365%2018.5563C16.0186%2017.8343%2016.317%2016.9262%2016.5493%2016.2359L14.6537%2015.5981ZM16.3062%2013.1781C15.6894%2013.8137%2015.0257%2014.4923%2014.6552%2015.5936L16.5508%2016.2313C16.7603%2015.6087%2017.1115%2015.2202%2017.7415%2014.5709L16.3062%2013.1781ZM6.25851%2014.5709C6.88854%2015.2202%207.23974%2015.6087%207.4492%2016.2313L9.3448%2015.5936C8.97433%2014.4923%208.31056%2013.8137%207.69377%2013.1781L6.25851%2014.5709Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const lightBulb01_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1j
}, Symbol.toStringTag, { value: "Module" }));
var e$1i = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='lightbulb-02'%3e%3cpath%20id='icon'%20d='M20.25%2010C19.6977%2010%2019.25%2010.4477%2019.25%2011C19.25%2011.5523%2019.6977%2012%2020.25%2012V10ZM21%2012C21.5523%2012%2022%2011.5523%2022%2011C22%2010.4477%2021.5523%2010%2021%2010V12ZM3%2010C2.44772%2010%202%2010.4477%202%2011C2%2011.5523%202.44772%2012%203%2012V10ZM3.75%2012C4.30228%2012%204.75%2011.5523%204.75%2011C4.75%2010.4477%204.30228%2010%203.75%2010V12ZM5.81694%204.02773C5.42642%203.6372%204.79325%203.6372%204.40273%204.02773C4.0122%204.41825%204.0122%205.05142%204.40273%205.44194L5.81694%204.02773ZM4.93306%205.97227C5.32358%206.3628%205.95675%206.3628%206.34727%205.97227C6.73779%205.58175%206.73779%204.94858%206.34727%204.55806L4.93306%205.97227ZM17.4027%204.55806C17.0122%204.94858%2017.0122%205.58175%2017.4027%205.97227C17.7933%206.3628%2018.4264%206.3628%2018.8169%205.97227L17.4027%204.55806ZM19.3473%205.44194C19.7378%205.05142%2019.7378%204.41825%2019.3473%204.02773C18.9567%203.6372%2018.3236%203.6372%2017.9331%204.02773L19.3473%205.44194ZM11%202.75C11%203.30228%2011.4477%203.75%2012%203.75C12.5523%203.75%2013%203.30228%2013%202.75H11ZM13%202C13%201.44772%2012.5523%201%2012%201C11.4477%201%2011%201.44772%2011%202H13ZM8.44887%2014.3908L7.74405%2015.1002L7.74405%2015.1002L8.44887%2014.3908ZM15.5511%2014.3908L14.8463%2013.6814L14.8463%2013.6814L15.5511%2014.3908ZM9.40988%2015.7435L8.46262%2016.0639L9.40988%2015.7435ZM14.5901%2015.7435L13.6429%2015.423V15.423L14.5901%2015.7435ZM14%2022C14.5523%2022%2015%2021.5523%2015%2021C15%2020.4477%2014.5523%2020%2014%2020V22ZM10%2020C9.44771%2020%209%2020.4477%209%2021C9%2021.5523%209.44771%2022%2010%2022V20ZM20.25%2012H21V10H20.25V12ZM3%2012H3.75V10H3V12ZM4.40273%205.44194L4.93306%205.97227L6.34727%204.55806L5.81694%204.02773L4.40273%205.44194ZM18.8169%205.97227L19.3473%205.44194L17.9331%204.02773L17.4027%204.55806L18.8169%205.97227ZM13%202.75V2H11V2.75H13ZM8%2010.9242C8%208.77128%209.77641%207%2012%207V5C8.70074%205%206%207.63803%206%2010.9242H8ZM12%207C14.2236%207%2016%208.77128%2016%2010.9242H18C18%207.63803%2015.2993%205%2012%205V7ZM12.7143%2017H11.2857V19H12.7143V17ZM9.15368%2013.6814C8.43759%2012.9699%208%2011.9969%208%2010.9242H6C6%2012.5555%206.66884%2014.0319%207.74405%2015.1002L9.15368%2013.6814ZM16%2010.9242C16%2011.9969%2015.5624%2012.9699%2014.8463%2013.6814L16.2559%2015.1002C17.3312%2014.0319%2018%2012.5555%2018%2010.9242H16ZM11.2857%2017C11.1639%2017%2011.058%2016.9715%2010.8915%2016.7159C10.6925%2016.4107%2010.5469%2015.984%2010.3571%2015.423L8.46262%2016.0639C8.62491%2016.5437%208.8491%2017.2452%209.21596%2017.8081C9.61525%2018.4206%2010.2712%2019%2011.2857%2019V17ZM13.6429%2015.423C13.4531%2015.984%2013.3075%2016.4107%2013.1085%2016.7159C12.942%2016.9715%2012.8361%2017%2012.7143%2017V19C13.7288%2019%2014.3848%2018.4206%2014.784%2017.8081C15.1509%2017.2452%2015.3751%2016.5437%2015.5374%2016.0639L13.6429%2015.423ZM14%2020H10V22H14V20ZM14.8463%2013.6814C14.4212%2014.1038%2013.9212%2014.6003%2013.6429%2015.423L15.5374%2016.0639C15.6503%2015.7303%2015.8303%2015.5231%2016.2559%2015.1002L14.8463%2013.6814ZM7.74405%2015.1002C8.16973%2015.5231%208.34973%2015.7303%208.46262%2016.0639L10.3571%2015.423C10.0788%2014.6003%209.57882%2014.1038%209.15368%2013.6814L7.74405%2015.1002Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const lightBulb02_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1i
}, Symbol.toStringTag, { value: "Module" }));
var e$1h = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='link-01'%3e%3cpath%20id='icon'%20d='M15%2017H17C19.7614%2017%2022%2014.7614%2022%2012C22%209.23858%2019.7614%207%2017%207H15M8.5%207L7%207C4.23858%207%202%209.23858%202%2012C2%2014.7614%204.23858%2017%207%2017H9M7%2012H17'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'/%3e%3c/g%3e%3c/svg%3e";
const link01_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1h
}, Symbol.toStringTag, { value: "Module" }));
var e$1g = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='link-02'%3e%3cpath%20id='icon'%20d='M17.9647%2013.4912L19.4558%2012C21.5147%209.94113%2021.5147%206.60303%2019.4558%204.54416C17.397%202.48528%2014.0589%202.48528%2012%204.54416L10.5088%206.03532M5.66253%2010.8816L4.54416%2012C2.48528%2014.0589%202.48528%2017.397%204.54416%2019.4558C6.60303%2021.5147%209.94113%2021.5147%2012%2019.4558L13.4912%2017.9647M8.27208%2015.7279L15.7279%208.27208'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'/%3e%3c/g%3e%3c/svg%3e";
const link02_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1g
}, Symbol.toStringTag, { value: "Module" }));
var e$1f = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='location-globe'%3e%3cpath%20id='icon'%20d='M11.8394%202.59292C12.1396%202.12934%2012.0071%201.51018%2011.5435%201.20999C11.08%200.909803%2010.4608%201.04225%2010.1606%201.50583L11.8394%202.59292ZM10.1606%2022.4942C10.4608%2022.9577%2011.08%2023.0902%2011.5435%2022.79C12.0071%2022.4898%2012.1396%2021.8707%2011.8394%2021.4071L10.1606%2022.4942ZM13.8394%201.50583C13.5392%201.04225%2012.92%200.909803%2012.4565%201.20999C11.9929%201.51018%2011.8604%202.12934%2012.1606%202.59292L13.8394%201.50583ZM12.1606%2021.4071C11.8604%2021.8707%2011.9929%2022.4898%2012.4565%2022.79C12.92%2023.0902%2013.5392%2022.9577%2013.8394%2022.4942L12.1606%2021.4071ZM21%2012C21%2016.9706%2016.9706%2021%2012%2021V23C18.0751%2023%2023%2018.0751%2023%2012H21ZM12%2021C7.02944%2021%203%2016.9706%203%2012H1C1%2018.0751%205.92487%2023%2012%2023V21ZM3%2012C3%207.02944%207.02944%203%2012%203V1C5.92487%201%201%205.92487%201%2012H3ZM12%203C16.9706%203%2021%207.02944%2021%2012H23C23%205.92487%2018.0751%201%2012%201V3ZM10.1606%201.50583C8.155%204.60306%207%208.1541%207%2012H9C9%208.56925%2010.0269%205.39193%2011.8394%202.59292L10.1606%201.50583ZM7%2012C7%2015.8459%208.155%2019.3969%2010.1606%2022.4942L11.8394%2021.4071C10.0269%2018.6081%209%2015.4307%209%2012H7ZM12.1606%202.59292C13.9731%205.39193%2015%208.56925%2015%2012H17C17%208.1541%2015.845%204.60306%2013.8394%201.50583L12.1606%202.59292ZM15%2012C15%2015.4308%2013.9731%2018.6081%2012.1606%2021.4071L13.8394%2022.4942C15.845%2019.3969%2017%2015.8459%2017%2012H15ZM2%2013H22V11H2V13Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const locationGlobe_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1f
}, Symbol.toStringTag, { value: "Module" }));
var e$1e = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='location-map'%3e%3cpath%20id='icon'%20d='M17%205C16.4477%205%2016%205.44772%2016%206C16%206.55228%2016.4477%207%2017%207V5ZM18%207C18.5523%207%2019%206.55228%2019%206C19%205.44772%2018.5523%205%2018%205V7ZM21%205V19H23V5H21ZM5%2021C3.89543%2021%203%2020.1046%203%2019H1C1%2021.2091%202.79086%2023%205%2023V21ZM21%2019C21%2020.1046%2020.1046%2021%2019%2021V23C21.2091%2023%2023%2021.2091%2023%2019H21ZM19%203C20.1046%203%2021%203.89543%2021%205H23C23%202.79086%2021.2091%201%2019%201V3ZM5%201C2.79086%201%201%202.79086%201%205H3C3%203.89543%203.89543%203%205%203V1ZM5%203H8.5V1H5V3ZM8.5%203H19V1H8.5V3ZM19%2021H15.5V23H19V21ZM15.5%2021H5V23H15.5V21ZM3%2019V15.5H1V19H3ZM3%2015.5V5H1V15.5H3ZM16.4439%2021.6696L12.9439%2011.6696L11.0561%2012.3304L14.5561%2022.3304L16.4439%2021.6696ZM12.9439%2011.6696L9.44386%201.66965L7.55614%202.33035L11.0561%2012.3304L12.9439%2011.6696ZM2.33035%2016.4439L12.3304%2012.9439L11.6696%2011.0561L1.66965%2014.5561L2.33035%2016.4439ZM17%207H18V5H17V7Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const locationMap_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1e
}, Symbol.toStringTag, { value: "Module" }));
var e$1d = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='location-pin'%3e%3cpath%20id='icon'%20d='M12%2022L11.2929%2022.7071C11.6834%2023.0976%2012.3166%2023.0976%2012.7071%2022.7071L12%2022ZM4%2010H3H4ZM7.05025%205.05025C9.78392%202.31658%2014.2161%202.31658%2016.9497%205.05025L18.364%203.63604C14.8492%200.121319%209.15076%200.121321%205.63604%203.63604L7.05025%205.05025ZM5%2010C5%208.25528%205.72448%206.37603%207.05025%205.05025L5.63604%203.63604C3.92139%205.35069%203%207.7447%203%2010H5ZM16.9497%205.05025C18.2755%206.37602%2019%208.25528%2019%2010H21C21%207.7447%2020.0786%205.35069%2018.364%203.63604L16.9497%205.05025ZM19%2010C19%2012.1608%2017.9179%2014.1884%2016.3489%2016.1194C14.7666%2018.0668%2012.8589%2019.7268%2011.2929%2021.2929L12.7071%2022.7071C14.1411%2021.2731%2016.2334%2019.4332%2017.9011%2017.3806C19.5821%2015.3116%2021%2012.8392%2021%2010H19ZM12.7071%2021.2929C11.1411%2019.7268%209.23338%2018.0668%207.65111%2016.1194C6.08213%2014.1884%205%2012.1608%205%2010H3C3%2012.8393%204.41787%2015.3116%206.09889%2017.3806C7.76662%2019.4332%209.85893%2021.2731%2011.2929%2022.7071L12.7071%2021.2929ZM14%2010C14%2011.1046%2013.1046%2012%2012%2012V14C14.2091%2014%2016%2012.2091%2016%2010H14ZM12%2012C10.8954%2012%2010%2011.1046%2010%2010H8C8%2012.2091%209.79086%2014%2012%2014V12ZM10%2010C10%208.89544%2010.8954%208%2012%208V6C9.79086%206%208%207.79087%208%2010H10ZM12%208C13.1046%208%2014%208.89544%2014%2010H16C16%207.79087%2014.2091%206%2012%206V8Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const locationPin_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1d
}, Symbol.toStringTag, { value: "Module" }));
var e$1c = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='location-pointer-off'%3e%3cpath%20id='icon'%20d='M6.00002%203L21%2018M10%207.2778L3%2010L11%2013L14%2021L16.7222%2014M14%205.72224L21%203.00002L18.2778%2010'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const locationPointerOff_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1c
}, Symbol.toStringTag, { value: "Module" }));
var e$1b = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='location-pointer'%3e%3cpath%20id='icon'%20d='M3%2010L21%203L14%2021L11%2013L3%2010Z'%20stroke='black'%20stroke-width='2'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const locationPointer_svg$1 = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1b
}, Symbol.toStringTag, { value: "Module" }));
var e$1a = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='login'%3e%3cpath%20id='icon'%20d='M3.00002%2011C2.44773%2011%202.00002%2011.4477%202.00002%2012C2.00002%2012.5523%202.44773%2013%203.00002%2013V11ZM16%2012L16.7071%2012.7071C17.0976%2012.3166%2017.0976%2011.6834%2016.7071%2011.2929L16%2012ZM12.7071%207.29289C12.3166%206.90237%2011.6834%206.90237%2011.2929%207.29289C10.9024%207.68342%2010.9024%208.31658%2011.2929%208.70711L12.7071%207.29289ZM11.2929%2015.2929C10.9024%2015.6834%2010.9024%2016.3166%2011.2929%2016.7071C11.6834%2017.0976%2012.3166%2017.0976%2012.7071%2016.7071L11.2929%2015.2929ZM10%203V2V3ZM18%203V4V3ZM21%206H20H21ZM21%2018H22H21ZM18%2021V20V21ZM10%2021V22V21ZM7%206H6H7ZM7%2018H8H7ZM8%2017C8%2016.4477%207.55228%2016%207%2016C6.44771%2016%206%2016.4477%206%2017H8ZM6%207C6%207.55228%206.44771%208%207%208C7.55228%208%208%207.55228%208%207H6ZM3.00002%2013H16V11H3.00002V13ZM11.2929%208.70711L15.2929%2012.7071L16.7071%2011.2929L12.7071%207.29289L11.2929%208.70711ZM15.2929%2011.2929L11.2929%2015.2929L12.7071%2016.7071L16.7071%2012.7071L15.2929%2011.2929ZM10%204L18%204V2L10%202V4ZM20%206V18H22V6H20ZM18%2020H10V22H18V20ZM20%2018C20%2019.1046%2019.1046%2020%2018%2020V22C20.2091%2022%2022%2020.2091%2022%2018H20ZM18%204C19.1046%204%2020%204.89543%2020%206H22C22%203.79086%2020.2091%202%2018%202V4ZM8%206C8%204.89543%208.89543%204%2010%204V2C7.79086%202%206%203.79086%206%206H8ZM6%2018C6%2020.2091%207.79086%2022%2010%2022V20C8.89543%2020%208%2019.1046%208%2018H6ZM8%2018V17H6V18H8ZM8%207V6H6V7H8Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const login_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1a
}, Symbol.toStringTag, { value: "Module" }));
var e$19 = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='logout'%3e%3cpath%20id='icon'%20d='M21%2013C21.5523%2013%2022%2012.5523%2022%2012C22%2011.4477%2021.5523%2011%2021%2011V13ZM8.00002%2012L7.29291%2011.2929C6.90238%2011.6834%206.90238%2012.3166%207.29291%2012.7071L8.00002%2012ZM11.2929%2016.7071C11.6834%2017.0976%2012.3166%2017.0976%2012.7071%2016.7071C13.0976%2016.3166%2013.0976%2015.6834%2012.7071%2015.2929L11.2929%2016.7071ZM12.7071%208.70711C13.0976%208.31658%2013.0976%207.68342%2012.7071%207.29289C12.3166%206.90237%2011.6834%206.90237%2011.2929%207.29289L12.7071%208.70711ZM14%2021V20V21ZM6.00002%2021V22V21ZM3.00002%2018H4.00002H3.00002ZM3.00002%206H2.00002H3.00002ZM6.00002%203V2V3ZM14%203V4V3ZM17%2018L16%2018V18H17ZM17%206H16H17ZM16%207C16%207.55229%2016.4477%208%2017%208C17.5523%208%2018%207.55229%2018%207H16ZM18%2017C18%2016.4477%2017.5523%2016%2017%2016C16.4477%2016%2016%2016.4477%2016%2017L18%2017ZM21%2011L8.00002%2011V13L21%2013V11ZM12.7071%2015.2929L8.70712%2011.2929L7.29291%2012.7071L11.2929%2016.7071L12.7071%2015.2929ZM8.70712%2012.7071L12.7071%208.70711L11.2929%207.29289L7.29291%2011.2929L8.70712%2012.7071ZM14%2020H6.00002V22H14V20ZM4.00002%2018L4.00002%206H2.00002L2.00002%2018H4.00002ZM6.00002%204L14%204V2L6.00002%202V4ZM4.00002%206C4.00002%204.89543%204.89545%204%206.00002%204V2C3.79088%202%202.00002%203.79086%202.00002%206H4.00002ZM6.00002%2020C4.89545%2020%204.00002%2019.1046%204.00002%2018H2.00002C2.00002%2020.2091%203.79088%2022%206.00002%2022V20ZM16%2018C16%2019.1046%2015.1046%2020%2014%2020V22C16.2092%2022%2018%2020.2091%2018%2018H16ZM18%206C18%203.79086%2016.2092%202%2014%202V4C15.1046%204%2016%204.89543%2016%206H18ZM16%206V7H18V6H16ZM16%2017L16%2018L18%2018L18%2017L16%2017Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const logout_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$19
}, Symbol.toStringTag, { value: "Module" }));
var e$18 = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='mail-01'%3e%3cpath%20id='icon'%20d='M22%207V17C22%2017.3506%2021.9398%2017.6872%2021.8293%2018M22%207C22%205.34315%2020.6569%204%2019%204H5C3.34315%204%202%205.34315%202%207M22%207L14%2012.6M2%207V17C2%2017.3506%202.06015%2017.6872%202.17071%2018M2%207L10%2012.6M2.17071%2018C2.58254%2019.1652%203.69378%2020%205%2020H19C20.3062%2020%2021.4175%2019.1652%2021.8293%2018M2.17071%2018L10%2012.6M10%2012.6L11.4265%2013.5986C11.7709%2013.8396%2012.2291%2013.8396%2012.5735%2013.5986L14%2012.6M21.8293%2018L14%2012.6'%20stroke='black'%20stroke-width='2'/%3e%3c/g%3e%3c/svg%3e";
const mail01_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$18
}, Symbol.toStringTag, { value: "Module" }));
var e$17 = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='mail-02'%3e%3cpath%20id='icon'%20d='M22%207V17C22%2018.6569%2020.6569%2020%2019%2020H5C3.34315%2020%202%2018.6569%202%2017V7M22%207C22%205.34315%2020.6569%204%2019%204H5C3.34315%204%202%205.34315%202%207M22%207L12.5735%2013.5986C12.2291%2013.8396%2011.7709%2013.8396%2011.4265%2013.5986L2%207'%20stroke='black'%20stroke-width='2'/%3e%3c/g%3e%3c/svg%3e";
const mail02_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$17
}, Symbol.toStringTag, { value: "Module" }));
var e$16 = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='maximize-01'%3e%3cpath%20id='icon'%20d='M14.2929%208.29289C13.9024%208.68342%2013.9024%209.31658%2014.2929%209.70711C14.6834%2010.0976%2015.3166%2010.0976%2015.7071%209.70711L14.2929%208.29289ZM21%203H22C22%202.44772%2021.5523%202%2021%202V3ZM15%202C14.4477%202%2014%202.44772%2014%203C14%203.55228%2014.4477%204%2015%204V2ZM20%209C20%209.55228%2020.4477%2010%2021%2010C21.5523%2010%2022%209.55228%2022%209H20ZM9.70711%2015.7071C10.0976%2015.3166%2010.0976%2014.6834%209.70711%2014.2929C9.31658%2013.9024%208.68342%2013.9024%208.29289%2014.2929L9.70711%2015.7071ZM3%2021H2C2%2021.5523%202.44772%2022%203%2022V21ZM9%2022C9.55228%2022%2010%2021.5523%2010%2021C10%2020.4477%209.55228%2020%209%2020V22ZM4%2015C4%2014.4477%203.55228%2014%203%2014C2.44772%2014%202%2014.4477%202%2015H4ZM15.7071%209.70711L21.7071%203.70711L20.2929%202.29289L14.2929%208.29289L15.7071%209.70711ZM15%204H21V2H15V4ZM20%203V9H22V3H20ZM8.29289%2014.2929L2.29289%2020.2929L3.70711%2021.7071L9.70711%2015.7071L8.29289%2014.2929ZM9%2020H3V22H9V20ZM4%2021V15H2V21H4Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const maximize01_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$16
}, Symbol.toStringTag, { value: "Module" }));
var e$15 = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='maximize'%3e%3cpath%20id='icon'%20d='M9%203H5C3.89543%203%203%203.89543%203%205V9M15%203H19C20.1046%203%2021%203.89543%2021%205V9M15%2021H19C20.1046%2021%2021%2020.1046%2021%2019V15M3%2015V19C3%2020.1046%203.89543%2021%205%2021H9'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const maximize_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$15
}, Symbol.toStringTag, { value: "Module" }));
var e$14 = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='menu-01'%3e%3cpath%20id='icon'%20d='M4%2012H20M4%206H20M4%2018H20'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const menu01_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$14
}, Symbol.toStringTag, { value: "Module" }));
var e$13 = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='menu-02'%3e%3cpath%20id='icon'%20d='M4%2012H14M4%206H20M4%2018H20'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const menu02_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$13
}, Symbol.toStringTag, { value: "Module" }));
var e$12 = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='menu-03'%3e%3cpath%20id='icon'%20d='M4%206H20M4%2012H20M4%2018.5H14'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const menu03_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$12
}, Symbol.toStringTag, { value: "Module" }));
var e$11 = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='message-dots-01'%3e%3cpath%20id='icon'%20d='M8%2019V18C7.84475%2018%207.69164%2018.0361%207.55279%2018.1056L8%2019ZM3.5%2016.9687L4.45832%2017.2544C4.55689%2016.9238%204.47806%2016.5657%204.24974%2016.307L3.5%2016.9687ZM2%2022L1.04168%2021.7143C0.927787%2022.0963%201.05167%2022.5095%201.35697%2022.7658C1.66227%2023.0222%202.09066%2023.0727%202.44721%2022.8944L2%2022ZM16.01%2013C16.5623%2013%2017.01%2012.5523%2017.01%2012C17.01%2011.4477%2016.5623%2011%2016.01%2011V13ZM16%2011C15.4477%2011%2015%2011.4477%2015%2012C15%2012.5523%2015.4477%2013%2016%2013V11ZM12.01%2013C12.5623%2013%2013.01%2012.5523%2013.01%2012C13.01%2011.4477%2012.5623%2011%2012.01%2011V13ZM12%2011C11.4477%2011%2011%2011.4477%2011%2012C11%2012.5523%2011.4477%2013%2012%2013V11ZM8.01%2013C8.56228%2013%209.01%2012.5523%209.01%2012C9.01%2011.4477%208.56228%2011%208.01%2011V13ZM8%2011C7.44772%2011%207%2011.4477%207%2012C7%2012.5523%207.44772%2013%208%2013V11ZM10%206H15V4H10V6ZM15%2018H8V20H15V18ZM21%2012C21%2015.3137%2018.3137%2018%2015%2018V20C19.4183%2020%2023%2016.4183%2023%2012H21ZM15%206C18.4477%206%2021%208.55228%2021%2012H23C23%207.44772%2019.5523%204%2015%204V6ZM10%204C7.60449%204%205.36545%204.69952%203.7057%206.07265C2.02682%207.46161%201%209.49484%201%2012H3C3%2010.0869%203.76404%208.62011%204.98059%207.61364C6.21627%206.59135%207.97723%206%2010%206V4ZM4.24974%2016.307C3.93175%2015.9467%203.6069%2015.2576%203.36267%2014.388C3.12494%2013.5415%203%2012.6553%203%2012H1C1%2012.8664%201.15829%2013.9357%201.43717%2014.9287C1.70956%2015.8987%202.1347%2016.933%202.75026%2017.6305L4.24974%2016.307ZM2.54168%2016.683L1.04168%2021.7143L2.95832%2022.2857L4.45832%2017.2544L2.54168%2016.683ZM2.44721%2022.8944L8.44721%2019.8944L7.55279%2018.1056L1.55279%2021.1056L2.44721%2022.8944ZM16.01%2011H16V13H16.01V11ZM12.01%2011H12V13H12.01V11ZM8.01%2011H8V13H8.01V11Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const messageDots01_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$11
}, Symbol.toStringTag, { value: "Module" }));
var e$10 = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='message-dots-02'%3e%3cpath%20id='icon'%20d='M3.93552%2016L4.91846%2016.1839C4.95842%2015.9703%204.92773%2015.7495%204.83103%2015.555L3.93552%2016ZM3%2021L2.01706%2020.8161C1.95638%2021.1404%202.05958%2021.4738%202.29289%2021.7071C2.52621%2021.9404%202.85959%2022.0436%203.18391%2021.9829L3%2021ZM8%2020.0645L8.44503%2019.169C8.25045%2019.0723%208.02967%2019.0416%207.81609%2019.0815L8%2020.0645ZM16.01%2013C16.5623%2013%2017.01%2012.5523%2017.01%2012C17.01%2011.4477%2016.5623%2011%2016.01%2011V13ZM16%2011C15.4477%2011%2015%2011.4477%2015%2012C15%2012.5523%2015.4477%2013%2016%2013V11ZM12.01%2013C12.5623%2013%2013.01%2012.5523%2013.01%2012C13.01%2011.4477%2012.5623%2011%2012.01%2011V13ZM12%2011C11.4477%2011%2011%2011.4477%2011%2012C11%2012.5523%2011.4477%2013%2012%2013V11ZM8.01%2013C8.56228%2013%209.01%2012.5523%209.01%2012C9.01%2011.4477%208.56228%2011%208.01%2011V13ZM8%2011C7.44772%2011%207%2011.4477%207%2012C7%2012.5523%207.44772%2013%208%2013V11ZM2.95258%2015.8161L2.01706%2020.8161L3.98294%2021.1839L4.91846%2016.1839L2.95258%2015.8161ZM3.18391%2021.9829L8.18391%2021.0474L7.81609%2019.0815L2.81609%2020.0171L3.18391%2021.9829ZM20%2012C20%2016.4183%2016.4183%2020%2012%2020V22C17.5228%2022%2022%2017.5228%2022%2012H20ZM4%2012C4%207.58172%207.58172%204%2012%204V2C6.47715%202%202%206.47715%202%2012H4ZM12%204C16.4183%204%2020%207.58172%2020%2012H22C22%206.47715%2017.5228%202%2012%202V4ZM4.83103%2015.555C4.2994%2014.4852%204%2013.279%204%2012H2C2%2013.5947%202.37401%2015.1049%203.04001%2016.445L4.83103%2015.555ZM12%2020C10.721%2020%209.5148%2019.7006%208.44503%2019.169L7.55497%2020.96C8.89511%2021.626%2010.4053%2022%2012%2022V20ZM16.01%2011H16V13H16.01V11ZM12.01%2011H12V13H12.01V11ZM8.01%2011H8V13H8.01V11Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const messageDots02_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$10
}, Symbol.toStringTag, { value: "Module" }));
var e$$ = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='message-text-01'%3e%3cpath%20id='icon'%20d='M8%2019V18C7.84475%2018%207.69164%2018.0361%207.55279%2018.1056L8%2019ZM3.5%2016.9687L4.45832%2017.2544C4.55689%2016.9238%204.47806%2016.5657%204.24974%2016.307L3.5%2016.9687ZM2%2022L1.04168%2021.7143C0.927787%2022.0963%201.05167%2022.5095%201.35697%2022.7658C1.66227%2023.0222%202.09066%2023.0727%202.44721%2022.8944L2%2022ZM12%2015C12.5523%2015%2013%2014.5523%2013%2014C13%2013.4477%2012.5523%2013%2012%2013V15ZM8%2013C7.44772%2013%207%2013.4477%207%2014C7%2014.5523%207.44772%2015%208%2015V13ZM8.01%209C7.45772%209%207.01%209.44772%207.01%2010C7.01%2010.5523%207.45772%2011%208.01%2011V9ZM16%2011C16.5523%2011%2017%2010.5523%2017%2010C17%209.44772%2016.5523%209%2016%209V11ZM10%206H15V4H10V6ZM15%2018H8V20H15V18ZM21%2012C21%2015.3137%2018.3137%2018%2015%2018V20C19.4183%2020%2023%2016.4183%2023%2012H21ZM15%206C18.4477%206%2021%208.55228%2021%2012H23C23%207.44772%2019.5523%204%2015%204V6ZM10%204C7.60449%204%205.36545%204.69952%203.7057%206.07265C2.02682%207.46161%201%209.49484%201%2012H3C3%2010.0869%203.76404%208.62011%204.98059%207.61364C6.21627%206.59135%207.97723%206%2010%206V4ZM4.24974%2016.307C3.93175%2015.9467%203.6069%2015.2576%203.36267%2014.388C3.12494%2013.5415%203%2012.6553%203%2012H1C1%2012.8664%201.15829%2013.9357%201.43717%2014.9287C1.70956%2015.8987%202.1347%2016.933%202.75026%2017.6305L4.24974%2016.307ZM2.54168%2016.683L1.04168%2021.7143L2.95832%2022.2857L4.45832%2017.2544L2.54168%2016.683ZM2.44721%2022.8944L8.44721%2019.8944L7.55279%2018.1056L1.55279%2021.1056L2.44721%2022.8944ZM12%2013H8V15H12V13ZM8.01%2011H16V9H8.01V11Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const messageText01_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$$
}, Symbol.toStringTag, { value: "Module" }));
var e$_ = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='message-text-02'%3e%3cpath%20id='icon'%20d='M3.93552%2016L4.91846%2016.1839C4.95842%2015.9703%204.92773%2015.7495%204.83103%2015.555L3.93552%2016ZM3%2021L2.01706%2020.8161C1.95638%2021.1404%202.05958%2021.4738%202.29289%2021.7071C2.52621%2021.9404%202.85959%2022.0436%203.18391%2021.9829L3%2021ZM8%2020.0645L8.44503%2019.169C8.25045%2019.0723%208.02967%2019.0416%207.81609%2019.0815L8%2020.0645ZM12%2015C12.5523%2015%2013%2014.5523%2013%2014C13%2013.4477%2012.5523%2013%2012%2013V15ZM9%2013C8.44772%2013%208%2013.4477%208%2014C8%2014.5523%208.44772%2015%209%2015V13ZM9.01%209C8.45772%209%208.01%209.44772%208.01%2010C8.01%2010.5523%208.45772%2011%209.01%2011V9ZM15%2011C15.5523%2011%2016%2010.5523%2016%2010C16%209.44772%2015.5523%209%2015%209V11ZM2.95258%2015.8161L2.01706%2020.8161L3.98294%2021.1839L4.91846%2016.1839L2.95258%2015.8161ZM3.18391%2021.9829L8.18391%2021.0474L7.81609%2019.0815L2.81609%2020.0171L3.18391%2021.9829ZM20%2012C20%2016.4183%2016.4183%2020%2012%2020V22C17.5228%2022%2022%2017.5228%2022%2012H20ZM4%2012C4%207.58172%207.58172%204%2012%204V2C6.47715%202%202%206.47715%202%2012H4ZM12%204C16.4183%204%2020%207.58172%2020%2012H22C22%206.47715%2017.5228%202%2012%202V4ZM4.83103%2015.555C4.2994%2014.4852%204%2013.279%204%2012H2C2%2013.5947%202.37401%2015.1049%203.04001%2016.445L4.83103%2015.555ZM12%2020C10.721%2020%209.5148%2019.7006%208.44503%2019.169L7.55497%2020.96C8.89511%2021.626%2010.4053%2022%2012%2022V20ZM12%2013H9V15H12V13ZM9.01%2011H15V9H9.01V11Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const messageText02_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$_
}, Symbol.toStringTag, { value: "Module" }));
var e$Z = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='minimize-02'%3e%3cpath%20id='icon'%20d='M21.7071%203.70711C22.0976%203.31658%2022.0976%202.68342%2021.7071%202.29289C21.3166%201.90237%2020.6834%201.90237%2020.2929%202.29289L21.7071%203.70711ZM15%209H14C14%209.55228%2014.4477%2010%2015%2010V9ZM21%2010C21.5523%2010%2022%209.55228%2022%209C22%208.44772%2021.5523%208%2021%208V10ZM16%203C16%202.44772%2015.5523%202%2015%202C14.4477%202%2014%202.44772%2014%203H16ZM2.29289%2020.2929C1.90237%2020.6834%201.90237%2021.3166%202.29289%2021.7071C2.68342%2022.0976%203.31658%2022.0976%203.70711%2021.7071L2.29289%2020.2929ZM9%2015H10C10%2014.4477%209.55228%2014%209%2014V15ZM3%2014C2.44772%2014%202%2014.4477%202%2015C2%2015.5523%202.44772%2016%203%2016V14ZM8%2021C8%2021.5523%208.44772%2022%209%2022C9.55228%2022%2010%2021.5523%2010%2021H8ZM20.2929%202.29289L14.2929%208.29289L15.7071%209.70711L21.7071%203.70711L20.2929%202.29289ZM21%208H15V10H21V8ZM16%209V3H14V9H16ZM3.70711%2021.7071L9.70711%2015.7071L8.29289%2014.2929L2.29289%2020.2929L3.70711%2021.7071ZM3%2016H9V14H3V16ZM8%2015V21H10V15H8Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const minimize02_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$Z
}, Symbol.toStringTag, { value: "Module" }));
var e$Y = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='minimize'%3e%3cpath%20id='icon'%20d='M3%2015H7C8.10457%2015%209%2015.8954%209%2017V21M3%209H7C8.10457%209%209%208.10457%209%207V3M21%2015H17C15.8954%2015%2015%2015.8954%2015%2017V21M21%209H17C15.8954%209%2015%208.10457%2015%207V3'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const minimize_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$Y
}, Symbol.toStringTag, { value: "Module" }));
var e$X = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='miuns-circle'%3e%3cpath%20id='icon'%20d='M8%2012H16M22%2012C22%2017.5228%2017.5228%2022%2012%2022C6.47715%2022%202%2017.5228%202%2012C2%206.47715%206.47715%202%2012%202C17.5228%202%2022%206.47715%2022%2012Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const minusCircle_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$X
}, Symbol.toStringTag, { value: "Module" }));
var e$W = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='minus-md'%3e%3cpath%20id='icon'%20d='M5%2012H19'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const minusMd_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$W
}, Symbol.toStringTag, { value: "Module" }));
var e$V = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='minus-sm'%3e%3cpath%20id='icon'%20d='M6%2012H18'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const minusSm_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$V
}, Symbol.toStringTag, { value: "Module" }));
var e$U = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='minus-square'%3e%3cpath%20id='icon'%20d='M8%2012H16M5%2022H19C20.6569%2022%2022%2020.6569%2022%2019V5C22%203.34315%2020.6569%202%2019%202H5C3.34315%202%202%203.34315%202%205V19C2%2020.6569%203.34315%2022%205%2022Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const minusSquare_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$U
}, Symbol.toStringTag, { value: "Module" }));
var e$T = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='mobile'%3e%3cpath%20id='icon'%20d='M10%2017C9.44772%2017%209%2017.4477%209%2018C9%2018.5523%209.44772%2019%2010%2019V17ZM14%2019C14.5523%2019%2015%2018.5523%2015%2018C15%2017.4477%2014.5523%2017%2014%2017V19ZM12.01%207C12.5623%207%2013.01%206.55228%2013.01%206C13.01%205.44772%2012.5623%205%2012.01%205V7ZM12%205C11.4477%205%2011%205.44772%2011%206C11%206.55228%2011.4477%207%2012%207V5ZM7%203H17V1H7V3ZM18%204V20H20V4H18ZM17%2021H7V23H17V21ZM6%2020V4H4V20H6ZM7%2021C6.44772%2021%206%2020.5523%206%2020H4C4%2021.6569%205.34315%2023%207%2023V21ZM18%2020C18%2020.5523%2017.5523%2021%2017%2021V23C18.6569%2023%2020%2021.6569%2020%2020H18ZM17%203C17.5523%203%2018%203.44772%2018%204H20C20%202.34315%2018.6569%201%2017%201V3ZM7%201C5.34315%201%204%202.34315%204%204H6C6%203.44772%206.44772%203%207%203V1ZM10%2019H14V17H10V19ZM12.01%205H12V7H12.01V5Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const mobile_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$T
}, Symbol.toStringTag, { value: "Module" }));
var e$S = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='monitor'%3e%3cpath%20id='icon'%20d='M22%2015H21H22ZM20%2017V16V17ZM22%205H23H22ZM2%205H1H2ZM4%2017V18V17ZM9%2020C8.44772%2020%208%2020.4477%208%2021C8%2021.5523%208.44772%2022%209%2022L9%2020ZM15%2022C15.5523%2022%2016%2021.5523%2016%2021C16%2020.4477%2015.5523%2020%2015%2020V22ZM11%2021C11%2021.5523%2011.4477%2022%2012%2022C12.5523%2022%2013%2021.5523%2013%2021H11ZM13%2017C13%2016.4477%2012.5523%2016%2012%2016C11.4477%2016%2011%2016.4477%2011%2017H13ZM3%2015L3%205H1L1%2015H3ZM4%204L20%204V2L4%202V4ZM21%205V15H23V5H21ZM20%2016L4%2016V18L20%2018V16ZM21%2015C21%2015.5523%2020.5523%2016%2020%2016V18C21.6569%2018%2023%2016.6569%2023%2015H21ZM20%204C20.5523%204%2021%204.44772%2021%205H23C23%203.34315%2021.6569%202%2020%202V4ZM3%205C3%204.44772%203.44772%204%204%204V2C2.34315%202%201%203.34315%201%205H3ZM1%2015C1%2016.6569%202.34315%2018%204%2018V16C3.44772%2016%203%2015.5523%203%2015H1ZM9%2022L15%2022V20L9%2020L9%2022ZM13%2021V17H11V21H13Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const monitor_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$S
}, Symbol.toStringTag, { value: "Module" }));
var e$R = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='mouse'%3e%3cpath%20id='icon'%20d='M12%207V10M12%2022C8.13401%2022%205%2018.866%205%2015V9C5%205.13401%208.13401%202%2012%202C15.866%202%2019%205.13401%2019%209V15C19%2018.866%2015.866%2022%2012%2022Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const mouse_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$R
}, Symbol.toStringTag, { value: "Module" }));
var e$Q = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='notification-off'%3e%3cpath%20id='icon'%20d='M14.0003%2022C14.5526%2022%2015.0003%2021.5523%2015.0003%2021C15.0003%2020.4477%2014.5526%2020%2014.0003%2020V22ZM10.0003%2020C9.44801%2020%209.0003%2020.4477%209.0003%2021C9.0003%2021.5523%209.44801%2022%2010.0003%2022V20ZM17%2018C17.5523%2018%2018%2017.5523%2018%2017C18%2016.4477%2017.5523%2016%2017%2016V18ZM17.0516%2011.3161C17.2261%2011.84%2017.7924%2012.1233%2018.3164%2011.9487C18.8403%2011.7742%2019.1236%2011.2079%2018.949%2010.6839L17.0516%2011.3161ZM6.14517%206.69314C5.9757%207.21878%206.26443%207.78228%206.79007%207.95176C7.31571%208.12123%207.87921%207.8325%208.04868%207.30686L6.14517%206.69314ZM4.76309%2013.4995C5.15708%2013.1125%205.16273%2012.4794%204.77571%2012.0854C4.38869%2011.6914%203.75555%2011.6857%203.36155%2012.0727L4.76309%2013.4995ZM3.70711%202.2929C3.31658%201.90238%202.68342%201.90238%202.29289%202.2929C1.90237%202.68342%201.90237%203.31659%202.29289%203.70711L3.70711%202.2929ZM20.2929%2021.7071C20.6834%2022.0976%2021.3166%2022.0976%2021.7071%2021.7071C22.0976%2021.3166%2022.0976%2020.6834%2021.7071%2020.2929L20.2929%2021.7071ZM12.5%203C13.0523%203%2013.5%202.55228%2013.5%202C13.5%201.44772%2013.0523%201%2012.5%201V3ZM11.5813%201C11.029%201%2010.5813%201.44772%2010.5813%202C10.5813%202.55228%2011.029%203%2011.5813%203V1ZM14.0003%2020H10.0003V22H14.0003V20ZM5%2018H17V16H5V18ZM5%2016C4.4877%2016%204.14602%2015.9996%203.89922%2015.9859C3.77884%2015.9792%203.7067%2015.9705%203.66543%2015.9631C3.62223%2015.9553%203.64481%2015.9544%203.69721%2015.9806C3.76113%2016.0125%203.84631%2016.0734%203.917%2016.1716C3.98284%2016.263%204.00298%2016.3411%204.00744%2016.3612C4.01063%2016.3756%204.00602%2016.3615%204.00307%2016.2893C4.00017%2016.2182%204%2016.1311%204%2016H2C2%2016.2024%201.99428%2016.5215%202.05506%2016.7951C2.09077%2016.9557%202.15779%2017.1511%202.29393%2017.3402C2.43494%2017.536%202.61387%2017.675%202.80279%2017.7694C3.12949%2017.9328%203.50316%2017.967%203.78828%2017.9828C4.10398%2018.0004%204.5123%2018%205%2018V16ZM18.949%2010.6839C18.6895%209.90498%2018.4985%209.05602%2018.2569%208.11191C18.0237%207.20061%2017.7478%206.22373%2017.3285%205.3369C16.9053%204.44177%2016.3138%203.58928%2015.4208%202.96642C14.5191%202.33753%2013.3923%202%2012.0003%202V4C13.0561%204%2013.7659%204.25058%2014.2767%204.60683C14.7961%204.9691%2015.1928%205.49877%2015.5204%206.19175C15.852%206.89302%2016.0896%207.7102%2016.3194%208.60782C16.5407%209.47262%2016.7622%2010.4475%2017.0516%2011.3161L18.949%2010.6839ZM12.0003%202C10.2533%202%208.94234%202.53279%207.97423%203.46423C7.03973%204.36334%206.51344%205.55091%206.14517%206.69314L8.04868%207.30686C8.38126%206.27535%208.78151%205.46291%209.36089%204.90547C9.90669%204.38034%2010.697%204%2012.0003%204V2ZM3.36155%2012.0727C2.55141%2012.8685%202%2014.0346%202%2016H4C4%2014.4581%204.40958%2013.8468%204.76309%2013.4995L3.36155%2012.0727ZM2.29289%203.70711L20.2929%2021.7071L21.7071%2020.2929L3.70711%202.2929L2.29289%203.70711ZM12.5%201H11.5813V3H12.5V1Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const notificationOff_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$Q
}, Symbol.toStringTag, { value: "Module" }));
var e$P = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='notification-on'%3e%3cpath%20id='icon'%20d='M14.0003%2021H10.0003M3%205.5C3.5%204%204%203%205%202M21%205.5C20.5%204%2020%203%2019%202M12.5%202H11.5813M5%2017L18%2017.0003C20.9997%2017.0003%2021%2017%2021%2016C21%2012%2018.5%2012.5%2018.0003%2011C16.9026%207.70486%2016.8958%203%2012.0003%203C7.10428%203%207.09833%207.70502%206%2011C5.5%2012.5%203%2012%203%2016C3%2017%203%2017%205%2017Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const notificationOn_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$P
}, Symbol.toStringTag, { value: "Module" }));
var e$O = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='notification'%3e%3cpath%20id='icon'%20d='M14.0003%2021H10.0003M12.5%202H11.5813M5%2017L18%2017.0003C20.9997%2017.0003%2021%2017%2021%2016C21%2012%2018.5%2012.5%2018.0003%2011C16.9026%207.70486%2016.8958%203%2012.0003%203C7.10428%203%207.09833%207.70502%206%2011C5.5%2012.5%203%2012%203%2016C3%2017%203%2017%205%2017Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const notification_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$O
}, Symbol.toStringTag, { value: "Module" }));
var e$N = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='paper-clip'%3e%3cpath%20id='icon'%20d='M4%2011.5L10.7362%204.58961C12.8554%202.47013%2016.2914%202.47013%2018.4106%204.58961C20.5298%206.70909%2020.5298%2010.1455%2018.4106%2012.2649L10.7362%2019.9403C9.32341%2021.3532%207.03279%2021.3532%205.61998%2019.9403C4.20717%2018.5273%204.20717%2016.2364%205.61998%2014.8234L13.2943%207.14805C14.0007%206.44156%2015.1461%206.44156%2015.8525%207.14805C16.5589%207.85455%2016.5589%209%2015.8525%209.70649L10%2015.5'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'/%3e%3c/g%3e%3c/svg%3e";
const paperClip_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$N
}, Symbol.toStringTag, { value: "Module" }));
var e$M = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='phone'%3e%3cpath%20id='icon'%20d='M7.66%2016.6264C9.89067%2018.7965%2012.6008%2020.2098%2015.4902%2020.8762C16.8937%2021.1999%2018.0792%2020.8961%2019.0978%2019.879L20.4615%2018.5173C21.2147%2017.7652%2021.1434%2016.4746%2020.4615%2015.7937L19.7797%2015.1128C18.4159%2013.751%2017.734%2014.4319%2016.3703%2015.7937C14.3247%2017.8364%206.14219%209.66569%208.18781%207.62303C9.55155%206.26125%2010.2334%205.58036%208.86969%204.21859L8.18781%203.5377C7.50593%202.85681%206.2135%202.78561%205.46032%203.5377L4.09657%204.89948C3.05418%205.94036%202.79389%207.12434%203.1514%208.55244C3.89256%2011.5131%205.39409%2014.3064%207.66%2016.6264Z'%20stroke='black'%20stroke-width='2'/%3e%3c/g%3e%3c/svg%3e";
const phone_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$M
}, Symbol.toStringTag, { value: "Module" }));
var e$L = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='placeholder'%3e%3cpath%20id='icon'%20d='M1%203C1%201.89543%201.89543%201%203%201H21C22.1046%201%2023%201.89543%2023%203V21C23%2022.1046%2022.1046%2023%2021%2023H3C1.89543%2023%201%2022.1046%201%2021V3Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const placeholder_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$L
}, Symbol.toStringTag, { value: "Module" }));
var e$K = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='plus-circle'%3e%3cpath%20id='icon'%20d='M8%2012H12M12%2012H16M12%2012V16M12%2012V8M22%2012C22%2017.5228%2017.5228%2022%2012%2022C6.47715%2022%202%2017.5228%202%2012C2%206.47715%206.47715%202%2012%202C17.5228%202%2022%206.47715%2022%2012Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const plusCircle_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$K
}, Symbol.toStringTag, { value: "Module" }));
var e$J = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='plus-md'%3e%3cpath%20id='icon'%20d='M5%2012H19M12%2019L12%205'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const plusMd_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$J
}, Symbol.toStringTag, { value: "Module" }));
var e$I = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='plus-sm'%3e%3cpath%20id='icon'%20d='M6%2012H18M12%2018L12%206'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const plusSm_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$I
}, Symbol.toStringTag, { value: "Module" }));
var e$H = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='plus-square'%3e%3cpath%20id='icon'%20d='M8%2012H12M12%2012H16M12%2012V16M12%2012V8M5%2022H19C20.6569%2022%2022%2020.6569%2022%2019V5C22%203.34315%2020.6569%202%2019%202H5C3.34315%202%202%203.34315%202%205V19C2%2020.6569%203.34315%2022%205%2022Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const plusSquare_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$H
}, Symbol.toStringTag, { value: "Module" }));
var e$G = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='receipt'%3e%3cpath%20id='icon'%20d='M9%207L15%207M9%2011L15%2011M9%2015H13M20%2022V4C20%202.89543%2019.1046%202%2018%202H6C4.89543%202%204%202.89543%204%204V22L7%2019.5L9.5%2022L12%2019.5L14.5%2022L17%2019.5L20%2022Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const receipt_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$G
}, Symbol.toStringTag, { value: "Module" }));
var e$F = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='refresh'%3e%3cpath%20id='icon'%20d='M5.07313%207.66023L4.20711%207.16023H4.20711L5.07313%207.66023ZM15.5013%205.59805C15.9796%205.87419%2016.5912%205.71032%2016.8674%205.23202C17.1435%204.75373%2016.9796%204.14214%2016.5013%203.866L15.5013%205.59805ZM17.9673%202.74118C17.8243%202.20771%2017.276%201.89113%2016.7425%202.03407C16.2091%202.17702%2015.8925%202.72535%2016.0354%203.25882L17.9673%202.74118ZM17.7334%205.73205L17.9922%206.69798C18.2484%206.62933%2018.4668%206.46174%2018.5994%206.23205C18.732%206.00237%2018.768%205.72941%2018.6993%205.47323L17.7334%205.73205ZM14.7425%205.49818C14.2091%205.64112%2013.8925%206.18945%2014.0354%206.72292C14.1784%207.25639%2014.7267%207.57297%2015.2602%207.43003L14.7425%205.49818ZM18.6603%2016.3398L19.5263%2016.8398L18.6603%2016.3398ZM8.23206%2018.4019C7.75377%2018.1258%207.14218%2018.2897%206.86604%2018.768C6.58989%2019.2463%206.75377%2019.8579%207.23206%2020.134L8.23206%2018.4019ZM5.76613%2021.2588C5.90907%2021.7923%206.45741%2022.1089%206.99087%2021.9659C7.52434%2021.823%207.84092%2021.2746%207.69798%2020.7412L5.76613%2021.2588ZM6.00001%2018.2679L5.74119%2017.302C5.48501%2017.3707%205.26659%2017.5383%205.13398%2017.7679C5.00137%2017.9976%204.96544%2018.2706%205.03408%2018.5268L6.00001%2018.2679ZM8.99088%2018.5018C9.52434%2018.3589%209.84092%2017.8105%209.69798%2017.2771C9.55504%2016.7436%209.0067%2016.427%208.47324%2016.57L8.99088%2018.5018ZM20.3386%209.70774C20.1772%209.17957%2019.6182%208.88225%2019.09%209.04366C18.5619%209.20507%2018.2645%209.76409%2018.426%2010.2923L20.3386%209.70774ZM3.39477%2014.2923C3.55618%2014.8204%204.1152%2015.1178%204.64337%2014.9563C5.17154%2014.7949%205.46886%2014.2359%205.30745%2013.7077L3.39477%2014.2923ZM5.93916%208.16023C7.87215%204.81218%2012.1533%203.66505%2015.5013%205.59805L16.5013%203.866C12.1967%201.38072%206.69239%202.85559%204.20711%207.16023L5.93916%208.16023ZM16.0354%203.25882L16.7675%205.99087L18.6993%205.47323L17.9673%202.74118L16.0354%203.25882ZM17.4746%204.76613L14.7425%205.49818L15.2602%207.43003L17.9922%206.69798L17.4746%204.76613ZM17.7942%2015.8398C15.8612%2019.1878%2011.5801%2020.3349%208.23206%2018.4019L7.23206%2020.134C11.5367%2022.6193%2017.041%2021.1444%2019.5263%2016.8398L17.7942%2015.8398ZM7.69798%2020.7412L6.96593%2018.0091L5.03408%2018.5268L5.76613%2021.2588L7.69798%2020.7412ZM6.25882%2019.2339L8.99088%2018.5018L8.47324%2016.57L5.74119%2017.302L6.25882%2019.2339ZM18.426%2010.2923C18.974%2012.0857%2018.8048%2014.0894%2017.7942%2015.8398L19.5263%2016.8398C20.8256%2014.5894%2021.042%2012.0093%2020.3386%209.70774L18.426%2010.2923ZM5.30745%2013.7077C4.75937%2011.9143%204.92857%209.91062%205.93916%208.16023L4.20711%207.16023C2.90783%209.41065%202.69139%2011.9907%203.39477%2014.2923L5.30745%2013.7077Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const refresh_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$F
}, Symbol.toStringTag, { value: "Module" }));
var e$E = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='safe'%3e%3cpath%20id='icon'%20d='M17%209V12.5M6%2021H9M16%2021H19M12%2010.5C12%2011.8807%2010.8807%2013%209.5%2013C8.11929%2013%207%2011.8807%207%2010.5C7%209.11929%208.11929%208%209.5%208C10.8807%208%2012%209.11929%2012%2010.5ZM5%2018H19C20.1046%2018%2021%2017.1046%2021%2016V5C21%203.89543%2020.1046%203%2019%203H5C3.89543%203%203%203.89543%203%205V16C3%2017.1046%203.89543%2018%205%2018Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'/%3e%3c/g%3e%3c/svg%3e";
const safe_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$E
}, Symbol.toStringTag, { value: "Module" }));
var e$D = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='save'%3e%3cpath%20id='icon'%20d='M20.1345%207.42363L20.8459%206.72093V6.72093L20.1345%207.42363ZM15.6587%202.8919L14.9472%203.5946L15.6587%202.8919ZM7%206C6.44772%206%206%206.44772%206%207C6%207.55228%206.44772%208%207%208V6ZM11%208C11.5523%208%2012%207.55228%2012%207C12%206.44772%2011.5523%206%2011%206V8ZM7%2019.2H8H7ZM7%2016.8H6H7ZM17%2016.8H18H17ZM17%2019.2H16H17ZM15.3333%2015V14V15ZM8.66667%2015V16V15ZM8.66667%2021V20V21ZM15.3333%2021V22V21ZM14.7778%2020C14.2255%2020%2013.7778%2020.4477%2013.7778%2021C13.7778%2021.5523%2014.2255%2022%2014.7778%2022V20ZM9.22222%2022C9.77451%2022%2010.2222%2021.5523%2010.2222%2021C10.2222%2020.4477%209.77451%2020%209.22222%2020V22ZM17.4444%2020H6.55556V22H17.4444V20ZM4%2017.4V5.6H2V17.4H4ZM6.55556%2020C5.15584%2020%204%2018.8477%204%2017.4H2C2%2019.9288%204.02792%2022%206.55556%2022V20ZM20%2017.4C20%2018.8477%2018.8442%2020%2017.4444%2020V22C19.9721%2022%2022%2019.9288%2022%2017.4H20ZM6.55556%201C4.02792%201%202%203.07124%202%205.6H4C4%204.15231%205.15584%203%206.55556%203V1ZM6.55556%203H13.5242V1H6.55556V3ZM20%209.53174V17.4H22V9.53174H20ZM14.9472%203.5946L19.423%208.12634L20.8459%206.72093L16.3701%202.18919L14.9472%203.5946ZM22%209.53174C22%208.47948%2021.5854%207.4696%2020.8459%206.72093L19.423%208.12634C19.7927%208.50067%2020%209.00561%2020%209.53174H22ZM13.5242%203C14.0589%203%2014.5714%203.21414%2014.9472%203.5946L16.3701%202.18919C15.6186%201.42828%2014.5937%201%2013.5242%201V3ZM7%208H11V6H7V8ZM8%2019.2L8%2016.8H6L6%2019.2H8ZM16%2016.8V19.2H18V16.8H16ZM15.3333%2016C15.6304%2016%2016%2016.2843%2016%2016.8H18C18%2015.3275%2016.8772%2014%2015.3333%2014V16ZM8%2016.8C8%2016.2843%208.36955%2016%208.66667%2016V14C7.12283%2014%206%2015.3275%206%2016.8H8ZM8.66667%2020C8.36955%2020%208%2019.7157%208%2019.2H6C6%2020.6725%207.12283%2022%208.66667%2022V20ZM15.3333%2022C16.8772%2022%2018%2020.6725%2018%2019.2H16C16%2019.7157%2015.6304%2020%2015.3333%2020V22ZM15.3333%2020H14.7778V22H15.3333V20ZM9.22222%2020H8.66667V22H9.22222V20ZM15.3333%2014L8.66667%2014V16L15.3333%2016V14Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const save_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$D
}, Symbol.toStringTag, { value: "Module" }));
var e$C = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='search-md'%3e%3cpath%20id='icon'%20d='M20.1907%2021.6187C20.5803%2022.0101%2021.2135%2022.0116%2021.6049%2021.622C21.9964%2021.2324%2021.9979%2020.5992%2021.6083%2020.2078L20.1907%2021.6187ZM18.7088%2017.2946C18.3192%2016.9031%2017.686%2016.9016%2017.2946%2017.2912C16.9031%2017.6808%2016.9016%2018.314%2017.2912%2018.7054L18.7088%2017.2946ZM16%2010C16%2013.3137%2013.3137%2016%2010%2016V18C14.4183%2018%2018%2014.4183%2018%2010H16ZM10%2016C6.68629%2016%204%2013.3137%204%2010H2C2%2014.4183%205.58172%2018%2010%2018V16ZM4%2010C4%206.68629%206.68629%204%2010%204V2C5.58172%202%202%205.58172%202%2010H4ZM10%204C13.3137%204%2016%206.68629%2016%2010H18C18%205.58172%2014.4183%202%2010%202V4ZM21.6083%2020.2078L18.7088%2017.2946L17.2912%2018.7054L20.1907%2021.6187L21.6083%2020.2078Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const searchMd_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$C
}, Symbol.toStringTag, { value: "Module" }));
var e$B = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='search-xl'%3e%3cpath%20id='icon'%20d='M20.294%2021.7082C20.6852%2022.0981%2021.3183%2022.0971%2021.7082%2021.706C22.0981%2021.3148%2022.0971%2020.6817%2021.706%2020.2918L20.294%2021.7082ZM17.3628%2015.9624C16.9717%2015.5725%2016.3385%2015.5735%2015.9486%2015.9646C15.5587%2016.3557%2015.5597%2016.9889%2015.9509%2017.3788L17.3628%2015.9624ZM18%2011C18%2014.866%2014.866%2018%2011%2018V20C15.9706%2020%2020%2015.9706%2020%2011H18ZM11%2018C7.13401%2018%204%2014.866%204%2011H2C2%2015.9706%206.02944%2020%2011%2020V18ZM4%2011C4%207.13401%207.13401%204%2011%204V2C6.02944%202%202%206.02944%202%2011H4ZM11%204C14.866%204%2018%207.13401%2018%2011H20C20%206.02944%2015.9706%202%2011%202V4ZM21.706%2020.2918L17.3628%2015.9624L15.9509%2017.3788L20.294%2021.7082L21.706%2020.2918Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const searchXl_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$B
}, Symbol.toStringTag, { value: "Module" }));
var e$A = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='send-01'%3e%3cpath%20id='icon'%20d='M5%2012L3%2020.1177L21%2012L3%204L5%2012ZM5%2012H11'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const send01_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$A
}, Symbol.toStringTag, { value: "Module" }));
var e$z = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='send-02'%3e%3cpath%20id='icon'%20d='M21%2012L3%204L5%2012M21%2012L3%2020.1177L5%2012M21%2012H5'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const send02_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$z
}, Symbol.toStringTag, { value: "Module" }));
var e$y = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='settings-01'%3e%3cpath%20id='icon'%20d='M4.4%2010.9756L3.54002%2011.4859L3.55633%2011.5134L3.57436%2011.5398L4.4%2010.9756ZM3.3%209.12195L2.4371%209.62736L2.44002%209.63228L3.3%209.12195ZM3.3%207.07317L4.12564%207.63736L4.14529%207.60862L4.16288%207.57857L3.3%207.07317ZM9.1%204.92683L8.24002%204.4165L8.20894%204.46888L8.18444%204.52464L9.1%204.92683ZM10.2%203.07317L11.06%203.58351L11.0629%203.57857L10.2%203.07317ZM13.8%203.07317L12.8844%203.47536L12.9089%203.53112L12.94%203.5835L13.8%203.07317ZM14.9%204.92683L15.7629%204.42142L15.76%204.4165L14.9%204.92683ZM20.7%207.07317L19.7844%207.47536L19.8078%207.5285L19.8371%207.57857L20.7%207.07317ZM20.7%209.12195L19.8744%208.55776L19.8563%208.58414L19.84%208.61162L20.7%209.12195ZM19.6%2010.9756L18.74%2010.4653L18.7371%2010.4702L19.6%2010.9756ZM19.6%2013.0244L20.46%2012.5141L20.4437%2012.4866L20.4256%2012.4602L19.6%2013.0244ZM20.7%2014.878L21.5629%2014.3726L21.56%2014.3677L20.7%2014.878ZM20.7%2016.9268L19.8744%2016.3626L19.8547%2016.3914L19.8371%2016.4214L20.7%2016.9268ZM14.9%2019.0732L15.76%2019.5835L15.7911%2019.5311L15.8156%2019.4754L14.9%2019.0732ZM13.8%2020.9268L12.94%2020.4165L12.9371%2020.4214L13.8%2020.9268ZM10.2%2020.9268L11.1156%2020.5246L11.0911%2020.4689L11.06%2020.4165L10.2%2020.9268ZM9.1%2019.0732L8.2371%2019.5786L8.24002%2019.5835L9.1%2019.0732ZM3.3%2016.9268L4.21556%2016.5246L4.19221%2016.4715L4.16288%2016.4214L3.3%2016.9268ZM3.3%2014.878L4.12564%2015.4422L4.14367%2015.4159L4.15998%2015.3884L3.3%2014.878ZM4.4%2013.0244L5.25999%2013.5347L5.26288%2013.5298L4.4%2013.0244ZM14%2012C14%2013.1046%2013.1046%2014%2012%2014V16C14.2091%2016%2016%2014.2091%2016%2012H14ZM12%2014C10.8954%2014%2010%2013.1046%2010%2012H8C8%2014.2091%209.79086%2016%2012%2016V14ZM10%2012C10%2010.8954%2010.8954%2010%2012%2010V8C9.79086%208%208%209.79086%208%2012H10ZM12%2010C13.1046%2010%2014%2010.8954%2014%2012H16C16%209.79086%2014.2091%208%2012%208V10ZM5.25998%2010.4653L4.15998%208.61162L2.44002%209.63228L3.54002%2011.4859L5.25998%2010.4653ZM4.16288%208.61655C3.92984%208.21867%203.97399%207.8593%204.12564%207.63736L2.47436%206.50898C1.82601%207.45777%201.87016%208.65938%202.43712%209.62735L4.16288%208.61655ZM4.16288%207.57857C4.39059%207.18981%204.76893%207%205.1%207V5C4.03107%205%203.00941%205.59067%202.43712%206.56777L4.16288%207.57857ZM5.1%207H7.3V5H5.1V7ZM7.3%207C8.41608%207%209.52588%206.44373%2010.0156%205.32902L8.18444%204.52464C8.07412%204.77578%207.78392%205%207.3%205V7ZM9.95998%205.43716L11.06%203.5835L9.34002%202.56284L8.24002%204.4165L9.95998%205.43716ZM11.0629%203.57857C11.2906%203.18981%2011.6689%203%2012%203V1C10.9311%201%209.90942%201.59067%209.33712%202.56777L11.0629%203.57857ZM12%203C12.4839%203%2012.7741%203.22422%2012.8844%203.47536L14.7156%202.67098C14.2259%201.55627%2013.1161%201%2012%201V3ZM12.94%203.5835L14.04%205.43716L15.76%204.4165L14.66%202.56284L12.94%203.5835ZM14.0371%205.43223C14.6094%206.40933%2015.6311%207%2016.7%207V5C16.3689%205%2015.9906%204.81019%2015.7629%204.42143L14.0371%205.43223ZM16.7%207H18.9V5H16.7V7ZM18.9%207C19.3839%207%2019.6741%207.22422%2019.7844%207.47536L21.6156%206.67098C21.1259%205.55627%2020.0161%205%2018.9%205V7ZM19.8371%207.57857C20.0702%207.97646%2020.026%208.33582%2019.8744%208.55776L21.5256%209.68614C22.174%208.73735%2022.1298%207.53574%2021.5629%206.56777L19.8371%207.57857ZM19.84%208.61162L18.74%2010.4653L20.46%2011.4859L21.56%209.63228L19.84%208.61162ZM18.7371%2010.4702C18.1702%2011.4382%2018.126%2012.6398%2018.7744%2013.5886L20.4256%2012.4602C20.274%2012.2383%2020.2298%2011.8789%2020.4629%2011.481L18.7371%2010.4702ZM18.74%2013.5347L19.84%2015.3884L21.56%2014.3677L20.46%2012.5141L18.74%2013.5347ZM19.8371%2015.3835C20.0702%2015.7813%2020.026%2016.1407%2019.8744%2016.3626L21.5256%2017.491C22.174%2016.5422%2022.1298%2015.3406%2021.5629%2014.3726L19.8371%2015.3835ZM19.8371%2016.4214C19.6094%2016.8102%2019.2311%2017%2018.9%2017V19C19.9689%2019%2020.9906%2018.4093%2021.5629%2017.4322L19.8371%2016.4214ZM18.9%2017H16.7V19H18.9V17ZM16.7%2017C15.5839%2017%2014.4741%2017.5563%2013.9844%2018.671L15.8156%2019.4754C15.9259%2019.2242%2016.2161%2019%2016.7%2019V17ZM14.04%2018.5628L12.94%2020.4165L14.66%2021.4372L15.76%2019.5835L14.04%2018.5628ZM12.9371%2020.4214C12.7094%2020.8102%2012.3311%2021%2012%2021V23C13.0689%2023%2014.0906%2022.4093%2014.6629%2021.4322L12.9371%2020.4214ZM12%2021C11.5161%2021%2011.2259%2020.7758%2011.1156%2020.5246L9.28444%2021.329C9.77412%2022.4437%2010.8839%2023%2012%2023V21ZM11.06%2020.4165L9.95998%2018.5628L8.24002%2019.5835L9.34002%2021.4372L11.06%2020.4165ZM9.96288%2018.5678C9.39058%2017.5907%208.36893%2017%207.3%2017V19C7.63107%2019%208.00941%2019.1898%208.23712%2019.5786L9.96288%2018.5678ZM7.3%2017H5.1V19H7.3V17ZM5.1%2017C4.61608%2017%204.32588%2016.7758%204.21556%2016.5246L2.38444%2017.329C2.87412%2018.4437%203.98392%2019%205.1%2019V17ZM4.16288%2016.4214C3.92984%2016.0235%203.97399%2015.6642%204.12564%2015.4422L2.47436%2014.3139C1.82601%2015.2627%201.87016%2016.4643%202.43712%2017.4322L4.16288%2016.4214ZM4.15998%2015.3884L5.25998%2013.5347L3.54002%2012.5141L2.44002%2014.3677L4.15998%2015.3884ZM5.26288%2013.5298C5.82984%2012.5618%205.87399%2011.3602%205.22564%2010.4114L3.57436%2011.5398C3.72601%2011.7617%203.77016%2012.1211%203.53712%2012.519L5.26288%2013.5298Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const settings01_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$y
}, Symbol.toStringTag, { value: "Module" }));
var e$x = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='settings-02'%3e%3cpath%20id='icon'%20d='M4%206C3.44772%206%203%206.44772%203%207C3%207.55228%203.44772%208%204%208L4%206ZM13%208C13.5523%208%2014%207.55229%2014%207C14%206.44772%2013.5523%206%2013%206V8ZM20%2018C20.5523%2018%2021%2017.5523%2021%2017C21%2016.4477%2020.5523%2016%2020%2016V18ZM10%2016C9.44772%2016%209%2016.4477%209%2017C9%2017.5523%209.44772%2018%2010%2018V16ZM8%2014V13V14ZM10%2016H11H10ZM6%2014V15V14ZM6%2020L6%2021H6V20ZM8%2020V19V20ZM10%2018H9H10ZM4%208L13%208V6L4%206L4%208ZM20%2016H10V18H20V16ZM16%205H18V3H16V5ZM19%206V8H21V6H19ZM18%209H16V11H18V9ZM15%208V6H13V8H15ZM16%209C15.4477%209%2015%208.55228%2015%208H13C13%209.65685%2014.3431%2011%2016%2011V9ZM19%208C19%208.55228%2018.5523%209%2018%209V11C19.6569%2011%2021%209.65685%2021%208H19ZM18%205C18.5523%205%2019%205.44772%2019%206H21C21%204.34315%2019.6569%203%2018%203V5ZM16%203C14.3431%203%2013%204.34315%2013%206H15C15%205.44772%2015.4477%205%2016%205V3ZM8%2019H6V21H8V19ZM5%2018L5%2016H3L3%2018H5ZM6%2015H8V13H6V15ZM9%2016L9%2018H11L11%2016H9ZM8%2015C8.55229%2015%209%2015.4477%209%2016H11C11%2014.3431%209.65685%2013%208%2013V15ZM5%2016C5%2015.4477%205.44772%2015%206%2015V13C4.34315%2013%203%2014.3431%203%2016H5ZM6%2019C5.44772%2019%205%2018.5523%205%2018H3C3%2019.6569%204.34315%2021%206%2021L6%2019ZM8%2021C9.65685%2021%2011%2019.6569%2011%2018H9C9%2018.5523%208.55228%2019%208%2019V21Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const settings02_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$x
}, Symbol.toStringTag, { value: "Module" }));
var e$w = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='settings-03'%3e%3cpath%20id='icon'%20d='M3%204C2.44772%204%202%204.44772%202%205C2%205.55228%202.44772%206%203%206V4ZM21%2013C21.5523%2013%2022%2012.5523%2022%2012C22%2011.4477%2021.5523%2011%2021%2011V13ZM3%2018C2.44772%2018%202%2018.4477%202%2019C2%2019.5523%202.44772%2020%203%2020V18ZM3%206H15V4H3V6ZM9%2013L21%2013V11L9%2011V13ZM3%2020H15V18H3V20ZM17%204H19V2H17V4ZM19%206H17V8H19V6ZM17%206C16.4477%206%2016%205.55228%2016%205H14C14%206.65685%2015.3431%208%2017%208V6ZM20%205C20%205.55228%2019.5523%206%2019%206V8C20.6569%208%2022%206.65685%2022%205H20ZM19%204C19.5523%204%2020%204.44772%2020%205H22C22%203.34315%2020.6569%202%2019%202V4ZM17%202C15.3431%202%2014%203.34315%2014%205H16C16%204.44772%2016.4477%204%2017%204V2ZM5%2011H7V9H5V11ZM7%2013H5V15H7V13ZM5%2013C4.44772%2013%204%2012.5523%204%2012H2C2%2013.6569%203.34315%2015%205%2015V13ZM8%2012C8%2012.5523%207.55228%2013%207%2013V15C8.65685%2015%2010%2013.6569%2010%2012H8ZM7%2011C7.55228%2011%208%2011.4477%208%2012H10C10%2010.3431%208.65685%209%207%209V11ZM5%209C3.34315%209%202%2010.3431%202%2012H4C4%2011.4477%204.44772%2011%205%2011V9ZM17%2018H19V16H17V18ZM19%2020H17V22H19V20ZM17%2020C16.4477%2020%2016%2019.5523%2016%2019H14C14%2020.6569%2015.3431%2022%2017%2022V20ZM20%2019C20%2019.5523%2019.5523%2020%2019%2020V22C20.6569%2022%2022%2020.6569%2022%2019H20ZM19%2018C19.5523%2018%2020%2018.4477%2020%2019H22C22%2017.3431%2020.6569%2016%2019%2016V18ZM17%2016C15.3431%2016%2014%2017.3431%2014%2019H16C16%2018.4477%2016.4477%2018%2017%2018V16Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const settings03_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$w
}, Symbol.toStringTag, { value: "Module" }));
var e$v = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='share-01'%3e%3cpath%20id='icon'%20d='M7%2012C7.55228%2012%208%2011.5522%208%2011C8%2010.4477%207.55228%209.99996%207%209.99996V12ZM17%209.99996C16.4477%209.99996%2016%2010.4477%2016%2011C16%2011.5522%2016.4477%2012%2017%2012V9.99996ZM11%2015C11%2015.5523%2011.4477%2016%2012%2016C12.5523%2016%2013%2015.5523%2013%2015H11ZM12%203L12.7071%202.29289C12.3166%201.90237%2011.6834%201.90237%2011.2929%202.29289L12%203ZM7.29289%206.29289C6.90237%206.68342%206.90237%207.31658%207.29289%207.70711C7.68342%208.09763%208.31658%208.09763%208.70711%207.70711L7.29289%206.29289ZM15.2929%207.70711C15.6834%208.09763%2016.3166%208.09763%2016.7071%207.70711C17.0976%207.31658%2017.0976%206.68342%2016.7071%206.29289L15.2929%207.70711ZM20%2014V18H22V14H20ZM18%2020H6V22H18V20ZM4%2018V14H2V18H4ZM6%2020C4.89543%2020%204%2019.1045%204%2018H2C2%2020.2091%203.79086%2022%206%2022V20ZM20%2018C20%2019.1045%2019.1046%2020%2018%2020V22C20.2091%2022%2022%2020.2091%2022%2018H20ZM18%2012C19.1046%2012%2020%2012.8954%2020%2014H22C22%2011.7908%2020.2091%209.99996%2018%209.99996V12ZM6%209.99996C3.79086%209.99996%202%2011.7908%202%2014H4C4%2012.8954%204.89543%2012%206%2012V9.99996ZM6%2012H7V9.99996H6V12ZM17%2012H18V9.99996H17V12ZM13%2015V3H11V15H13ZM8.70711%207.70711L12.7071%203.70711L11.2929%202.29289L7.29289%206.29289L8.70711%207.70711ZM11.2929%203.70711L15.2929%207.70711L16.7071%206.29289L12.7071%202.29289L11.2929%203.70711Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const share01_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$v
}, Symbol.toStringTag, { value: "Module" }));
var e$u = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='share-02'%20clip-path='url(%23clip0_1628_4415)'%3e%3cpath%20id='icon'%20d='M7%2012C7.55228%2012%208%2011.5522%208%2011C8%2010.4477%207.55228%209.99996%207%209.99996V12ZM17%209.99996C16.4477%209.99996%2016%2010.4477%2016%2011C16%2011.5522%2016.4477%2012%2017%2012V9.99996ZM11%2013C11%2013.5522%2011.4477%2014%2012%2014C12.5523%2014%2013%2013.5522%2013%2013H11ZM12%203L12.7071%202.29289C12.3166%201.90237%2011.6834%201.90237%2011.2929%202.29289L12%203ZM7.29289%206.29289C6.90237%206.68342%206.90237%207.31658%207.29289%207.70711C7.68342%208.09763%208.31658%208.09763%208.70711%207.70711L7.29289%206.29289ZM15.2929%207.70711C15.6834%208.09763%2016.3166%208.09763%2016.7071%207.70711C17.0976%207.31658%2017.0976%206.68342%2016.7071%206.29289L15.2929%207.70711ZM25%2028C25.5523%2028%2026%2027.5523%2026%2027C26%2026.4477%2025.5523%2026%2025%2026V28ZM19%2026C18.4477%2026%2018%2026.4477%2018%2027C18%2027.5523%2018.4477%2028%2019%2028V26ZM25%2026C25.5523%2026%2026%2025.5523%2026%2025C26%2024.4477%2025.5523%2024%2025%2024V26ZM19%2024C18.4477%2024%2018%2024.4477%2018%2025C18%2025.5523%2018.4477%2026%2019%2026V24ZM17%2018C17.5523%2018%2018%2017.5523%2018%2017C18%2016.4477%2017.5523%2016%2017%2016V18ZM7%2016C6.44772%2016%206%2016.4477%206%2017C6%2017.5523%206.44772%2018%207%2018V16ZM20%2014V18H22V14H20ZM18%2020H6V22H18V20ZM4%2018V14H2V18H4ZM6%2020C4.89543%2020%204%2019.1045%204%2018H2C2%2020.2091%203.79086%2022%206%2022V20ZM20%2018C20%2019.1045%2019.1046%2020%2018%2020V22C20.2091%2022%2022%2020.2091%2022%2018H20ZM18%2012C19.1046%2012%2020%2012.8954%2020%2014H22C22%2011.7908%2020.2091%209.99996%2018%209.99996V12ZM6%209.99996C3.79086%209.99996%202%2011.7908%202%2014H4C4%2012.8954%204.89543%2012%206%2012V9.99996ZM6%2012H7V9.99996H6V12ZM17%2012H18V9.99996H17V12ZM13%2013V3H11V13H13ZM8.70711%207.70711L12.7071%203.70711L11.2929%202.29289L7.29289%206.29289L8.70711%207.70711ZM11.2929%203.70711L15.2929%207.70711L16.7071%206.29289L12.7071%202.29289L11.2929%203.70711ZM25%2026H19V28H25V26ZM25%2024H19V26H25V24ZM17%2016H7V18H17V16Z'%20fill='black'/%3e%3c/g%3e%3cdefs%3e%3cclipPath%20id='clip0_1628_4415'%3e%3crect%20width='24'%20height='24'%20fill='white'/%3e%3c/clipPath%3e%3c/defs%3e%3c/svg%3e";
const share02_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$u
}, Symbol.toStringTag, { value: "Module" }));
var e$t = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='bookmark'%3e%3cpath%20id='icon'%20d='M16%203.00002L8.00001%203.00002C6.00001%203.00002%205%204.00002%205%205.56509L5%2021L12%2017L19%2021L19%206.00003C19%204.00003%2018%203.00002%2016%203.00002Z'%20fill='black'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const bookmark_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$t
}, Symbol.toStringTag, { value: "Module" }));
var e$s = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='cloud'%3e%3cpath%20id='icon'%20d='M7%2019C4.23858%2019%202%2016.7614%202%2014C2%2011.5567%203.75252%209.5227%206.0691%209.0865C6.50906%206.20635%208.99687%204%2012%204C15.0031%204%2017.4909%206.20635%2017.9309%209.0865C20.2475%209.5227%2022%2011.5567%2022%2014C22%2016.7614%2019.7614%2019%2017%2019C12.3698%2019%2011.6302%2019%207%2019Z'%20fill='%23091219'%20stroke='black'%20stroke-width='2'/%3e%3c/g%3e%3c/svg%3e";
const cloud_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$s
}, Symbol.toStringTag, { value: "Module" }));
var e$r = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='heart'%3e%3cpath%20id='icon'%20d='M4.75%203.73688C2.11939%205.25566%201.21808%208.6194%202.73686%2011.25C4.16672%2013.7266%208.45548%2018.4091%2011.4616%2020.6177C11.7869%2020.8568%2012.2259%2020.8563%2012.5509%2020.6167C15.5473%2018.4076%2019.8466%2013.7262%2021.2763%2011.25C22.7951%208.6194%2021.8937%205.25566%2019.2631%203.73688C16.3567%202.05883%2014%203.50005%2012.0066%206.00003C10%203.50005%207.62877%202.07482%204.75%203.73688Z'%20fill='black'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const heart_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$r
}, Symbol.toStringTag, { value: "Module" }));
var e$q = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='location-pointer'%3e%3cpath%20id='icon'%20d='M3%2010L21%203L14%2021L11%2013L3%2010Z'%20fill='black'%20stroke='black'%20stroke-width='2'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const locationPointer_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$q
}, Symbol.toStringTag, { value: "Module" }));
var e$p = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='x-clear'%3e%3cpath%20id='icon'%20fill-rule='evenodd'%20clip-rule='evenodd'%20d='M20%2012C20%2016.4183%2016.4183%2020%2012%2020C7.58172%2020%204%2016.4183%204%2012C4%207.58172%207.58172%204%2012%204C16.4183%204%2020%207.58172%2020%2012ZM9.70711%208.29289C9.31658%207.90237%208.68342%207.90237%208.29289%208.29289C7.90237%208.68342%207.90237%209.31658%208.29289%209.70711L10.5858%2012L8.29289%2014.2929C7.90237%2014.6834%207.90237%2015.3166%208.29289%2015.7071C8.68342%2016.0976%209.31658%2016.0976%209.70711%2015.7071L12%2013.4142L14.2929%2015.7071C14.6834%2016.0976%2015.3166%2016.0976%2015.7071%2015.7071C16.0976%2015.3166%2016.0976%2014.6834%2015.7071%2014.2929L13.4142%2012L15.7071%209.70711C16.0976%209.31658%2016.0976%208.68342%2015.7071%208.29289C15.3166%207.90237%2014.6834%207.90237%2014.2929%208.29289L12%2010.5858L9.70711%208.29289Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const xClear_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$p
}, Symbol.toStringTag, { value: "Module" }));
var e$o = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='square'%3e%3crect%20id='icon'%20x='2'%20y='2'%20width='20'%20height='20'%20rx='3'%20stroke='black'%20stroke-width='2'/%3e%3c/g%3e%3c/svg%3e";
const square_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$o
}, Symbol.toStringTag, { value: "Module" }));
var e$n = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='status-dot'%3e%3ccircle%20cx='12'%20cy='12'%20r='8'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const statusDot02_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$n
}, Symbol.toStringTag, { value: "Module" }));
var e$m = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='status-dot'%3e%3cpath%20id='icon'%20d='M16%2012C16%2014.2091%2014.2091%2016%2012%2016C9.79086%2016%208%2014.2091%208%2012C8%209.79086%209.79086%208%2012%208C14.2091%208%2016%209.79086%2016%2012Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const statusDot_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$m
}, Symbol.toStringTag, { value: "Module" }));
var e$l = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='tag'%3e%3cpath%20id='icon'%20d='M9.41223%2019.2722L8.76233%2020.0322H8.76233L9.41223%2019.2722ZM5.03421%2015.5284L5.68412%2014.7684H5.68412L5.03421%2015.5284ZM13.401%2019.1007L12.6506%2018.4397V18.4397L13.401%2019.1007ZM4.64494%2011.6132L3.89451%2010.9522H3.89451L4.64494%2011.6132ZM12.2297%204.00165L12.23%205.00165H12.2301L12.2297%204.00165ZM17.3481%204L17.3484%205L17.3481%204ZM19.2618%205.63649L18.272%205.77901V5.77901L19.2618%205.63649ZM19.9808%2010.6298L20.9706%2010.4873V10.4873L19.9808%2010.6298ZM19.5271%2012.1452L20.2775%2012.8062L19.5271%2012.1452ZM10.771%204.65768L11.5214%205.31862L11.5215%205.31862L10.771%204.65768ZM15.9835%208.96695C16.3485%208.55244%2016.3083%207.92055%2015.8938%207.55559C15.4793%207.19062%2014.8474%207.23079%2014.4825%207.6453L15.9835%208.96695ZM14.4761%207.65249C14.1112%208.067%2014.1513%208.69889%2014.5658%209.06385C14.9803%209.42882%2015.6122%209.38865%2015.9772%208.97414L14.4761%207.65249ZM10.0621%2018.5122L5.68412%2014.7684L4.38431%2016.2885L8.76233%2020.0322L10.0621%2018.5122ZM12.6506%2018.4397C12.0516%2019.1198%2010.8956%2019.2249%2010.0621%2018.5122L8.76233%2020.0322C10.3468%2021.3872%2012.7625%2021.3386%2014.1514%2019.7616L12.6506%2018.4397ZM3.89451%2010.9522C2.49649%2012.5395%202.79293%2014.9276%204.38431%2016.2885L5.68412%2014.7684C4.85758%2014.0616%204.80546%2012.9439%205.39538%2012.2741L3.89451%2010.9522ZM12.2301%205.00165L17.3484%205L17.3478%203L12.2294%203.00165L12.2301%205.00165ZM18.272%205.77901L18.991%2010.7724L20.9706%2010.4873L20.2516%205.49397L18.272%205.77901ZM17.3484%205C17.8247%204.99985%2018.2093%205.34317%2018.272%205.77901L20.2516%205.49397C20.044%204.05176%2018.7966%202.99953%2017.3478%203L17.3484%205ZM20.2775%2012.8062C20.8366%2012.1713%2021.0913%2011.3253%2020.9706%2010.4873L18.991%2010.7724C19.0276%2011.0264%2018.9512%2011.286%2018.7766%2011.4843L20.2775%2012.8062ZM11.5215%205.31862C11.6967%205.11963%2011.9547%205.00174%2012.23%205.00165L12.2294%203.00165C11.3853%203.00192%2010.579%203.36267%2010.0206%203.99673L11.5215%205.31862ZM14.4825%207.6453L14.4761%207.65249L15.9772%208.97414L15.9835%208.96695L14.4825%207.6453ZM5.39538%2012.2741L11.5214%205.31862L10.0206%203.99673L3.89451%2010.9522L5.39538%2012.2741ZM18.7766%2011.4843L12.6506%2018.4397L14.1514%2019.7616L20.2775%2012.8062L18.7766%2011.4843Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const tag_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$l
}, Symbol.toStringTag, { value: "Module" }));
var e$k = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='thumbs-down'%3e%3cpath%20id='icon'%20d='M6%2013.3681C8.84286%2014.472%2010.3367%2017.813%2011%2020C11.455%2021.5%2012.5%2022%2013.4024%2022C15.4024%2022%2016.2324%2020.4716%2016%2019.5342C15%2015.5%2015.5%2015%2019.0769%2015C20.8522%2015%2021.8393%2013.2957%2021.9805%2011.8536C21.9823%2011.8358%2021.9832%2011.8268%2021.9858%2011.7165C21.9873%2011.6575%2021.9829%2011.4814%2021.9785%2011.4226C21.9704%2011.3126%2021.9623%2011.2582%2021.9461%2011.1494L20.9651%204.54382C20.74%203.08033%2019.4807%201.99999%2018%201.99999H7.5M6%2013.3681C5.39591%2013.1336%204.7309%2013%204%2013C2.89543%2013%202%2012.1046%202%2011V3.99999C2%202.89542%202.89543%201.99999%204%201.99999H7.5M6%2013.3681L7.5%201.99999'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const thumbsDown_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$k
}, Symbol.toStringTag, { value: "Module" }));
var e$j = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='thumbs-up'%3e%3cpath%20id='icon'%20d='M6%2010.6319C8.84286%209.528%2010.3367%206.18699%2011%204C11.455%202.5%2012.5%202%2013.4024%202C15.4024%202%2016.2324%203.52837%2016%204.46584C15%208.5%2015.5%209%2019.0769%209C20.8522%209.00001%2021.8393%2010.7043%2021.9805%2012.1464C21.9823%2012.1642%2021.9832%2012.1732%2021.9858%2012.2835C21.9873%2012.3425%2021.9829%2012.5186%2021.9785%2012.5774C21.9704%2012.6874%2021.9623%2012.7418%2021.9461%2012.8506L20.9651%2019.4562C20.74%2020.9197%2019.4807%2022%2018%2022H7.5M6%2010.6319C5.39591%2010.8664%204.7309%2011%204%2011C2.89543%2011%202%2011.8954%202%2013V20C2%2021.1046%202.89543%2022%204%2022H7.5M6%2010.6319L7.5%2022'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const thumbsUp_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$j
}, Symbol.toStringTag, { value: "Module" }));
var e$i = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='trash-full'%3e%3cpath%20id='icon'%20d='M16.5%206C16.5%205.38861%2016.4666%204.82592%2016.417%204.32763C16.3525%203.67945%2016.3202%203.35536%2016.0892%202.97058C15.9134%202.67767%2015.5379%202.33773%2015.229%202.19176C14.8233%202%2014.4261%202%2013.6319%202H10.3681C9.57385%202%209.17672%202%208.77095%202.19176C8.46208%202.33773%208.08663%202.67767%207.91079%202.97058C7.67979%203.35536%207.64753%203.67945%207.58303%204.32763C7.53344%204.82592%207.5%205.38861%207.5%206M10%2011V17M14%2011V17M3%206H5M21%206H5M19%206L18.2813%2017.4994C18.1822%2019.0841%2018.1327%2019.8764%2017.7926%2020.4774C17.4932%2021.0066%2017.0401%2021.4322%2016.4933%2021.6981C15.8722%2022%2015.0784%2022%2013.4906%2022H10.5094C8.92163%2022%208.12776%2022%207.50667%2021.6981C6.95989%2021.4322%206.50679%2021.0066%206.20738%2020.4774C5.86727%2019.8764%205.81775%2019.0841%205.71871%2017.4994L5%206'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const trashFull_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$i
}, Symbol.toStringTag, { value: "Module" }));
var e$h = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='trash-x'%3e%3cpath%20id='icon'%20d='M16.5%206C16.5%205.38861%2016.4666%204.82592%2016.417%204.32763C16.3525%203.67945%2016.3202%203.35536%2016.0892%202.97058C15.9134%202.67767%2015.5379%202.33773%2015.229%202.19176C14.8233%202%2014.4261%202%2013.6319%202H10.3681C9.57385%202%209.17672%202%208.77095%202.19176C8.46208%202.33773%208.08663%202.67767%207.91079%202.97058C7.67979%203.35536%207.64753%203.67945%207.58303%204.32763C7.53344%204.82592%207.5%205.38861%207.5%206M3%206H5M21%206H5M19%206L18.2813%2017.4994C18.1822%2019.0841%2018.1327%2019.8764%2017.7926%2020.4774C17.4932%2021.0066%2017.0401%2021.4322%2016.4933%2021.6981C15.8722%2022%2015.0784%2022%2013.4906%2022H10.5094C8.92163%2022%208.12776%2022%207.50667%2021.6981C6.95989%2021.4322%206.50679%2021.0066%206.20738%2020.4774C5.86727%2019.8764%205.81775%2019.0841%205.71871%2017.4994L5%206M15%2011L12%2014M12%2014L9%2017M12%2014L9%2011M12%2014L15%2017'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const trashX_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$h
}, Symbol.toStringTag, { value: "Module" }));
var e$g = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='trash'%3e%3cpath%20id='icon'%20d='M16.5%206C16.5%205.38861%2016.4666%204.82592%2016.417%204.32763C16.3525%203.67945%2016.3202%203.35536%2016.0892%202.97058C15.9134%202.67767%2015.5379%202.33773%2015.229%202.19176C14.8233%202%2014.4261%202%2013.6319%202H10.3681C9.57385%202%209.17672%202%208.77095%202.19176C8.46208%202.33773%208.08663%202.67767%207.91079%202.97058C7.67979%203.35536%207.64753%203.67945%207.58303%204.32763C7.53344%204.82592%207.5%205.38861%207.5%206M3%206H5M21%206H5M19%206L18.2813%2017.4994C18.1822%2019.0841%2018.1327%2019.8764%2017.7926%2020.4774C17.4932%2021.0066%2017.0401%2021.4322%2016.4933%2021.6981C15.8722%2022%2015.0784%2022%2013.4906%2022H10.5094C8.92163%2022%208.12776%2022%207.50667%2021.6981C6.95989%2021.4322%206.50679%2021.0066%206.20738%2020.4774C5.86727%2019.8764%205.81775%2019.0841%205.71871%2017.4994L5%206'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const trash_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$g
}, Symbol.toStringTag, { value: "Module" }));
var e$f = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='upload'%3e%3cpath%20id='icon'%20d='M22%2014C22%2013.4477%2021.5523%2013%2021%2013C20.4477%2013%2020%2013.4477%2020%2014H22ZM4%2014C4%2013.4477%203.55228%2013%203%2013C2.44772%2013%202%2013.4477%202%2014H4ZM11%2015C11%2015.5523%2011.4477%2016%2012%2016C12.5523%2016%2013%2015.5523%2013%2015H11ZM12%203L12.7071%202.29289C12.3166%201.90237%2011.6834%201.90237%2011.2929%202.29289L12%203ZM7.29289%206.29289C6.90237%206.68342%206.90237%207.31658%207.29289%207.70711C7.68342%208.09763%208.31658%208.09763%208.70711%207.70711L7.29289%206.29289ZM15.2929%207.70711C15.6834%208.09763%2016.3166%208.09763%2016.7071%207.70711C17.0976%207.31658%2017.0976%206.68342%2016.7071%206.29289L15.2929%207.70711ZM20%2014V18H22V14H20ZM18%2020H6V22H18V20ZM4%2018V14H2V18H4ZM6%2020C4.89543%2020%204%2019.1045%204%2018H2C2%2020.2091%203.79086%2022%206%2022V20ZM20%2018C20%2019.1045%2019.1046%2020%2018%2020V22C20.2091%2022%2022%2020.2091%2022%2018H20ZM13%2015V3H11V15H13ZM8.70711%207.70711L12.7071%203.70711L11.2929%202.29289L7.29289%206.29289L8.70711%207.70711ZM11.2929%203.70711L15.2929%207.70711L16.7071%206.29289L12.7071%202.29289L11.2929%203.70711Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const upload_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$f
}, Symbol.toStringTag, { value: "Module" }));
var e$e = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='user-01'%3e%3cpath%20id='icon'%20d='M3%2021C5.33579%2018.5226%208.50702%2017%2012%2017C15.493%2017%2018.6642%2018.5226%2021%2021M17%208C17%2010.7614%2014.7614%2013%2012%2013C9.23858%2013%207%2010.7614%207%208C7%205.23858%209.23858%203%2012%203C14.7614%203%2017%205.23858%2017%208Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const user01_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$e
}, Symbol.toStringTag, { value: "Module" }));
var e$d = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='user-02'%3e%3cpath%20id='icon'%20d='M2.08097%2020.6058C1.86327%2021.1134%202.09825%2021.7013%202.60581%2021.919C3.11338%2022.1367%203.70133%2021.9018%203.91903%2021.3942L2.08097%2020.6058ZM20.081%2021.3942C20.2987%2021.9018%2020.8866%2022.1367%2021.3942%2021.919C21.9018%2021.7013%2022.1367%2021.1134%2021.919%2020.6058L20.081%2021.3942ZM15%207C15%208.65685%2013.6569%2010%2012%2010V12C14.7614%2012%2017%209.76142%2017%207H15ZM12%2010C10.3431%2010%209%208.65685%209%207H7C7%209.76142%209.23858%2012%2012%2012V10ZM9%207C9%205.34315%2010.3431%204%2012%204V2C9.23858%202%207%204.23858%207%207H9ZM12%204C13.6569%204%2015%205.34315%2015%207H17C17%204.23858%2014.7614%202%2012%202V4ZM3.91903%2021.3942C5.28523%2018.209%208.39671%2016%2012%2016V14C7.55222%2014%203.74447%2016.7274%202.08097%2020.6058L3.91903%2021.3942ZM12%2016C15.6033%2016%2018.7148%2018.209%2020.081%2021.3942L21.919%2020.6058C20.2555%2016.7274%2016.4478%2014%2012%2014V16Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const user02_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$d
}, Symbol.toStringTag, { value: "Module" }));
var e$c = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='user-add'%3e%3cpath%20id='icon'%20d='M2.08097%2020.6058C1.86327%2021.1134%202.09825%2021.7013%202.60581%2021.919C3.11338%2022.1367%203.70133%2021.9018%203.91903%2021.3942L2.08097%2020.6058ZM12%2016C12.5523%2016%2013%2015.5523%2013%2015C13%2014.4477%2012.5523%2014%2012%2014V16ZM15%2017C14.4477%2017%2014%2017.4477%2014%2018C14%2018.5523%2014.4477%2019%2015%2019V17ZM21%2019C21.5523%2019%2022%2018.5523%2022%2018C22%2017.4477%2021.5523%2017%2021%2017V19ZM17%2021C17%2021.5523%2017.4477%2022%2018%2022C18.5523%2022%2019%2021.5523%2019%2021H17ZM19%2015C19%2014.4477%2018.5523%2014%2018%2014C17.4477%2014%2017%2014.4477%2017%2015H19ZM15%207C15%208.65685%2013.6569%2010%2012%2010V12C14.7614%2012%2017%209.76142%2017%207H15ZM12%2010C10.3431%2010%209%208.65685%209%207H7C7%209.76142%209.23858%2012%2012%2012V10ZM9%207C9%205.34315%2010.3431%204%2012%204V2C9.23858%202%207%204.23858%207%207H9ZM12%204C13.6569%204%2015%205.34315%2015%207H17C17%204.23858%2014.7614%202%2012%202V4ZM3.91903%2021.3942C5.28523%2018.209%208.39671%2016%2012%2016V14C7.55222%2014%203.74447%2016.7274%202.08097%2020.6058L3.91903%2021.3942ZM15%2019H18V17H15V19ZM18%2019H21V17H18V19ZM19%2021V18H17V21H19ZM19%2018V15H17V18H19Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const userAdd_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$c
}, Symbol.toStringTag, { value: "Module" }));
var e$b = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='user-check'%3e%3cpath%20id='icon'%20d='M2.08097%2020.6058C1.86327%2021.1134%202.09825%2021.7013%202.60581%2021.919C3.11338%2022.1367%203.70133%2021.9018%203.91903%2021.3942L2.08097%2020.6058ZM12%2016C12.5523%2016%2013%2015.5523%2013%2015C13%2014.4477%2012.5523%2014%2012%2014V16ZM21.8%2017.6C22.1314%2017.1582%2022.0418%2016.5314%2021.6%2016.2C21.1582%2015.8686%2020.5314%2015.9582%2020.2%2016.4L21.8%2017.6ZM18%2021L17.2929%2021.7071C17.4979%2021.9121%2017.7817%2022.018%2018.0709%2021.9975C18.36%2021.9769%2018.6261%2021.8319%2018.8%2021.6L18%2021ZM16.7071%2018.2929C16.3166%2017.9024%2015.6834%2017.9024%2015.2929%2018.2929C14.9024%2018.6834%2014.9024%2019.3166%2015.2929%2019.7071L16.7071%2018.2929ZM15%207C15%208.65685%2013.6569%2010%2012%2010V12C14.7614%2012%2017%209.76142%2017%207H15ZM12%2010C10.3431%2010%209%208.65685%209%207H7C7%209.76142%209.23858%2012%2012%2012V10ZM9%207C9%205.34315%2010.3431%204%2012%204V2C9.23858%202%207%204.23858%207%207H9ZM12%204C13.6569%204%2015%205.34315%2015%207H17C17%204.23858%2014.7614%202%2012%202V4ZM3.91903%2021.3942C5.28523%2018.209%208.39671%2016%2012%2016V14C7.55222%2014%203.74447%2016.7274%202.08097%2020.6058L3.91903%2021.3942ZM20.2%2016.4L17.2%2020.4L18.8%2021.6L21.8%2017.6L20.2%2016.4ZM18.7071%2020.2929L16.7071%2018.2929L15.2929%2019.7071L17.2929%2021.7071L18.7071%2020.2929Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const userCheck_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$b
}, Symbol.toStringTag, { value: "Module" }));
var e$a = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='user-down'%3e%3cpath%20id='icon'%20d='M2.08097%2020.6058C1.86327%2021.1134%202.09825%2021.7013%202.60581%2021.919C3.11338%2022.1367%203.70133%2021.9018%203.91903%2021.3942L2.08097%2020.6058ZM12%2016C12.5523%2016%2013%2015.5523%2013%2015C13%2014.4477%2012.5523%2014%2012%2014V16ZM19%2015C19%2014.4477%2018.5523%2014%2018%2014C17.4477%2014%2017%2014.4477%2017%2015H19ZM18%2021L17.2929%2021.7071C17.4804%2021.8946%2017.7348%2022%2018%2022C18.2652%2022%2018.5196%2021.8946%2018.7071%2021.7071L18%2021ZM21.7071%2018.7071C22.0976%2018.3166%2022.0976%2017.6834%2021.7071%2017.2929C21.3166%2016.9024%2020.6834%2016.9024%2020.2929%2017.2929L21.7071%2018.7071ZM15.7071%2017.2929C15.3166%2016.9024%2014.6834%2016.9024%2014.2929%2017.2929C13.9024%2017.6834%2013.9024%2018.3166%2014.2929%2018.7071L15.7071%2017.2929ZM15%207C15%208.65685%2013.6569%2010%2012%2010V12C14.7614%2012%2017%209.76142%2017%207H15ZM12%2010C10.3431%2010%209%208.65685%209%207H7C7%209.76142%209.23858%2012%2012%2012V10ZM9%207C9%205.34315%2010.3431%204%2012%204V2C9.23858%202%207%204.23858%207%207H9ZM12%204C13.6569%204%2015%205.34315%2015%207H17C17%204.23858%2014.7614%202%2012%202V4ZM3.91903%2021.3942C5.28523%2018.209%208.39671%2016%2012%2016V14C7.55222%2014%203.74447%2016.7274%202.08097%2020.6058L3.91903%2021.3942ZM17%2015V21H19V15H17ZM20.2929%2017.2929L17.2929%2020.2929L18.7071%2021.7071L21.7071%2018.7071L20.2929%2017.2929ZM18.7071%2020.2929L15.7071%2017.2929L14.2929%2018.7071L17.2929%2021.7071L18.7071%2020.2929Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const userDown_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$a
}, Symbol.toStringTag, { value: "Module" }));
var e$9 = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='user-group'%3e%3cpath%20id='icon'%20d='M15.4472%202.10557C14.9532%201.85858%2014.3526%202.05881%2014.1056%202.55279C13.8586%203.04676%2014.0588%203.64744%2014.5528%203.89443L15.4472%202.10557ZM16.5715%209.62861C16.3664%2010.1414%2016.6158%2010.7234%2017.1286%2010.9285C17.6414%2011.1336%2018.2234%2010.8842%2018.4285%2010.3714L16.5715%209.62861ZM2.07704%2020.6151C1.86447%2021.1248%202.10537%2021.7104%202.61511%2021.923C3.12484%2022.1355%203.71039%2021.8946%203.92296%2021.3849L2.07704%2020.6151ZM14.0807%2021.3849C14.2933%2021.8946%2014.8788%2022.1355%2015.3886%2021.923C15.8983%2021.7104%2016.1392%2021.1248%2015.9266%2020.6151L14.0807%2021.3849ZM16.4472%2013.1056C15.9532%2012.8586%2015.3526%2013.0588%2015.1056%2013.5528C14.8586%2014.0468%2015.0588%2014.6474%2015.5528%2014.8944L16.4472%2013.1056ZM20.0715%2020.3714C20.2766%2020.8842%2020.8586%2021.1336%2021.3714%2020.9285C21.8842%2020.7234%2022.1336%2020.1414%2021.9285%2019.6286L20.0715%2020.3714ZM12%209C12%2010.6569%2010.6569%2012%209%2012V14C11.7614%2014%2014%2011.7614%2014%209H12ZM9%2012C7.34315%2012%206%2010.6569%206%209H4C4%2011.7614%206.23858%2014%209%2014V12ZM6%209C6%207.34315%207.34315%206%209%206V4C6.23858%204%204%206.23858%204%209H6ZM9%206C10.6569%206%2012%207.34315%2012%209H14C14%206.23858%2011.7614%204%209%204V6ZM14.5528%203.89443C15.8152%204.52563%2016.4993%205.43597%2016.7922%206.41235C17.0917%207.41093%2017.0021%208.55209%2016.5715%209.62861L18.4285%2010.3714C18.9979%208.94791%2019.1583%207.33907%2018.7078%205.83765C18.2507%204.31403%2017.1848%202.97437%2015.4472%202.10557L14.5528%203.89443ZM3.92296%2021.3849C4.75263%2019.3954%206.71545%2018%209.00184%2018V16C5.88033%2016%203.20649%2017.9067%202.07704%2020.6151L3.92296%2021.3849ZM9.00184%2018C11.2882%2018%2013.251%2019.3954%2014.0807%2021.3849L15.9266%2020.6151C14.7972%2017.9067%2012.1233%2016%209.00184%2016V18ZM15.5528%2014.8944C16.9221%2015.5791%2017.7985%2016.3563%2018.45%2017.225C19.1155%2018.1123%2019.5756%2019.1315%2020.0715%2020.3714L21.9285%2019.6286C21.4244%2018.3685%2020.8846%2017.1377%2020.05%2016.025C19.2016%2014.8937%2018.0779%2013.9209%2016.4472%2013.1056L15.5528%2014.8944Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const userGroup_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$9
}, Symbol.toStringTag, { value: "Module" }));
var e$8 = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='user-id'%3e%3cpath%20id='icon'%20d='M15%201C14.4477%201%2014%201.44772%2014%202C14%202.55228%2014.4477%203%2015%203V1ZM9%203C9.55228%203%2010%202.55228%2010%202C10%201.44772%209.55228%201%209%201V3ZM1%209C1%209.55228%201.44772%2010%202%2010C2.55228%2010%203%209.55228%203%209H1ZM21%209C21%209.55228%2021.4477%2010%2022%2010C22.5523%2010%2023%209.55228%2023%209H21ZM23%2015C23%2014.4477%2022.5523%2014%2022%2014C21.4477%2014%2021%2014.4477%2021%2015H23ZM3%2015C3%2014.4477%202.55228%2014%202%2014C1.44772%2014%201%2014.4477%201%2015H3ZM9%2023C9.55228%2023%2010%2022.5523%2010%2022C10%2021.4477%209.55228%2021%209%2021V23ZM15%2021C14.4477%2021%2014%2021.4477%2014%2022C14%2022.5523%2014.4477%2023%2015%2023V21ZM15.4623%2018.1416C15.928%2018.4386%2016.5462%2018.3018%2016.8431%2017.8362C17.1401%2017.3705%2017.0034%2016.7523%2016.5377%2016.4553L15.4623%2018.1416ZM7.4623%2016.4553C6.99665%2016.7523%206.8599%2017.3705%207.15686%2017.8362C7.45383%2018.3018%208.07205%2018.4386%208.5377%2018.1416L7.4623%2016.4553ZM15%203H18V1H15V3ZM6%203H9V1H6V3ZM3%209V6H1V9H3ZM21%206V9H23V6H21ZM21%2015V18H23V15H21ZM3%2018V15H1V18H3ZM9%2021H6V23H9V21ZM18%2021H15V23H18V21ZM1%2018C1%2020.7614%203.23858%2023%206%2023V21C4.34315%2021%203%2019.6569%203%2018H1ZM21%2018C21%2019.6569%2019.6569%2021%2018%2021V23C20.7614%2023%2023%2020.7614%2023%2018H21ZM18%203C19.6569%203%2021%204.34315%2021%206H23C23%203.23858%2020.7614%201%2018%201V3ZM6%201C3.23858%201%201%203.23858%201%206H3C3%204.34315%204.34315%203%206%203V1ZM14.1111%209.14924C14.1111%2010.3477%2013.1545%2011.2985%2012%2011.2985V13.2985C14.282%2013.2985%2016.1111%2011.4293%2016.1111%209.14924H14.1111ZM12%2011.2985C10.8455%2011.2985%209.88889%2010.3477%209.88889%209.14924H7.88889C7.88889%2011.4293%209.71805%2013.2985%2012%2013.2985V11.2985ZM9.88889%209.14924C9.88889%207.95073%2010.8455%207%2012%207V5C9.71805%205%207.88889%206.86921%207.88889%209.14924H9.88889ZM12%207C13.1545%207%2014.1111%207.95073%2014.1111%209.14924H16.1111C16.1111%206.8692%2014.282%205%2012%205V7ZM12%2017.1164C13.2535%2017.1164%2014.4338%2017.4857%2015.4623%2018.1416L16.5377%2016.4553C15.2069%2015.6066%2013.6565%2015.1164%2012%2015.1164V17.1164ZM8.5377%2018.1416C9.56624%2017.4857%2010.7465%2017.1164%2012%2017.1164V15.1164C10.3435%2015.1164%208.7931%2015.6066%207.4623%2016.4553L8.5377%2018.1416Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const userId_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$8
}, Symbol.toStringTag, { value: "Module" }));
var e$7 = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='user-left'%3e%3cpath%20id='icon'%20d='M2.08097%2020.6058C1.86327%2021.1134%202.09825%2021.7013%202.60581%2021.919C3.11338%2022.1367%203.70133%2021.9018%203.91903%2021.3942L2.08097%2020.6058ZM12%2016C12.5523%2016%2013%2015.5523%2013%2015C13%2014.4477%2012.5523%2014%2012%2014V16ZM21%2019C21.5523%2019%2022%2018.5523%2022%2018C22%2017.4477%2021.5523%2017%2021%2017V19ZM15%2018L14.2929%2017.2929C14.1054%2017.4804%2014%2017.7348%2014%2018C14%2018.2652%2014.1054%2018.5196%2014.2929%2018.7071L15%2018ZM17.2929%2021.7071C17.6834%2022.0976%2018.3166%2022.0976%2018.7071%2021.7071C19.0976%2021.3166%2019.0976%2020.6834%2018.7071%2020.2929L17.2929%2021.7071ZM18.7071%2015.7071C19.0976%2015.3166%2019.0976%2014.6834%2018.7071%2014.2929C18.3166%2013.9024%2017.6834%2013.9024%2017.2929%2014.2929L18.7071%2015.7071ZM15%207C15%208.65685%2013.6569%2010%2012%2010V12C14.7614%2012%2017%209.76142%2017%207H15ZM12%2010C10.3431%2010%209%208.65685%209%207H7C7%209.76142%209.23858%2012%2012%2012V10ZM9%207C9%205.34315%2010.3431%204%2012%204V2C9.23858%202%207%204.23858%207%207H9ZM12%204C13.6569%204%2015%205.34315%2015%207H17C17%204.23858%2014.7614%202%2012%202V4ZM3.91903%2021.3942C5.28523%2018.209%208.39671%2016%2012%2016V14C7.55222%2014%203.74447%2016.7274%202.08097%2020.6058L3.91903%2021.3942ZM21%2017L15%2017V19H21V17ZM18.7071%2020.2929L15.7071%2017.2929L14.2929%2018.7071L17.2929%2021.7071L18.7071%2020.2929ZM15.7071%2018.7071L18.7071%2015.7071L17.2929%2014.2929L14.2929%2017.2929L15.7071%2018.7071Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const userLeft_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$7
}, Symbol.toStringTag, { value: "Module" }));
var e$6 = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='user-remove'%3e%3cpath%20id='icon'%20d='M2.08097%2020.6058C1.86327%2021.1134%202.09825%2021.7013%202.60581%2021.919C3.11338%2022.1367%203.70133%2021.9018%203.91903%2021.3942L2.08097%2020.6058ZM12%2016C12.5523%2016%2013%2015.5523%2013%2015C13%2014.4477%2012.5523%2014%2012%2014V16ZM15%2018C14.4477%2018%2014%2018.4477%2014%2019C14%2019.5523%2014.4477%2020%2015%2020V18ZM21%2020C21.5523%2020%2022%2019.5523%2022%2019C22%2018.4477%2021.5523%2018%2021%2018V20ZM15%207C15%208.65685%2013.6569%2010%2012%2010V12C14.7614%2012%2017%209.76142%2017%207H15ZM12%2010C10.3431%2010%209%208.65685%209%207H7C7%209.76142%209.23858%2012%2012%2012V10ZM9%207C9%205.34315%2010.3431%204%2012%204V2C9.23858%202%207%204.23858%207%207H9ZM12%204C13.6569%204%2015%205.34315%2015%207H17C17%204.23858%2014.7614%202%2012%202V4ZM3.91903%2021.3942C5.28523%2018.209%208.39671%2016%2012%2016V14C7.55222%2014%203.74447%2016.7274%202.08097%2020.6058L3.91903%2021.3942ZM15%2020H21V18H15V20Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const userRemove_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$6
}, Symbol.toStringTag, { value: "Module" }));
var e$5 = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='user-right'%3e%3cpath%20id='icon'%20d='M2.08097%2020.6058C1.86327%2021.1134%202.09825%2021.7013%202.60581%2021.919C3.11338%2022.1367%203.70133%2021.9018%203.91903%2021.3942L2.08097%2020.6058ZM12%2016C12.5523%2016%2013%2015.5523%2013%2015C13%2014.4477%2012.5523%2014%2012%2014V16ZM15%2017C14.4477%2017%2014%2017.4477%2014%2018C14%2018.5523%2014.4477%2019%2015%2019V17ZM21%2018L21.7071%2018.7071C21.8946%2018.5196%2022%2018.2652%2022%2018C22%2017.7348%2021.8946%2017.4804%2021.7071%2017.2929L21%2018ZM18.7071%2014.2929C18.3166%2013.9024%2017.6834%2013.9024%2017.2929%2014.2929C16.9024%2014.6834%2016.9024%2015.3166%2017.2929%2015.7071L18.7071%2014.2929ZM17.2929%2020.2929C16.9024%2020.6834%2016.9024%2021.3166%2017.2929%2021.7071C17.6834%2022.0976%2018.3166%2022.0976%2018.7071%2021.7071L17.2929%2020.2929ZM15%207C15%208.65685%2013.6569%2010%2012%2010V12C14.7614%2012%2017%209.76142%2017%207H15ZM12%2010C10.3431%2010%209%208.65685%209%207H7C7%209.76142%209.23858%2012%2012%2012V10ZM9%207C9%205.34315%2010.3431%204%2012%204V2C9.23858%202%207%204.23858%207%207H9ZM12%204C13.6569%204%2015%205.34315%2015%207H17C17%204.23858%2014.7614%202%2012%202V4ZM3.91903%2021.3942C5.28523%2018.209%208.39671%2016%2012%2016V14C7.55222%2014%203.74447%2016.7274%202.08097%2020.6058L3.91903%2021.3942ZM15%2019H21V17H15V19ZM17.2929%2015.7071L20.2929%2018.7071L21.7071%2017.2929L18.7071%2014.2929L17.2929%2015.7071ZM20.2929%2017.2929L17.2929%2020.2929L18.7071%2021.7071L21.7071%2018.7071L20.2929%2017.2929Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const userRight_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$5
}, Symbol.toStringTag, { value: "Module" }));
var e$4 = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='user-up'%3e%3cpath%20id='icon'%20d='M2.08097%2020.6058C1.86327%2021.1134%202.09825%2021.7013%202.60581%2021.919C3.11338%2022.1367%203.70133%2021.9018%203.91903%2021.3942L2.08097%2020.6058ZM12%2016C12.5523%2016%2013%2015.5523%2013%2015C13%2014.4477%2012.5523%2014%2012%2014V16ZM17%2021C17%2021.5523%2017.4477%2022%2018%2022C18.5523%2022%2019%2021.5523%2019%2021H17ZM18%2015L18.7071%2014.2929C18.5196%2014.1054%2018.2652%2014%2018%2014C17.7348%2014%2017.4804%2014.1054%2017.2929%2014.2929L18%2015ZM14.2929%2017.2929C13.9024%2017.6834%2013.9024%2018.3166%2014.2929%2018.7071C14.6834%2019.0976%2015.3166%2019.0976%2015.7071%2018.7071L14.2929%2017.2929ZM20.2929%2018.7071C20.6834%2019.0976%2021.3166%2019.0976%2021.7071%2018.7071C22.0976%2018.3166%2022.0976%2017.6834%2021.7071%2017.2929L20.2929%2018.7071ZM15%207C15%208.65685%2013.6569%2010%2012%2010V12C14.7614%2012%2017%209.76142%2017%207H15ZM12%2010C10.3431%2010%209%208.65685%209%207H7C7%209.76142%209.23858%2012%2012%2012V10ZM9%207C9%205.34315%2010.3431%204%2012%204V2C9.23858%202%207%204.23858%207%207H9ZM12%204C13.6569%204%2015%205.34315%2015%207H17C17%204.23858%2014.7614%202%2012%202V4ZM3.91903%2021.3942C5.28523%2018.209%208.39671%2016%2012%2016V14C7.55222%2014%203.74447%2016.7274%202.08097%2020.6058L3.91903%2021.3942ZM19%2021V15H17V21H19ZM15.7071%2018.7071L18.7071%2015.7071L17.2929%2014.2929L14.2929%2017.2929L15.7071%2018.7071ZM17.2929%2015.7071L20.2929%2018.7071L21.7071%2017.2929L18.7071%2014.2929L17.2929%2015.7071Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const userUp_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$4
}, Symbol.toStringTag, { value: "Module" }));
var e$3 = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='wallet'%3e%3cpath%20id='icon'%20d='M3.94%208.41252L4.47%209.26053L4.47305%209.25861L3.94%208.41252ZM12.0485%203.30397L11.5185%202.45596L11.5155%202.45788L12.0485%203.30397ZM16%2014C15.4477%2014%2015%2014.4477%2015%2015C15%2015.5523%2015.4477%2016%2016%2016V14ZM17%2016C17.5523%2016%2018%2015.5523%2018%2015C18%2014.4477%2017.5523%2014%2017%2014V16ZM5%209.99998H19V7.99998H5V9.99998ZM20%2011V19H22V11H20ZM19%2020H5V22H19V20ZM4%2019V11H2V19H4ZM5%2020C4.44772%2020%204%2019.5523%204%2019H2C2%2020.6568%203.34315%2022%205%2022V20ZM20%2019C20%2019.5523%2019.5523%2020%2019%2020V22C20.6569%2022%2022%2020.6568%2022%2019H20ZM19%209.99998C19.5523%209.99998%2020%2010.4477%2020%2011H22C22%209.34312%2020.6569%207.99998%2019%207.99998V9.99998ZM5%207.99998C3.34315%207.99998%202%209.34312%202%2011H4C4%2010.4477%204.44772%209.99998%205%209.99998V7.99998ZM4.47305%209.25861L12.5816%204.15005L11.5155%202.45788L3.40695%207.56644L4.47305%209.25861ZM14.1085%204.99996V8.99996H16.1085V4.99996H14.1085ZM4%2015V10.1085H2V15H4ZM12.5785%204.15196C13.2446%203.73568%2014.1085%204.21453%2014.1085%204.99996H16.1085C16.1085%202.64366%2013.5167%201.20713%2011.5185%202.45597L12.5785%204.15196ZM3.41%207.56452C2.53286%208.11274%202%209.07415%202%2010.1085H4C4%209.76373%204.17762%209.44326%204.47%209.26052L3.41%207.56452ZM16%2016H17V14H16V16Z'%20fill='black'/%3e%3c/g%3e%3c/svg%3e";
const wallet_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$3
}, Symbol.toStringTag, { value: "Module" }));
var e$2 = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='x-circle'%3e%3cpath%20id='icon'%20d='M15%209L12%2012M12%2012L9%2015M12%2012L9%209M12%2012L15%2015M22%2012C22%2017.5228%2017.5228%2022%2012%2022C6.47715%2022%202%2017.5228%202%2012C2%206.47715%206.47715%202%2012%202C17.5228%202%2022%206.47715%2022%2012Z'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const xCircle_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$2
}, Symbol.toStringTag, { value: "Module" }));
var e$1 = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='x-md'%3e%3cpath%20id='icon'%20d='M18%206L6%2018M6%206L18%2018'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const xMd_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e$1
}, Symbol.toStringTag, { value: "Module" }));
var e10 = "data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20id='x-sm'%3e%3cpath%20id='icon'%20d='M16%208L8%2016M8%208L16%2016'%20stroke='black'%20stroke-width='2'%20stroke-linecap='round'%20stroke-linejoin='round'/%3e%3c/g%3e%3c/svg%3e";
const xSm_svg = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: e10
}, Symbol.toStringTag, { value: "Module" }));
