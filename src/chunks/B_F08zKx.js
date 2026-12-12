import { u as E, j as F, a8 as G, b as H, r as I, w as J, a9 as K, aa as L, g as M, ab as O, ac as P, ad as Q, ae as R, v as T, af as U } from "./CMTjp-pA.js";
import { N as V } from "./BoUDKeih.js";
import { t as W, a as X, u as Y, s as Z, L as a0 } from "./C_So683R.js";
import a1 from "./D2R8QIxC.js";
import "./DddEcRjd.js";
import "./CgvsJPj0.js";
import "./cg0MgL0q.js";
import "./DlvjfAw4.js";
import "./gPYhKO0R.js";
const N = ({
  theme: a2,
  name: a3
}) => {
  const a5 = E();
  return F.jsxs("div", {
    className: H("flex h-2 w-fit max-w-72 px-3 p-4 items-center rounded-xl", W.appItemColor, W[`theme-${a2 || "default"}`]),
    children: [F.jsx(G, {
      size: "16"
    }), " \xA0", F.jsx("span", {
      className: "hover:underline cursor-pointer",
      onClick: () => a5("/docs"),
      children: "Games"
    }), F.jsx("span", {
      className: "mx-1",
      children: ">"
    }), F.jsx("span", {
      className: "truncate",
      children: a3
    })]
  });
};
const y = ({
  icon: a2,
  fn: a3,
  size: a4 = 18,
  className: a5,
  children: a6
}) => {
  const {
    options: {
      theme: a8
    }
  } = Y();
  return F.jsxs("div", {
    onClick: a3,
    className: H("h-7 flex justify-center items-center rounded-md cursor-pointer hover:opacity-60", a6 ? "px-2 gap-2 min-w-7" : "w-7", W.appItemColor, W[`theme-${a8 || "default"}`], a5),
    children: [F.jsx(a2, {
      size: a4,
      className: "shrink-0"
    }), a6]
  });
};
const k = ({
  app: a2,
  theme: a3
}) => {
  const {
    options: a5
  } = Y();
  const [a6, a7] = I.useState(false);
  const a8 = a5.shrinkHeader ?? false;
  const a9 = a8 ? "w-8 h-8" : "w-12 h-12";
  return F.jsxs("div", {
    className: H("flex w-full items-center rounded-xl overflow-hidden", a8 ? "h-8 px-2" : "h-13 p-2.5 py-7", W[`theme-${a3 || "default"}`]),
    children: [a2?.icon && !a6 ? F.jsx("img", {
      src: a2.icon,
      onError: () => a7(true),
      className: H("rounded-md object-cover", a9)
    }) : F.jsx(J, {
      className: H("rounded-md shrink-0 opacity-75", a9)
    }), F.jsxs("div", {
      className: H("ml-4 flex", a8 ? "flex-row items-center gap-2 overflow-hidden whitespace-nowrap" : "flex-col gap-1"),
      children: [F.jsx("p", {
        className: "font-bold whitespace-nowrap",
        children: a2?.appName || "Unknown App"
      }), F.jsx("span", {
        className: H("text-ellipsis", a8 && "overflow-hidden truncate opacity-80 text-sm"),
        children: a2?.desc || "No description available."
      })]
    })]
  });
};
const C = I.memo(({
  title: a2,
  arrow: a3 = true,
  placement: a4 = "top",
  children: a5
}) => {
  const [a7, a8] = I.useState(false);
  const [a9, aa] = I.useState({
    top: 0,
    left: 0
  });
  const ab = I.useRef(null);
  const ac = I.useRef(null);
  const ad = () => {
    if (!ab.current || !ac.current) {
      return;
    }
    const ae = ab.current.getBoundingClientRect();
    const af = ac.current.getBoundingClientRect();
    let ag = 0;
    let ah = 0;
    switch (a4) {
      case "top":
        ag = ae.top - af.height - 8 - (a3 ? 4 : 0);
        ah = ae.left + (ae.width - af.width) / 2;
        break;
      case "bottom":
        ag = ae.bottom + 8 + (a3 ? 4 : 0);
        ah = ae.left + (ae.width - af.width) / 2;
        break;
      case "left":
        ag = ae.top + (ae.height - af.height) / 2;
        ah = ae.left - af.width - 8 - (a3 ? 4 : 0);
        break;
      case "right":
        ag = ae.top + (ae.height - af.height) / 2;
        ah = ae.right + 8 + (a3 ? 4 : 0);
    }
    aa({
      top: Math.round(ag),
      left: Math.round(ah)
    });
  };
  I.useEffect(() => {
    if (a7) {
      const ae = setTimeout(ad, 0);
      window.addEventListener("scroll", ad);
      window.addEventListener("resize", ad);
      return () => {
        clearTimeout(ae);
        window.removeEventListener("scroll", ad);
        window.removeEventListener("resize", ad);
      };
    }
  }, [a7]);
  return F.jsxs(F.Fragment, {
    children: [I.Children.map(a5, ae => I.cloneElement(ae, {
      ref: ab,
      onMouseEnter: () => a8(true),
      onMouseLeave: () => a8(false),
      onFocus: () => a8(true),
      onBlur: () => a8(false)
    })), a7 && F.jsxs("div", {
      ref: ac,
      style: {
        position: "fixed",
        top: `${a9.top}px`,
        left: `${a9.left}px`,
        backgroundColor: "#616161d1",
        color: "#fff",
        padding: "4px 8px",
        borderRadius: "4px",
        fontSize: "10.5px",
        fontWeight: "400",
        whiteSpace: "nowrap",
        pointerEvents: "none",
        zIndex: 1300,
        boxShadow: "0px 5px 5px -3px rgba(0,0,0,0.2), 0px 8px 10px 1px rgba(0,0,0,0.14), 0px 3px 14px 2px rgba(0,0,0,0.12)",
        animation: "fadeIn 0.2s ease-in-out"
      },
      children: [a2, a3 && F.jsx("div", {
        style: (() => {
          const ae = "#616161";
          const af = {
            position: "absolute",
            width: 0,
            height: 0,
            borderStyle: "solid"
          };
          switch (a4) {
            case "top":
              return {
                ...af,
                bottom: -4,
                left: "50%",
                transform: "translateX(-50%)",
                borderWidth: "4px 4px 0 4px",
                borderColor: `${ae} transparent transparent transparent`
              };
            case "bottom":
              return {
                ...af,
                top: -4,
                left: "50%",
                transform: "translateX(-50%)",
                borderWidth: "0 4px 4px 4px",
                borderColor: `transparent transparent ${ae} transparent`
              };
            case "left":
              return {
                ...af,
                right: -4,
                top: "50%",
                transform: "translateY(-50%)",
                borderWidth: "4px 0 4px 4px",
                borderColor: `transparent transparent transparent ${ae}`
              };
            case "right":
              return {
                ...af,
                left: -4,
                top: "50%",
                transform: "translateY(-50%)",
                borderWidth: "4px 4px 4px 0",
                borderColor: `transparent ${ae} transparent transparent`
              };
            default:
              return af;
          }
        })()
      })]
    }), F.jsx("style", {
      children: "\n        @keyframes fadeIn {\n          from {\n            opacity: 0;\n            transform: translate(0, -4px);\n          }\n          to {\n            opacity: 1;\n            transform: translate(0, 0);\n          }\n        }\n      "
    })]
  });
});
C.displayName = "Tooltip";
const S = ({
  theme: a2,
  app: a3
}) => {
  const a5 = E();
  const a6 = I.useRef(null);
  const [a7, a8] = I.useState(1);
  const {
    gmUrl: a9,
    loading: aa,
    downloading: ab,
    error: ac
  } = (ai => {
    const [aj, ak] = I.useState(null);
    const [al, am] = I.useState(false);
    const [an, ao] = I.useState(false);
    const [ap, aq] = I.useState(null);
    const [ar] = I.useState(() => new a1());
    const as = I.useCallback(async () => {
      if (ai?.url) {
        try {
          am(true);
          aq(null);
          const at = await ar.load(ai.url, ao);
          ak(at.url);
          if (navigator.onLine) {
            X().catch(() => {});
          }
          am(false);
        } catch (au) {
          aq(au?.message || "Failed to load this local game.");
          am(false);
          ao(false);
        }
      }
    }, [ai?.url, ar]);
    I.useEffect(() => {
      if (ai?.local && ai?.url) {
        as();
      }
    }, [ai?.local, ai?.url, as]);
    return {
      gmUrl: aj,
      loading: al,
      downloading: an,
      error: ap
    };
  })(a3);
  const ad = a3?.local;
  const ae = Z(ai => ai.activeFrameRef);
  const af = I.useCallback(() => {
    if (a6.current) {
      a6.current?.requestFullscreen?.();
    } else if (ae?.current) {
      ae.current?.requestFullscreen?.();
    }
  }, [ae]);
  const ag = I.useCallback(() => {
    a5("/search", {
      state: {
        url: a3?.url
      }
    });
  }, [a3?.url, a5]);
  const ah = I.useCallback(ai => {
    a8(aj => {
      const ak = ai === "in" ? Math.min(aj + 0.1, 2) : Math.max(aj - 0.1, 0.5);
      if (a6.current) {
        a6.current.style.zoom = ak;
      }
      return ak;
    });
  }, []);
  return F.jsxs("div", {
    className: H("flex flex-col h-[calc(100vh-38px)] w-full rounded-xl", W.appItemColor, W[`theme-${a2 || "default"}`]),
    children: [F.jsxs("div", {
      className: "p-2 pl-1 border-b flex gap-2 items-center",
      children: [F.jsx(k, {
        app: a3,
        theme: a2
      }), F.jsx(C, {
        title: ad ? "Downloaded to device (local)" : "Fetched from web",
        arrow: true,
        placement: "top",
        children: F.jsx("div", {
          className: "flex items-center ml-auto mr-5",
          children: ad ? F.jsx(K, {
            size: 18,
            className: "opacity-80"
          }) : F.jsx(L, {
            size: 18,
            className: "opacity-80"
          })
        })
      })]
    }), aa ? F.jsx("div", {
      className: "w-full flex-grow flex items-center justify-center",
      children: ab ? "Downloading..." : "Loading..."
    }) : ad ? ac ? F.jsx("div", {
      className: "w-full flex-grow flex items-center justify-center px-6 text-center text-sm opacity-80",
      children: ac
    }) : a9 ? F.jsx("iframe", {
      src: a9,
      ref: a6,
      onContextMenu: ai => ai.preventDefault(),
      className: "w-full flex-grow",
      sandbox: "allow-same-origin allow-scripts allow-forms allow-popups allow-modals allow-pointer-lock"
    }, a9) : F.jsx("div", {
      className: "w-full flex-grow flex items-center justify-center px-6 text-center text-sm opacity-80",
      children: "Preparing downloaded game..."
    }) : F.jsx(a0, {
      config: {
        url: a3?.url,
        ui: false,
        zoom: a7,
        alerts: false
      }
    }), F.jsxs("div", {
      className: "p-2.5 flex gap-2 border-t",
      children: [ad ? F.jsx(C, {
        title: "Local games can't open in browser",
        arrow: true,
        placement: "top",
        children: F.jsx("div", {
          className: "cursor-not-allowed",
          children: F.jsx(y, {
            icon: M,
            fn: null,
            className: "cursor-not-allowed opacity-50 pointer-events-none"
          })
        })
      }) : F.jsx(y, {
        icon: M,
        fn: ag
      }), F.jsx(y, {
        icon: O,
        fn: () => window.open("https://forms.gle/JnvtauV7vX5trxAy8", "_blank", "noopener noreferrer"),
        className: "ml-auto",
        children: "Report Issue"
      }), F.jsx(y, {
        icon: P,
        fn: () => ah("in")
      }), F.jsx(y, {
        icon: Q,
        fn: () => ah("out")
      }), F.jsx(y, {
        icon: R,
        fn: af
      })]
    })]
  });
};
const z = ({
  isOffline: a2 = false
}) => {
  const a4 = T();
  const a5 = a4.state?.app;
  const {
    options: a6
  } = Y();
  if (a5) {
    return F.jsxs(F.Fragment, {
      children: [a2 ? null : F.jsx(V, {}), F.jsxs("div", {
        className: "w-[80%] mx-auto flex flex-col gap-4 mt-4 mb-8",
        children: [F.jsx(N, {
          theme: a6.theme,
          name: a5.appName
        }), F.jsx(S, {
          theme: a6.theme,
          app: a5
        })]
      })]
    });
  } else {
    return F.jsx(U, {
      to: "/docs",
      replace: true
    });
  }
};
export { z as default };