const __vite__mapDeps = (i, m = __vite__mapDeps, d = m.f ||= ["./DBSpaQW1.js", "./CMTjp-pA.js", "../assets/BuigefS6.css", "./BoUDKeih.js", "./DddEcRjd.js", "../assets/JKs2gxZy.css", "./CgvsJPj0.js", "./cg0MgL0q.js", "./DlvjfAw4.js", "./eu9bpj01.js", "./B9BHz3Qv.js", "../assets/DUmUB2ME.css", "./DsBWUnLp.js", "./B6BMdhUL.js", "./B_F08zKx.js", "./D2R8QIxC.js", "./gPYhKO0R.js"]) => i.map(i => d[i]);
import { j as a4, r as a5, R as a6, a as a7, c as a8, G as a9, L as aa, X as ab, b as ac, P as ad, I as af, d as ag, A as ah, e as ai, f as aj, S as ak, g, F as al, M as am, h as ao, i as ap, u as aq, E as as, k, z as au, Q as av, l as aw, W as ax, Z as ay, m as az, C as aA, B as aB, n as aC, T as aD, o as aE, p as aF, q as aG, s as aH, t as aI, v as aJ, N as aK, w as aL, x as aM, y as aN, D as aO, H as aP } from "./CMTjp-pA.js";
import { _ as aQ } from "./CgvsJPj0.js";
import { getStoredOptionsSync as aR, initSettingsStore as aS, setStoredOptions as aT } from "./cg0MgL0q.js";
import { designConfig as aU } from "./DlvjfAw4.js";
import { LANGUAGES, detectLanguage, resolveLanguage, nextLanguage, languageLabel, t as tr } from "./i18n.js";
// Logo source. Kept in one place because it is referenced from three spots
// (navbar, the asset precache list and the offline/unsupported-browser page).
// Note this is NOT the local ./logo.svg that ships in the bundle.
// raw.githubusercontent.com serves the branch tip with no CDN cache, which is
// what we want right after a push; jsDelivr is the fallback in case raw.github
// is unreachable (blocked/captive network) and `onError` fires.
const LOGO_URL = "https://raw.githubusercontent.com/zenith-kamo/DogeUB-Plus/refs/heads/main/src/logo.svg";
const LOGO_FALLBACK_URL = "https://cdn.jsdelivr.net/gh/zenith-kamo/DogeUB-Plus@main/src/logo.svg";
const LOGO_URLS = [LOGO_URL, LOGO_FALLBACK_URL];
const logoFallback = aV => {
  const b2 = aV?.currentTarget;
  // Swap to the next source once; if every candidate failed, leave it alone so
  // the img keeps whatever the browser managed to show.
  const b3 = b2?.dataset?.logoFallbackUsed === "1" ? -1 : LOGO_URLS.findIndex(b4 => b2?.getAttribute("src") === b4);
  const b5 = b3 === -1 ? -1 : b3 + 1;
  if (b5 <= 0 || b5 >= LOGO_URLS.length) return;
  if (b2) b2.dataset.logoFallbackUsed = "1";
  b2?.setAttribute("src", LOGO_URLS[b5]);
};
function Q() {
  const uL = uLang();
  return a4.jsx("div", {
    className: "fixed inset-0 z-9999 flex items-center justify-center bg-inherit",
    children: a4.jsx("h1", {
      className: "text-2xl font-semibold text-gray-300",
      children: tr("loading", uL)
    })
  });
}
// Language state, shared through a module-level hub so the toggle and every
// screen that shows text agree without threading a context through.
// `language` is the user's override (null = follow the browser); `lang` is the
// effective language actually used for strings.
let aq0 = null;
const langHub = {
  listeners: new Set(),
  get() {
    return aq0;
  },
  set(aV) {
    aq0 = aV;
    langHub.listeners.forEach(aW => aW(aV));
  }
};
const useLang = () => {
  const [aV, aW] = a5.useState(() => resolveLanguage(aR().language));
  a5.useEffect(() => {
    const aX = aY => aW(resolveLanguage(aY));
    langHub.listeners.add(aX);
    // Re-pick up the stored override once the settings store has hydrated;
    // getStoredOptionsSync is empty on the very first render.
    aS?.().then?.(() => aX(aR().language)).catch(() => {});
    return () => langHub.listeners.delete(aX);
  }, []);
  const aY = a5.useCallback(aZ => {
    langHub.set(aZ ?? null);
    aT({
      language: aZ ?? null
    }).catch(() => {});
  }, []);
  return [aV, aY];
};

// Screens that only need to *read* the language use this. Kept separate from
// useLang so a screen cannot accidentally reset the choice.
const uLang = () => {
  const [aV] = useLang();
  return aV;
};

