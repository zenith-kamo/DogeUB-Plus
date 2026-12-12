const __vite__mapDeps = (i, m = __vite__mapDeps, d = m.f ||= ["./DlvjfAw4.js", "./DddEcRjd.js"]) => i.map(i => d[i]);
import { _ as j } from "./CgvsJPj0.js";
import { p as k } from "./DddEcRjd.js";
import { getStoredOptionsSync as m, setStoredOptions as q, clearStoredOptions as v } from "./cg0MgL0q.js";
let s;
let a;
let c;
const i = async () => {
  if ("serviceWorker" in navigator) {
    navigator.serviceWorker.getRegistrations().then(x => x.forEach(y => y.unregister()));
  }
  if ("caches" in window) {
    caches.keys().then(x => x.forEach(y => caches.delete(y)));
  }
  await v();
  localStorage.clear();
  sessionStorage.clear();
  location.href = "/";
};
const l = () => {
  const x = m();
  j(async () => {
    const {
      meta: y
    } = await import("./DlvjfAw4.js");
    return {
      meta: y
    };
  }, __vite__mapDeps([0, 1]), import.meta.url).then(({
    meta: y
  }) => {
    const {
      tabName: z,
      tabIcon: A
    } = x;
    const {
      tabName: B,
      tabIcon: C
    } = y[0].value;
    const D = (E, F) => {
      document.title = E;
      document.querySelector("link[rel~='icon']")?.setAttribute("href", F);
    };
    if (s) {
      window.removeEventListener("blur", s);
    }
    if (a) {
      window.removeEventListener("focus", a);
    }
    if (x.clkOff) {
      D(z, A);
      s = () => {
        const E = m();
        D(E.tabName || B, E.tabIcon || C);
      };
      a = () => D(B, C);
      window.addEventListener("blur", s);
      window.addEventListener("focus", a);
      D(B, C);
    } else {
      D(z || B, A || C);
      s = a = null;
    }
  });
};
const d = () => {
  const x = m();
  const y = x.panic;
  if (c) {
    window.removeEventListener("keydown", c);
    c = null;
  }
  if (y?.key && y?.url && x.panicToggleEnabled) {
    c = z => {
      const A = [];
      if (z.ctrlKey) {
        A.push("Ctrl");
      }
      if (z.altKey) {
        A.push("Alt");
      }
      if (z.shiftKey) {
        A.push("Shift");
      }
      if (z.metaKey) {
        A.push("Meta");
      }
      A.push(z.key.length === 1 ? z.key.toUpperCase() : z.key);
      if (A.join("+") === y.key) {
        z.preventDefault();
        window.location.href = y.url;
      }
    };
    window.addEventListener("keydown", c);
  }
};
const u = (w = true) => {
  const y = open("about:blank");
  if (!y || y.closed) {
    alert("Popup was blocked. Allow popups for this site and try again.");
    return false;
  }
  const z = y.window.document;
  const A = z.createElement("iframe");
  Object.assign(A, {
    src: location.href
  });
  Object.assign(A.style, {
    width: "100%",
    height: "100%",
    border: "none"
  });
  Object.assign(z.body.style, {
    margin: 0,
    height: "100vh"
  });
  z.documentElement.style.height = "100%";
  z.head.appendChild(Object.assign(document.createElement("link"), {
    rel: "icon",
    href: ""
  }));
  z.body.append(A);
  const B = z.createElement("script");
  B.textContent = "\n    const d = document;\n    const readOptions = () => new Promise((resolve) => {\n      const request = indexedDB.open('dub-opt', 1);\n      request.onupgradeneeded = () => {\n        const db = request.result;\n        if (!db.objectStoreNames.contains('kv')) db.createObjectStore('kv');\n      };\n      request.onsuccess = () => {\n        try {\n          const db = request.result;\n          const tx = db.transaction('kv', 'readonly');\n          const get = tx.objectStore('kv').get('options');\n          get.onsuccess = () => resolve(get.result || {});\n          get.onerror = () => resolve({});\n        } catch {\n          resolve({});\n        }\n      };\n      request.onerror = () => resolve({});\n    });\n    setInterval(async () => {\n      const op = await readOptions();\n      d.title = op.tabName || '';\n      let icon = d.querySelector(\"link[rel~='icon']\");\n      if (!icon) {\n        icon = d.createElement('link');\n        icon.rel = 'icon';\n        d.head.appendChild(icon);\n      }\n      icon.href = op.tabIcon || '';\n    }, 800);\n  ";
  z.head.appendChild(B);
  if (w) {
    window.location.replace("https://google.com");
  }
  return true;
};
const p = (() => {
  const x = m();
  if (!x.version) {
    q({
      ...x,
      version: k.version
    });
  }
  if (x.beforeUnload) {
    window.addEventListener("beforeunload", z => {
      z.preventDefault();
      z.returnValue = "";
    });
  }
  const y = x.aboutBlankAutoOpen === true || x.aboutBlank && x.aboutBlankAutoOpen !== false;
  if (window.top === window.self && y) {
    u(true);
  }
  l();
  d();
})();
export { p as check, l as ckOff, u as openAboutBlankPopup, d as panic, i as resetInstance };