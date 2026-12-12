const t = "kv";
const e = "options";
let o = null;
let r = null;
const n = j => (k => k && typeof k == "object" && !Array.isArray(k))(j) ? j : {};
const c = () => {
  try {
    return n(JSON.parse(localStorage.getItem("options") || "{}"));
  } catch {
    return {};
  }
};
const a = () => {
  try {
    localStorage.removeItem("options");
  } catch {}
};
const s = () => typeof indexedDB == "undefined" ? Promise.resolve(null) : (o ||= new Promise(j => {
  const k = indexedDB.open("dub-opt", 1);
  k.onupgradeneeded = () => {
    const p = k.result;
    if (!p.objectStoreNames.contains(t)) {
      p.createObjectStore(t);
    }
  };
  k.onsuccess = () => j(k.result);
  k.onerror = () => j(null);
  k.onblocked = () => j(null);
}), o);
const l = async (j, k) => {
  const q = await s();
  if (!q) {
    try {
      localStorage.setItem(j, JSON.stringify(k));
    } catch {}
    return k;
  }
  return new Promise(v => {
    try {
      const w = q.transaction(t, "readwrite");
      w.objectStore(t).put(k, j);
      w.oncomplete = () => v(k);
      w.onerror = () => v(k);
      w.onabort = () => v(k);
    } catch {
      v(k);
    }
  });
};
const i = () => r ?? c();
const u = async () => {
  const k = n(await (async q => {
    const w = await s();
    if (w) {
      return new Promise(x => {
        try {
          const z = w.transaction(t, "readonly").objectStore(t).get(q);
          z.onsuccess = () => x(z.result ?? null);
          z.onerror = () => x(null);
        } catch {
          x(null);
        }
      });
    } else {
      return null;
    }
  })(e));
  if (Object.keys(k).length > 0) {
    r = k;
    a();
    return k;
  }
  const p = c();
  r = p;
  if (Object.keys(p).length > 0) {
    await l(e, p);
    a();
  }
  return p;
};
const y = async () => r || u();
const d = async j => {
  const p = n(j);
  r = p;
  await l(e, p);
  a();
  return p;
};
const m = async () => {
  r = {};
  await (async k => {
    const p = await s();
    if (p) {
      return new Promise(q => {
        try {
          const v = p.transaction(t, "readwrite");
          v.objectStore(t).delete(k);
          v.oncomplete = () => q();
          v.onerror = () => q();
          v.onabort = () => q();
        } catch {
          q();
        }
      });
    }
    try {
      localStorage.removeItem(k);
    } catch {}
  })(e);
  a();
};
export { m as clearStoredOptions, y as getStoredOptions, i as getStoredOptionsSync, u as initSettingsStore, d as setStoredOptions };