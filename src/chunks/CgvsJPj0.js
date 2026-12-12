const e = {};
const t = function (f, g, h) {
  let j = Promise.resolve();
  if (g && g.length > 0) {
    let m = function (v) {
      return Promise.all(v.map(w => Promise.resolve(w).then(x => ({
        status: "fulfilled",
        value: x
      }), x => ({
        status: "rejected",
        reason: x
      }))));
    };
    const p = document.getElementsByTagName("link");
    const q = document.querySelector("meta[property=csp-nonce]");
    const u = q?.nonce || q?.getAttribute("nonce");
    j = m(g.map(v => {
      v = function (z, A) {
        return new URL(z, A).href;
      }(v, h);
      if (v in e) {
        return;
      }
      e[v] = true;
      const w = v.endsWith(".css");
      const x = w ? "[rel=\"stylesheet\"]" : "";
      if (h) {
        for (let z = p.length - 1; z >= 0; z--) {
          const A = p[z];
          if (A.href === v && (!w || A.rel === "stylesheet")) {
            return;
          }
        }
      } else if (document.querySelector(`link[href="${v}"]${x}`)) {
        return;
      }
      const y = document.createElement("link");
      y.rel = w ? "stylesheet" : "modulepreload";
      if (!w) {
        y.as = "script";
      }
      y.crossOrigin = "";
      y.href = v;
      if (u) {
        y.setAttribute("nonce", u);
      }
      document.head.appendChild(y);
      if (w) {
        return new Promise((B, C) => {
          y.addEventListener("load", B);
          y.addEventListener("error", () => C(new Error(`Unable to preload CSS for ${v}`)));
        });
      } else {
        return undefined;
      }
    }));
  }
  function k(v) {
    const w = new Event("vite:preloadError", {
      cancelable: true
    });
    w.payload = v;
    window.dispatchEvent(w);
    if (!w.defaultPrevented) {
      throw v;
    }
  }
  return j.then(v => {
    for (const w of v || []) {
      if (w.status === "rejected") {
        k(w.reason);
      }
    }
    return f().catch(k);
  });
};
export { t as _ };