// The switch itself. Sits to the left of the quick links, as asked.
const LangSwitch = ({
  className: aV
}) => {
  const [aW, aX] = useLang();
  const aY = LANGUAGES.findIndex(aZ => aZ.code === aW);
  const b2 = LANGUAGES[aY < 0 ? 0 : aY];
  return a4.jsxs("button", {
    type: "button",
    onClick: () => {
      const b3 = LANGUAGES[(aY + 1) % LANGUAGES.length];
      aX(b3.code);
    },
    title: `Language: ${b2.label} (click to switch)`,
    "aria-label": `Language: ${b2.label}`,
    className: ac("flex flex-col items-center justify-center relative group w-20 h-[5.5rem] rounded-md border-transparent cursor-pointer duration-200 ease-in-out", "border hover:border-[#4f4f4f1c]", aV),
    children: [a4.jsx("div", {
      className: "w-[2.5rem] h-[2.5rem] flex items-center justify-center rounded-full bg-[#6d6d6d73] text-sm font-bold tracking-wider",
      children: b2.short
    }), a4.jsx("div", {
      className: "mt-3 text-sm font-medium text-center w-full px-1 overflow-hidden whitespace-nowrap text-ellipsis",
      children: b2.label
    })]
  });
};
const Y = a5.memo(({
  pages: aV
}) => a4.jsx(a5.Suspense, {
  fallback: a4.jsx(Q, {}),
  children: a4.jsx(a6, {
    children: aV.map((aW, aX) => a4.jsx(a7, {
      path: aW.path,
      element: aW.element
    }, `${aW.path}-${aX}`))
  })
}));
Y.displayName = "Routing";
const X = a8(aV => ({
  tabs: [{
    title: "New Tab",
    id: crypto.randomUUID(),
    url: "tabs://new",
    active: true,
    history: ["tabs://new"],
    historyIndex: 0,
    isLoading: false
  }],
  frameRefs: null,
  showTabs: false,
  showMenu: false,
  iframeUrls: {},
  activeFrameRef: null,
  showUI: true,
  zoomLevels: {},
  iframeReloads: {},
  wispStatus: null,
  setWispStatus: aW => aV({
    wispStatus: aW
  }),
  runtimeReady: false,
  setRuntimeReady: aW => aV({
    runtimeReady: aW
  }),
  warm: false,
  requestWarm: () => aV({
    warm: true
  }),
  toggleUI: () => aV(aW => ({
    showUI: !aW.showUI
  })),
  setZoom: (aW, aX, aY) => {
    const b0 = aY?.current;
    if (b0) {
      b0.style.transform = `scale(${aX / 100})`;
      b0.style.transformOrigin = "top left";
      b0.style.width = 100 / (aX / 100) + "%";
      b0.style.height = 100 / (aX / 100) + "%";
    }
    aV(b1 => ({
      zoomLevels: {
        ...b1.zoomLevels,
        [aW]: aX
      }
    }));
  },
  resetZoom: (aW, aX) => {
    const aY = aX?.current;
    if (aY) {
      aY.style.transform = "";
      aY.style.width = "";
      aY.style.height = "";
    }
    aV(aZ => ({
      zoomLevels: {
        ...aZ.zoomLevels,
        [aW]: 100
      }
    }));
  },
  setShowTabs: aW => aV({
    showTabs: aW
  }),
  toggleTabs: () => aV(aW => ({
    showTabs: !aW.showTabs
  })),
  toggleMenu: () => aV(aW => ({
    showMenu: !aW.showMenu
  })),
  setFrameRefs: aW => aV({
    frameRefs: aW
  }),
  addTab: aW => aV(aX => ({
    tabs: [...aX.tabs, {
      ...aW,
      history: [aW.url || "tabs://new"],
      historyIndex: 0,
      isLoading: false
    }]
  })),
  removeTab: aW => aV(aX => ({
    tabs: aX.tabs.filter(({
      id: aY
    }) => aY != aW)
  })),
  setActive: aW => aV(aX => ({
    tabs: aX.tabs.map(aY => ({
      ...aY,
      active: aY.id === aW
    }))
  })),
  setLastActive: aW => aV(aX => {
    const aZ = aX.tabs.findIndex(b1 => b1.id === aW);
    const b0 = aZ > 0 ? aZ - 1 : aZ + 1;
    return {
      tabs: aX.tabs.map((b1, b2) => ({
        ...b1,
        active: b2 === b0
      }))
    };
  }),
  updateUrl: (aW, aX, aY = true) => aV(aZ => ({
    tabs: aZ.tabs.map(b0 => {
      if (b0.id !== aW) {
        return b0;
      }
      if (!aX || typeof aX == "string" && aX.trim() === "") {
        return b0;
      }
      if (aY) {
        const b2 = [...b0.history.slice(0, b0.historyIndex + 1), aX];
        return {
          ...b0,
          url: aX,
          history: b2,
          historyIndex: b2.length - 1,
          isLoading: aX !== "tabs://new"
        };
      }
      return {
        ...b0,
        url: aX,
        isLoading: aX !== "tabs://new"
      };
    })
  })),
  updateTitle: (aW, aX) => aV(aY => ({
    tabs: aY.tabs.map(aZ => aZ.id === aW ? {
      ...aZ,
      title: aX
    } : aZ)
  })),
  setLoading: (aW, aX) => aV(aY => ({
    tabs: aY.tabs.map(aZ => aZ.id === aW ? {
      ...aZ,
      isLoading: aX
    } : aZ)
  })),
  reloadIframe: aW => aV(aX => ({
    iframeReloads: {
      ...aX.iframeReloads,
      [aW]: (aX.iframeReloads[aW] || 0) + 1
    }
  })),
  refreshTab: aW => {
    const aX = X.getState();
    const aY = aX.frameRefs?.current?.[aW];
    if (aY?.contentWindow) {
      aY.contentWindow.location.reload();
    }
  },
  goBack: (aW, aX) => {
    aV(aZ => {
      const b0 = aZ.tabs.map(b2 => {
        if (b2.id !== aW || b2.historyIndex <= 0) {
          return b2;
        }
        const b3 = b2.historyIndex - 1;
        const b4 = b2.history[b3];
        if (b4 === "tabs://new" && aX) {
          aX();
        }
        return {
          ...b2,
          url: b4,
          historyIndex: b3,
          isLoading: true
        };
      });
      const b1 = b0.find(b2 => b2.id === aW);
      return {
        tabs: b0,
        iframeUrls: b1 ? {
          ...aZ.iframeUrls,
          [aW]: b1.url
        } : aZ.iframeUrls
      };
    });
  },
  goForward: aW => {
    aV(aY => {
      const aZ = aY.tabs.map(b1 => {
        if (b1.id !== aW || b1.historyIndex >= b1.history.length - 1) {
          return b1;
        }
        const b2 = b1.historyIndex + 1;
        return {
          ...b1,
          url: b1.history[b2],
          historyIndex: b2,
          isLoading: true
        };
      });
      const b0 = aZ.find(b1 => b1.id === aW);
      return {
        tabs: aZ,
        iframeUrls: b0 ? {
          ...aY.iframeUrls,
          [aW]: b0.url
        } : aY.iframeUrls
      };
    });
  },
  setIframeUrl: (aW, aX) => aV(aY => ({
    iframeUrls: {
      ...aY.iframeUrls,
      [aW]: aX
    }
  })),
  updateActiveFrameRef: aW => aV({
    activeFrameRef: aW
  }),
  clearStore: ({
    showTb: aW
  }) => aV(() => ({
    tabs: [{
      title: "New Tab",
      id: crypto.randomUUID(),
      url: "tabs://new",
      active: true,
      history: ["tabs://new"],
      historyIndex: 0,
      isLoading: false
    }],
    frameRefs: null,
    showTabs: aW,
    iframeUrls: {},
    iframeReloads: {}
  }))
}));
const ee = a5.createContext();
const te = ({
  children: aV
}) => {
  const [aX, aY] = a5.useState(aR);
  a5.useEffect(() => {
    let b1 = true;
    aS().then(b2 => {
      if (b1) {
        aY(b2);
      }
    });
    return () => {
      b1 = false;
    };
  }, []);
  const aZ = a5.useCallback((b1, b2 = true) => {
    if (!b1 || typeof b1 != "object") {
      return;
    }
    const b3 = {
      ...aR(),
      ...b1
    };
    aT(b3);
    if (b2) {
      aY(b3);
    }
  }, []);
  const b0 = a5.useMemo(() => ({
    options: aX,
    updateOption: aZ
  }), [aX, aZ]);
  return a4.jsx(ee.Provider, {
    value: b0,
    children: aV
  });
};
const ne = () => {
  const aW = a5.useContext(ee);
  if (!aW) {
    throw new Error("useOptions must be used within an OptionsProvider");
  }
  return aW;
};
const re = () => {
  const aW = X(b4 => b4.tabs);
  const aX = X(b4 => b4.addTab);
  const aY = X(b4 => b4.removeTab);
  const aZ = X(b4 => b4.setActive);
  const b0 = X(b4 => b4.showTabs);
  const b1 = X(b4 => b4.setLastActive);
  const b2 = X(b4 => b4.showUI);
  const {
    options: b3
  } = ne();
  return a4.jsxs("div", {
    className: ac("h-10 items-center overflow-hidden gap-1 px-1", b0 && b2 ? "flex" : "hidden"),
    style: {
      backgroundColor: b3.tabBarColor || "#070e15"
    },
    children: [aW.map(({
      title: b4,
      id: b5,
      active: b6,
      isLoading: b7,
      url: b8
    }) => {
      const ba = b8 === "tabs://new" || !b7;
      return a4.jsxs("div", {
        className: ac("flex flex-1 flex-shrink px-2 h-[calc(100%-7px)] min-w-[60px] max-w-[200px]", "items-center border rounded-md duration-150"),
        onClick: () => aZ(b5),
        style: {
          backgroundColor: b6 ? b3.tabColor || "#111e2fb0" : "",
          borderColor: b6 ? b3.tabOutline || "#344646" : "#ffffff0c"
        },
        children: [ba ? a4.jsx(a9, {
          size: 15,
          className: "flex-shrink-0"
        }) : a4.jsx(aa, {
          size: 15,
          className: "flex-shrink-0 animate-spin"
        }), a4.jsx("span", {
          className: "truncate text-[0.79rem] ml-1 min-w-0",
          children: b8 === "tabs://new" ? "New Tab" : b4
        }), a4.jsx(ab, {
          size: 13,
          className: ac("ml-auto flex-shrink-0 duration-200", aW.length < 2 ? "cursor-not-allowed opacity-50" : "cursor-pointer"),
          onClick: bb => {
            bb.stopPropagation();
            if (aW.length > 1) {
              if (b6) {
                b1(b5);
              }
              aY(b5);
            }
          }
        })]
      }, b5);
    }), a4.jsx("button", {
      disabled: aW.length >= 20,
      className: ac("flex-none mx-1 w-6 h-6", "flex items-center justify-center", "duration-100 rounded-lg", b3.type != "light" ? "hover:bg-[#ffffff1e]" : "hover:bg-[#a7a7a7]", aW.length >= 20 ? "cursor-not-allowed opacity-50 hover:bg-transparent" : ""),
      onClick: () => {
        if (aW.length < 20) {
          const b4 = crypto.randomUUID();
          aX({
            title: "New Tab",
            id: b4,
            url: "tabs://new"
          });
          aZ(b4);
        }
      },
      children: a4.jsx(ad, {
        size: 15
      })
    })]
  });
};
const se = new TextEncoder();
const oe = new TextDecoder();
const ae = Array.from({
  length: 256
}, (aV, aW) => aW.toString(16).padStart(2, "0"));
const ie = new Int8Array(128).fill(-1);
for (let fr = 0; fr < 16; fr++) {
  ie["0123456789abcdef".charCodeAt(fr)] = fr;
  ie["0123456789ABCDEF".charCodeAt(fr)] = fr;
}
const le = se.encode(btoa(new Date().toISOString().slice(0, 10) + location.host).split("").reverse().join("").slice(6));
const ce = aV => {
  if (!aV) {
    return aV;
  }
  try {
    const aX = se.encode(aV);
    let aY = "";
    for (let aZ = 0; aZ < aX.length; aZ++) {
      aY += ae[aX[aZ] ^ le[aZ & 7]];
    }
    return aY;
  } catch {
    return aV;
  }
};
const de = aV => {
  if (!aV) {
    return aV;
  }
  try {
    const aX = aV.length;
    let aY = 0;
    while (aY < aX) {
      const b0 = aV.charCodeAt(aY);
      if (b0 > 127 || ie[b0] < 0) {
        break;
      }
      aY++;
    }
    if (aY < 2 || aY & 1) {
      return decodeURIComponent(aV);
    }
    const aZ = new Uint8Array(aY >> 1);
    for (let b1 = 0, b2 = 0; b2 < aY; b1++, b2 += 2) {
      aZ[b1] = (ie[aV.charCodeAt(b2)] << 4 | ie[aV.charCodeAt(b2 + 1)]) ^ le[b1 & 7];
    }
    return oe.decode(aZ) + aV.slice(aY);
  } catch {
    return decodeURIComponent(aV);
  }
};
const ue = 2592000000;
const me = 67108864;
const fe = 524288;
const he = new Set(["range", "authorization", "if-none-match", "if-modified-since", "if-range"]);
const pe = new Set(["accept-encoding", "origin"]);
let ge = null;
let we = 0;
let ye = 0;
const xe = new Map();
const be = new Map();
const ve = () => typeof caches == "undefined" ? Promise.resolve(null) : ge ||= caches.open("dogeub-px-v1").catch(() => null);
const je = aV => {
  const aX = {};
  if (!Array.isArray(aV)) {
    return aX;
  }
  for (let aY = 0; aY < aV.length; aY++) {
    const [aZ, b0] = aV[aY];
    const b1 = aZ.toLowerCase();
    aX[b1] = b1 in aX ? `${aX[b1]}, ${b0}` : String(b0);
  }
  return aX;
};
const ke = aV => {
  const aX = (aV["cache-control"] || "").toLowerCase();
  if (aX.includes("no-store") || aX.includes("private") || "set-cookie" in aV) {
    return null;
  }
  const aY = (aV["content-type"] || "").toLowerCase();
  if (aY.includes("text/html") || aY.includes("text/event-stream") || aY.startsWith("video/") || aY.startsWith("audio/") || aY.startsWith("multipart/")) {
    return null;
  }
  if (Number(aV["content-length"]) > me) {
    return null;
  }
  if (aV.vary) {
    const b1 = aV.vary.toLowerCase().split(",");
    for (let b2 = 0; b2 < b1.length; b2++) {
      const b3 = b1[b2].trim();
      if (b3 && !pe.has(b3)) {
        return null;
      }
    }
  }
  const aZ = /(?:^|[\s,])max-age\s*=\s*"?(\d+)/.exec(aX);
  let b0 = aZ ? Math.min(Number(aZ[1]) * 1000, ue) : aX.includes("immutable") ? ue : 0;
  if (aX.includes("no-cache")) {
    b0 = 0;
  }
  b0 = Math.max(0, b0 - (Number(aV.age) || 0) * 1000);
  if (b0 || aV.etag || aV["last-modified"]) {
    return b0;
  } else {
    return null;
  }
};
const Ce = (aV, aW) => ({
  body: aV,
  headers: aW.h,
  status: 200,
  statusText: aW.s
});
const Ne = (aV, aW, aX, aY, aZ) => {
  const b0 = {
    ISCqi: function (b4, b5) {
      return b4 > b5;
    },
    nfYnp: function (b4, b5) {
      return b4 - b5;
    },
    XSLAq: function (b4) {
      return b4();
    },
    RSWkb: function (b4, b5) {
      return b4 > b5;
    },
    FMAJY: function (b4, b5) {
      return b4?.(b5);
    },
    DEOkI: function (b4, b5) {
      return b4 > b5;
    },
    KlEKz: function (b4, b5) {
      return b4 <= b5;
    },
    vrrgm: function (b4) {
      return b4();
    },
    BHJFU: function (b4, b5) {
      return b4(b5);
    },
    KoOrP: function (b4, b5) {
      return b4 != b5;
    },
    igfil: function (b4, b5) {
      return b4?.(b5);
    },
    PidSS: "last-modified"
  };
  if (!aW.body || b0.KoOrP("function", typeof aW.body.tee)) {
    b0.igfil(aZ, null);
    return aW;
  }
  const b1 = {
    h: aW.headers,
    s: aW.statusText || "",
    t: Date.now(),
    f: aY,
    etag: aX.etag || "",
    lm: aX[b0.PidSS] || ""
  };
  const [b2, b3] = aW.body.tee();
  (async () => {
    try {
      const b4 = new Uint8Array(await new Response(b3).arrayBuffer());
      b0.FMAJY(aZ, {
        buf: b4,
        headers: aW.headers,
        status: aW.status,
        statusText: aW.statusText
      });
      if (b0.DEOkI(b4.byteLength, me)) {
        return;
      }
      if (b0.DEOkI(aY, 0) && b0.KlEKz(b4.byteLength, fe)) {
        ((b6, b7) => {
          const b8 = xe.get(b6);
          if (b8) {
            ye -= b8.buf.byteLength;
            xe.delete(b6);
          }
          if (!b0.ISCqi(b7.buf.byteLength, fe)) {
            xe.set(b6, b7);
            ye += b7.buf.byteLength;
            for (const [b9, ba] of xe) {
              if (ye <= 16777216) {
                break;
              }
              xe.delete(b9);
              ye -= ba.buf.byteLength;
            }
          }
        })(aV, {
          buf: b4,
          meta: b1
        });
      }
      const b5 = await b0.vrrgm(ve);
      if (b5) {
        await b5.put(aV, new Response(b4, {
          headers: {
            "x-m": b0.BHJFU(encodeURIComponent, JSON.stringify(b1))
          }
        }));
        await (async () => {
          const b6 = Date.now();
          if (b0.nfYnp(b6, we) < 600000) {
            return;
          }
          we = b6;
          const b7 = await b0.XSLAq(ve);
          if (!b7) {
            return;
          }
          const b8 = await b7.keys();
          if (b0.RSWkb(b8.length, 2000)) {
            const b9 = b8.slice(0, b8.length - Math.floor(1600));
            await Promise.all(b9.map(ba => b7.delete(ba)));
          }
        })();
      }
    } catch {
      b0.FMAJY(aZ, null);
    }
  })();
  return {
    body: b2,
    headers: aW.headers,
    status: aW.status,
    statusText: aW.statusText
  };
};
async function Se(aV, aW, aX, aY, aZ, b0) {
  const b1 = {
    aexbo: function (b7, b8) {
      return b7 === b8;
    },
    IVpPV: function (b7, b8) {
      return b7(b8);
    },
    ZlpZI: function (b7, b8) {
      return b7 === b8;
    },
    lwGNt: "iframe",
    syBpu: "cache-control",
    QYPZL: function (b7, b8, b9, ba, bb, bc) {
      return b7(b8, b9, ba, bb, bc);
    },
    TihtX: "GET",
    snaty: function (b7, b8) {
      return b7 !== b8;
    },
    bMEzu: function (b7, b8) {
      return b7?.(b8);
    },
    wgjJH: function (b7, b8, b9, ba, bb, bc) {
      return b7(b8, b9, ba, bb, bc);
    },
    jJSiW: function (b7, b8) {
      return b7 !== b8;
    },
    pglrH: "http:",
    ttDEX: function (b7, b8, b9, ba, bb, bc) {
      return b7(b8, b9, ba, bb, bc);
    },
    RqbQE: function (b7, b8) {
      return b7 - b8;
    },
    oyonR: function (b7, b8, b9) {
      return b7(b8, b9);
    },
    GUqWo: function (b7) {
      return b7();
    },
    GvYEA: function (b7, b8) {
      return b7(b8);
    },
    hrSvd: "x-m",
    SIGTh: function (b7, b8) {
      return b7 - b8;
    },
    PAGmW: "if-none-match",
    SiKwY: "if-modified-since",
    qVJSt: function (b7, b8) {
      return b7 === b8;
    },
    eBLKo: function (b7, b8) {
      return b7(b8);
    },
    Vveke: function (b7, b8) {
      return b7(b8);
    },
    NGqZF: function (b7, b8, b9) {
      return b7(b8, b9);
    },
    pesMy: function (b7, b8) {
      return b7(b8);
    },
    vydLJ: function (b7, b8, b9, ba, bb) {
      return b7(b8, b9, ba, bb);
    }
  };
  if (b1.TihtX !== aW || aX || b1.jJSiW("https:", aV.protocol) && b1.snaty(b1.pglrH, aV.protocol) || (b7 => {
    if (!Array.isArray(b7)) {
      return false;
    }
    for (let b8 = 0; b8 < b7.length; b8++) {
      const b9 = b7[b8][0].toLowerCase();
      if (he.has(b9)) {
        return true;
      }
      if (b1.aexbo("sec-fetch-dest", b9)) {
        const ba = b1.IVpPV(String, b7[b8][1]).toLowerCase();
        if (b1.ZlpZI("document", ba) || b1.lwGNt === ba) {
          return true;
        }
      }
      if (b1.aexbo(b1.syBpu, b9) && b1.IVpPV(String, b7[b8][1]).toLowerCase().includes("no-store")) {
        return true;
      }
    }
    return false;
  })(aY)) {
    return b1.ttDEX(b0, aV, aW, aX, aY, aZ);
  }
  const b2 = aV.href;
  const b3 = Date.now();
  const b4 = xe.get(b2);
  if (b4 && b1.RqbQE(b3, b4.meta.t) < b4.meta.f) {
    return b1.oyonR(Ce, new Response(b4.buf).body, b4.meta);
  }
  const b5 = await b1.GUqWo(ve);
  const b6 = b5 ? await b5.match(b2) : null;
  if (b6) {
    let b7 = null;
    try {
      b7 = JSON.parse(b1.GvYEA(decodeURIComponent, b6.headers.get(b1.hrSvd) || ""));
    } catch {
      b7 = null;
    }
    if (b7) {
      if (b1.SIGTh(b3, b7.t) < b7.f) {
        return Ce(b6.body, b7);
      }
      const b8 = b7.etag ? [b1.PAGmW, b7.etag] : b7.lm ? [b1.SiKwY, b7.lm] : null;
      if (b8) {
        const b9 = await b0(aV, b1.TihtX, null, [...aY, b8], aZ);
        if (b1.qVJSt(304, b9.status)) {
          const ba = b1.GvYEA(ke, {
            ...b1.eBLKo(je, b7.h),
            ...b1.Vveke(je, b9.headers)
          });
          const bb = {
            ...b7,
            t: Date.now(),
            f: ba ?? b7.f
          };
          if (b5 && b6.body) {
            const [bc, bd] = b6.body.tee();
            b5.put(b2, new Response(bd, {
              headers: {
                "x-m": b1.GvYEA(encodeURIComponent, JSON.stringify(bb))
              }
            })).catch(() => {});
            return Ce(bc, bb);
          }
          return b1.NGqZF(Ce, b6.body, bb);
        }
        if (b1.qVJSt(200, b9.status) && b9.body) {
          const bf = b1.IVpPV(je, b9.headers);
          const bg = b1.pesMy(ke, bf);
          if (bg === null) {
            return b9;
          } else {
            return b1.vydLJ(Ne, b2, b9, bf, bg);
          }
        }
        return b9;
      }
    }
  }
  return (async (bh, bi, bj, bk, bl) => {
    const bm = be.get(bh);
    if (bm) {
      const bp = await bm;
      if (bp) {
        return {
          body: new Response(bp.buf).body,
          headers: bp.headers,
          status: bp.status,
          statusText: bp.statusText
        };
      }
    }
    let bo = null;
    if (!bk && /\.(?:m?js|css|woff2?|ttf|otf|wasm|svg|png|jpe?g|webp|avif|gif|ico)(?:\?|$)/i.test(bi.pathname)) {
      let bq;
      const br = new Promise(bs => {
        bq = bs;
      });
      be.set(bh, br);
      bo = bs => {
        be.delete(bh);
        bq(bs);
      };
    }
    try {
      const bs = await b1.QYPZL(bl, bi, b1.TihtX, null, bj, bk);
      if (b1.snaty(200, bs.status) || !bs.body) {
        bo?.(null);
        return bs;
      }
      const bu = je(bs.headers);
      const bv = b1.IVpPV(ke, bu);
      if (bv === null) {
        b1.bMEzu(bo, null);
        return bs;
      } else {
        return b1.wgjJH(Ne, bh, bs, bu, bv, bo);
      }
    } catch (bw) {
      bo?.(null);
      throw bw;
    }
  })(b2, aV, aY, aZ, b0);
}
const Ee = Symbol.for("controller frame handle");
const Le = /^[a-z0-9]+\/[a-z0-9]+\/(.*)$/;
const Te = ["Internal Service Worker Error", "This page is no longer connected to the proxy"];
const Re = aV => new URL(`./${aV}`, location.href).pathname;
const ze = aV => `${Re(aV)}?v=2.0.67-alpha.2-0.0.14-2.0.6-aedf87`;
let Ae = null;
const Pe = () => Ae ||= Re("k/");
const Ue = {
  controller: null,
  frame: null,
  codec: null,
  transport: null,
  rawClient: null,
  boot: null,
  scripts: null,
  libcurlMod: null,
  wasmWarm: false,
  transportChain: Promise.resolve(),
  transportWaiters: []
};
const Ie = aV => typeof $scramjetController != "undefined" ? Promise.resolve() : (Ue.scripts ||= Promise.all(aV.map(aW => new Promise((aX, aY) => {
  const aZ = document.createElement("script");
  aZ.src = aW;
  aZ.async = false;
  aZ.onload = aX;
  aZ.onerror = () => aY(new Error(`failed to load ${aW}`));
  document.head.appendChild(aZ);
}))).catch(aW => {
  Ue.scripts = null;
  throw aW;
}), Ue.scripts);
const De = () => {
  if (!Ue.libcurlMod) {
    const aW = `${location.origin}${ze("x/c.mjs")}`;
    Ue.libcurlMod = Function("u", "return import(u)")(aW).catch(aX => {
      Ue.libcurlMod = null;
      throw aX;
    });
  }
  return Ue.libcurlMod;
};
const $e = (aV, aW, aX) => Promise.race([aV, new Promise((aY, aZ) => setTimeout(() => aZ(new Error(aX)), aW))]);
const _e = aV => aV.endsWith("/") ? aV : `${aV}/`;
const We = [8000, 8000, 12000];
const Me = [300, 1200];
const Be = [32, 10, 8];
const qe = new Set();
const Oe = new Set();
const Fe = () => {
  if (window.WebSocket.dubTracked) {
    return;
  }
  const aW = window.WebSocket;
  class aX extends aW {
    constructor(aY, aZ) {
      super(aY, aZ);
      if (qe.has(String(aY))) {
        this.lastActivity = Date.now();
        Oe.add(this);
        this.addEventListener("message", () => {
          this.lastActivity = Date.now();
        });
        this.addEventListener("close", () => Oe.delete(this));
      }
    }
  }
  aX.dubTracked = true;
  window.WebSocket = aX;
};
const Ke = () => {
  const aW = Date.now();
  for (const aX of Oe) {
    if (aW - aX.lastActivity < 4000) {
      return true;
    }
  }
  return false;
};
const Ge = () => {
  const aV = Date.now();
  for (const aW of Oe) {
    if (aV - aW.lastActivity > 4000) {
      aW.close();
    }
  }
};
let Ve = [];
let He = null;
let Ze = 0;
let Je = null;
let Qe = null;
let Ye = 0;
let Xe = 0;
const et = () => {
  const aW = Date.now();
  if (!!He && !Je && !(aW - Ze <= 60000)) {
    Ze = aW;
    Ve = [];
    Je = Promise.resolve(He(Ue.transport?.wisp)).catch(() => {}).finally(() => {
      Je = null;
    });
  }
};
const tt = () => {
  const aW = Date.now();
  Ve = Ve.filter(aX => aW - aX < 60000);
  Ve.push(aW);
  if (Ve.length >= 4) {
    et();
  }
  Ge();
};
const nt = (aV, aW) => {
  if (Qe) {
    return Qe;
  }
  if (Ye > aW || Date.now() - Xe < 30000) {
    return null;
  }
  const aY = new AbortController();
  const aZ = setTimeout(() => aY.abort(), 5000);
  Qe = aV.request(new URL("https://www.gstatic.com/generate_204"), "GET", null, [], aY.signal).then(b0 => {
    Xe = Date.now();
    Ye = Xe;
    b0.body?.cancel?.().catch(() => {});
  }).catch(() => et()).finally(() => {
    clearTimeout(aZ);
    Qe = null;
  });
  return Qe;
};
const rt = /code (7|35|56):/;
const st = /code (7|35):/;
const ot = /code 7:/;
const at = new Set(["rawcdn.githack.com", "raw.githack.com"]);
const it = aV => {
  const aX = async (aY, aZ, b0, b1, b2) => {
    const b3 = ((b6, b7) => at.has(b6.hostname) ? b7.map(([b8, b9]) => b8.toLowerCase() === "sec-fetch-dest" && b9 === "document" ? [b8, "iframe"] : [b8, b9]) : b7)(aY, b1);
    const b4 = (aZ === "GET" || aZ === "HEAD") && !b0;
    const b5 = !(b0 instanceof ReadableStream);
    for (let b6 = 0;; b6++) {
      const b7 = new AbortController();
      const b8 = () => b7.abort();
      b2?.addEventListener("abort", b8, {
        once: true
      });
      const b9 = Date.now();
      let ba = null;
      const bb = () => {
        if (Ke() && Date.now() - b9 < 60000) {
          ba = setTimeout(bb, 1000);
        } else {
          tt();
          b8();
        }
      };
      if (b4) {
        ba = setTimeout(bb, We[b6]);
      }
      const bc = Ue.rawClient || aV;
      try {
        const bd = await bc.request(aY, aZ, b0, b3, b7.signal);
        Ye = Date.now();
        return bd;
      } catch (bf) {
        const bg = String(bf?.message || bf);
        if (rt.test(bg)) {
          Ge();
        }
        const bh = ot.test(bg) ? nt(bc, b9) : null;
        if (!b4 && (!b5 || !st.test(bg)) || b6 >= Me.length || b2?.aborted) {
          throw bf;
        }
        if (bh) {
          await bh;
        }
        if (Je) {
          await Je;
        }
      } finally {
        clearTimeout(ba);
        b2?.removeEventListener("abort", b8);
      }
      await new Promise(bi => setTimeout(bi, Me[b6]));
    }
  };
  return {
    ready: true,
    wisp: aV.wisp,
    init: async () => {},
    meta: async () => {},
    connect: (...aY) => aV.connect(...aY),
    request: (aY, aZ, b0, b1, b2) => Se(aY, aZ, b0, b1, b2, aX)
  };
};
const lt = aV => aV ? (Ue.transportChain = Ue.transportChain.then(async () => {
  const {
    LibcurlClient: aX
  } = await De();
  Fe();
  qe.add(_e(aV));
  const aY = new aX({
    wisp: _e(aV),
    connections: Be
  });
  await aY.init();
  const aZ = it(aY);
  Ue.rawClient = aY;
  Ue.transport = aZ;
  Ue.controller?.setTransport(aZ);
  Ue.transportWaiters.splice(0).forEach(b0 => b0(aZ));
}).catch(aW => {}), Ue.transportChain) : Ue.transportChain;
const ct = async aV => {
  if (aV?.active && !aV.installing && !aV.waiting) {
    aV.update?.().catch(() => {});
    return aV.active;
  }
  await aV?.update?.().catch(() => {});
  await $e((aY => new Promise(aZ => {
    if (!aY || aY.state === "activated" || aY.state === "redundant") {
      return aZ();
    }
    const b1 = () => {
      if (aY.state === "activated" || aY.state === "redundant") {
        aY.removeEventListener("statechange", b1);
        aZ();
      }
    };
    aY.addEventListener("statechange", b1);
  }))(aV?.installing || aV?.waiting), 10000, "scramjet service worker did not activate");
  const aX = aV?.active;
  if (!aX) {
    throw new Error("scramjet service worker is not active");
  }
  return aX;
};
const dt = async (aV, aW, aX) => {
  const aZ = new $scramjetController.Controller({
    serviceworker: aV,
    transport: aW,
    config: {
      prefix: Pe(),
      codec: Ue.codec,
      scramjetPath: ze("z/b.js"),
      injectPath: ze("z/d.js"),
      wasmPath: ze("z/a.w")
    },
    scramjetConfig: {
      flags: {
        sourcemaps: false,
        rewriterLogs: false,
        debugTrampolines: false,
        debugSourceURL: false
      }
    }
  });
  await $e(aZ.wait(), aX, "scramjet controller did not become ready");
  return aZ;
};
const ut = aV => {
  Ue.boot ||= (async () => {
    const aX = Ie([ze("z/b.js"), ze("z/c.js")]);
    const [aY, aZ] = await Promise.all([ct(aV), Ue.transport ? Promise.resolve(Ue.transport) : new Promise(b1 => Ue.transportWaiters.push(b1)), aX]);
    Ue.codec = (() => {
      const b1 = `const c=globalThis.__dubC||(globalThis.__dubC=(()=>{const hx=Array.from({length:256},(_,i)=>i.toString(16).padStart(2,'0')),hv=new Int8Array(128).fill(-1);for(let i=0;i<16;i++){hv['0123456789abcdef'.charCodeAt(i)]=i;hv['0123456789ABCDEF'.charCodeAt(i)]=i}return{te:new TextEncoder(),td:new TextDecoder(),hx,hv,k:[${Array.from(le.slice(0, 8))}]}})());`;
      return {
        encode: new Function("s", `if(!s)return s;${b1}const d=c.te.encode(s),hx=c.hx,k=c.k;let o='';for(let i=0;i<d.length;i++)o+=hx[d[i]^k[i&7]];return o;`),
        decode: new Function("s", `if(!s)return s;${b1}const hv=c.hv,k=c.k,n=s.length;let h=0;while(h<n){const x=s.charCodeAt(h);if(x>127||hv[x]<0)break;h++}if(h<2||h&1){try{return decodeURIComponent(s)}catch{return s}}const o=new Uint8Array(h>>1);for(let i=0,x=0;x<h;i++,x+=2)o[i]=((hv[s.charCodeAt(x)]<<4)|hv[s.charCodeAt(x+1)])^k[i&7];return c.td.decode(o)+s.slice(h);`)
      };
    })();
    const b0 = await dt(aY, aZ, 5000).catch(async () => dt(await ct(aV), Ue.transport || aZ, 10000));
    Ue.controller = b0;
    Ue.frame = b0.createFrame(document.createElement("iframe"));
    if (Ue.transport && Ue.transport !== aZ) {
      b0.setTransport(Ue.transport);
    }
    ((b1, b2) => {
      Object.defineProperty(b1, "guardServiceWorkerRevive", {
        configurable: true,
        get: () => true,
        set: () => {}
      });
      navigator.serviceWorker.addEventListener("message", b3 => {
        if (!b3.data?.$controller$swrevive) {
          return;
        }
        const b4 = b2.active;
        if (b4 && b3.source === b4) {
          b1.serviceWorkerController = b4;
          b1.setupMessagePort();
        }
      });
    })(b0, aV);
  })().catch(aW => {
    Ue.boot = null;
    throw aW;
  });
  return Ue.boot;
};
const mt = aV => {
  const aX = aV.match(Le);
  if (!aX) {
    return de(aV);
  }
  const aY = aX[1];
  if (Ue.codec) {
    return Ue.codec.decode(aY.split(/[?#]/)[0]);
  } else {
    return de(aY);
  }
};
const ft = aV => {
  if (!Ue.frame || !aV || typeof aV != "string") {
    return aV;
  }
  let aX;
  try {
    aX = new URL(aV, location.href);
  } catch {
    return aV;
  }
  const aY = Pe();
  if (aX.origin !== location.origin || !aX.pathname.startsWith(aY)) {
    return aV;
  }
  if (aX.pathname.startsWith(Ue.frame.prefix)) {
    return aV;
  }
  const aZ = mt(aX.pathname.slice(aY.length) + aX.search);
  if (/^https?:\/\//i.test(aZ || "")) {
    return location.origin + Ue.frame.prefix + Ue.codec.encode(aZ);
  } else {
    return aV;
  }
};
const ht = aV => {
  try {
    if (aV?.contentType !== "text/plain") {
      return false;
    }
    const aX = aV.body?.innerText || "";
    return Te.some(aY => aX.startsWith(aY));
  } catch {
    return false;
  }
};
const pt = new Set(["youtube.com", "youtu.be", "youtube-nocookie.com", "twitch.tv", "tiktok.com"].map(aV => aV.toLowerCase()));
let gt = null;
let wt = null;
const yt = (aV, aW = false, aX, aY = "https://www.google.com/search?q=") => {
  if (!gt) {
    gt = new URL("./q/r/", location.href).pathname;
    wt = new URL("./k/", location.href).pathname;
  }
  const {
    upwefix: b0,
    eggowaffle: b1
  } = {
    upwefix: gt,
    eggowaffle: wt
  };
  if (aW) {
    const b4 = aV.indexOf(b0);
    const b5 = aV.indexOf(b1);
    const b6 = b4 !== -1 ? de(aV.slice(b4 + b0.length)) : b5 !== -1 ? mt(aV.slice(b5 + b1.length)) : aV;
    if (b6.endsWith("/")) {
      return b6.slice(0, -1);
    } else {
      return b6;
    }
  }
  const b2 = ((b7, b8) => {
    const b9 = b7.trim();
    if (b9) {
      if (/^https?:\/\//i.test(b9) || /^[\w-]+\.[\w.-]+/i.test(b9) || b9.startsWith("localhost")) {
        if (b9.startsWith("http")) {
          return b9;
        } else {
          return `https://${b9}`;
        }
      } else {
        return b8 + encodeURIComponent(b9);
      }
    } else {
      return "";
    }
  })(aV, aY);
  if (!b2 || b2.trim() === "") {
    return null;
  }
  let b3;
  switch (aX) {
    case "uv":
      b3 = b0;
      break;
    case "scr":
      b3 = b1;
      break;
    default:
      b3 = (b7 => {
        let b8;
        try {
          b8 = new URL(b7).hostname.toLowerCase().replace(/^www\./, "");
        } catch {
          return false;
        }
        let b9 = b8;
        while (b9) {
          if (pt.has(b9)) {
            return true;
          }
          const ba = b9.indexOf(".");
          if (ba === -1) {
            break;
          }
          b9 = b9.slice(ba + 1);
        }
        return false;
      })(b2) ? b0 : b1;
  }
  return `${location.protocol}//${location.host}${b3}${ce(b2)}`;
};
const xt = () => {
  try {
    return;
  } catch {
    return;
  }
};
const bt = () => {
  try {
    return Boolean(navigator.connection?.saveData);
  } catch {
    return false;
  }
};
function vt() {
  const aW = X.getState();
  if ((({
    staticBuild: aX,
    saveData: aY,
    flag: aZ,
    alreadyWarm: b0
  }) => Boolean(aX) && !aY && aZ !== "false" && !b0)({
    staticBuild: true,
    saveData: bt(),
    flag: xt(),
    alreadyWarm: aW.warm
  })) {
    aW.requestWarm();
  }
}
function jt(aV = 300, aW = vt) {
  let aY = null;
  return {
    enter() {
      aY ||= setTimeout(() => {
        aY = null;
        aW();
      }, aV);
    },
    leave() {
      if (aY) {
        clearTimeout(aY);
      }
      aY = null;
    }
  };
}
const kt = aV => aV?.includes("q/r/") || aV?.includes("k/");
const Ct = aV => !aV || aV === "tabs://new" || aV.endsWith("/new");
const Nt = ({
  icon: aV,
  size: aW = 15,
  action: aX = () => alert("nothing here yet"),
  disabled: aY = false
}) => {
  const {
    options: b0
  } = ne();
  return a4.jsx("button", {
    className: ac("flex justify-center items-center", "h-6 w-7 rounded-md", aY ? "cursor-not-allowed opacity-70" : "", b0.type != "light" ? "hover:bg-[#fff3]" : "hover:bg-[#97979773]"),
    onClick: b1 => {
      if (!aY) {
        aX(b1);
      }
    },
    children: a4.jsx(aV, {
      size: aW
    })
  });
};
const St = () => {
  const uL = uLang();
  const [aW, aX] = a5.useState(() => af);
  const aY = X(bg => bg.tabs.find(bh => bh.active));
  const aZ = X(bg => bg.updateUrl);
  const b0 = X(bg => bg.refreshTab);
  const b1 = X(bg => bg.goBack);
  const b2 = X(bg => bg.goForward);
  const b3 = X(bg => bg.toggleTabs);
  const b4 = X(bg => bg.toggleMenu);
  const b5 = X(bg => bg.showUI);
  const b6 = aY?.id;
  const b7 = aY?.url;
  const b8 = X(bg => b6 ? bg.iframeUrls[b6] : undefined);
  const b9 = a5.useRef(null);
  const {
    options: ba
  } = ne();
  const bb = a5.useCallback(bg => {
    if (Ct(bg)) {
      aX(() => af);
    } else if (kt(bg)) {
      const bh = yt(bg, true, ba.prType || "auto", ba.engine || undefined);
      aX(() => bh.startsWith("https://") ? ag : af);
    } else {
      aX(() => af);
    }
  }, [ba.prType, ba.engine]);
  const bc = a5.useCallback(bg => {
    if (Ct(bg)) {
      return "";
    }
    if (kt(bg)) {
      const bh = yt(bg, true, ba.prType || "auto", ba.engine || undefined);
      if (bh.startsWith("https://")) {
        return bh.slice(8);
      } else {
        return bh;
      }
    }
    return bg;
  }, [ba.prType, ba.engine]);
  const [bd, bf] = a5.useState(() => bc(b7));
  a5.useEffect(() => {
    if (b7 === "tabs://new") {
      bf("");
      aX(() => af);
    } else if (b8 && b8 !== "about:blank") {
      bf(bc(b8));
      bb(b8);
    } else if (b7) {
      bf(bc(b7));
      bb(b7);
    }
  }, [b8, b6, b7, bc, bb]);
  return a4.jsxs("div", {
    className: ac("h-10 flex items-center overflow-hidden gap-1 px-2", b5 ? "" : "hidden"),
    children: [a4.jsx(Nt, {
      icon: ah,
      size: "17",
      action: () => b6 && b1(b6, () => {
        bf("");
      })
    }), a4.jsx(Nt, {
      icon: ai,
      size: "17",
      action: () => b6 && b2(b6)
    }), a4.jsx(Nt, {
      icon: aj,
      size: "16",
      action: () => b6 && b0(b6)
    }), a4.jsxs("div", {
      className: ac("h-[calc(100%-8px)] w-full", "rounded-lg border flex items-center px-2 ml-1 mr-1"),
      style: {
        backgroundColor: ba.omninputColor || "#06080d8f",
        borderColor: ba.type == "light" ? "#a1a1a173" : "#efefef30"
      },
      children: [a4.jsx(aW, {
        size: "15"
      }), a4.jsx("input", {
        className: "h-full w-full outline-0 text-[0.8rem] ml-2",
        placeholder: tr("searchPlaceholder", uL),
        onSelect: () => aX(() => ak),
        onBlur: () => bb(b8 || b7),
        value: bd,
        ref: b9,
        onChange: bg => {
          bf(bg.target.value);
          if (bg.target.value.trim()) {
            vt();
          }
        },
        onKeyDown: bg => {
          if (bg.key === "Enter" && b6) {
            const bh = bg.currentTarget.value.trim();
            if (!bh) {
              return;
            }
            const bi = yt(bh, false, ba.prType || "auto", ba.engine || undefined);
            if (bi) {
              aZ(b6, bi);
            }
            b9.current.blur();
          }
        }
      })]
    }), a4.jsx(Nt, {
      icon: g,
      size: "15",
      action: () => function (bg) {
        const bh = window.open();
        bh.document.body.style.margin = "0";
        bh.document.body.style.height = "100vh";
        const bi = bh.document.createElement("iframe");
        bi.style.border = "none";
        bi.style.width = "100%";
        bi.style.height = "100%";
        bi.style.margin = "0";
        bi.src = bg;
        bh.document.body.appendChild(bi);
      }(b7),
      disabled: b7 == "tabs://new"
    }), a4.jsx(Nt, {
      icon: al,
      size: "17",
      action: b3
    }), a4.jsx(Nt, {
      icon: am,
      size: "17",
      action: bg => {
        bg?.stopPropagation();
        b4();
      }
    })]
  });
};
function Et() {
  const uL = uLang();
  return a4.jsxs("div", {
    className: "flex flex-col items-center gap-2",
    children: [a4.jsx(ao, {
      size: 32
    }), a4.jsx("p", {
      className: "text-xl",
      children: tr("requestFailed", uL)
    }), a4.jsxs("div", {
      className: "text-center mt-1",
      children: [a4.jsx("p", {
        children: tr("wispNotFound", uL)
      }), a4.jsx("p", {
        className: "text-xs",
        children: tr("requestFailedHint", uL)
      })]
    })]
  });
}
const Lt = [0, 250, 1000, 3000];
function Tt(aV = setTimeout, aW = clearTimeout) {
  const aY = new Map();
  return {
    request(aZ, b0, b1) {
      const b3 = ((b6, b7) => {
        let b8 = aY.get(b6);
        if (!b8 || b8.url !== b7) {
          if (b8 && b8.timer) {
            aW(b8.timer);
          }
          b8 = {
            url: b7,
            count: 0,
            timer: null,
            exhausted: false
          };
          aY.set(b6, b8);
        }
        return b8;
      })(aZ, b0);
      if (b3.exhausted || b3.timer) {
        return "skip";
      }
      b5 = b3.count;
      const b4 = Number.isInteger(b5) && b5 >= 0 && b5 < Lt.length ? Lt[b5] : null;
      var b5;
      if (b4 === null) {
        b3.exhausted = true;
        return "exhausted";
      } else {
        b3.count += 1;
        b3.timer = aV(() => {
          b3.timer = null;
          b1();
        }, b4);
        return "scheduled";
      }
    },
    succeeded(aZ) {
      const b0 = aY.get(aZ);
      if (b0) {
        if (b0.timer) {
          aW(b0.timer);
        }
        aY.delete(aZ);
      }
    },
    dispose() {
      aY.forEach(aZ => aZ.timer && aW(aZ.timer));
      aY.clear();
    },
    peek: aZ => aY.get(aZ)
  };
}
function Rt(aV, aW, aX = setTimeout, aY = clearTimeout) {
  return new Promise(b0 => {
    const b1 = aX(() => b0("timeout"), aW);
    const b2 = b3 => {
      aY(b1);
      b0(b3);
    };
    Promise.resolve(aV).then(b2, () => b2("error"));
  });
}
function zt(aV) {
  if (!aV || aV.active) {
    return Promise.resolve();
  }
  const aX = aV.installing || aV.waiting;
  if (aX) {
    return new Promise(aY => {
      const b0 = () => {
        if (aX.state === "activated" || aX.state === "redundant") {
          aX.removeEventListener("statechange", b0);
          aY();
        }
      };
      aX.addEventListener("statechange", b0);
      b0();
    });
  } else {
    return Promise.resolve();
  }
}
const At = new Map();
const Pt = /^(\d{1,3}(\.\d{1,3}){3}|\[[0-9a-f:]+\])$/i;
const Ut = (aV, aW, aX) => {
  const aZ = (b0 => {
    try {
      const {
        protocol: b1,
        hostname: b2
      } = new URL(b0);
      if (b1 !== "http:" && b1 !== "https:") {
        return null;
      }
      const b3 = b2.toLowerCase().replace(/^www\./, "");
      if (!b3.includes(".") || Pt.test(b3) || b3.endsWith(".local")) {
        return null;
      } else {
        return b3.slice(0, 100);
      }
    } catch {
      return null;
    }
  })(aW);
  if (aZ && At.get(aV) !== aZ) {
    At.set(aV, aZ);
    try {
      ap.event("proxy_site", {
        site: aZ,
        engine: aX
      });
    } catch {
      return;
    }
  }
};
const It = {
  color: "59, 130, 246",
  size: 150,
  blur: 20,
  opacity: 0.4,
  transition: 200
};
function Dt(aV = {}) {
  const aX = a5.useRef(null);
  const aY = a5.useRef(null);
  const [aZ, b0] = a5.useState(false);
  const b1 = a5.useRef(false);
  const b2 = a5.useMemo(() => ({
    ...It,
    ...aV
  }), [aV]);
  const b3 = a5.useMemo(() => ({
    position: "absolute",
    pointerEvents: "none",
    zIndex: 10,
    width: `${b2.size}px`,
    height: `${b2.size}px`,
    background: `radial-gradient(circle, rgba(${b2.color}, ${b2.opacity}) 0%, rgba(${b2.color}, ${b2.opacity * 0.5}) 50%, transparent 70%)`,
    borderRadius: "50%",
    filter: `blur(${b2.blur}px)`,
    transition: `opacity ${b2.transition}ms ease-out`,
    willChange: "transform, opacity",
    transform: "translate3d(-50%, -50%, 0)"
  }), [b2.size, b2.color, b2.opacity, b2.blur, b2.transition]);
  const b4 = a5.useCallback(((b8, b9) => {
    let bb;
    return (...bc) => {
      if (!bb) {
        b8.apply(undefined, bc);
        bb = true;
        setTimeout(() => bb = false, b9);
      }
    };
  })(b8 => {
    if (!aX.current || !aY.current || !b1.current) {
      return;
    }
    const b9 = aX.current.getBoundingClientRect();
    const ba = b8.clientX - b9.left;
    const bb = b8.clientY - b9.top;
    aY.current.style.transform = `translate3d(${ba - b2.size / 2}px, ${bb - b2.size / 2}px, 0)`;
  }, 8), [b2.size]);
  const b5 = a5.useCallback(() => {
    b0(true);
    b1.current = true;
  }, []);
  const b6 = a5.useCallback(() => {
    b0(false);
    b1.current = false;
  }, []);
  a5.useEffect(() => {
    const b8 = aX.current;
    if (b8) {
      b8.addEventListener("mouseenter", b5, {
        passive: true
      });
      b8.addEventListener("mouseleave", b6, {
        passive: true
      });
      b8.addEventListener("mousemove", b4, {
        passive: true
      });
      return () => {
        b8.removeEventListener("mouseenter", b5);
        b8.removeEventListener("mouseleave", b6);
        b8.removeEventListener("mousemove", b4);
      };
    }
  }, [b5, b6, b4]);
  const b7 = a4.jsx("div", {
    ref: aY,
    style: {
      ...b3,
      opacity: aZ ? 1 : 0
    }
  });
  return {
    elementRef: aX,
    glowElement: b7,
    isHovering: aZ
  };
}
function $t({
  children: aV,
  className: aW = "",
  glowOptions: aX = {},
  as: aY = "div",
  style: aZ = {},
  ...b0
}) {
  const {
    elementRef: b1,
    glowElement: b2
  } = Dt(aX);
  const b3 = a5.useMemo(() => ({
    position: "relative",
    overflow: "hidden",
    isolation: "isolate",
    contain: "layout style paint",
    ...aZ
  }), [aZ]);
  return a4.jsxs(aY, {
    ref: b1,
    className: aW,
    style: b3,
    ...b0,
    children: [b2, aV]
  });
}
const _t = a5.memo(({
  options: aV,
  action: aW,
  width: aX,
  height: aY
}) => {
  const {
    options: b0
  } = ne();
  const b1 = a5.useMemo(() => ({
    ...(b0.type === "light" ? {
      filter: "invert(80%)"
    } : {}),
    ...{
      ...(aX && {
        width: aX
      }),
      ...(aY && {
        height: aY
      })
    }
  }), [b0.type, aX, aY]);
  const b2 = a5.useMemo(() => ac(aV, aW && "cursor-pointer duration-300 ease-out scale-[1.12] hover:scale-[1.15]", "select-none"), [aV, aW]);
  return a4.jsx("img", {
    src: LOGO_URL,
    onError: logoFallback,
    className: b2,
    id: "btn-logo",
    draggable: "false",
    alt: "logo",
    onClick: aW,
    style: b1
  });
});
_t.displayName = "Logo";
const Wt = {
  "nav-backgroundColor": "nid486h n18v0h6",
  searchBarColor: "ckyf5eb ev21h12 jym3a4r nokamb0 keslz0d",
  searchResultStyle: "fompkey mt8qhu7",
  "settings-panelColor": "fiflkhs q23d47j",
  "settings-contentColor": "axxaqp0",
  appsSearchColor: "o69jba1 qyqq8la ecl69ei aaggiql abcn3cg kqbcvoe",
  appItemColor: "ibhto3m jmt7zwv",
  "theme-default": "e8noh7u",
  "theme-mocha": "a1gsdsw",
  "theme-pink": "ezocyjl",
  "theme-dark": "c4c47zx",
  "theme-light": "etrcx0x",
  "theme-forest": "nlu9l7k",
  "theme-stellar": "q9ou7c9",
  "theme-paper": "i9zi9sq"
};
const Mt = a5.memo(function ({
  logo: aV = true,
  cls: aW,
  nav: aX = true,
  navigating: aY
}) {
  const uL = uLang();
  const [b0, b1] = a5.useState("");
  const [b2, b3] = a5.useState([]);
  const b4 = a5.useRef(null);
  const b5 = a5.useRef("");
  const b6 = aq();
  const {
    options: b7
  } = ne();
  const b8 = a5.useCallback(async bg => {
    if (bg.trim()) {
      b5.current = bg;
      try {
        const bh = await fetch("/return?q=" + encodeURIComponent(bg));
        if (!bh.ok) {
          return b3([]);
        }
        const bi = await bh.json();
        if (b5.current !== bg) {
          return;
        }
        const bj = Array.isArray(bi) ? bi.filter(bk => bk.phrase).slice(0, 4) : [];
        a5.startTransition(() => b3(bj));
      } catch {
        if (b5.current === bg) {
          b3([]);
        }
      }
    } else {
      b3([]);
    }
  }, []);
  const b9 = bg => {
    if (aX) {
      b6("/search", {
        state: {
          url: bg
        }
      });
    } else {
      const bh = aY.process(bg);
      if (bh) {
        aY.go(aY.id, bh);
      }
    }
  };
  const ba = a5.useCallback(bg => {
    const bh = bg.target.value;
    b1(bh);
    if (b4.current) {
      clearTimeout(b4.current);
    }
    if (!bh.trim()) {
      b5.current = "";
      b3([]);
      return;
    }
    vt();
    b4.current = setTimeout(() => b8(bh), 300);
  }, [b8]);
  const bb = a5.useCallback(bg => {
    if (bg.key !== "Enter") {
      return;
    }
    const bh = b0.trim();
    if (bh) {
      b9(bh);
    }
  }, [b0, b9]);
  const bc = a5.useCallback(bg => {
    b9(bg);
  }, [b9]);
  a5.useEffect(() => () => b4.current && clearTimeout(b4.current), []);
  const bd = a5.useMemo(() => `Search ${b7.engineName || "Google"} or enter URL`, [b7.engineName]);
  const bf = a5.useMemo(() => b7.engineIcon ?? "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Google_Favicon_2025.svg/120px-Google_Favicon_2025.svg.png", [b7.engineIcon]);
  return a4.jsxs("div", {
    className: ac(aW || "absolute w-full px-20 py-4 flex flex-col items-center mt-8 z-50"),
    "data-m": !aW && "bounce-up",
    "data-m-duration": !aW && "0.8",
    children: [aV && a4.jsx(_t, {
      options: "w-[15.8rem] h-30"
    }), a4.jsx($t, {
      glowOptions: {
        color: b7.glowWrapperColor || "255, 255, 255",
        size: 70,
        opacity: 0.2
      },
      children: a4.jsxs("div", {
        className: "w-[40.625rem]",
        children: [a4.jsxs("div", {
          id: "search-div",
          className: ac("flex items-center gap-3 shadow-xl pl-4 pr-4 w-full h-[3.41rem]", b2.length ? "rounded-t-[14px] rounded-b-none" : "rounded-[14px]", Wt.searchBarColor, Wt[`theme-${b7.theme || "default"}`]),
          children: [bf ? a4.jsx("img", {
            src: bf,
            className: "w-5 h-5 shrink-0",
            alt: tr("searchIcon", uL),
            loading: "lazy"
          }) : a4.jsx(as, {
            size: 22
          }), a4.jsx("input", {
            type: "text",
            placeholder: bd,
            className: "flex-1 bg-transparent outline-hidden text-[16.5px] leading-[20px] placeholder:font-[Inter] placeholder:font-medium",
            autoComplete: "off",
            value: b0,
            onChange: ba,
            onKeyDown: bb
          }), a4.jsx(ak, {
            className: "w-[1.08rem] h-[1.08rem] shrink-0"
          })]
        }), b2.length > 0 && a4.jsx("div", {
          className: ac("shadow-xl mt-0 p-2 text-[14px] w-full rounded-b-[14px] space-y-1", Wt.searchResultStyle, Wt[`theme-${b7.theme || "default"}`]),
          children: b2.map(bg => a4.jsxs("div", {
            className: "rounded-[9px] w-full h-11 hover:bg-[#d4d4d418] cursor-pointer duration-100 ease-in px-3 pl-2.5 flex items-center",
            onClick: () => bc(bg.phrase),
            children: [a4.jsxs("svg", {
              xmlns: "http://www.w3.org/2000/svg",
              width: "16",
              height: "16",
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              strokeWidth: "2",
              strokeLinecap: "round",
              strokeLinejoin: "round",
              style: {
                marginRight: "12px"
              },
              children: [a4.jsx("circle", {
                cx: "11",
                cy: "11",
                r: "8"
              }), a4.jsx("path", {
                d: "m21 21-4.3-4.3"
              })]
            }), a4.jsx("span", {
              className: "text-[15px]",
              children: bg.phrase
            })]
          }, bg.phrase))
        })]
      })
    })]
  });
});
const Bt = ({
  name: aV,
  type: aW,
  state: aX
}) => {
  const {
    options: aZ
  } = ne();
  const [b0, b1] = aX;
  return a4.jsxs(ax, {
    children: [a4.jsx(ay, {
      className: "text-[0.7rem]",
      children: aV
    }), a4.jsx(az, {
      className: ac("w-full h-10 pl-3 rounded-lg outline-0 border", aZ.type == "light" ? "bg-black/15" : "bg-black/35"),
      value: b0[aW],
      onChange: b2 => b1({
        ...b0,
        [aW]: b2.target.value
      })
    })]
  });
};
const qt = ({
  state: aV,
  set: aW,
  update: aX
}) => {
  const uL = uLang();
  const {
    options: aZ
  } = ne();
  const [b0, b1] = a5.useState({
    name: "",
    icon: "",
    link: ""
  });
  const b2 = b5 => /^(https?:)?\/\//.test(b5) ? b5 : `https://${b5}`;
  const b3 = () => b1({
    name: "",
    icon: "",
    link: ""
  });
  const b4 = () => !!b0.name && !!b0.link;
  return a4.jsx(a4.Fragment, {
    children: a4.jsx(k, {
      open: aV,
      onClose: () => aW(false),
      className: "fixed inset-0 bg-black/40 z-50",
      children: a4.jsx("div", {
        className: "flex justify-center items-center h-full",
        children: a4.jsxs(au, {
          className: "w-[30rem] h-[20.8rem] p-5 rounded-xl relative flex flex-col gap-3 shadow-2xl",
          style: {
            backgroundColor: aZ.quickModalBgColor || "#252f3e"
          },
          children: [a4.jsx(av, {
            className: "text-[1rem] mb-1",
            children: tr("addShortcut", uL)
          }), a4.jsx(Bt, {
            name: "Name",
            type: "name",
            state: [b0, b1]
          }), a4.jsx(Bt, {
            name: "URL",
            type: "link",
            state: [b0, b1]
          }), a4.jsx(Bt, {
            name: "Icon URL",
            type: "icon",
            state: [b0, b1]
          }), a4.jsxs("div", {
            className: "absolute bottom-5 right-5 flex flex-row gap-5",
            children: [a4.jsx(aw, {
              onClick: () => {
                aW(false);
                b3();
              },
              className: "cursor-pointer duration-150 hover:opacity-80",
              children: tr("cancel", uL)
            }), a4.jsx(aw, {
              onClick: b4() && (() => {
                aW(false);
                aX({
                  ...b0,
                  link: b2(b0.link.trim()),
                  icon: b2(b0.icon.trim())
                });
                b3();
                return;
              }),
              className: ac(b4() ? "cursor-pointer hover:opacity-80" : "cursor-not-allowed opacity-70", "duration-150"),
              children: tr("confirm", uL)
            })]
          })]
        })
      })
    })
  });
};
const Ot = ({
  name: aV,
  type: aW,
  state: aX
}) => {
  const {
    options: aZ
  } = ne();
  const [b0, b1] = aX;
  return a4.jsxs(ax, {
    children: [a4.jsx(ay, {
      className: "text-[0.7rem]",
      children: aV
    }), a4.jsx(az, {
      className: ac("w-full h-10 pl-3 rounded-lg outline-0 border", aZ.type == "light" ? "bg-black/15" : "bg-black/35"),
      value: b0[aW],
      onChange: b2 => b1({
        ...b0,
        [aW]: b2.target.value
      })
    })]
  });
};
const Ft = ({
  state: aV,
  set: aW,
  update: aX,
  initialData: aY
}) => {
  const uL = uLang();
  const {
    options: b0
  } = ne();
  const [b1, b2] = a5.useState({
    name: "",
    icon: "",
    link: ""
  });
  a5.useEffect(() => {
    if (aY && aV) {
      b2({
        name: aY.name || "",
        icon: aY.icon || "",
        link: aY.link || ""
      });
    }
  }, [aY, aV]);
  const b3 = b6 => /^(https?:)?\/\//.test(b6) ? b6 : `https://${b6}`;
  const b4 = () => {
    b2({
      name: "",
      icon: "",
      link: ""
    });
  };
  const b5 = () => b1.name && b1.link;
  return a4.jsx(k, {
    open: aV,
    onClose: () => aW(false),
    className: "fixed inset-0 bg-black/40 z-50",
    children: a4.jsx("div", {
      className: "flex justify-center items-center h-full",
      children: a4.jsxs(au, {
        className: "w-[30rem] h-[20.8rem] p-5 rounded-xl relative flex flex-col gap-3 shadow-2xl",
        style: {
          backgroundColor: b0.quickModalBgColor || "#252f3e"
        },
        children: [a4.jsx(av, {
          className: "text-[1rem] mb-1",
          children: tr("editShortcut", uL)
        }), a4.jsx(Ot, {
          name: "Name",
          type: "name",
          state: [b1, b2]
        }), a4.jsx(Ot, {
          name: "URL",
          type: "link",
          state: [b1, b2]
        }), a4.jsx(Ot, {
          name: "Icon URL",
          type: "icon",
          state: [b1, b2]
        }), a4.jsxs("div", {
          className: "absolute bottom-5 right-5 flex flex-row gap-5",
          children: [a4.jsx(aw, {
            onClick: () => {
              aW(false);
              b4();
            },
            className: "cursor-pointer duration-150 hover:opacity-80",
            children: tr("cancel", uL)
          }), a4.jsx(aw, {
            onClick: b5() && (() => {
              aW(false);
              aX({
                ...b1,
                link: b3(b1.link.trim()),
                icon: b3(b1.icon.trim())
              });
              b4();
              return;
            }),
            className: ac(b5() ? "cursor-pointer hover:opacity-80" : "cursor-not-allowed opacity-70", "duration-150"),
            children: tr("save", uL)
          })]
        })]
      })
    })
  });
};
const Kt = ({
  cls: aV,
  nav: aW = true,
  navigating: aX
}) => {
  const uL = uLang();
  const {
    options: aZ,
    updateOption: b0
  } = ne();
  const b1 = aq();
  const [b2, b3] = a5.useState({});
  const [b4, b5] = a5.useState(null);
  const [b6, b7] = a5.useState({
    add: false,
    edit: false,
    index: null
  });
  const [b8, b9] = a5.useState(false);
  const ba = a5.useRef(null);
  const bb = [{
    link: "https://google.com",
    icon: "https://google.com/favicon.ico",
    name: "Google"
  }, {
    link: "https://cineby.gd",
    icon: "https://cdn.jsdelivr.net/gh/DogeNetwork/v5-assets/img/fyhn.ico",
    name: "Movies"
  }, {
    link: "https://discord.com",
    icon: "https://cdn.jsdelivr.net/gh/DogeNetwork/v5-assets/img/dsci.ico",
    name: "Discord"
  }, {
    link: "https://github.com",
    icon: "https://cdn.jsdelivr.net/gh/DogeNetwork/v5-assets/img/icogh.ico",
    name: "GitHub"
  }];
  const [bc, bd] = a5.useState(() => aR().quickLinks || bb);
  a5.useEffect(() => {
    const bi = bl => !ba.current?.contains(bl.target) && b5(null);
    const bj = bl => bl.key === "Shift" && b9(true);
    const bk = bl => bl.key === "Shift" && b9(false);
    document.addEventListener("mousedown", bi);
    document.addEventListener("keydown", bj);
    document.addEventListener("keyup", bk);
    return () => {
      document.removeEventListener("mousedown", bi);
      document.removeEventListener("keydown", bj);
      document.removeEventListener("keyup", bk);
    };
  }, []);
  a5.useEffect(() => b0({
    quickLinks: bc
  }), [bc, b0]);
  a5.useEffect(() => {
    b3({});
  }, [bc]);
  const bf = ac("flex flex-col items-center justify-center relative group w-20 h-[5.5rem] rounded-md border-transparent cursor-pointer duration-200 ease-in-out", aZ.type === "dark" ? "border hover:border-[#ffffff1c]" : "border-2 hover:border-[#4f4f4f1c]", "hover:backdrop-blur");
  const bg = "w-[2.5rem] h-[2.5rem] flex items-center justify-center rounded-full bg-[#6d6d6d73]";
  return a4.jsxs("div", {
    className: ac("flex flex-wrap justify-center items-center gap-4", aV || "w-full max-w-160 mx-auto mt-64"),
    children: [bc.map((bh, bi) => a4.jsxs("div", {
      className: bf,
      onPointerDown: vt,
      onClick: () => (bj => {
        if (aW) {
          b1("/search", {
            state: {
              url: bj
            }
          });
        } else {
          const bk = aX.process(bj);
          if (bk) {
            aX.go(aX.id, bk);
          }
        }
      })(bh.link),
      children: [a4.jsxs("div", {
        ref: b4 === bi ? ba : null,
        onClick: bj => {
          bj.stopPropagation();
          if (b8) {
            bd(bc.filter((bk, bl) => bl !== bi));
          } else {
            b5(b4 === bi ? null : bi);
          }
        },
        className: ac("absolute -top-2 -right-2 duration-200 ease", b4 === bi ? "opacity-100" : "opacity-0 group-hover:opacity-100"),
        children: [b8 ? a4.jsx(aA, {
          size: "16",
          className: "opacity-70 text-red-500"
        }) : a4.jsx(aB, {
          size: "16",
          className: "opacity-50"
        }), b4 === bi && a4.jsxs("div", {
          className: "absolute top-5 right-0 rounded-md shadow-lg border border-white/10 py-1 w-25.25 z-50",
          style: {
            backgroundColor: aZ.quickModalBgColor || "#252f3e"
          },
          onClick: bj => bj.stopPropagation(),
          children: [a4.jsxs("button", {
            onClick: () => b7({
              add: false,
              edit: true,
              index: bi
            }) || b5(null),
            className: "w-full px-3 py-1.5 text-[0.74rem] flex items-center gap-2 hover:bg-white/10 duration-150 text-left",
            children: [a4.jsx(aC, {
              size: "14"
            }), " " + tr("edit", uL)]
          }), a4.jsxs("button", {
            onClick: () => bd(bc.filter((bj, bk) => bk !== bi)) || b5(null),
            className: "w-full px-3 py-1.5 text-[0.74rem] flex items-center gap-2 hover:bg-white/10 duration-150 text-left text-red-400",
            children: [a4.jsx(aD, {
              size: "14"
            }), " " + tr("remove", uL)]
          })]
        })]
      }), a4.jsx("div", {
        className: bg,
        children: b2[bi] || !bh.icon ? a4.jsx(a9, {
          className: "w-7 h-7"
        }) : a4.jsx("img", {
          src: bh.icon,
          alt: bh.name,
          className: "w-7 h-7 object-contain",
          loading: "lazy",
          onError: () => b3(bj => ({
            ...bj,
            [bi]: true
          }))
        }, bh.icon)
      }), a4.jsx("div", {
        className: "mt-3 text-sm font-medium text-center w-full px-1 overflow-hidden whitespace-nowrap text-ellipsis",
        children: bh.name
      })]
    }, bi)), a4.jsxs("div", {
      className: bf,
      onClick: () => b7({
        add: true,
        edit: false,
        index: null
      }),
      children: [a4.jsx("div", {
        className: bg,
        children: a4.jsx(ad, {
          className: "w-7 h-7"
        })
      }), a4.jsx("div", {
        className: "mt-3 text-sm font-medium text-center",
        children: tr("newShortcut", uL)
      })]
    }), a4.jsx(qt, {
      state: b6.add,
      set: bh => b7({
        ...b6,
        add: bh
      }),
      update: bh => bd([...bc, bh])
    }), a4.jsx(Ft, {
      state: b6.edit,
      set: bh => b7({
        ...b6,
        edit: bh
      }),
      initialData: b6.index != null ? bc[b6.index] : null,
      update: bh => {
        const bi = [...bc];
        bi[b6.index] = bh;
        bd(bi);
      }
    })]
  });
};
Kt.displayName = "QuickLinks";
const Gt = ({
  id: aV,
  updateFn: aW,
  options: aX = {}
}) => {
  const aZ = {
    id: aV,
    go: aW,
    process: b0 => yt(b0, false, aX.prType || "auto", aX.engine || undefined)
  };
  return a4.jsx("div", {
    className: "h-[calc(100%-100px)] flex flex-col items-center justify-center p-6 gap-8",
    children: a4.jsxs("div", {
      className: "w-full max-w-2xl",
      children: [a4.jsx("div", {
        className: "flex justify-center w-full",
        children: a4.jsx(_t, {
          options: "w-[15.8rem] h-30 mr-5 mb-2"
        })
      }), a4.jsx(Mt, {
        nav: false,
        logo: false,
        cls: "-mt-3 absolute z-50",
        navigating: aZ
      }), a4.jsx(Kt, {
        cls: "mt-16",
        nav: false,
        navigating: aZ
      })]
    })
  });
};
const Vt = ({
  conf: aV = {}
}) => {
  const uL = uLang();
  const aX = X(bj => bj.tabs);
  const aY = X(bj => bj.updateUrl);
  const aZ = X(bj => bj.updateTitle);
  const b0 = X(bj => bj.setLoading);
  const b1 = X(bj => bj.reloadIframe);
  const b2 = X(bj => bj.setFrameRefs);
  const b3 = X(bj => bj.wispStatus);
  X(bj => bj.runtimeReady);
  const b4 = X(bj => bj.iframeReloads);
  const b5 = X(bj => bj.setIframeUrl);
  const b6 = X(bj => bj.showMenu);
  const b7 = X(bj => bj.toggleMenu);
  const b8 = X(bj => bj.updateActiveFrameRef);
  const b9 = X(bj => bj.activeFrameRef);
  const ba = a5.useRef({});
  const bb = a5.useRef({});
  const bc = a5.useRef({});
  const bd = a5.useRef(null);
  bd.current ||= Tt();
  const {
    options: bf
  } = ne();
  const bg = aV.alerts ?? true;
  a5.useEffect(() => () => bd.current.dispose(), []);
  a5.useEffect(() => {
    b2(ba);
    const bj = new Set(aX.map(bk => bk.id));
    Object.keys(ba.current).forEach(bk => {
      var bl;
      if (!bj.has(bk)) {
        delete ba.current[bk];
        delete bb.current[bk];
        delete bc.current[bk];
        bl = bk;
        At.delete(bl);
      }
    });
  }, [b2, aX]);
  a5.useEffect(() => {
    const bk = [];
    const bl = bo => {
      const bp = bd.current.request(bo.id, bo.url, () => b1(bo.id));
      if (bp === "scheduled") {
        b0(bo.id, true);
      } else if (bp === "exhausted") {
        b0(bo.id, false);
      }
    };
    aX.forEach(bo => {
      if (bo.url === "tabs://new") {
        return;
      }
      const bq = ba.current[bo.id];
      if (!bq) {
        return;
      }
      const br = () => {
        b0(bo.id, false);
        try {
          const bs = bq.contentWindow?.document;
          if (bs?.getElementById("errorTrace-wrapper") || bs?.getElementById("uvHostname") || ht(bs)) {
            bl(bo);
            return;
          }
          bd.current.succeeded(bo.id);
          const bu = bq.contentWindow?.location?.href || "";
          if (bu && bu !== "about:blank") {
            const bw = new URL(bu).pathname.startsWith(Pe()) ? "scramjet" : "ultraviolet";
            const bx = yt(bu, true);
            Ut(bo.id, bx, bw);
            if (bu !== bb.current[bo.id]) {
              bb.current[bo.id] = bu;
              b5(bo.id, bu);
              if (!bo.isLoading && bx !== yt(bo.url, true)) {
                aY(bo.id, bu);
                b0(bo.id, false);
              }
            }
          }
          const bv = bs?.title;
          if (bv && bv !== bc.current[bo.id] && bv !== bo.title) {
            bc.current[bo.id] = bv;
            aZ(bo.id, bv);
          }
          if (!bg && bq.contentWindow) {
            bq.contentWindow.alert = () => {};
          }
        } catch {}
      };
      bq.addEventListener("load", br);
      bk.push({
        iframe: bq,
        handleLoad: br
      });
      if (!bg) {
        try {
          if (bq.contentWindow) {
            bq.contentWindow.alert = () => {};
          }
        } catch {}
      }
    });
    const bm = setInterval(() => {
      for (let bo = 0; bo < aX.length; bo++) {
        const bp = aX[bo];
        if (bp.url === "tabs://new" || !bp.active && !bp.isLoading) {
          continue;
        }
        const bq = ba.current[bp.id];
        if (bq) {
          try {
            const br = bq.contentWindow;
            const bs = br?.location?.href;
            if (!bs || bs === "about:blank") {
              continue;
            }
            const bu = br?.document;
            if (bu?.getElementById("errorTrace-wrapper") || bu?.getElementById("uvHostname") || ht(bu)) {
              bl(bp);
              continue;
            }
            if (!bg && br) {
              br.alert = () => {};
            }
            if (!bp.isLoading && bs !== bb.current[bp.id]) {
              bb.current[bp.id] = bs;
              b5(bp.id, bs);
            }
            const bv = bu?.title;
            if (bv && bv !== bc.current[bp.id] && bv !== bp.title) {
              bc.current[bp.id] = bv;
              aZ(bp.id, bv);
            }
          } catch {}
        }
      }
    }, 200);
    return () => {
      bk.forEach(({
        iframe: bo,
        handleLoad: bp
      }) => {
        bo.removeEventListener("load", bp);
      });
      clearInterval(bm);
    };
  }, [aX, b4, b0, aZ, aY, b5, bg, b1]);
  a5.useEffect(() => {
    if (b9?.current) {
      try {
        b9.current.contentWindow.document.body.style.zoom = aV.zoom;
      } catch {}
    }
  }, [b9, aV.zoom]);
  a5.useEffect(() => {
    const bj = aX.find(bl => bl.active);
    if (!bj) {
      return;
    }
    const bk = ba.current[bj.id] || null;
    if (X.getState().activeFrameRef?.current !== bk) {
      b8({
        current: bk
      });
    }
  }, [aX, b4, b8]);
  const bh = aX.find(bj => bj.url === "tabs://new" && bj.active);
  const bi = b3 === true;
  return a4.jsxs("div", {
    className: "relative w-full h-full",
    children: [aX.map(({
      id: bj,
      url: bk,
      active: bl
    }) => bk === "tabs://new" ? null : a4.jsxs("div", {
      className: ac("absolute inset-0 w-full h-full", bl ? "opacity-100 z-10 pointer-events-auto" : "opacity-0 z-0 pointer-events-none"),
      children: [bl && a4.jsx("div", {
        className: "absolute inset-0 w-full h-full flex items-center justify-center -z-20",
        style: {
          backgroundColor: bf.tabBarColor || "#070e15"
        },
        children: b3 ? a4.jsxs("div", {
          className: "flex flex-col items-center gap-2",
          children: [a4.jsx(aa, {
            size: 32,
            className: "animate-spin"
          }), b3 === "init" && a4.jsx("p", {
            className: "mt-2",
            children: tr("wispFinding", uL)
          })]
        }) : b3 === false && a4.jsx(Et, {})
      }), bi && a4.jsx("iframe", {
        ref: bm => {
          var bo;
          ba.current[bj] = bm;
          if ((bo = bm) && Ue.frame) {
            bo[Ee] = Ue.frame;
          }
        },
        src: ft(bk),
        style: {
          display: "block",
          width: "100%",
          height: "100%"
        },
        className: "absolute inset-0 w-full h-full transition-opacity duration-200"
      }, `${bj}:${b4[bj] || 0}`), b6 && a4.jsx("div", {
        className: "absolute inset-0 w-full h-full z-50",
        onClick: () => b7()
      })]
    }, bj)), bh && a4.jsx("div", {
      className: "absolute inset-0 w-full h-full opacity-100 z-10 pointer-events-auto",
      children: a4.jsx(Gt, {
        id: bh.id,
        updateFn: aY,
        options: bf
      })
    }, bh.id)]
  });
};
const Ht = () => {
  const uL = uLang();
  const {
    tabs: aW,
    zoomLevels: aX,
    setZoom: aY,
    resetZoom: aZ
  } = X();
  const b0 = X(b8 => b8.activeFrameRef);
  const {
    options: b1
  } = ne();
  const b2 = aW.find(b8 => b8.active);
  const b3 = b2 && aX[b2.id] || 100;
  const b4 = b2 && b2?.url !== "tabs://new" && b0?.current;
  const b5 = a5.useCallback(() => {
    if (b4 && b3 < 200) {
      aY(b2.id, Math.min(b3 + 10, 200), b0);
    }
  }, [b4, b2, b3, aY, b0]);
  const b6 = a5.useCallback(() => {
    if (b4 && b3 > 50) {
      aY(b2.id, Math.max(b3 - 10, 50), b0);
    }
  }, [b4, b2, b3, aY, b0]);
  const b7 = a5.useCallback(() => {
    if (b4) {
      aZ(b2.id, b0);
    }
  }, [b4, b2, aZ, b0]);
  return a4.jsxs("div", {
    className: "w-full flex justify-between items-center px-3 py-2",
    children: [a4.jsx("span", {
      className: ac("text-[0.8rem]", b4 ? undefined : "opacity-50"),
      children: tr("zoom", uL)
    }), a4.jsxs("div", {
      className: "flex items-center gap-2",
      children: [a4.jsx("button", {
        type: "button",
        onClick: b6,
        disabled: !b4 || b3 <= 50,
        className: ac("w-6 h-6 rounded flex items-center justify-center", b1.type === "light" ? "hover:bg-gray-100" : "hover:bg-[#ffffff0c]", !b4 || b3 <= 50 ? "opacity-50 cursor-not-allowed" : ""),
        children: a4.jsx(aE, {
          size: 14
        })
      }), a4.jsxs("button", {
        type: "button",
        onClick: b7,
        disabled: !b4,
        className: ac("text-[0.75rem] min-w-[3rem] text-center px-2 py-0.5 rounded", b1.type === "light" ? "hover:bg-gray-100" : "hover:bg-[#ffffff0c]", b4 ? "" : "opacity-50 cursor-not-allowed"),
        children: [b3, "%"]
      }), a4.jsx("button", {
        type: "button",
        onClick: b5,
        disabled: !b4 || b3 >= 200,
        className: ac("w-6 h-6 rounded flex items-center justify-center", b1.type === "light" ? "hover:bg-gray-100" : "hover:bg-[#ffffff0c]", !b4 || b3 >= 200 ? "opacity-50 cursor-not-allowed" : ""),
        children: a4.jsx(ad, {
          size: 14
        })
      })]
    })]
  });
};
const Zt = ({
  isOpen: aV,
  onClose: aW,
  inLoader: aX = false
}) => {
  const uL = uLang();
  const {
    options: aZ,
    updateOption: b0
  } = ne();
  const b1 = aq();
  const {
    tabs: b2,
    updateUrl: b3,
    setLoading: b4
  } = X();
  const [b5, b6] = a5.useState([]);
  const [b7, b8] = a5.useState("");
  const [b9, ba] = a5.useState("");
  const [bb, bc] = a5.useState("");
  const [bd, bf] = a5.useState(null);
  const [bg, bh] = a5.useState(false);
  const [bi, bj] = a5.useState(false);
  const [bk, bl] = a5.useState(false);
  const [bm, bo] = a5.useState(new Set());
  const [bp, bq] = a5.useState(new Set());
  a5.useEffect(() => {
    if (aV) {
      bl(true);
      setTimeout(() => bj(true), 10);
    } else {
      bj(false);
      setTimeout(() => bl(false), 200);
    }
  }, [aV]);
  a5.useEffect(() => b6(aZ.bookmarks || []), [aZ.bookmarks]);
  const br = bx => {
    b6(bx);
    b0({
      bookmarks: bx
    });
  };
  const bs = (bx, by) => {
    let bz = 1;
    let bA = bx;
    const bB = b5.filter(bC => bC.id !== by).map(bC => bC.name);
    while (bB.includes(bA)) {
      bA = `${bx} (${bz++})`;
    }
    return bA;
  };
  const bu = () => {
    b8("");
    ba("");
    bc("");
    bf(null);
    bh(false);
  };
  const bv = bx => /^(https?:)?\/\//.test(bx) ? bx : `https://${bx}`;
  if (!bk) {
    return null;
  }
  const bw = aZ.type === "light";
  return aF.createPortal(a4.jsxs("div", {
    className: ac("fixed inset-0 z-[9999] flex items-center justify-center p-4 transition-opacity", bi ? "opacity-100" : "opacity-0"),
    children: [a4.jsx("div", {
      className: "fixed inset-0 bg-black/50",
      onClick: aW
    }), a4.jsxs("div", {
      className: ac("relative w-full max-w-2xl max-h-[80vh] rounded-lg border shadow-lg overflow-hidden transition-all", bi ? "scale-100 opacity-100" : "scale-95 opacity-0"),
      style: {
        backgroundColor: aZ.menuColor || "#1a252f"
      },
      children: [a4.jsxs("div", {
        className: "flex items-center justify-between px-4 py-3 border-b",
        style: {
          borderColor: bw ? "#e5e7eb" : "#374151"
        },
        children: [a4.jsxs("div", {
          className: "flex items-center gap-2",
          children: [a4.jsx("h2", {
            className: "text-lg font-medium",
            children: bg ? bd ? tr("editBookmark", uL) : tr("createBookmark", uL) : tr("bookmarks", uL)
          }), !bg && a4.jsx("button", {
            onClick: () => bh(true),
            className: ac("p-1 rounded-md", bw ? "hover:bg-gray-100" : "hover:bg-[#ffffff0c]"),
            children: a4.jsx(ad, {
              size: 18
            })
          })]
        }), a4.jsx("button", {
          onClick: aW,
          className: ac("p-1 rounded-md", bw ? "hover:bg-gray-100" : "hover:bg-[#ffffff0c]"),
          children: a4.jsx(ab, {
            size: 20
          })
        })]
      }), a4.jsx("div", {
        className: "p-4 overflow-y-auto max-h-[calc(80vh-4rem)]",
        children: bg ? a4.jsxs("div", {
          className: "space-y-2",
          children: [[[tr("bookmarkName", uL), b9, ba, aG], [tr("bookmarkUrl", uL), b7, b8, a9], [tr("bookmarkIcon", uL), bb, bc, aH]].map(([bx, by, bz, bA], bB) => a4.jsxs("div", {
            className: ac("flex items-center gap-2 px-3 rounded-md border", bw ? "bg-gray-50 border-gray-300" : "bg-[#ffffff0c] border-gray-700"),
            children: [a4.jsx(bA, {
              size: 16
            }), a4.jsx("input", {
              value: by,
              onChange: bC => bz(bC.target.value),
              placeholder: bx,
              className: "w-full py-2 text-sm bg-transparent outline-none"
            })]
          }, bB)), a4.jsxs("div", {
            className: "flex gap-2",
            children: [a4.jsxs("button", {
              onClick: bd ? () => {
                if (!b7.trim() || !bd) {
                  return;
                }
                const bx = bA => /^(https?:)?\/\//.test(bA) ? bA : `https://${bA}`;
                const by = b5.find(bA => bA.id === bd);
                const bz = bb.trim() ? bx(bb.trim()) : null;
                if (by && by.icon !== bz) {
                  bq(bA => {
                    const bB = new Set(bA);
                    bB.delete(bd);
                    return bB;
                  });
                  bo(bA => {
                    const bB = new Set(bA);
                    bB.delete(bd);
                    return bB;
                  });
                }
                br(b5.map(bA => bA.id === bd ? {
                  ...bA,
                  name: bs(b9.trim() || "New Bookmark", bd),
                  url: bx(b7.trim()),
                  icon: bz
                } : bA));
                bu();
              } : () => {
                if (!b7.trim()) {
                  return;
                }
                const bx = by => /^(https?:)?\/\//.test(by) ? by : `https://${by}`;
                br([...b5, {
                  id: crypto.randomUUID(),
                  name: bs(b9.trim() || "New Bookmark"),
                  url: bx(b7.trim()),
                  icon: bb.trim() ? bx(bb.trim()) : null
                }]);
                bu();
              },
              disabled: !b7.trim(),
              className: ac("flex-1 px-3 py-2 text-sm rounded-md flex items-center justify-center gap-2", bw ? "bg-gray-200 hover:bg-gray-300" : "bg-[#ffffff0c] hover:bg-[#ffffff15]", !b7.trim() && "opacity-50 cursor-not-allowed"),
              children: [bd ? a4.jsx(aI, {
                size: 16
              }) : a4.jsx(ad, {
                size: 16
              }), bd ? tr("saveChanges", uL) : tr("createBookmark", uL)]
            }), a4.jsx("button", {
              onClick: bu,
              className: ac("px-3 py-2 text-sm rounded-md", bw ? "bg-gray-200 hover:bg-gray-300" : "bg-[#ffffff0c] hover:bg-[#ffffff15]"),
              children: tr("cancel", uL)
            })]
          })]
        }) : b5.length === 0 ? a4.jsx("p", {
          className: "text-sm text-gray-500",
          children: tr("noBookmarks", uL)
        }) : a4.jsx("div", {
          className: "space-y-2",
          children: b5.map(bx => a4.jsxs("div", {
            onClick: () => {
              if (aX) {
                const by = b2.find(bz => bz.active);
                if (by) {
                  const bz = yt(bv(bx.url), false, aZ.prType || "auto", aZ.engine || null);
                  if (bz) {
                    b4(by.id, true);
                    b3(by.id, bz);
                  }
                  aW();
                }
              } else {
                b1("/search", {
                  state: {
                    url: bv(bx.url)
                  }
                });
              }
            },
            className: ac("flex items-center gap-3 px-3 py-2 rounded-md cursor-pointer", bw ? "hover:bg-gray-100" : "hover:bg-[#ffffff0c]"),
            children: [a4.jsx("div", {
              className: "w-5 h-5 relative flex-shrink-0",
              children: bx.icon && !bm.has(bx.id) ? a4.jsxs(a4.Fragment, {
                children: [!bp.has(bx.id) && a4.jsx("div", {
                  className: "absolute inset-0 bg-gray-600 rounded animate-pulse"
                }), a4.jsx("img", {
                  src: bx.icon,
                  className: "w-5 h-5 relative",
                  onLoad: () => bq(by => new Set(by).add(bx.id)),
                  onError: () => bo(by => new Set(by).add(bx.id))
                })]
              }) : a4.jsx(a9, {
                size: 20
              })
            }), a4.jsxs("div", {
              className: "flex-1 min-w-0",
              children: [a4.jsx("div", {
                className: "text-sm font-medium truncate",
                children: bx.name
              }), a4.jsx("div", {
                className: "text-xs text-gray-500 truncate",
                children: bx.url
              })]
            }), a4.jsx("button", {
              onClick: by => {
                by.stopPropagation();
                (bz => {
                  bf(bz.id);
                  b8(bz.url);
                  ba(bz.name);
                  bc(bz.icon || "");
                  bh(true);
                })(bx);
              },
              className: ac("p-1.5 rounded-md", bw ? "hover:bg-gray-200" : "hover:bg-[#ffffff15]"),
              children: a4.jsx(aC, {
                size: 16
              })
            }), a4.jsx("button", {
              onClick: by => {
                var bz;
                by.stopPropagation();
                bz = bx.id;
                br(b5.filter(bA => bA.id !== bz));
              },
              className: ac("p-1.5 rounded-md", bw ? "hover:bg-gray-200" : "hover:bg-[#ffffff15]"),
              children: a4.jsx(aD, {
                size: 16
              })
            })]
          }, bx.id))
        })
      })]
    })]
  }), document.body);
};
function Jt() {
  const uL = uLang();
  const {
    showMenu: aW,
    toggleMenu: aX,
    tabs: aY,
    addTab: aZ,
    setActive: b0,
    removeTab: b1,
    showTabs: b2,
    activeFrameRef: b3,
    toggleUI: b4
  } = X();
  const {
    options: b5
  } = ne();
  const b6 = aq();
  const [b7, b8] = a5.useState(false);
  const b9 = a5.useCallback(() => {
    if (aY.length < 20) {
      let bh = crypto.randomUUID();
      aZ({
        title: "New Tab",
        id: bh,
        url: "tabs://new"
      });
      b0(bh);
    }
  }, [aY.length]);
  const ba = a5.useCallback(() => {
    if (b3?.current) {
      b3.current?.requestFullscreen?.();
    }
  }, [b3]);
  const bb = a5.useCallback(() => {
    aY.forEach(bh => b1(bh.id));
    b9();
  }, [aY, b1, b9]);
  const bc = a5.useCallback(() => {
    if (b3?.current) {
      (bh => {
        if (bh?.contentWindow && bh?.contentDocument) {
          try {
            const bj = bh.contentDocument;
            const bk = bh.contentWindow;
            const bl = bj.getElementById("eruda");
            if (bl?.shadowRoot) {
              bk.eruda?.destroy();
              return;
            }
            const bm = bj.createElement("script");
            bm.src = "https://cdn.jsdelivr.net/npm/eruda";
            bm.onload = () => {
              bk.eruda?.init();
              bk.eruda?.show();
              bk.eruda?.show("elements");
              setTimeout(() => {
                const bo = bj.getElementById("eruda")?.shadowRoot;
                bo?.querySelector("div.eruda-entry-btn")?.remove();
              }, 100);
            };
            bj.body.appendChild(bm);
          } catch (bo) {}
        }
      })(b3.current);
    }
  }, [b3]);
  const bd = [{
    name: "New Tab",
    shortcut: "alt + n",
    fn: b9
  }, {
    name: tr("clearTabs", uL),
    shortcut: "alt + c",
    fn: bb
  }, {
    name: "Bookmarks",
    shortcut: "alt + b",
    fn: () => b8(true)
  }, {
    name: "Fullscreen",
    shortcut: "shift + f",
    fn: ba,
    disabled: !b3?.current
  }, {
    name: "zoom-cmpn",
    isComponent: true,
    divider: true
  }, {
    name: tr("hideUi", uL),
    shortcut: "alt + z",
    fn: b4
  }, {
    name: "DevTools",
    shortcut: "alt + i",
    fn: bc,
    disabled: !b3?.current,
    divider: true
  }, {
    name: tr("returnHome", uL),
    fn: () => b6("/")
  }];
  a5.useEffect(() => {
    const bh = {
      "alt+n": b9,
      "alt+c": bb,
      "shift+F": () => b3?.current && ba(),
      "alt+z": b4,
      "alt+i": bc,
      "alt+b": () => b8(true)
    };
    const bi = bj => {
      const bk = `${bj.altKey ? "alt+" : ""}${bj.shiftKey ? "shift+" : ""}${bj.key}`;
      const bl = bh[bk];
      if (bl) {
        bj.preventDefault();
        bl();
      }
    };
    window.addEventListener("keydown", bi);
    return () => window.removeEventListener("keydown", bi);
  }, [b9, bb, ba, b3, b4, bc]);
  const bf = ac("absolute right-2 w-56 rounded-lg shadow-lg overflow-hidden text-sm z-50", "border transition-all duration-200 origin-top-right", b2 ? "mt-21" : "mt-11", aW ? "scale-100 opacity-100 pointer-events-auto" : "scale-95 opacity-0 pointer-events-none");
  const bg = ac("w-full flex justify-between items-center text-left text-[0.8rem] px-3 py-2 focus:outline-none", b5.type === "light" ? "hover:bg-gray-100" : "hover:bg-[#ffffff0c]");
  return a4.jsxs(a4.Fragment, {
    children: [a4.jsx(Zt, {
      isOpen: b7,
      onClose: () => b8(false),
      inLoader: true
    }), a4.jsx("div", {
      className: bf,
      style: {
        backgroundColor: b5.menuColor || "#1a252f"
      },
      children: bd.map(({
        name: bh,
        shortcut: bi = null,
        divider: bj = null,
        fn: bk = null,
        disabled: bl = false,
        isComponent: bm = false
      }, bo) => a4.jsxs("div", {
        disabled: bl,
        className: ac(bl ? "opacity-50 pointer-events-none" : ""),
        children: [bm ? a4.jsx(Ht, {}) : a4.jsxs("button", {
          type: "button",
          onClick: () => {
            if (!bl) {
              bk();
            }
            if (aW) {
              aX();
            }
          },
          className: bg,
          children: [a4.jsx("span", {
            children: bh
          }), bi && a4.jsx("span", {
            className: "text-[0.7rem] text-gray-500 dark:text-gray-400",
            children: bi
          })]
        }), bj && a4.jsx("hr", {
          className: ac("border-t", b5.type === "light" ? "border-gray-300" : "border-gray-700")
        })]
      }, bo))
    })]
  });
}
const Qt = () => {
  const aV = X.getState();
  if (aV.showMenu) {
    aV.toggleMenu();
  }
};
function Yt({
  config: aV = {}
}) {
  const {
    url: aX,
    ui: aY = true,
    zoom: aZ,
    alerts: b0 = false
  } = aV;
  const {
    options: b1
  } = ne();
  const b2 = aJ();
  const b3 = aq();
  const b4 = b2.state?.url;
  const b5 = a5.useRef(b1.showTb ?? true);
  const b6 = a5.useRef(false);
  const b7 = a5.useRef(null);
  const b8 = {
    backgroundColor: b1.barColor || "#09121e"
  };
  a5.useEffect(() => {
    const b9 = X.getState();
    if (!b6.current) {
      b6.current = true;
      b9.clearStore({
        showTb: b5.current
      });
    }
    const ba = aX || b4;
    if (!ba) {
      b7.current = null;
      return;
    }
    if (b7.current === ba) {
      return;
    }
    b7.current = ba;
    const bb = X.getState().tabs;
    const bc = bb.find(bd => bd.active) || bb[0];
    if (bc) {
      const bd = yt(ba, false, b1.prType || "auto", b1.engine || undefined);
      if (bd && bc.url !== bd) {
        X.getState().updateUrl(bc.id, bd);
      }
    }
    if (b4) {
      b3(".", {
        replace: true,
        state: null
      });
    }
  }, [aX, b4, b3, b1.prType, b1.engine]);
  return a4.jsxs("div", {
    className: "flex flex-col w-full h-screen",
    children: [aY && a4.jsxs(a4.Fragment, {
      children: [a4.jsxs("div", {
        className: "flex flex-col w-full",
        style: b8,
        onClick: Qt,
        children: [a4.jsx(re, {}), a4.jsx(St, {})]
      }), a4.jsx(Jt, {})]
    }), a4.jsx("div", {
      className: "flex-1 w-full",
      onClick: Qt,
      children: a4.jsx(Vt, {
        conf: {
          zoom: aZ,
          alerts: b0
        }
      })
    })]
  });
}
const Xt = aV => a5.lazy(() => {
  aK.start();
  return aV().then(aW => {
    aK.done();
    return aW;
  }).catch(aW => {
    aK.done();
    throw aW;
  });
});
const en = (aV, aW = 0.5) => {
  const [aX, aY, aZ] = aV.match(/\w\w/g).map(b0 => parseInt(b0, 16));
  return `rgba(${aX},${aY},${aZ},${aW})`;
};
const tn = () => {
  const uL = uLang();
  const aW = aJ();
  const aX = aq();
  const {
    options: aY
  } = ne();
  const aZ = aY.siteTextColor ?? "#a0b0c8";
  const b0 = {
    text: aZ,
    textMuted: en(aZ, 0.5)
  };
  a5.useEffect(() => {
    if (!aW.pathname.includes("k/") && !aW.pathname.includes("q/r/")) {
      aX("/");
    }
  }, [aW, aX]);
  if (aW.pathname.includes("k/") || aW.pathname.includes("q/r/")) {
    return a4.jsxs("div", {
      className: "min-h-screen flex flex-col items-center justify-center p-6",
      style: {
        fontFamily: "SFProText, system-ui, sans-serif"
      },
      children: [a4.jsx("h1", {
        className: "text-2xl font-medium mb-2",
        style: {
          color: b0.text
        },
        children: tr("broke", uL)
      }), a4.jsx("p", {
        onClick: () => location.reload(),
        className: "cursor-pointer underline",
        style: {
          color: b0.textMuted
        },
        children: tr("refreshHere", uL)
      })]
    });
  } else {
    return null;
  }
};
const nn = "gms";
const rn = /\.(?:png|jpe?g|gif|webp|svg|ico|avif|bmp)$/i;
const sn = aV => new URL(`./${aV}`, window.location.href).toString();
const on = aV => {
  const aX = Array.isArray(aV) ? aV[0] : aV;
  if (!aX || typeof aX != "string") {
    return "";
  }
  const aY = aX.split("?")[0].split("#")[0];
  return aY.split("/").pop()?.replace(/\.zip$/i, "") || "";
};
const an = async () => {
  try {
    const aW = await new Promise((aX, aY) => {
      const aZ = indexedDB.open("gm loader db", 1);
      aZ.onerror = () => aY(aZ.error);
      aZ.onupgradeneeded = () => {
        const b0 = aZ.result;
        if (!b0.objectStoreNames.contains(nn)) {
          b0.createObjectStore(nn, {
            keyPath: "id"
          });
        }
      };
      aZ.onsuccess = () => aX(aZ.result);
    });
    return await new Promise((aX, aY) => {
      const aZ = aW.transaction([nn], "readonly").objectStore(nn).getAll();
      aZ.onerror = () => aY(aZ.error);
      aZ.onsuccess = () => {
        const b0 = (aZ.result || []).map(b1 => typeof b1?.id == "string" ? b1.id : "").filter(Boolean);
        aX(b0);
      };
    });
  } catch {
    return [];
  }
};
const ln = (aV, aW) => {
  const aY = new Set();
  Object.values(aV || {}).forEach(aZ => {
    (aZ || []).forEach(b1 => {
      if (!b1?.local || !b1?.icon) {
        return;
      }
      const b2 = on(b1.url);
      if (!b2 || !aW.has(b2)) {
        return;
      }
      const b3 = (b4 => {
        if (!b4 || typeof b4 != "string") {
          return null;
        }
        try {
          return new URL(b4, location.origin).toString();
        } catch {
          return null;
        }
      })(b1.icon);
      if (b3) {
        aY.add(b3);
      }
    });
  });
  return aY;
};
const cn = async () => {
  if (typeof window != "undefined" && "caches" in window && navigator.onLine) {
    try {
      const [aW, aX] = await Promise.all([aQ(() => import("./BdI8iAPP.js"), [], import.meta.url), an()]);
      const aY = new Set(aX);
      const aZ = ln(aW.default?.games || {}, aY);
      const b0 = new Set([LOGO_URL, LOGO_FALLBACK_URL, ...aZ]);
      const b1 = await caches.open("dogeub-assets-v1");
      // A logo host that fails to fetch is dropped from the precache instead of
      // aborting it; the img onError fallback in logoFallback covers display.
      await Promise.all([...b0].filter(b2 => typeof b2 == "string" && (b2.startsWith("http") || rn.test(b2))).map(b2 => (async (b3, b4) => {
        try {
          const b5 = new URL(b4).origin === location.origin ? new Request(b4, {
            cache: "no-store"
          }) : new Request(b4, {
            mode: "no-cors",
            credentials: "omit",
            cache: "no-store"
          });
          const b6 = await fetch(b5);
          if (!b6 || !b6.ok && b6.type !== "opaque") {
            return;
          }
          await b3.put(b5, b6.clone());
        } catch {}
      })(b1, b2)));
    } catch {}
  }
};
const dn = (aV, aW) => {
  const aX = new Set(aW || []);
  const aY = new Set();
  const aZ = [];
  Object.values(aV || {}).forEach(b0 => {
    (b0 || []).forEach(b1 => {
      if (!b1?.local) {
        return;
      }
      const b2 = on(b1.url);
      if (b2 && aX.has(b2)) {
        if (aY.has(b2)) {
          return;
        }
        aY.add(b2);
        aZ.push(b1);
      }
    });
  });
  return aZ;
};
const un = () => {
  const uL = uLang();
  const aW = aq();
  const [aX, aY] = a5.useState({});
  const [aZ, b0] = a5.useState([]);
  const [b1, b2] = a5.useState({});
  a5.useEffect(() => {
    let b7 = true;
    (async () => {
      const [b8, b9] = await Promise.all([aQ(() => import("./BdI8iAPP.js"), [], import.meta.url), an()]);
      if (b7) {
        aY(b8.default?.games || {});
        b0(b9 || []);
      }
    })().catch(() => {
      if (b7) {
        aY({});
        b0([]);
      }
    });
    return () => {
      b7 = false;
    };
  }, []);
  const b3 = a5.useMemo(() => dn(aX, aZ), [aX, aZ]);
  const b4 = a5.useCallback(b6 => {
    aW("/docs/r/", {
      state: {
        app: b6
      }
    });
  }, [aW]);
  const b5 = a5.useCallback(b6 => {
    b2(b7 => ({
      ...b7,
      [b6]: true
    }));
  }, []);
  return a4.jsxs("div", {
    className: "min-h-screen w-full flex flex-col items-center px-6 pt-16 pb-12",
    children: [a4.jsx("img", {
      src: LOGO_URL,
      onError: logoFallback,
      alt: "logo",
      className: "w-72 max-w-[84vw] select-none",
      draggable: "false"
    }), a4.jsx("p", {
      className: "mt-4 text-center text-sm font-semibold",
      children: tr("offlineGames", uL)
    }), b3.length === 0 ? a4.jsx("p", {
      className: "mt-7 text-center text-sm opacity-70",
      children: tr("noLocalGames", uL)
    }) : a4.jsx("div", {
      className: "mt-8 w-full max-w-6xl flex flex-wrap justify-center gap-4",
      children: b3.map(b6 => a4.jsx("button", {
        className: "w-full max-w-sm rounded-xl border border-white/12 bg-white/6 hover:bg-white/10 transition-colors px-4 py-3 text-left",
        onClick: () => b4(b6),
        children: a4.jsxs("div", {
          className: "flex items-center gap-3",
          children: [a4.jsx("div", {
            className: "w-14 h-14 rounded-lg overflow-hidden shrink-0 bg-black/20 flex items-center justify-center",
            children: b1[b6.appName] ? a4.jsx(aL, {
              className: "w-8 h-8 opacity-70"
            }) : a4.jsx("img", {
              src: b6.icon,
              alt: b6.appName,
              className: "w-full h-full object-cover",
              loading: "eager",
              onError: () => b5(b6.appName)
            })
          }), a4.jsxs("div", {
            className: "min-w-0 flex-1",
            children: [a4.jsx("p", {
              className: "text-sm font-semibold truncate",
              children: b6.appName
            }), a4.jsxs("div", {
              className: "mt-1 inline-flex items-center gap-1.5 rounded-md bg-white/12 px-2.5 py-1 text-xs font-medium",
              children: [a4.jsx(aM, {
                size: 14,
                fill: "currentColor"
              }), "Play"]
            })]
          })]
        })
      }, b6.appName))
    })]
  });
};
const mn = a8(aV => ({
  isVisible: false,
  adKeyPassed: false,
  show: () => aV({
    isVisible: true
  }),
  consumeClick: () => aV({
    isVisible: false
  }),
  hide: () => aV({
    isVisible: false
  }),
  reset: () => aV({
    isVisible: false
  }),
  setAdKeyPassed: aW => aV({
    adKeyPassed: !!aW
  })
}));
// Ad popunder, disabled. Upstream armed a window-wide click listener every 90s
// and opened https://araplhn.org/4/<id> on the next click, swallowing that click
// via preventDefault + stopPropagation. It is never mounted any more (see the
// ThemedApp render below); the store that drives it is kept so the component
// tree still has its provider. The URL is redacted on purpose.
const AD_POPUNDER_DISABLED = true;
const fn = () => {
  const aW = mn(aZ => aZ.isVisible);
  const aX = mn(aZ => aZ.show);
  const aY = mn(aZ => aZ.consumeClick);
  a5.useEffect(() => {
    if (AD_POPUNDER_DISABLED) {
      aY();
      return;
    }
    aX();
    const aZ = setInterval(aX, 90000);
    return () => {
      clearInterval(aZ);
    };
  }, [aX]);
  a5.useEffect(() => {
    if (AD_POPUNDER_DISABLED || !aW) {
      return;
    }
    const b0 = b1 => {
      aY();
      // window.open("https://<redacted>", "_blank", "noopener,noreferrer");
      b1.preventDefault();
      b1.stopPropagation();
    };
    window.addEventListener("click", b0, true);
    return () => window.removeEventListener("click", b0, true);
  }, [aW, aY]);
  return null;
};
const hn = new Map();
const pn = new Map();
function gn(aV, aW) {
  if (typeof aW == "function") {
    hn.set(aV, aW);
  }
}
function wn(aV) {
  if (pn.has(aV)) {
    return pn.get(aV);
  }
  const aX = hn.get(aV);
  if (aX) {
    try {
      const aY = aX();
      if (aY && typeof aY.then == "function") {
        pn.set(aV, aY);
        aY.catch(() => pn.delete(aV));
        return aY;
      } else {
        return aY;
      }
    } catch (aZ) {}
  }
}
if (typeof window != "undefined") {
  window.__routePreload = {
    preload: wn,
    initPreload: gn
  };
}
const yn = "w";
const xn = "url";
const bn = "list";
const vn = "bad";
const jn = 21600000;
const kn = new TextEncoder();
const Cn = new TextDecoder();
let Nn = null;
function Sn() {
  Nn ||= new Promise((aW, aX) => {
    const aZ = indexedDB.open("save", 1);
    aZ.onupgradeneeded = b0 => b0.target.result.createObjectStore(yn);
    aZ.onsuccess = b0 => {
      const b1 = b0.target.result;
      b1.onversionchange = () => {
        b1.close();
        Nn = null;
      };
      aW(b1);
    };
    aZ.onerror = b0 => {
      Nn = null;
      aX(b0.target.error);
    };
  });
  return Nn;
}
async function En(aV) {
  try {
    const aX = await Sn();
    return await new Promise(aY => {
      const aZ = aX.transaction(yn, "readonly").objectStore(yn).get(aV);
      aZ.onsuccess = b0 => aY(b0.target.result ?? null);
      aZ.onerror = () => aY(null);
    });
  } catch {
    return null;
  }
}
async function Ln(aV) {
  try {
    const aX = await Sn();
    await new Promise(aY => {
      const aZ = aX.transaction(yn, "readwrite");
      aV(aZ.objectStore(yn));
      aZ.oncomplete = () => aY();
      aZ.onerror = () => aY();
      aZ.onabort = () => aY();
    });
  } catch {
    return;
  }
}
const Tn = aV => typeof aV == "string" && /^wss?:\/\/[^\s]+$/.test(aV);
async function Rn() {
  const aW = await En(vn);
  const aX = Date.now();
  const aY = new Set();
  if (aW && typeof aW == "object") {
    for (const [aZ, b0] of Object.entries(aW)) {
      if (typeof b0 == "number" && aX - b0 < jn) {
        aY.add(de(aZ));
      }
    }
  }
  return aY;
}
const zn = aV => Ln(aW => aW.put(ce(aV), xn));
const An = () => Ln(aV => aV.delete(xn));
async function Pn() {
  const aW = await En(bn);
  if (!aW || typeof aW.t != "number" || Date.now() - aW.t > 21600000) {
    return null;
  }
  const aX = Un(de(aW.v));
  if (aX.length && aX.every(Tn)) {
    return aX;
  } else {
    return null;
  }
}
const Un = aV => String(aV || "").split(",").map(aW => aW.trim()).filter(Boolean).map(aW => `wss://${aW}/connection/`);
function In(aV, aW = 2500, aX) {
  return new Promise(aZ => {
    let b0 = false;
    let b1 = null;
    let b2 = null;
    const b3 = () => b4(false);
    const b4 = b5 => {
      if (!b0) {
        b0 = true;
        clearTimeout(b2);
        aX?.removeEventListener("abort", b3);
        if (b1) {
          b1.onopen = b1.onerror = b1.onclose = null;
          try {
            b1.close();
          } catch {
            b1 = null;
          }
        }
        aZ(b5);
      }
    };
    if (aX?.aborted) {
      b4(false);
    } else {
      try {
        b1 = new WebSocket(aV);
      } catch {
        b4(false);
        return;
      }
      aX?.addEventListener("abort", b3, {
        once: true
      });
      b2 = setTimeout(() => b4(false), aW);
      b1.onopen = () => b4(true);
      b1.onerror = () => b4(false);
      b1.onclose = () => b4(false);
    }
  });
}
const Dn = ["https://cdn.jsdelivr.net/gh/ashxmed/symmetrical-adventure@latest/synapses.js", "https://storage.googleapis.com/foigeredu/synapses.js?" + (97 + Math.random() * 26 | 0).toString(36)];
let $n = null;
async function _n(aV, aW) {
  if (!aV && !aW) {
    return String.fromCharCode(64, 56, 107) + "*Km01011&&";
  }
  const aY = $n ||= crypto.subtle.importKey("raw", kn.encode(aW), "PBKDF2", false, ["deriveKey"]);
  const aZ = await crypto.subtle.deriveKey({
    name: "PBKDF2",
    salt: new Uint8Array(aV.s),
    iterations: 100000,
    hash: "SHA-256"
  }, await aY, {
    name: "AES-GCM",
    length: 256
  }, false, ["decrypt"]);
  const b0 = await crypto.subtle.decrypt({
    name: "AES-GCM",
    iv: new Uint8Array(aV.i)
  }, aZ, new Uint8Array(aV.d));
  return Cn.decode(b0);
}
const Wn = async function () {
  const [aW, aX] = await Promise.all([En(xn), Rn()]);
  const aY = aW ? de(aW) : null;
  if (!Tn(aY) || aX.has(aY)) {
    return null;
  } else {
    return aY;
  }
};
function Mn(aV) {
  return new Promise(aX => {
    let aY = aV.length;
    let aZ = false;
    if (!aY) {
      return aX(null);
    }
    const b0 = new AbortController();
    aV.forEach(b1 => In(b1, 2500, b0.signal).then(b2 => {
      aY -= 1;
      if (!aZ) {
        if (b2) {
          aZ = true;
          b0.abort();
          aX(b1);
        } else if (aY === 0) {
          aZ = true;
          aX(null);
        }
      }
    }));
  });
}
async function Bn(aV = []) {
  const [aX, aY] = await Promise.all([Rn(), Pn()]);
  aV.forEach(b5 => aX.add(b5));
  const aZ = b5 => {
    const b6 = b5.filter(b7 => !aX.has(b7));
    if (b6.length) {
      return b6;
    } else {
      return b5.filter(b7 => !aV.includes(b7));
    }
  };
  if (aY) {
    const b5 = await Mn(aZ(aY));
    if (b5) {
      zn(b5);
      return b5;
    }
    await Ln(b6 => b6.delete(bn));
  }
  let b0;
  try {
    b0 = await _n(await (b6 => Promise.any((Array.isArray(b6) ? b6 : [b6]).map(async b7 => {
      const b8 = await fetch(b7, {
        cache: "no-store",
        signal: typeof AbortSignal != "undefined" && typeof AbortSignal.timeout == "function" ? AbortSignal.timeout(2500) : undefined
      });
      if (!b8.ok) {
        throw new Error();
      }
      return b8.json();
    })))(Dn), await _n());
  } catch {
    return null;
  }
  const b1 = Un(b0);
  if (!b1.length || aY && (b3 = b1, (b2 = aY).length === b3.length && b2.every((b6, b7) => b6 === b3[b7]))) {
    return null;
  }
  var b2;
  var b3;
  const b4 = await Mn(aZ(b1));
  if (b4) {
    zn(b4);
    (b6 => {
      Ln(b7 => b7.put({
        t: Date.now(),
        v: ce(b6)
      }, bn));
    })(b0);
  }
  return b4;
}
const qn = async aV => {
  try {
    return await navigator.serviceWorker.register(aV.path, {
      ...(aV.scope ? {
        scope: aV.scope
      } : {}),
      updateViaCache: "none"
    });
  } catch (aW) {
    return null;
  }
};
function On(aV = true) {
  const {
    options: aX
  } = ne();
  const aY = X(aZ => aZ.setWispStatus);
  a5.useEffect(() => {
    if (!aV) {
      return;
    }
    let b0 = false;
    location.protocol;
    location.host;
    const b1 = [{
      path: new URL("./sw.js", location.href).href,
      scope: new URL("./q/r/", location.href).href
    }, {
      path: new URL("./s_sw.js", location.href).href,
      scope: new URL("./k/", location.href).href
    }];
    const {
      setRuntimeReady: b2
    } = X.getState();
    (async () => {
      const b4 = aX.wServer != null && aX.wServer !== "" ? aX.wServer : null;
      const b5 = new URL("./y/a.js", location.href).href;
      const b6 = new URL("./x/a.mjs", location.href).pathname;
      let b7 = null;
      if (X.getState().wispStatus !== true) {
        aY("init");
      }
      b2(false);
      performance.mark?.("proxy:init-start");
      De().catch(() => {});
      Ie([ze("z/b.js"), ze("z/c.js")]).catch(() => {});
      if (!Ue.wasmWarm) {
        Ue.wasmWarm = true;
        fetch(ze("z/a.w")).catch(() => {});
      }
      try {
        const b8 = new aN(b5);
        const b9 = bf => Rt((async () => {
          if (b0) {
            return;
          }
          const bg = bf;
          await Promise.all([b8.setTransport(b6, [{
            wisp: bg
          }]), lt(bg)]);
        })().catch(bg => {}), 8000);
        const ba = qn(b1[0]);
        const bb = qn(b1[1]).then(async bf => {
          await zt(bf);
          await ut(bf).catch(bg => {});
          return bf;
        });
        const bc = (async () => {
          try {
            if (b4) {
              b7 = b4;
              await b9(b4);
            } else {
              b7 = await async function ({
                stored: bg,
                testStored: bh,
                discover: bi,
                clearStored: bj,
                applyTransport: bk
              }) {
                if (bg) {
                  const [bm] = await Promise.all([Promise.resolve(bh(bg)).catch(() => false), bk(bg)]);
                  if (bm) {
                    return bg;
                  }
                  await bj();
                }
                const bl = await bi();
                if (bl) {
                  await bk(bl);
                  return bl;
                } else {
                  return null;
                }
              }({
                stored: await Wn(),
                testStored: In,
                discover: Bn,
                clearStored: An,
                applyTransport: b9
              });
              He = async bg => {
                if (b0 || !bg) {
                  return;
                }
                await async function (bi) {
                  if (!Tn(bi)) {
                    return;
                  }
                  const bj = (await En(vn)) || {};
                  const bk = Date.now();
                  const bl = {};
                  for (const [bm, bo] of Object.entries(bj)) {
                    if (typeof bo == "number" && bk - bo < jn) {
                      bl[bm] = bo;
                    }
                  }
                  bl[ce(bi)] = bk;
                  await Ln(bp => bp.put(bl, vn));
                }(bg);
                const bh = await Bn([bg]);
                if (!b0 && bh && bh !== bg) {
                  b7 = bh;
                  await b9(bh);
                }
              };
            }
          } catch (bg) {}
        })();
        const bd = Rt(Promise.all([ba, bb]).then(bf => Promise.all(bf.map(zt))), 8000);
        await Promise.all([bc, bd]);
      } catch (bf) {} finally {
        if (!b0) {
          aY(!!b7);
          b2(true);
          performance.mark?.("proxy:runtime-ready");
        }
      }
    })();
    return () => {
      b0 = true;
      b2(false);
    };
  }, [aV, aX.wServer, aY]);
}
const Fn = ["https://cdn.jsdelivr.net/gh/ashxmed/symmetrical-adventure@latest/neuron.js", "https://unpkg.com/@qerionx/neuron-synapse@1.0.0/neuron.js"];
const Kn = new TextEncoder();
const Gn = new TextDecoder();
let Vn;
function Hn(aV) {
  let aX = aV.replace(/-/g, "+").replace(/_/g, "/");
  while (aX.length % 4) {
    aX += "=";
  }
  const aY = atob(aX);
  return new Uint8Array([...aY].map(aZ => aZ.charCodeAt(0)));
}
async function Zn(aV, aW) {
  const aY = [64, 56, 107];
  if (!aV && !aW) {
    return String.fromCharCode(...aY) + "*Km01011&&";
  }
  const aZ = await crypto.subtle.importKey("raw", Kn.encode(aW), "PBKDF2", false, ["deriveKey"]);
  const b0 = await crypto.subtle.deriveKey({
    name: "PBKDF2",
    salt: new Uint8Array(aV.s),
    iterations: 100000,
    hash: "SHA-256"
  }, aZ, {
    name: "AES-GCM",
    length: 256
  }, false, ["decrypt"]);
  const b1 = await crypto.subtle.decrypt({
    name: "AES-GCM",
    iv: new Uint8Array(aV.i)
  }, b0, new Uint8Array(aV.d));
  return Gn.decode(b1);
}
async function Jn(aV, aW = Fn) {
  try {
    if (!aV || typeof aV != "string") {
      return false;
    }
    const aY = await async function (b3 = Fn) {
      Vn ||= (async () => {
        const b6 = Array.isArray(b3) ? b3 : [b3];
        let b7;
        for (const b8 of b6) {
          try {
            const b9 = await fetch(b8, {
              cache: "no-store"
            }).then(bf => {
              if (!bf.ok) {
                throw new Error("aConfig failed: load");
              }
              return bf.json();
            });
            const ba = await Zn();
            const bb = await Zn(b9, ba);
            const bc = JSON.parse(bb);
            const bd = Array.isArray(bc) ? JSON.parse(bc.join("")) : bc;
            if (!bd || typeof bd != "object") {
              throw new Error("invalid aConfig payload");
            }
            return bd;
          } catch (bf) {
            b7 = bf;
          }
        }
        throw b7 || new Error("aConfig unavailable");
      })().catch(b5 => {
        Vn = null;
        throw b5;
      });
      return Vn;
    }(aW);
    const {
      payloadBytes: aZ,
      signatureBytes: b0,
      payload: b1
    } = function (b3) {
      const b4 = b3.trim().split(".");
      if (b4.length !== 3 || b4[0] !== "AD1") {
        throw new Error("aKey format invalid");
      }
      const b5 = Hn(b4[1]);
      return {
        payloadBytes: b5,
        signatureBytes: Hn(b4[2]),
        payload: JSON.parse(Gn.decode(b5))
      };
    }(aV);
    if (b1?.v !== 1) {
      return false;
    }
    if (b1?.kid !== aY?.kid) {
      return false;
    }
    if (b1?.product !== aY?.product) {
      return false;
    }
    if (typeof b1?.exp != "number") {
      return false;
    }
    if (Date.now() / 1000 > b1.exp) {
      return false;
    }
    const b2 = await async function (b3) {
      return crypto.subtle.importKey("raw", Hn(b3), {
        name: "Ed25519"
      }, false, ["verify"]);
    }(aY.pub);
    return crypto.subtle.verify("Ed25519", b2, b0, aZ);
  } catch {
    return false;
  }
}
const Qn = () => aQ(() => import("./DBSpaQW1.js"), __vite__mapDeps([0, 1, 2, 3, 4, 5, 6, 7, 8]), import.meta.url);
const Yn = () => aQ(() => import("./eu9bpj01.js"), __vite__mapDeps([9, 1, 2, 6, 3, 4, 5, 10, 11, 7, 8]), import.meta.url);
const Xn = () => aQ(() => import("./DsBWUnLp.js"), __vite__mapDeps([12, 1, 2, 6, 3, 4, 5, 10, 11, 7, 8]), import.meta.url);
const er = () => aQ(() => import("./B6BMdhUL.js"), __vite__mapDeps([13, 6, 1, 2, 3, 4, 5, 8, 7]), import.meta.url);
const trLoader = () => aQ(() => import("./B_F08zKx.js"), __vite__mapDeps([14, 1, 2, 3, 4, 5, 15, 16, 6, 7, 8]), import.meta.url);
const nr = Xt(Qn);
const rr = Xt(Yn);
const sr = Xt(Xn);
const or = Xt(er);
const ar = Xt(trLoader);
gn("/materials", Yn);
gn("/docs", Xn);
gn("/settings", er);
gn("/", Qn);
const ir = /^\/(search|docs\/r)(\/|$)|(^|\/)(k|q\/r)\//;
const lr = a5.memo(() => {
  const {
    options: aW,
    updateOption: aX
  } = ne();
  const aY = aJ();
  const [aZ, b0] = a5.useState(() => typeof navigator != "undefined" && !navigator.onLine);
  const b1 = mn(b8 => b8.adKeyPassed);
  const b2 = mn(b8 => b8.setAdKeyPassed);
  On(function () {
    const b8 = aJ();
    const [b9, ba] = a5.useState(false);
    const bb = X(bd => bd.warm);
    const bc = b9 || bb || ir.test(b8.pathname);
    a5.useEffect(() => {
      if (bc && !b9) {
        ba(true);
      }
    }, [bc, b9]);
    return bc;
  }());
  (function () {
    const b9 = aJ();
    a5.useEffect(() => {
      ap.send({
        hitType: "pageview",
        page: b9.pathname
      });
    }, [b9]);
  })();
  const b3 = a5.useCallback(async () => {
    if (typeof navigator == "undefined") {
      return;
    }
    if (!navigator.onLine) {
      b0(true);
      return;
    }
    const b8 = new AbortController();
    const b9 = setTimeout(() => b8.abort(), 3000);
    try {
      const ba = await fetch(new URL("./index.html", window.location.href).href, {
        method: "HEAD",
        cache: "no-store",
        signal: b8.signal
      });
      b0(!ba.ok);
    } catch {
      b0(true);
    } finally {
      clearTimeout(b9);
    }
  }, []);
  a5.useEffect(() => {
    const b9 = () => {
      b3().catch(() => {
        b0(true);
      });
    };
    const ba = () => {
      b0(true);
    };
    const bb = () => {
      if (document.visibilityState === "visible") {
        b9();
      }
    };
    b9();
    window.addEventListener("online", b9);
    window.addEventListener("offline", ba);
    window.addEventListener("focus", b9);
    document.addEventListener("visibilitychange", bb);
    return () => {
      window.removeEventListener("online", b9);
      window.removeEventListener("offline", ba);
      window.removeEventListener("focus", b9);
      document.removeEventListener("visibilitychange", bb);
    };
  }, [b3]);
  a5.useEffect(() => {
    if (!aZ) {
      Promise.all([cn(), tr(), aQ(() => import("./D2R8QIxC.js"), __vite__mapDeps([15, 1, 2, 16]), import.meta.url)]).catch(() => {});
    }
  }, [aZ]);
  a5.useEffect(() => {
    let b9 = false;
    // The adKey was a signed (Ed25519) blob fetched from a remote endpoint and
    // AES-GCM decrypted, then verified. A valid key set adKeyPassed=true, which
    // armed the popunder above. Verification is short-circuited so a stale key
    // in localStorage cannot re-enable ads. Jn() is left intact for reference.
    if (AD_POPUNDER_DISABLED) {
      b2(false);
      return () => {
        b9 = true;
      };
    }
    (async () => {
      const ba = typeof aW.adKeyInput == "string" && aW.adKeyInput.trim() ? aW.adKeyInput.trim() : typeof aW.adKey == "string" && aW.adKey.trim() ? aW.adKey.trim() : "";
      if (!ba) {
        if (!b9) {
          b2(false);
        }
        return;
      }
      const bb = await Jn(ba);
      if (!b9) {
        b2(bb);
        if (!!bb && (aW.adKey !== ba || aW.adKeyInput !== ba)) {
          aX({
            adKey: ba,
            adKeyInput: ba
          });
        }
      }
    })();
    return () => {
      b9 = true;
    };
  }, [aW.adKey, aW.adKeyInput, b2, aX]);
  const b4 = a5.useMemo(() => [{
    path: "/",
    element: a4.jsx(nr, {})
  }, {
    path: "/materials",
    element: a4.jsx(rr, {})
  }, {
    path: "/docs",
    element: a4.jsx(sr, {})
  }, {
    path: "/docs/r/*",
    element: a4.jsx(ar, {
      isOffline: aZ
    })
  }, {
    path: "/search",
    element: a4.jsx(Yt, {})
  }, {
    path: "/settings",
    element: a4.jsx(or, {})
  }, {
    path: "/q/r/*",
    element: a4.jsx(tn, {})
  }, {
    path: "/k/*",
    element: a4.jsx(tn, {})
  }, {
    path: "*",
    element: a4.jsx(tn, {})
  }], [aZ]);
  const b5 = a5.useMemo(() => {
    const b8 = aW.bgDesign === "None" ? "none" : (aU.find(b9 => b9.value.bgDesign === aW.bgDesign) || aU[0]).value.getCSS?.(aW.bgDesignColor || "102, 105, 109") || "none";
    return `
      body {
        color: ${aW.siteTextColor || "#a0b0c8"};
        background-image: ${b8};
        background-color: ${aW.bgColor || "#111827"};
      }
    `;
  }, [aW.siteTextColor, aW.bgDesign, aW.bgDesignColor, aW.bgColor]);
  const b6 = /^\/docs\/r(?:\/|$)/.test(aY.pathname);
  const b7 = aZ && !b6;
  return a4.jsxs(a4.Fragment, {
    children: [b7 ? a4.jsx(un, {}) : a4.jsx(Y, {
      pages: b4
    }), null, a4.jsx("style", {
      children: b5
    })]
  });
});
lr.displayName = "ThemedApp";
const cr = () => a4.jsx(te, {
  children: a4.jsx(lr, {})
});
if (typeof window != "undefined") {
  if ("requestIdleCallback" in window) {
    requestIdleCallback(() => ap.initialize("G-HWLK0PZVBM"));
  } else {
    setTimeout(() => ap.initialize("G-HWLK0PZVBM"), 0);
  }
}
const dr = aO.createRoot(document.getElementById("root"));
const ur = aP;
a5.startTransition(() => {
  dr.render(a4.jsx(ur, {
    children: a4.jsx(cr, {})
  }));
});
const mr = Object.freeze(Object.defineProperty({
  "__proto__": null
}, Symbol.toStringTag, {
  value: "Module"
}));
export { Zt as B, Yt as L, Kt as Q, Mt as S, cn as a, mn as b, jt as c, _t as d, dn as g, mr as m, wn as p, X as s, Wt as t, ne as u, vt as w, useLang as l };