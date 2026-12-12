import { r as g, j as h, V as i, Y as j } from "./CMTjp-pA.js";
const t = g.memo(({
  count: k,
  page: q,
  onChange: v,
  options: w = {},
  variant: y = "outlined",
  shape: z = "rounded"
}) => {
  const B = w.paginationTextColor || "#9baec8";
  const C = w.paginationBorderColor || "#ffffff1c";
  const D = w.paginationBgColor || "#141d2b";
  const E = w.paginationSelectedColor || "#75b3e8";
  const F = "SFProText";
  const G = (() => {
    const I = [];
    const J = Math.floor(3.5);
    let K = Math.max(1, q - J);
    let L = Math.min(k, q + J);
    if (L - K < 6) {
      if (K === 1) {
        L = Math.min(k, K + 7 - 1);
      } else {
        K = Math.max(1, L - 7 + 1);
      }
    }
    if (K > 1) {
      I.push(1);
      if (K > 2) {
        I.push("...");
      }
    }
    for (let M = K; M <= L; M++) {
      I.push(M);
    }
    if (L < k) {
      if (L < k - 1) {
        I.push("...");
      }
      I.push(k);
    }
    return I;
  })();
  const H = z === "rounded" ? "8px" : "4px";
  return h.jsxs("div", {
    className: "flex items-center justify-center gap-1",
    style: {
      fontFamily: F
    },
    children: [h.jsx("button", {
      onClick: () => {
        if (q > 1) {
          v(null, q - 1);
        }
      },
      disabled: q === 1,
      className: "p-2 rounded flex items-center justify-center transition-colors",
      style: {
        borderRadius: H,
        color: q === 1 ? "#6b7a8f" : B,
        border: `1px solid ${q === 1 ? "#ffffff0a" : C}`,
        backgroundColor: q === 1 ? "#0a0f1a" : D,
        cursor: q === 1 ? "not-allowed" : "pointer",
        opacity: q === 1 ? 0.5 : 1
      },
      onMouseEnter: I => {
        if (q !== 1) {
          I.currentTarget.style.backgroundColor = `${C}`;
        }
      },
      onMouseLeave: I => {
        if (q !== 1) {
          I.currentTarget.style.backgroundColor = D;
        }
      },
      children: h.jsx(i, {
        size: 20
      })
    }), h.jsx("div", {
      className: "flex gap-1",
      children: G.map((I, J) => h.jsx("div", {
        children: I === "..." ? h.jsx("span", {
          className: "px-3 py-2 flex items-center justify-center",
          style: {
            color: B,
            fontFamily: F
          },
          children: "..."
        }) : h.jsx("button", {
          onClick: () => v(null, I),
          className: "px-3 py-2 rounded transition-colors text-sm font-medium",
          style: {
            borderRadius: H,
            color: I === q ? "#fff" : B,
            backgroundColor: I === q ? E : D,
            border: `1px solid ${I === q ? E : C}`,
            cursor: "pointer",
            fontFamily: F,
            minWidth: "36px",
            textAlign: "center"
          },
          onMouseEnter: K => {
            if (I !== q) {
              K.currentTarget.style.backgroundColor = `${C}`;
            }
          },
          onMouseLeave: K => {
            if (I !== q) {
              K.currentTarget.style.backgroundColor = D;
            }
          },
          children: I
        })
      }, J))
    }), h.jsx("button", {
      onClick: () => {
        if (q < k) {
          v(null, q + 1);
        }
      },
      disabled: q === k,
      className: "p-2 rounded flex items-center justify-center transition-colors",
      style: {
        borderRadius: H,
        color: q === k ? "#6b7a8f" : B,
        border: `1px solid ${q === k ? "#ffffff0a" : C}`,
        backgroundColor: q === k ? "#0a0f1a" : D,
        cursor: q === k ? "not-allowed" : "pointer",
        opacity: q === k ? 0.5 : 1
      },
      onMouseEnter: I => {
        if (q !== k) {
          I.currentTarget.style.backgroundColor = `${C}`;
        }
      },
      onMouseLeave: I => {
        if (q !== k) {
          I.currentTarget.style.backgroundColor = D;
        }
      },
      children: h.jsx(j, {
        size: 20
      })
    })]
  });
});
t.displayName = "Pagination";
const a = {
  appContainer: "jax1vm7 p2np5wo",
  app: "fif880k m5f6843"
};
export { t as P, a as s };