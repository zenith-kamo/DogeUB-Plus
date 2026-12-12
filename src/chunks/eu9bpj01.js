import { b as q, j as v, r as w, u as y, S as z, w as A } from "./CMTjp-pA.js";
import { _ as B } from "./CgvsJPj0.js";
import { N as C } from "./BoUDKeih.js";
import { u as D, t as E, w as F } from "./C_So683R.js";
import { s as G, P as H } from "./B9BHz3Qv.js";
import "./DddEcRjd.js";
import "./cg0MgL0q.js";
import "./DlvjfAw4.js";
const u = w.memo(({
  app: I,
  cardKey: J,
  onClick: K,
  fallbackMap: L,
  onImgError: M,
  itemTheme: N,
  itemStyles: O
}) => {
  const [Q, R] = w.useState(false);
  const S = !I.icon || L[J];
  return v.jsxs("div", {
    className: q(O.app, N.appItemColor, N[`theme-${N.current || "default"}`], I.disabled ? "disabled cursor-not-allowed" : "cursor-pointer"),
    onClick: I.disabled ? undefined : () => K(I),
    onPointerDown: I.local || I.disabled ? undefined : F,
    children: [v.jsxs("div", {
      className: "w-20 h-20 rounded-[12px] mb-4 overflow-hidden relative",
      children: [!Q && !S && v.jsx("div", {
        className: "absolute inset-0 bg-gray-700 animate-pulse"
      }), S ? v.jsx(A, {
        className: "w-full h-full"
      }) : v.jsx("img", {
        src: I.icon,
        draggable: "false",
        loading: "lazy",
        className: "w-full h-full object-cover",
        onLoad: () => R(true),
        onError: () => M(J)
      })]
    }), v.jsx("p", {
      className: "text-m font-semibold",
      children: I.appName.split("").join("​")
    }), v.jsx("p", {
      className: "text-sm mt-2",
      children: (I.desc || "").split("").join("​")
    })]
  });
});
const h = w.memo(() => {
  const J = y();
  const {
    options: K
  } = D();
  const [L, O] = w.useState([]);
  w.useEffect(() => {
    let a6 = true;
    B(() => import("./BdI8iAPP.js"), [], import.meta.url).then(a7 => a6 && O(a7.default?.apps || []));
    return () => {
      a6 = false;
    };
  }, []);
  const [Q, R] = w.useState("");
  const [T, U] = w.useState(1);
  const [V, W] = w.useState({});
  const X = K.itemsPerPage || 20;
  const Y = w.useMemo(() => L.map((a6, a7) => ({
    ...a6,
    __i: a7
  })).sort((a6, a7) => (a6.desc || "").localeCompare(a7.desc || "", undefined, {
    sensitivity: "base"
  }) || a6.appName.localeCompare(a7.appName, undefined, {
    sensitivity: "base"
  })), [L]);
  const Z = w.useMemo(() => {
    const a6 = Q.toLowerCase().replace(/\s/g, "");
    const a7 = Y.filter(aa => aa.appName.toLowerCase().replace(/\s/g, "").includes(a6));
    const a8 = Math.ceil(a7.length / X);
    const a9 = a7.slice((T - 1) * X, T * X);
    return {
      filteredApps: a7,
      paged: a9,
      totalPages: a8
    };
  }, [Y, Q, T, X]);
  w.useEffect(() => {
    if (T > Z.totalPages && Z.totalPages > 0) {
      U(1);
    }
  }, [T, Z.totalPages]);
  const a0 = w.useCallback(a6 => {
    if (a6) {
      J("/search", {
        state: {
          url: a6.url
        }
      });
    }
  }, [J]);
  const a1 = w.useCallback(a6 => {
    R(a6.target.value);
    U(1);
  }, []);
  const a2 = w.useCallback(a6 => W(a7 => ({
    ...a7,
    [a6]: true
  })), []);
  const a3 = w.useMemo(() => q(E.appsSearchColor, E[`theme-${K.theme || "default"}`]), [K.theme]);
  const a4 = w.useMemo(() => ({
    ...E,
    current: K.theme || "default"
  }), [K.theme]);
  const a5 = w.useMemo(() => `Search ${L.length} apps`, [L.length]);
  return v.jsxs("div", {
    className: `${G.appContainer} w-full mx-auto`,
    children: [v.jsx("div", {
      className: "w-full px-4 py-4 flex justify-center mt-3",
      children: v.jsxs("div", {
        className: q("relative flex items-center gap-2.5 rounded-[10px] px-3 w-[600px] h-11", a3),
        children: [v.jsx(z, {
          className: "w-4 h-4 shrink-0"
        }), v.jsx("input", {
          type: "text",
          placeholder: a5,
          value: Q,
          onChange: a1,
          className: "flex-1 bg-transparent outline-none text-sm"
        })]
      })
    }), v.jsx("div", {
      className: "flex flex-wrap justify-center pb-2",
      children: Z.paged.map(a6 => {
        const a7 = `${a6.appName}-${a6.__i}`;
        return v.jsx(u, {
          cardKey: a7,
          app: a6,
          onClick: a0,
          fallbackMap: V,
          onImgError: a2,
          itemTheme: a4,
          itemStyles: G
        }, a7);
      })
    }), Z.filteredApps.length > X && v.jsx("div", {
      className: "flex flex-col items-center pb-7",
      children: v.jsx(H, {
        count: Z.totalPages,
        page: T,
        onChange: (a6, a7) => U(a7),
        options: K
      })
    })]
  });
});
h.displayName = "Apps";
const f = () => {
  const {
    options: J
  } = D();
  const K = q("scrollbar scrollbar-thin scrollbar-track-transparent", J?.type && J.type !== "dark" ? "scrollbar-thumb-gray-500" : "scrollbar-thumb-gray-600");
  return v.jsxs("div", {
    className: "flex flex-col h-screen overflow-hidden",
    children: [v.jsx(C, {}), v.jsx("div", {
      className: q("flex-1 overflow-y-auto", K),
      children: v.jsx(h, {})
    })]
  });
};
const x = w.memo(() => v.jsx(f, {}));
x.displayName = "Apps";
export { x as default };