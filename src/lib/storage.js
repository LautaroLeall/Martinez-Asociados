// storage.js — Wrapper seguro sobre localStorage con fallback en memoria

const memoryFallback = new Map();

function getBrowserStorage() {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return null;
    const probeKey = '__ma_storage_probe__';
    window.localStorage.setItem(probeKey, '1');
    window.localStorage.removeItem(probeKey);
    return window.localStorage;
  } catch {
    return null;
  }
}

export function readStorage(key, fallback = null) {
  try {
    const store = getBrowserStorage();
    const raw = store ? store.getItem(key) : memoryFallback.get(key);
    if (raw == null) return fallback;
    return JSON.parse(raw);
  } catch {
    return fallback;
  }
}

export function writeStorage(key, value) {
  try {
    const serialized = JSON.stringify(value);
    const store = getBrowserStorage();
    if (store) {
      store.setItem(key, serialized);
    } else {
      memoryFallback.set(key, serialized);
    }
    return true;
  } catch {
    return false;
  }
}

export function removeStorage(key) {
  try {
    const store = getBrowserStorage();
    if (store) {
      store.removeItem(key);
    }
    memoryFallback.delete(key);
    return true;
  } catch {
    return false;
  }
}
