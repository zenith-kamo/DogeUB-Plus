const __vite__mapDeps = (i, m = __vite__mapDeps, d = m.f ||= ["./BeEwuUfM.js", "./CgvsJPj0.js", "./DddEcRjd.js", "./cg0MgL0q.js"]) => i.map(i => d[i]);
import { j as y, r as z, p as A, J as B, X as C, b as D, t as E, K as F, O as G, U as H } from "./CMTjp-pA.js";
import { N as I } from "./BoUDKeih.js";
import { u as J, B as K, S as L, Q as M, l as uLangState } from "./C_So683R.js";
import { LANGUAGES, t as tr } from "./i18n.js";
import { _ as N } from "./CgvsJPj0.js";
import "./DddEcRjd.js";
import "./cg0MgL0q.js";
import "./DlvjfAw4.js";
const h = ({
  fill: O
}) => y.jsx("svg", {
  xmlns: "http://www.w3.org/2000/svg",
  width: "16",
  height: "16",
  fill: O,
  className: "bi bi-discord",
  viewBox: "0 0 16 16",
  children: y.jsx("path", {
    d: "M13.545 2.907a13.2 13.2 0 0 0-3.257-1.011.05.05 0 0 0-.052.025c-.141.25-.297.577-.406.833a12.2 12.2 0 0 0-3.658 0 8 8 0 0 0-.412-.833.05.05 0 0 0-.052-.025c-1.125.194-2.22.534-3.257 1.011a.04.04 0 0 0-.021.018C.356 6.024-.213 9.047.066 12.032q.003.022.021.037a13.3 13.3 0 0 0 3.995 2.02.05.05 0 0 0 .056-.019q.463-.63.818-1.329a.05.05 0 0 0-.01-.059l-.018-.011a9 9 0 0 1-1.248-.595.05.05 0 0 1-.02-.066l.015-.019q.127-.095.248-.195a.05.05 0 0 1 .051-.007c2.619 1.196 5.454 1.196 8.041 0a.05.05 0 0 1 .053.007q.121.1.248.195a.05.05 0 0 1-.004.085 8 8 0 0 1-1.249.594.05.05 0 0 0-.03.03.05.05 0 0 0 .003.041c.24.465.515.909.817 1.329a.05.05 0 0 0 .056.019 13.2 13.2 0 0 0 4.001-2.02.05.05 0 0 0 .021-.037c.334-3.451-.559-6.449-2.366-9.106a.03.03 0 0 0-.02-.019m-8.198 7.307c-.789 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.45.73 1.438 1.613 0 .888-.637 1.612-1.438 1.612m5.316 0c-.788 0-1.438-.724-1.438-1.612s.637-1.613 1.438-1.613c.807 0 1.451.73 1.438 1.613 0 .888-.631 1.612-1.438 1.612"
  })
});
const j = ({
  isOpen: O,
  onClose: P
}) => {
  const [uL] = uLangState();
  const {
    options: R
  } = J();
  const [S, T] = z.useState(false);
  const [U, V] = z.useState(false);
  const [W, X] = z.useState(false);
  const Y = "https://discord.gg/fq39dfdtBb";
  z.useEffect(() => {
    if (O) {
      V(true);
      X(false);
      setTimeout(() => T(true), 10);
    } else {
      T(false);
      setTimeout(() => V(false), 200);
    }
  }, [O]);
  if (!U) {
    return null;
  }
  const Z = R.type === "light";
  const a0 = R.settingsPanelItemBackgroundColor || (Z ? "#f3f4f6" : "#ffffff0c");
  const a1 = R.paginationBorderColor || (Z ? "#d1d5db" : "#374151");
  const a2 = R.paginationTextColor || (Z ? "#4b5563" : "#9ca3af");
  const a3 = R.siteTextColor || "#a0b0c8";
  const a4 = Z ? "#111827" : "#ffffff";
  const a5 = a3;
  return A.createPortal(y.jsxs("div", {
    className: D("fixed inset-0 z-9999 flex items-center justify-center p-4 transition-opacity", S ? "opacity-100" : "opacity-0"),
    children: [y.jsx("div", {
      className: "fixed inset-0 bg-black/50",
      onClick: P
    }), y.jsxs("div", {
      className: D("relative w-full max-w-2xl max-h-[80vh] rounded-lg border shadow-lg overflow-hidden transition-all", S ? "scale-100 opacity-100" : "scale-95 opacity-0"),
      style: {
        backgroundColor: R.menuColor || "#1a252f"
      },
      children: [y.jsxs("div", {
        className: "flex items-center justify-between px-4 py-3 border-b",
        style: {
          borderColor: Z ? "#e5e7eb" : "#374151"
        },
        children: [y.jsxs("div", {
          className: "flex items-center gap-2",
          children: [y.jsx(B, {
            size: 18
          }), y.jsx("h2", {
            className: "text-lg font-medium",
            children: "Disable Ads"
          })]
        }), y.jsx("button", {
          onClick: P,
          className: D("p-1 rounded-md", Z ? "hover:bg-gray-100" : "hover:bg-[#ffffff0c]"),
          children: y.jsx(C, {
            size: 20
          })
        })]
      }), y.jsx("div", {
        className: "p-4 overflow-y-auto max-h-[calc(80vh-4rem)]",
        children: y.jsxs("div", {
          className: "space-y-3",
          children: [y.jsx("p", {
            className: "text-sm",
            style: {
              color: a2
            },
            children: tr("disableAdsIntro", uL)
          }), y.jsxs("div", {
            className: "rounded-md border p-3 flex items-start gap-3",
            style: {
              backgroundColor: a0,
              borderColor: a1
            },
            children: [y.jsx("div", {
              className: "w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold",
              style: {
                backgroundColor: a5,
                color: a4
              },
              children: "1"
            }), y.jsxs("div", {
              className: "min-w-0 text-sm",
              children: [y.jsx("div", {
                className: "font-medium",
                children: tr("joinDiscord", uL)
              }), y.jsxs("div", {
                className: "mt-1 flex items-center gap-2",
                children: [y.jsx("a", {
                  href: Y,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "text-xs px-2 py-1 rounded border break-all",
                  style: {
                    color: a3,
                    borderColor: a1,
                    backgroundColor: R.paginationBgColor || a0
                  },
                  children: Y
                }), y.jsxs("button", {
                  onClick: async () => {
                    try {
                      await navigator.clipboard.writeText(Y);
                      X(true);
                    } catch {
                      X(false);
                    }
                  },
                  className: "text-xs px-2 py-1 rounded border inline-flex items-center gap-1",
                  style: {
                    color: a3,
                    borderColor: a1,
                    backgroundColor: R.paginationBgColor || a0
                  },
                  children: [W ? y.jsx(E, {
                    size: 13
                  }) : y.jsx(F, {
                    size: 13
                  }), W ? "Copied" : "Copy"]
                })]
              })]
            })]
          }), y.jsxs("div", {
            className: "rounded-md border p-3 flex items-start gap-3",
            style: {
              backgroundColor: a0,
              borderColor: a1
            },
            children: [y.jsx("div", {
              className: "w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold",
              style: {
                backgroundColor: a5,
                color: a4
              },
              children: "2"
            }), y.jsxs("div", {
              className: "text-sm",
              children: [y.jsx("div", {
                className: "font-medium",
                children: tr("obtainAdKey", uL)
              }), y.jsx("div", {
                className: "mt-1",
                style: {
                  color: a2
                },
                children: tr("askAdKey", uL)
              })]
            })]
          }), y.jsxs("div", {
            className: "rounded-md border p-3 flex items-start gap-3",
            style: {
              backgroundColor: a0,
              borderColor: a1
            },
            children: [y.jsx("div", {
              className: "w-6 h-6 rounded-full flex items-center justify-center text-xs font-semibold",
              style: {
                backgroundColor: a5,
                color: a4
              },
              children: "3"
            }), y.jsxs("div", {
              className: "text-sm",
              children: [y.jsx("div", {
                className: "font-medium",
                children: tr("addKeyInSettings", uL)
              }), y.jsx("div", {
                className: "mt-1",
                style: {
                  color: a2
                },
                children: tr("adKeyHint", uL)
              })]
            })]
          })]
        })
      })]
    })]
  }), document.body);
};
// Language dropdown for the footer. Kept dependency-free (a native <select>
// styled to match the surroundings) instead of reaching into the Settings
// Combobox, which is private to that chunk and adds its own "(selected)" text.
const LangPicker = () => {
  const [aW, aX] = uLangState();
  return y.jsx("select", {
    "aria-label": "Language",
    value: aW,
    onChange: b0 => aX(b0.target.value),
    className: "cursor-pointer rounded-md border border-transparent bg-transparent px-1.5 py-1 text-[0.8rem] outline-none hover:border-[#ffffff1c] focus:border-[#ffffff33]",
    children: LANGUAGES.map(b0 => y.jsx("option", {
      value: b0.code,
      className: "text-black",
      children: b0.label
    }, b0.code))
  });
};
const b = z.memo(() => {
  const {
    options: P
  } = J();
  const [uL] = uLangState();
  const [Q, R] = z.useState(false);
  const [S, T] = z.useState(false);
  const U = z.useCallback(() => {
    window.open("https://discord.gg/fq39dfdtBb", "_blank");
  }, []);
  const V = z.useCallback(() => {
    N(async () => {
      const {
        openAboutBlankPopup: W
      } = await import("./BeEwuUfM.js");
      return {
        openAboutBlankPopup: W
      };
    }, __vite__mapDeps([0, 1, 2, 3]), import.meta.url).then(({
      openAboutBlankPopup: W
    }) => W(true));
  }, []);
  return y.jsxs("div", {
    className: "w-full fixed bottom-0 flex items-end justify-between p-2",
    children: [" ", y.jsxs("div", {
      className: "flex gap-2 items-center",
      children: [y.jsx(LangPicker, {}), y.jsx("span", {
        className: "text-gray-500",
        children: "•"
      }), P.donationBtn !== false && y.jsxs("a", {
        href: "https://ko-fi.com/I3I81MF4CH",
        target: "_blank",
        rel: "noopener noreferrer",
        className: D("flex gap-1 items-center cursor-pointer", "hover:-translate-y-0.5 duration-200"),
        children: [" ", y.jsx(G, {
          className: "w-4"
        }), " " + tr("supportUs", uL) + " ", " "]
      }), P.donationBtn !== false && y.jsx("span", {
        className: "text-gray-500",
        children: "•"
      }), y.jsxs("div", {
        className: D("flex gap-1 items-center cursor-pointer", "hover:-translate-y-0.5 duration-200"),
        onClick: () => T(true),
        children: [" ", y.jsx(B, {
          className: "w-4"
        }), " " + tr("disableAds", uL) + " ", " "]
      })]
    }), " ", y.jsxs("div", {
      className: "flex gap-2 items-center",
      children: [" ", y.jsxs("div", {
        className: D("flex gap-1 items-center cursor-pointer", "hover:-translate-y-0.5 duration-200"),
        onClick: V,
        children: [" ", tr("aboutBlank", uL), " "]
      }), " ", y.jsx("span", {
        className: "text-gray-500",
        children: "•"
      }), " ", y.jsxs("div", {
        className: D("flex gap-1 items-center cursor-pointer", "hover:-translate-y-0.5 duration-200"),
        onClick: U,
        children: [" ", y.jsx(h, {
          className: "w-4",
          fill: P.siteTextColor || "#a0b0c8"
        }), " " + tr("discord", uL) + " ", " "]
      }), " ", y.jsx("span", {
        className: "text-gray-500",
        children: "•"
      }), " ", y.jsxs("div", {
        className: D("flex gap-1 items-center cursor-pointer", "hover:-translate-y-0.5 duration-200"),
        onClick: () => R(true),
        children: [" ", y.jsx(H, {
          className: "w-4"
        }), " " + tr("bookmarks", uL) + " ", " "]
      }), " "]
    }), " ", y.jsx(K, {
      isOpen: Q,
      onClose: () => R(false)
    }), " ", y.jsx(j, {
      isOpen: S,
      onClose: () => T(false)
    }), " "]
  });
});
b.displayName = "Footer";
const g = z.memo(() => y.jsxs(y.Fragment, {
  children: [y.jsx(I, {}), y.jsx(L, {}), y.jsx(M, {}), y.jsx(b, {})]
}));
g.displayName = "Home";
export { g as default };