const __vite__mapDeps = (i, m = __vite__mapDeps, d = m.f ||= ["./chunks/BeEwuUfM.js", "./chunks/CgvsJPj0.js", "./chunks/DddEcRjd.js", "./chunks/cg0MgL0q.js", "./chunks/C_So683R.js", "./chunks/CMTjp-pA.js", "./assets/BuigefS6.css", "./chunks/DlvjfAw4.js", "./assets/DGY5vBr_.css"]) => i.map(i => d[i]);
import { _ as j } from "./chunks/CgvsJPj0.js";
(function () {
  const f = document.createElement("link").relList;
  if (!f || !f.supports || !f.supports("modulepreload")) {
    for (const q of document.querySelectorAll("link[rel=\"modulepreload\"]")) {
      k(q);
    }
    new MutationObserver(v => {
      for (const w of v) {
        if (w.type === "childList") {
          for (const x of w.addedNodes) {
            if (x.tagName === "LINK" && x.rel === "modulepreload") {
              k(x);
            }
          }
        }
      }
    }).observe(document, {
      childList: true,
      subtree: true
    });
  }
  function k(v) {
    if (v.ep) {
      return;
    }
    v.ep = true;
    const w = function (x) {
      const y = {};
      if (x.integrity) {
        y.integrity = x.integrity;
      }
      if (x.referrerPolicy) {
        y.referrerPolicy = x.referrerPolicy;
      }
      if (x.crossOrigin === "use-credentials") {
        y.credentials = "include";
      } else if (x.crossOrigin === "anonymous") {
        y.credentials = "omit";
      } else {
        y.credentials = "same-origin";
      }
      return y;
    }(v);
    fetch(v.href, w);
  }
})();
const e = [{
  id: "u1",
  url: "https://unpkg.com/unblocking/index.html"
}, {
  id: "j1",
  url: "https://cdn.jsdelivr.net/gh/dogeub/-/index.svg"
}, {
  id: "u2",
  url: "https://unpkg.com/educationate/index.html"
}];
const r = ["sw.js", "s_sw.js", "loadersw.js"];
const n = "mirrorCheck";
const o = b => typeof b == "number" && b <= Date.now() && Date.now() - b < 604800000;
const i = async (b, f) => {
  const q = await fetch(b, {
    cache: "no-store",
    credentials: "omit",
    signal: f
  });
  if (q.ok) {
    return {
      text: await q.text(),
      type: q.headers.get("content-type") || ""
    };
  } else {
    return null;
  }
};
const a = (b, f) => new Promise(k => {
  const v = (() => {
    const C = new Uint8Array(12);
    crypto.getRandomValues(C);
    return Array.from(C, D => D.toString(16).padStart(2, "0")).join("");
  })();
  const w = new URL(b.url).origin;
  const x = document.createElement("iframe");
  x.setAttribute("aria-hidden", "true");
  x.tabIndex = -1;
  x.style.cssText = "position:fixed;left:-9999px;top:-9999px;width:1px;height:1px;border:0;visibility:hidden";
  let y;
  let z = false;
  const A = C => {
    if (!z) {
      z = true;
      clearTimeout(y);
      window.removeEventListener("message", B);
      x.remove();
      k(C);
    }
  };
  const B = C => {
    const D = C.data;
    if (C.source === x.contentWindow && C.origin === w && D && D.type === "mirror-ready" && D.token === v) {
      A(true);
    }
  };
  window.addEventListener("message", B);
  y = setTimeout(() => A(false), 8000);
  f.push(() => A(false));
  x.src = `${b.url}?mirrorProbe=${v}&mid=${b.id}`;
  (document.body || document.documentElement).appendChild(x);
});
const s = async b => {
  const k = [];
  const q = b.map(w => (async x => {
    const y = new AbortController();
    const z = setTimeout(() => y.abort(), 4000);
    try {
      const A = x.url.slice(0, x.url.lastIndexOf("/") + 1);
      const [B, ...C] = await Promise.all([i(x.url, y.signal), ...r.map(D => i(A + D, y.signal))]);
      return !!B && !!B.text.includes("id=\"root\"") && C.every(D => D && /javascript/i.test(D.type) && D.text.length > 20);
    } catch {
      return false;
    } finally {
      clearTimeout(z);
    }
  })(w).then(x => !!x && a(w, k)).catch(() => false));
  let v = null;
  for (let w = 0; w < b.length; w++) {
    if (await q[w]) {
      v = b[w];
      break;
    }
  }
  k.forEach(x => x());
  return v;
};
const c = {
  "unpkg.com": {
    prefix: "",
    base: (b, f) => `https://unpkg.com/${b}@${f}/`,
    resolvers: [async (b, f) => (await d(`https://unpkg.com/${b}/package.json`, f)).version, async (b, f) => (await d(`https://registry.npmjs.org/${b}/latest`, f)).version]
  },
  "cdn.jsdelivr.net": {
    prefix: "/npm",
    base: (b, f) => `https://cdn.jsdelivr.net/npm/${b}@${f}/`,
    resolvers: [async (b, f) => (await d(`https://data.jsdelivr.com/v1/packages/npm/${b}/resolved?specifier=latest`, f)).version, async (b, f) => (await d(`https://registry.npmjs.org/${b}/latest`, f)).version]
  }
};
const l = /^\d+\.\d+\.\d+$/;
const u = "versionCheck";
const d = async (b, f) => {
  const q = await fetch(b, {
    cache: "no-store",
    credentials: "omit",
    signal: f
  });
  if (!q.ok) {
    throw new Error(String(q.status));
  }
  return q.json();
};
const m = (b, f) => {
  const q = b.split(".").map(Number);
  const v = f.split(".").map(Number);
  for (let w = 0; w < 3; w++) {
    if (q[w] !== v[w]) {
      return q[w] > v[w];
    }
  }
  return false;
};
window.addEventListener("vite:preloadError", b => {
  if (/Unable to preload CSS/.test(b.payload?.message || "")) {
    b.preventDefault();
  }
});
// Killed by default: this redirected the user straight off-site (location.replace,
// below) to whichever mirror from the remote list probed fastest, and then the
// mirror page bootstrapped itself into this tab via index.html's `?from=` handler.
// Same flag name as the ad popunder in chunks/C_So683R.js.
let AD_POPUNDER_DISABLED = true;
if ((await async function () {
  if (AD_POPUNDER_DISABLED) {
    return null;
  }
  if ((w = location.hostname) !== "storage.googleapis.com" && !w.endsWith(".storage.googleapis.com")) {
    return null;
  }
  var w;
  const x = (() => {
    try {
      const F = JSON.parse(localStorage.getItem(n));
      if (F && typeof F == "object") {
        return {
          ts: F.ts,
          target: F.target,
          bad: F.bad || {}
        };
      }
    } catch {
      return {
        ts: 0,
        target: undefined,
        bad: {}
      };
    }
    return {
      ts: 0,
      target: undefined,
      bad: {}
    };
  })();
  const y = new URLSearchParams(location.search);
  const z = y.get("mirrorFailed");
  if (z !== null) {
    if (e.some(G => G.id === z)) {
      x.bad[z] = Date.now();
      x.ts = 0;
    }
    y.delete("mirrorFailed");
    const F = y.toString();
    try {
      history.replaceState(null, "", location.pathname + (F ? "?" + F : "") + location.hash);
    } catch {
      y.delete("mirrorFailed");
    }
  }
  const A = (G => {
    const H = {};
    for (const [I, J] of Object.entries(G.bad)) {
      if (e.some(K => K.id === I) && o(J)) {
        H[I] = J;
      }
    }
    return H;
  })(x);
  let B;
  if (o(x.ts) && (x.target === null || e.some(G => G.id === x.target))) {
    B = x.target;
    if (B && A[B]) {
      B = undefined;
    }
  }
  let C = null;
  if (B === undefined) {
    C = (() => {
      const H = document.createElement("div");
      H.setAttribute("role", "status");
      H.setAttribute("aria-live", "polite");
      H.style.cssText = "position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;background:#fff;color:#333;font:500 18px/1.4 system-ui,-apple-system,Segoe UI,Roboto,sans-serif";
      H.textContent = "Loading course content...";
      (document.body || document.documentElement).appendChild(H);
      return () => H.remove();
    })();
    const G = await s(e.filter(H => !A[H.id]));
    B = G ? G.id : null;
    (H => {
      try {
        localStorage.setItem(n, JSON.stringify(H));
      } catch {
        return false;
      }
    })({
      ts: Date.now(),
      target: B,
      bad: A
    });
  }
  const D = e.find(H => H.id === B);
  if (!D) {
    if (C) {
      C();
    }
    return null;
  }
  const E = encodeURIComponent(location.origin + location.pathname);
  if (AD_POPUNDER_DISABLED) {
    if (C) {
      C();
    }
    return null;
  }
  location.replace(`${D.url}?from=${E}&mid=${D.id}${location.hash}`);
  return D.url;
}()) || (await async function () {
  if (window.parent !== window) {
    return null;
  }
  const f = (x => {
    const y = c[x.hostname];
    if (!y) {
      return null;
    }
    const z = x.pathname;
    if (y.prefix && !z.startsWith(y.prefix + "/")) {
      return null;
    }
    const A = z.slice(y.prefix.length).match(/^\/((?:@[a-z0-9][\w.-]*\/)?[a-z0-9][\w.-]*)@([^/]+)(\/.*)$/i);
    if (A && l.test(A[2])) {
      return {
        host: y,
        name: A[1],
        version: A[2],
        file: A[3]
      };
    } else {
      return null;
    }
  })(location);
  if (!f) {
    return null;
  }
  const k = `versionRedirect:${f.name}@${f.version}`;
  try {
    if (sessionStorage.getItem(k)) {
      return null;
    }
  } catch {
    return null;
  }
  const q = (x => {
    try {
      const y = JSON.parse(localStorage.getItem(u));
      if (y && y.name === x && l.test(y.latest) && Date.now() - y.ts < 3600000 && y.ts <= Date.now()) {
        return y.latest;
      }
    } catch {
      return null;
    }
    return null;
  })(f.name);
  if (q && !m(q, f.version)) {
    return null;
  }
  const v = new AbortController();
  const w = setTimeout(() => v.abort(), 2500);
  try {
    const x = q || (await (async (z, A) => {
      for (const B of z.host.resolvers) {
        try {
          const C = await B(z.name, A);
          if (typeof C == "string" && l.test(C)) {
            return C;
          }
        } catch {
          if (A.aborted) {
            return null;
          }
        }
      }
      return null;
    })(f, v.signal));
    if (!x) {
      return null;
    }
    if (!q) {
      ((z, A) => {
        try {
          localStorage.setItem(u, JSON.stringify({
            name: z,
            latest: A,
            ts: Date.now()
          }));
        } catch {
          return false;
        }
      })(f.name, x);
    }
    if (!m(x, f.version)) {
      return null;
    }
    const y = f.host.base(f.name, x) + f.file.slice(1);
    if (!(await (async (z, A) => {
      try {
        const B = await fetch(z, {
          cache: "no-store",
          credentials: "omit",
          signal: A
        });
        return B.ok && (await B.text()).includes("id=\"root\"");
      } catch {
        return false;
      }
    })(y, v.signal))) {
      return null;
    }
    try {
      sessionStorage.setItem(k, "1");
    } catch {
      return null;
    }
    location.replace(y + location.search + location.hash);
    return y;
  } finally {
    clearTimeout(w);
  }
}())) {
  await new Promise(() => {});
}
j(async () => {
  const {
    ensureLoaderServiceWorker: b
  } = await import("./chunks/gPYhKO0R.js");
  return {
    ensureLoaderServiceWorker: b
  };
}, [], import.meta.url).then(({
  ensureLoaderServiceWorker: b
}) => b()).catch(b => {});
const {
  initSettingsStore: p
} = await j(async () => {
  const {
    initSettingsStore: b
  } = await import("./chunks/cg0MgL0q.js");
  return {
    initSettingsStore: b
  };
}, [], import.meta.url);
await p();
await j(() => import("./chunks/BeEwuUfM.js"), __vite__mapDeps([0, 1, 2, 3]), import.meta.url);
await j(() => import("./chunks/C_So683R.js").then(b => b.m), __vite__mapDeps([4, 5, 6, 1, 3, 7, 2, 8]), import.meta.url);
(async function () {
  try {
    if (!(await (async (k = 20000) => {
      const q = Date.now();
      while (Date.now() - q < k) {
        const v = document.getElementById("root");
        if (v && v.childElementCount > 0) {
          return true;
        }
        await new Promise(w => setTimeout(w, 100));
      }
      return false;
    })())) {
      return;
    }
    if (typeof window.__mirrorBooted == "function") {
      window.__mirrorBooted();
    }
    const f = new URLSearchParams(location.search).get("mirrorProbe");
    if (f && /^[a-z0-9]{8,64}$/i.test(f) && window.parent !== window) {
      window.parent.postMessage({
        type: "mirror-ready",
        token: f
      }, "*");
    }
  } catch {
    return;
  }
})();