const __vite__mapDeps = (i, m = __vite__mapDeps, d = m.f ||= ["./D2R8QIxC.js", "./CMTjp-pA.js", "../assets/BuigefS6.css", "./gPYhKO0R.js"]) => i.map(i => d[i]);
import { b as B, j as C, r as D, u as E, S as F, w as G, x as H, V as I, Y as J } from "./CMTjp-pA.js";
import { _ as K } from "./CgvsJPj0.js";
import { N as L } from "./BoUDKeih.js";
import { u as M, a as O, g as P, t as Q, c as R, w as S } from "./C_So683R.js";
import { s as T, P as U } from "./B9BHz3Qv.js";
import "./DddEcRjd.js";
import "./cg0MgL0q.js";
import "./DlvjfAw4.js";
const j = D.memo(function ({
  app: V,
  cardKey: W,
  onClick: X,
  fallbackMap: Y,
  onImgError: Z,
  itemTheme: a0,
  itemStyles: a1
}) {
  const [a3, a4] = D.useState(false);
  const a5 = D.useRef(null);
  a5.current ||= R();
  D.useEffect(() => () => a5.current.leave(), []);
  const a6 = !V.local && !V.disabled;
  const a7 = !V.icon || Y[W];
  return C.jsxs("div", {
    className: B("flex-shrink-0", a1.app, a0.appItemColor, a0[`theme-${a0.current || "default"}`], V.disabled ? "disabled cursor-not-allowed" : "cursor-pointer"),
    onClick: V.disabled ? undefined : () => X(V),
    onPointerDown: a6 ? S : undefined,
    onPointerEnter: a6 ? a5.current.enter : undefined,
    onPointerLeave: a6 ? a5.current.leave : undefined,
    children: [C.jsxs("div", {
      className: "w-20 h-20 rounded-[12px] mb-4 overflow-hidden relative",
      children: [!a3 && !a7 && C.jsx("div", {
        className: "absolute inset-0 bg-gray-700 animate-pulse"
      }), a7 ? C.jsx(G, {
        className: "w-full h-full"
      }) : C.jsx("img", {
        src: V.icon,
        draggable: "false",
        loading: "lazy",
        className: "w-full h-full object-cover",
        onLoad: () => a4(true),
        onError: () => Z(W)
      })]
    }), C.jsx("p", {
      className: "text-m font-semibold mb-3 flex-grow line-clamp-2",
      children: V.appName.split("").join("​")
    }), C.jsxs("button", {
      className: "flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#ffffff15] hover:bg-[#ffffff25] transition-colors text-sm font-medium mt-auto self-start",
      children: [C.jsx(H, {
        size: 16,
        fill: "currentColor"
      }), "Play"]
    })]
  });
});
const v = D.memo(function ({
  category: V,
  games: W,
  onClick: X,
  onViewMore: Y,
  fallback: Z,
  onImgError: a0,
  theme: a1,
  styles: a2
}) {
  const a4 = D.useRef(null);
  const a5 = a6 => {
    if (a4.current) {
      a4.current.scrollBy({
        left: a6 === "left" ? -400 : 400,
        behavior: "smooth"
      });
    }
  };
  return C.jsxs("div", {
    className: "mb-3 max-w-7xl mx-auto px-9",
    children: [C.jsxs("div", {
      className: "flex items-center justify-between mb-1",
      children: [C.jsxs("div", {
        className: "flex items-center gap-3",
        children: [C.jsx("h2", {
          className: "text-2xl font-bold",
          children: V
        }), C.jsx("button", {
          onClick: () => Y(V),
          className: "text-xs px-3 py-1 rounded-full bg-[#ffffff10] hover:bg-[#ffffff18] transition-colors",
          children: "View more"
        })]
      }), C.jsxs("div", {
        className: "flex gap-2",
        children: [C.jsx("button", {
          onClick: () => a5("left"),
          className: "p-2 rounded-full bg-[#ffffff10] hover:bg-[#ffffff18] transition-colors",
          "aria-label": "Scroll left",
          children: C.jsx(I, {
            size: 20
          })
        }), C.jsx("button", {
          onClick: () => a5("right"),
          className: "p-2 rounded-full bg-[#ffffff10] hover:bg-[#ffffff18] transition-colors",
          "aria-label": "Scroll right",
          children: C.jsx(J, {
            size: 20
          })
        })]
      })]
    }), C.jsx("div", {
      ref: a4,
      className: "flex gap-1 overflow-x-auto pb-2 -ml-3 scrollbar-hide",
      style: {
        scrollbarWidth: "none",
        msOverflowStyle: "none"
      },
      children: W.map((a6, a7) => {
        const a8 = `${V}-${a6.appName}-${a7}`;
        return C.jsx(j, {
          cardKey: a8,
          app: a6,
          onClick: X,
          fallbackMap: Z,
          onImgError: a0,
          itemTheme: a1,
          itemStyles: a2
        }, a8);
      })
    })]
  });
});
const y = D.memo(() => {
  const Z = E();
  const {
    options: a0
  } = M();
  const [a1, a2] = D.useState({});
  D.useEffect(() => {
    let ay = true;
    K(() => import("./BdI8iAPP.js"), [], import.meta.url).then(az => ay && a2(az.default?.games || {}));
    return () => {
      ay = false;
    };
  }, []);
  const [a3, a4] = D.useState("");
  const [a5, a6] = D.useState(1);
  const [a7, a8] = D.useState(null);
  const [a9, aa] = D.useState({});
  const [ab, ac] = D.useState(0);
  const [ad, ae] = D.useState(false);
  const [af, ag] = D.useState([]);
  const [ah, ai] = D.useState(() => typeof navigator != "undefined" && !navigator.onLine);
  D.useEffect(() => {
    const az = () => {
      ai(!navigator.onLine);
    };
    window.addEventListener("online", az);
    window.addEventListener("offline", az);
    return () => {
      window.removeEventListener("online", az);
      window.removeEventListener("offline", az);
    };
  }, []);
  D.useEffect(() => {
    let az = true;
    K(() => import("./D2R8QIxC.js"), __vite__mapDeps([0, 1, 2, 3]), import.meta.url).then(async aA => {
      const aB = new aA.default();
      await aB.cleanupOld();
      const aC = (await aB.getAllGms()).map(aD => typeof aD?.id == "string" ? aD.id : typeof aD?.name == "string" ? aD.name : "").filter(Boolean);
      if (az) {
        ac(aC.length);
        ag(aC);
      }
    }).catch(() => {});
    return () => {
      az = false;
    };
  }, []);
  D.useEffect(() => {
    if (!ah) {
      O().catch(() => {});
    }
  }, [ah, af]);
  const aj = a0.itemsPerPage || 20;
  const ak = D.useMemo(() => {
    const ay = [];
    Object.values(a1).forEach(az => {
      ay.push(...az);
    });
    return ay;
  }, [a1]);
  const al = D.useMemo(() => P(a1, af), [a1, af]);
  const am = ah || ad;
  const an = D.useMemo(() => {
    let ay = ak;
    if (am) {
      ay = al;
    } else if (a7) {
      ay = a1[a7] || [];
    }
    if (a3) {
      const aB = a3.toLowerCase().trim().replace(/\s/g, "");
      ay = ay.filter(aC => aC.appName.toLowerCase().replace(/\s/g, "").includes(aB));
    }
    const az = Math.ceil(ay.length / aj);
    const aA = ay.slice((a5 - 1) * aj, a5 * aj);
    return {
      filteredGames: ay,
      paged: aA,
      totalPages: az
    };
  }, [ak, a1, a7, am, al, a3, a5, aj]);
  D.useEffect(() => {
    if (a5 > an.totalPages && an.totalPages > 0) {
      a6(1);
    }
  }, [a5, an.totalPages]);
  const ao = D.useCallback(ay => {
    if (ay) {
      Z("/docs/r/", {
        state: {
          app: ay
        }
      });
    }
  }, [Z]);
  const ap = D.useCallback(ay => {
    a4(ay.target.value);
    a8(null);
    a6(1);
  }, []);
  const aq = D.useCallback(ay => {
    a8(ay);
    a4("");
    a6(1);
  }, []);
  const ar = D.useCallback(() => {
    a8(null);
    ae(false);
    a4("");
    a6(1);
  }, []);
  const as = D.useCallback(() => {
    ae(true);
    a8(null);
    a4("");
    a6(1);
  }, []);
  const at = D.useCallback(ay => aa(az => ({
    ...az,
    [ay]: true
  })), []);
  const au = D.useMemo(() => B(Q.appsSearchColor, Q[`theme-${a0.theme || "default"}`]), [a0.theme]);
  const av = D.useMemo(() => ({
    ...Q,
    current: a0.theme || "default"
  }), [a0.theme]);
  const aw = D.useMemo(() => `Search ${ak.length} games`, [ak.length]);
  const ax = D.useMemo(() => am ? `Search ${al.length} downloaded games` : aw, [am, al.length, aw]);
  return C.jsxs("div", {
    className: `${T.appContainer} w-full mx-auto`,
    children: [C.jsxs("div", {
      className: "w-full px-4 py-4 flex justify-center mt-3 relative",
      children: [!ah && (a7 || ad) && C.jsx("button", {
        onClick: ar,
        className: "absolute cursor-pointer left-10 text-sm hover:opacity-80 transition-opacity whitespace-nowrap",
        children: "← Back to all"
      }), C.jsxs("div", {
        className: B("relative flex items-center gap-2.5 rounded-[10px] px-3 w-[600px] h-11", au),
        children: [C.jsx(F, {
          className: "w-4 h-4 shrink-0"
        }), C.jsx("input", {
          type: "text",
          placeholder: ax,
          value: a3,
          onChange: ap,
          className: "flex-1 bg-transparent outline-none text-sm"
        })]
      })]
    }), ah && C.jsx("div", {
      className: "w-full flex justify-center pb-2",
      children: C.jsx("div", {
        className: "rounded-full border border-amber-400/40 bg-amber-500/20 px-4 py-1.5 text-xs font-semibold text-amber-100",
        children: "You're offline. Showing downloaded games you can play."
      })
    }), am && C.jsx("div", {
      className: "text-center text-xs opacity-60 pb-2",
      children: ah ? "Only downloaded local games are available while offline" : "Local games not played for 3+ days are automatically removed"
    }), !ah && !a7 && !ad && ab > 0 && C.jsx("div", {
      className: "w-full flex justify-center pb-1",
      children: C.jsxs("button", {
        onClick: as,
        className: "cursor-pointer text-xs hover:opacity-80 transition-opacity whitespace-nowrap",
        children: ["View Downloaded Games (", ab, ")"]
      })
    }), a3 || a7 || am ? C.jsxs(C.Fragment, {
      children: [an.paged.length > 0 ? C.jsx("div", {
        className: "flex flex-wrap justify-center pb-2",
        children: an.paged.map((ay, az) => {
          const aA = `filtered-${ay.appName}-${az}`;
          return C.jsx(j, {
            cardKey: aA,
            app: ay,
            onClick: ao,
            fallbackMap: a9,
            onImgError: at,
            itemTheme: av,
            itemStyles: T
          }, aA);
        })
      }) : C.jsx("div", {
        className: "text-center text-sm opacity-70 pb-8",
        children: ah ? "No downloaded games found yet. Connect once and open a local game to save it." : "No games found for your search."
      }), an.filteredGames.length > aj && C.jsx("div", {
        className: "flex flex-col items-center pb-7",
        children: C.jsx(U, {
          count: an.totalPages,
          page: a5,
          onChange: (ay, az) => a6(az),
          options: a0
        })
      })]
    }) : C.jsx("div", {
      className: "space-y-2",
      children: Object.entries(a1).map(([ay, az]) => C.jsx(v, {
        category: ay,
        games: az,
        onClick: ao,
        onViewMore: aq,
        fallback: a9,
        onImgError: at,
        theme: av,
        styles: T
      }, ay))
    })]
  });
});
y.displayName = "Games";
const w = () => {
  const {
    options: W
  } = M();
  const X = B("scrollbar scrollbar-thin scrollbar-track-transparent", W?.type && W.type !== "dark" ? "scrollbar-thumb-gray-500" : "scrollbar-thumb-gray-600");
  return C.jsxs("div", {
    className: "flex flex-col h-screen overflow-hidden",
    children: [C.jsx(L, {}), C.jsx("div", {
      className: B("flex-1 overflow-y-auto", X),
      children: C.jsx(y, {})
    })]
  });
};
const N = D.memo(() => C.jsx(w, {}));
N.displayName = "Games";
export { N as default };