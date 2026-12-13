import { r as q, v as w, j as y, b as z, u as A, w as B, a8 as C, ag as D } from "./CMTjp-pA.js";
import { u as E, p as F, d, t as G, l as uLangState } from "./C_So683R.js";
import { t as R } from "./i18n.js";
import { p as H } from "./DddEcRjd.js";
const p = q.memo(({
  items: I
}) => {
  const K = w();
  const {
    options: L
  } = E();
  const lang = uLangState()[0];
  const M = L.navItemActive || "#c1d4f1";
  const N = Number(L.navScale || 1);
  return y.jsx(y.Fragment, {
    children: I.map(O => {
      const P = O.type;
      return y.jsxs("span", {
        className: z("flex gap-1 items-center h-full cursor-pointer", K.pathname !== O.route && "hover:opacity-80 duration-100"),
        style: {
          ...(K.pathname == O.route ? {
            color: M,
            boxShadow: `inset 0 -2px 0 0 ${M}`
          } : null),
          fontSize: N * 16 + "px"
        },
        onClick: O.onClick,
        onMouseEnter: () => F(O.route),
        onFocus: () => F(O.route),
        children: [P && y.jsx(P, {
          color: K.pathname == O.route ? M : undefined,
          size: Math.round(O.size * N)
        }), y.jsx("span", {
          children: R(O.name, lang)
        })]
      }, O.id);
    })
  });
});
const h = "fv297tn";
const g = H.version;
const v = [{
  name: "navApps",
  id: "btn-a",
  type: B,
  route: "/materials"
}, {
  name: "navGames",
  id: "btn-g",
  type: C,
  route: "/docs"
}, {
  name: "navSettings",
  id: "btn-s",
  type: D,
  route: "/settings"
}];
const x = q.memo(() => {
  const J = A();
  const {
    options: K
  } = E();
  const L = Number(K.navScale || 1);
  const M = q.useMemo(() => ({
    navHeight: Math.round(L * 69),
    logoWidth: Math.round(L * 122),
    logoHeight: Math.round(L * 41),
    versionFont: Math.round(L * 9),
    versionMargin: Math.round(L * -10)
  }), [L]);
  const N = q.useCallback(() => J("/"), [J]);
  const O = q.useMemo(() => v.map(P => ({
    ...P,
    size: 16,
    onClick: () => J(P.route)
  })), [J]);
  return y.jsxs("div", {
    className: z(h, G["nav-backgroundColor"], G[`theme-${K.theme || "default"}`], " w-full shadow-x1/20 flex items-center pl-6 pr-5 gap-5 z-50"),
    style: {
      height: `${M.navHeight}px`
    },
    children: [y.jsx(d, {
      width: M.logoWidth,
      height: M.logoHeight,
      action: N
    }), y.jsx("div", {
      className: "border rounded-full text-center",
      style: {
        fontSize: `${M.versionFont}px`,
        marginLeft: `${M.versionMargin}px`,
        paddingLeft: "0.3rem",
        paddingRight: "0.3rem"
      },
      children: `Static | v${g}`
    }), y.jsx("div", {
      className: "flex items-center gap-5 ml-auto",
      style: {
        height: "calc(100% - 0.5rem)"
      },
      children: y.jsx(p, {
        items: O
      })
    })]
  });
});
x.displayName = "Nav";
export { x as N };