const e = "/loadersw.js";
const t = (f, g) => new Promise(h => {
  const j = setTimeout(() => h(null), g);
  f.then(k => {
    clearTimeout(j);
    h(k);
  }, () => {
    clearTimeout(j);
    h(null);
  });
});
const r = async () => {
  const f = new URL("./", window.location.href).href;
  const g = await navigator.serviceWorker.getRegistration(f);
  if (g && g.scope === f && [g.active, g.waiting, g.installing].some(h => ((i = "") => {
    try {
      return new URL(i, window.location.href).pathname.endsWith(e);
    } catch {
      return i.includes(e);
    }
  })(h?.scriptURL))) {
    return g;
  } else {
    return null;
  }
};
const n = async () => {
  if (!("serviceWorker" in navigator)) {
    return null;
  }
  let g = await r();
  g ||= await navigator.serviceWorker.register("./loadersw.js", {
    scope: "./",
    updateViaCache: "none"
  });
  await t((h => {
    const i = h?.installing;
    if (i && i.state !== "activated") {
      return new Promise(j => {
        const l = () => {
          if (i.state === "activated" || i.state === "redundant") {
            i.removeEventListener("statechange", l);
            j();
          }
        };
        i.addEventListener("statechange", l);
      });
    } else {
      return Promise.resolve();
    }
  })(g), 10000);
  await t(navigator.serviceWorker.ready, 5000);
  if (!navigator.serviceWorker.controller) {
    g.waiting?.postMessage({
      type: "SKIP_WAITING"
    });
    await ((h = 4000) => navigator.serviceWorker.controller ? Promise.resolve(true) : new Promise(i => {
      const k = () => {
        clearTimeout(l);
        i(true);
      };
      const l = setTimeout(() => {
        navigator.serviceWorker.removeEventListener("controllerchange", k);
        i(false);
      }, h);
      navigator.serviceWorker.addEventListener("controllerchange", k, {
        once: true
      });
    }))();
  }
  return g;
};
export { n as ensureLoaderServiceWorker };