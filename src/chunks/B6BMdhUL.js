const __vite__mapDeps = (i, m = __vite__mapDeps, d = m.f ||= ["./BeEwuUfM.js", "./CgvsJPj0.js", "./DddEcRjd.js", "./cg0MgL0q.js"]) => i.map(i => d[i]);
import { _ as a4 } from "./CgvsJPj0.js";
import { r as a5, b as a6, j as a7, _ as a8, $ as a9, a0 as aa, a1 as ab, a2 as ac, a3 as ad, t as ae, a4 as af, k as ag, z as ah, Q as ai, W as aj, Z as ak, m as al, l as am, a5 as an, a6 as ao, G as ap, a7 as aq, S as ar } from "./CMTjp-pA.js";
import { N as as } from "./BoUDKeih.js";
import { u as at, b as au, t as av, l as uLangState } from "./C_So683R.js";
// Settings labels are built inside redux getters, so they read the language
// directly instead of going through a hook.
import { t as ti18n, resolveLanguage as rl } from "./i18n.js";
// Resolved once per render from the shared hook; `tb` then stays a plain
// helper callable from anywhere inside that render. Falls back to the sync
// store before the hook has been read.
let tbLang = null;
const tb = aV => ti18n(aV, tbLang ?? rl((aF0() || {}).language));
// Tab names stay as raw keys (they are compared against state and used for
// search); only the displayed label is translated.
const TAB_LABEL_KEYS = {
  Privacy: "tabPrivacy",
  Customize: "tabCustomize",
  Browsing: "tabBrowsing",
  Advanced: "tabAdvanced"
};

import { prConfig as aw, searchConfig as ax, navScaleConfig as ay, appsPerPageConfig as az, designConfig as aA, themeConfig as aB, meta as aC } from "./DlvjfAw4.js";
import { setStoredOptions as aD, getStoredOptions as aE, getStoredOptionsSync as aF0 } from "./cg0MgL0q.js";
import "./DddEcRjd.js";
const R = ({
  config: a0 = [],
  selectedValue: a1,
  action: aF,
  maxW: aG = 40,
  placeholder: aH = tb("chooseOption")
}) => {
  const {
    options: aJ
  } = at();
  const [aK, aL] = a5.useState("");
  const aM = aP => aP && typeof aP == "object" ? aP.themeName || aP.id || JSON.stringify(aP) : aP;
  const aN = aK === "" ? a0 : a0.filter(({
    option: aP
  }) => aP.toLowerCase().includes(aK.toLowerCase()));
  const aO = a6("scrollbar scrollbar-track-transparent scrollbar-thin", aJ?.type !== "dark" && aJ?.type ? "scrollbar-thumb-gray-500" : "scrollbar-thumb-gray-600");
  return a7.jsx(a8, {
    value: a1,
    onChange: aF,
    by: (aP, aQ) => aM(aP) === aM(aQ),
    children: a7.jsxs("div", {
      className: a6("relative w-full", "rounded-xl border"),
      style: {
        backgroundColor: aJ.settingsDropdownColor || "#162337",
        maxWidth: `${aG}rem`
      },
      children: [a7.jsxs("div", {
        className: a6("flex w-full h-10", "p-2.5 pl-5"),
        children: [a7.jsx(a9, {
          displayValue: aP => {
            if (!aP) {
              return "";
            }
            const aQ = a0.find(aR => aM(aR.value) === aM(aP));
            if (aQ) {
              return `${aQ.option} (selected)`;
            } else {
              return "";
            }
          },
          onChange: aP => aL(aP.target.value),
          placeholder: aH,
          className: a6("flex-1 min-w-0", "text-[0.88rem] truncate", "bg-transparent outline-none"),
          spellCheck: false
        }), a7.jsx(aa, {
          className: a6("flex flex-shrink-0 items-center justify-center", "px-1", "cursor-pointer"),
          children: a7.jsx(ab, {
            size: 17
          })
        })]
      }), aN.length !== 0 && a7.jsx(ac, {
        className: a6("absolute left-0 top-full z-10 mt-1", "flex flex-col gap-1", "w-full max-h-60 overflow-auto", "rounded-[0.8rem] border bg-inherit p-[0.4rem] shadow-lg", aO),
        children: aN.map(aP => a7.jsx(ad, {
          value: aP.value,
          className: a6("flex items-center", "cursor-pointer hover:bg-[#ffffff15]", "px-2 py-2 rounded-md"),
          children: ({
            selected: aQ
          }) => a7.jsxs(a7.Fragment, {
            children: [a7.jsx("span", {
              className: a6("flex items-center justify-center", "w-[20px] flex-shrink-0"),
              children: aQ && a7.jsx(ae, {
                size: 16
              })
            }), a7.jsx("p", {
              className: a6("flex-1 min-w-0 ml-2", "truncate text-[0.88rem]"),
              children: aP.option
            })]
          })
        }, aM(aP.value)))
      })]
    })
  });
};
function z({
  action: a0,
  value: a1
}) {
  const {
    options: aG
  } = at();
  const [aH, aI] = a5.useState(a1);
  return a7.jsx(af, {
    checked: aH,
    onChange: aJ => {
      aI(aJ);
      a0(aJ);
    },
    className: "group relative flex h-7 w-14 cursor-pointer rounded-full p-1 ease-in-out focus:outline-none",
    style: {
      backgroundColor: aH ? aG.switchEnabledColor || "#4c6c91" : aG.switchColor || "#ffffff1a",
      transition: "background-color 0.2s ease-in-out"
    },
    children: a7.jsx("span", {
      "aria-hidden": "true",
      className: "pointer-events-none inline-block size-5 translate-x-0 rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out group-data-checked:translate-x-7"
    })
  });
}
const K = ({
  defValue: a0,
  onChange: a1,
  placeholder: aF = tb("enterText"),
  maxW: aG = 40,
  status: aH
}) => {
  const {
    options: aJ
  } = at();
  const aK = aH === "valid" ? {
    borderColor: "#22c55e66",
    backgroundColor: "rgba(34, 197, 94, 0.08)"
  } : aH === "invalid" ? {
    borderColor: "#ef444466",
    backgroundColor: "rgba(239, 68, 68, 0.08)"
  } : null;
  return a7.jsx("div", {
    className: a6("relative w-full", "rounded-xl border"),
    style: {
      backgroundColor: aK?.backgroundColor || aJ.settingsDropdownColor || "#1a2a42",
      maxWidth: `${aG}rem`,
      borderColor: aK?.borderColor
    },
    children: a7.jsx("div", {
      className: a6("flex w-full h-10", "p-2.5 pl-5"),
      children: a7.jsx("input", {
        type: "text",
        defaultValue: a0,
        placeholder: aF,
        spellCheck: "false",
        onBlur: aL => a1?.(aL.target.value),
        className: "flex-1 min-w-0 text-[0.9rem] truncate bg-transparent outline-none"
      })
    })
  });
};
const V = ({
  value: a0,
  action: a1,
  disabled: aF = false,
  maxW: aG = 40
}) => {
  const {
    options: aI
  } = at();
  return a7.jsx("button", {
    onClick: a1,
    className: a6("rounded-xl border text-[0.9rem] font-medium cursor-pointer", "flex items-center justify-center h-10 px-4 transition-opacity duration-150", "hover:opacity-80 active:opacity-90", aF ? "opacity-60" : undefined),
    style: {
      backgroundColor: aI.settingsDropdownColor || "#1a2a42",
      maxWidth: `${aG}rem`
    },
    children: a0
  });
};
const W = ({
  config: a0,
  action: a1,
  name: aF,
  type: aG,
  validate: aH,
  children: aI,
  value: aJ,
  inputValidation: aK,
  inputMaxW: aL,
  disabled: aM = false,
  isLast: aN = false,
  isFirst: aO = false
}) => {
  const {
    options: aQ
  } = at();
  const aR = au(aU => aU.adKeyPassed);
  const aS = aQ.adKeyInput || aQ.adKey || "";
  const aT = aK === "adKey" ? aS ? aR ? "valid" : "invalid" : "idle" : undefined;
  return a7.jsxs("div", {
    className: a6("flex items-center gap-4 py-4 px-5 transition-colors min-w-0", !aN && "border-b border-white/5", aO && "rounded-t-xl", aN && "rounded-b-xl", aM && "opacity-50 pointer-events-none"),
    style: {
      backgroundColor: aQ.settingsContainerColor || "#18283e"
    },
    children: [a7.jsxs("div", {
      className: "flex-1 min-w-0 overflow-hidden",
      children: [a7.jsx("p", {
        className: "text-[0.9375rem] font-medium mb-0.5 truncate",
        children: aF
      }), a7.jsx("p", {
        className: "text-[0.8125rem] text-gray-400 leading-snug truncate",
        children: aI
      })]
    }), !aM && a7.jsxs("div", {
      className: "flex-shrink-0",
      children: [aG === "select" && a7.jsx(R, {
        config: a0,
        action: a1,
        selectedValue: aJ,
        maxW: 12
      }), aG === "switch" && a7.jsx(z, {
        action: a1,
        value: aJ
      }), aG === "input" && a7.jsx(K, {
        onChange: a1,
        defValue: aJ,
        status: aT,
        maxW: aL
      }), aG === "button" && a7.jsx(V, {
        action: a1,
        value: aJ
      })]
    })]
  });
};
const U = async a0 => {
  const aF = await aE();
  aH = aF;
  const aG = URL.createObjectURL(new Blob([JSON.stringify(aH, null, 2)], {
    type: "application/json"
  }));
  var aH;
  const aI = document.createElement("a");
  aI.href = aG;
  aI.download = "dub-options.json";
  aI.click();
  setTimeout(() => URL.revokeObjectURL(aG));
};
const M = ({
  options: a0,
  updateOption: a1,
  openPanic: aF
}) => {
  const aH = a0.isCustomCloak || a0.tabName && !aC.find(aK => aK.value.tabName === a0.tabName);
  const aI = [...aC, {
    option: "Custom",
    value: {
      id: "custom",
      isCustomCloak: true
    }
  }];
  const aJ = {
    1: {
      name: tb("setSiteTitle"),
      desc: tb("setSiteTitleDesc"),
      config: aI,
      value: aH ? aI[aI.length - 1].value : (aC.find(aK => aK.value && typeof aK.value == "object" && aK.value.tabName === a0.tabName) || aC[0]).value,
      type: "select",
      action: aK => {
        if (aK.isCustomCloak) {
          a1({
            isCustomCloak: true
          });
        } else {
          a1({
            ...aK,
            isCustomCloak: false
          });
          a4(async () => {
            const {
              ckOff: aL
            } = await import("./BeEwuUfM.js");
            return {
              ckOff: aL
            };
          }, __vite__mapDeps([0, 1, 2, 3]), import.meta.url).then(({
            ckOff: aL
          }) => aL());
        }
      }
    }
  };
  if (aH) {
    aJ[2] = {
      name: tb("customTabTitle"),
      desc: tb("customTabTitleDesc"),
      value: a0.tabName === aC[0].value.tabName ? "" : a0.tabName || "",
      type: "input",
      action: aK => {
        a1({
          tabName: aK || aC[0].value.tabName
        });
        a4(async () => {
          const {
            ckOff: aL
          } = await import("./BeEwuUfM.js");
          return {
            ckOff: aL
          };
        }, __vite__mapDeps([0, 1, 2, 3]), import.meta.url).then(({
          ckOff: aL
        }) => aL());
      }
    };
    aJ[3] = {
      name: tb("customTabIcon"),
      desc: tb("customTabIconDesc"),
      value: a0.tabIcon === aC[0].value.tabIcon ? "" : a0.tabIcon || "",
      type: "input",
      action: aK => {
        a1({
          tabIcon: aK || aC[0].value.tabIcon
        });
        a4(async () => {
          const {
            ckOff: aL
          } = await import("./BeEwuUfM.js");
          return {
            ckOff: aL
          };
        }, __vite__mapDeps([0, 1, 2, 3]), import.meta.url).then(({
          ckOff: aL
        }) => aL());
      }
    };
  }
  aJ[4] = {
    name: tb("autoCloak"),
    desc: tb("autoCloakDesc"),
    value: !!a0.clkOff,
    type: "switch",
    action: aK => {
      setTimeout(() => {
        a1({
          clkOff: aK
        });
        a4(async () => {
          const {
            ckOff: aL
          } = await import("./BeEwuUfM.js");
          return {
            ckOff: aL
          };
        }, __vite__mapDeps([0, 1, 2, 3]), import.meta.url).then(({
          ckOff: aL
        }) => aL());
      }, 100);
    },
    disabled: !a0.tabName || a0.tabName == aC[0].value.tabName
  };
  aJ[5] = {
    name: tb("openBlankOnStart"),
    desc: tb("openBlankOnStartDesc"),
    value: a0.aboutBlankAutoOpen === true || a0.aboutBlank && a0.aboutBlankAutoOpen !== false,
    type: "switch",
    action: aK => setTimeout(() => a1({
      aboutBlankAutoOpen: aK
    }), 100)
  };
  aJ[6] = {
    name: tb("panicKey"),
    desc: tb("panicKeyDesc"),
    value: !!a0.panicToggleEnabled,
    type: "switch",
    action: aK => {
      setTimeout(() => {
        a1({
          panicToggleEnabled: aK
        });
        a4(async () => {
          const {
            panic: aL
          } = await import("./BeEwuUfM.js");
          return {
            panic: aL
          };
        }, __vite__mapDeps([0, 1, 2, 3]), import.meta.url).then(({
          panic: aL
        }) => aL());
      }, 100);
    }
  };
  aJ[7] = {
    name: tb("panicShortcut"),
    desc: tb("panicShortcutDesc"),
    value: "Set Key",
    type: "button",
    action: aF,
    disabled: !a0.panicToggleEnabled
  };
  return aJ;
};
const $ = ({
  options: a0,
  updateOption: a1
}) => ({
  1: {
    name: tb("siteTheme"),
    desc: tb("siteThemeDesc"),
    config: aB,
    value: H(aB, aF => aF.value?.themeName === a0.themeName, 0),
    type: "select",
    action: aF => a1(aF)
  },
  2: {
    name: tb("backgroundDesign"),
    desc: tb("backgroundDesignDesc"),
    config: aA,
    value: H(aA, aF => aF.value?.bgDesign === a0.bgDesign, 0),
    type: "select",
    action: aF => a1(aF)
  },
  3: {
    name: tb("appsPerPage"),
    desc: tb("appsPerPageDesc"),
    config: az,
    value: H(az, aF => aF.value.itemsPerPage === (a0.itemsPerPage ?? 20), 2),
    type: "select",
    action: aF => a1(aF)
  },
  4: {
    name: tb("navScale"),
    desc: tb("navScaleDesc"),
    config: ay,
    value: H(ay, aF => aF.value.navScale === (a0.navScale ?? 1), 3),
    type: "select",
    action: aF => a1(aF)
  },
  5: {
    name: tb("tabsBar"),
    desc: tb("tabsBarDesc"),
    value: a0.showTb ?? true,
    type: "switch",
    action: aF => setTimeout(() => a1({
      showTb: aF
    }), 100)
  },
  6: {
    name: tb("donationButton"),
    desc: tb("donationButtonDesc"),
    value: a0.donationBtn ?? true,
    type: "switch",
    action: aF => setTimeout(() => a1({
      donationBtn: aF
    }), 100)
  },
  7: {
    name: tb("compactHeader"),
    desc: tb("compactHeaderDesc"),
    value: a0.shrinkHeader ?? false,
    type: "switch",
    action: aF => setTimeout(() => a1({
      shrinkHeader: aF
    }), 100)
  }
});
const J = ({
  options: a0,
  updateOption: a1
}) => ({
  1: {
    name: tb("searchEngine"),
    desc: tb("searchEngineDesc"),
    config: ax,
    value: H(ax, aF => aF.value?.engine === a0.engine, 0),
    type: "select",
    action: aF => a1(aF)
  },
  2: {
    name: tb("backendEngine"),
    desc: tb("backendEngineDesc"),
    config: aw,
    value: H(aw, aF => aF.value?.prType === a0.prType, 0),
    type: "select",
    action: aF => a1(aF)
  }
});
const F = ({
  options: a0,
  updateOption: a1
}) => ({
  1: {
    name: tb("confirmLeave"),
    desc: tb("confirmLeaveDesc"),
    value: !!a0.beforeUnload,
    type: "switch",
    action: aF => {
      setTimeout(() => a1({
        beforeUnload: aF
      }));
      location.reload();
    }
  },
  2: {
    name: tb("wispConfig"),
    desc: tb("wispConfigDesc"),
    value: a0.wServer ? a0.wServer : "",
    type: "input",
    action: aF => a1({
      wServer: aF || null
    })
  },
  3: {
    name: tb("disableAds"),
    desc: tb("disableAdsDesc"),
    value: a0.adKeyInput || a0.adKey || "",
    type: "input",
    inputValidation: "adKey",
    action: aF => a1({
      adKeyInput: aF?.trim() || null
    })
  },
  4: {
    name: tb("exportSettings"),
    desc: tb("exportSettingsDesc"),
    type: "button",
    value: tb("exportJson"),
    action: () => U()
  },
  5: {
    name: tb("importSettings"),
    desc: tb("importSettingsDesc"),
    type: "button",
    value: tb("importJson"),
    action: () => (() => {
      const aG = document.createElement("input");
      aG.type = "file";
      aG.accept = ".json,application/json";
      aG.onchange = () => {
        const aH = aG.files?.[0];
        if (!aH) {
          return;
        }
        const aI = new FileReader();
        aI.onload = () => {
          try {
            const aJ = JSON.parse(String(aI.result));
            const aK = aJ?.options && typeof aJ.options == "object" ? aJ.options : aJ;
            if (!aK || typeof aK != "object" || Array.isArray(aK)) {
              return;
            }
            aD(aK).then(() => location.reload());
          } catch {}
        };
        aI.readAsText(aH);
      };
      aG.click();
    })()
  },
  6: {
    name: tb("resetInstance"),
    desc: tb("resetInstanceDesc"),
    type: "button",
    value: tb("resetData"),
    action: () => a4(async () => {
      const {
        resetInstance: aF
      } = await import("./BeEwuUfM.js");
      return {
        resetInstance: aF
      };
    }, __vite__mapDeps([0, 1, 2, 3]), import.meta.url).then(({
      resetInstance: aF
    }) => aF())
  }
});
function H(aF, aG, aH = 0) {
  const aL = aF.find(aG);
  if (aL) {
    return aL.value;
  } else {
    return aF[aH].value;
  }
}
const q = Object.freeze(Object.defineProperty({
  "__proto__": null,
  advancedConfig: F,
  browsingConfig: J,
  customizeConfig: $,
  privacyConfig: M
}, Symbol.toStringTag, {
  value: "Module"
}));
const G = ({
  state: a0,
  set: a1
}) => {
  const {
    options: aG,
    updateOption: aH
  } = at();
  const [aI, aJ] = a5.useState({
    key: "",
    url: ""
  });
  a5.useEffect(() => {
    if (a0) {
      const aL = aG.panic || {
        key: "",
        url: ""
      };
      aJ(aL);
    }
  }, [a0, aG.panic]);
  a5.useEffect(() => {
    const aM = aO => {
      aO.preventDefault();
      let aP = [];
      if (aO.ctrlKey) {
        aP.push("Ctrl");
      }
      if (aO.altKey) {
        aP.push("Alt");
      }
      if (aO.shiftKey) {
        aP.push("Shift");
      }
      if (aO.metaKey) {
        aP.push("Meta");
      }
      aP.push(aO.key.length === 1 ? aO.key.toUpperCase() : aO.key);
      aJ(aQ => ({
        ...aQ,
        key: aP.join("+")
      }));
    };
    const aN = document.getElementById("panic-key-input");
    if (aN) {
      aN.addEventListener("keydown", aM);
    }
    return () => {
      if (aN) {
        aN.removeEventListener("keydown", aM);
      }
    };
  }, []);
  const aK = aI.key && aI.url;
  return a7.jsx(ag, {
    open: a0,
    onClose: () => a1(false),
    className: "fixed inset-0 bg-black/40 z-50",
    children: a7.jsx("div", {
      className: "flex justify-center items-center h-full",
      children: a7.jsxs(ah, {
        className: "w-[30rem] h-64 p-5 rounded-xl relative flex flex-col gap-3 shadow-2xl",
        style: {
          backgroundColor: aG.quickModalBgColor || "#252f3e"
        },
        children: [a7.jsx(ai, {
          className: "text-[1rem] mb-1",
          children: tb("setPanicKey")
        }), a7.jsxs(aj, {
          children: [a7.jsx(ak, {
            className: "text-[0.7rem]",
            children: tb("shortcutKey")
          }), a7.jsx(al, {
            id: "panic-key-input",
            className: a6("w-full h-10 pl-3 rounded-lg outline-0 border", aG.type === "dark" ? "bg-black/40" : "bg-black/15"),
            value: aI.key,
            onChange: () => {}
          })]
        }), a7.jsxs(aj, {
          children: [a7.jsx(ak, {
            className: "text-[0.7rem]",
            children: tb("redirectUrl")
          }), a7.jsx(al, {
            className: a6("w-full h-10 pl-3 rounded-md outline-0 border", aG.type === "dark" ? "bg-black/40" : "bg-black/15"),
            value: aI.url,
            onChange: aL => aJ({
              ...aI,
              url: aL.target.value
            })
          })]
        }), a7.jsxs("div", {
          className: "absolute bottom-5 right-5 flex flex-row gap-5",
          children: [a7.jsx(am, {
            onClick: () => a1(false),
            className: "cursor-pointer duration-150 hover:opacity-80",
            children: "Cancel"
          }), a7.jsx(am, {
            onClick: aK ? () => {
              var aL;
              a1(false);
              aH({
                panic: {
                  key: aI.key,
                  url: (aL = aI.url.trim(), /^(https?:)?\/\//.test(aL) ? aL : `https://${aL}`)
                }
              });
              location.reload();
            } : undefined,
            className: a6(aK ? "cursor-pointer hover:opacity-80" : "cursor-not-allowed opacity-70", "duration-150"),
            children: "Confirm"
          })]
        })]
      })
    })
  });
};
const Q = ({
  type: a0,
  title: a1
}) => {
  const {
    options: aG,
    updateOption: aH
  } = at();
  const aI = a0({
    options: aG,
    updateOption: aH
  });
  const aJ = Object.entries(aI);
  return a7.jsxs("div", {
    className: "mb-8",
    children: [a7.jsx("h2", {
      className: "text-xl font-medium mb-3 px-1",
      children: a1
    }), a7.jsx("div", {
      className: "rounded-xl overflow-visible",
      children: aJ.map(([aK, aL], aM) => a7.jsx(W, {
        ...aL,
        isFirst: aM === 0,
        isLast: aM === aJ.length - 1,
        children: aL.desc
      }, aK))
    })]
  });
};
const X = ({
  setting: a0
}) => {
  tbLang = uLangState()[0];
  const {
    options: aF,
    updateOption: aG
  } = at();
  const [aH, aI] = a5.useState(false);
  const aJ = M({
    options: aF,
    updateOption: aG,
    openPanic: () => aI(true)
  });
  const aK = a6("scrollbar scrollbar-track-transparent scrollbar-thin", aF?.type !== "dark" && aF?.type ? "scrollbar-thumb-gray-500" : "scrollbar-thumb-gray-600");
  const aL = ({
    children: aM
  }) => a7.jsxs("div", {
    className: a6(av[`theme-${aF.theme || "default"}`], "flex flex-1 flex-col overflow-y-auto py-6 px-4 sm:px-8 md:px-16", aK),
    children: [aM, a7.jsx(G, {
      state: aH,
      set: aI
    })]
  });
  return a7.jsxs(aL, {
    children: [a0 === "Privacy" && a7.jsx(Q, {
      type: () => aJ,
      title: tb("tabPrivacy")
    }), a0 === "Customize" && a7.jsx(Q, {
      type: $,
      title: tb("tabCustomize")
    }), a0 === "Browsing" && a7.jsx(Q, {
      type: J,
      title: tb("tabBrowsing")
    }), a0 === "Advanced" && a7.jsx(Q, {
      type: F,
      title: tb("tabAdvanced")
    })]
  });
};
let Y = [];
const Z = [{
  name: "Privacy",
  icon: an,
  keywords: ["title", "cloak", "cloaking", "tab cloak", "about", "about:blank", "blank"],
  key: "privacyConfig"
}, {
  name: "Customize",
  icon: ao,
  keywords: ["theme", "color", "appearance", "ui", "interface", "games", "pages", "apps", "scale", "nav", "navigation bar", "nav bar", "navbar", "size", "donate", "donation", "tabs bar", "tab bar"],
  key: "customizeConfig"
}, {
  name: "Browsing",
  icon: ap,
  keywords: ["tabs", "tab", "type", "search engine"],
  key: "browsingConfig"
}, {
  name: "Advanced",
  icon: aq,
  keywords: ["wisp", "type", "bare", "leave confirm", "debug", "reset instance", "experimental", "inspect", "clear cache"],
  key: "advancedConfig"
}];
const ee = () => {
  // Lock in the language for this render so `tb` (a plain helper used by the
  // getters below) sees the live value, including right after a switch.
  tbLang = uLangState()[0];
  const {
    options: a1,
    updateOption: aF
  } = at();
  const [aG, aH] = a5.useState("");
  const [aI, aJ] = a5.useState("Privacy");
  const [aK, aL] = a5.useState(false);
  a5.useEffect(() => {
    let aS = true;
    a4(() => Promise.resolve().then(() => q), undefined, import.meta.url).then(aT => {
      if (aS) {
        Y = Z.map(aU => ({
          ...aU,
          fn: aT[aU.key]
        }));
        aL(true);
      }
    });
    return () => {
      aS = false;
    };
  }, []);
  const aM = a5.useMemo(() => aK ? Y.map(({
    fn: aR,
    ...aS
  }) => ({
    ...aS,
    items: Object.values(aR({
      options: a1,
      updateOption: aF
    })).map(({
      name: aT,
      desc: aU
    }) => ({
      name: aT,
      desc: aU
    }))
  })) : [], [a1, aF, aK]);
  const aN = aG.trim().toLowerCase();
  const aO = a5.useMemo(() => aN ? aM.filter(({
    name: aR,
    keywords: aS,
    items: aT
  }) => aR.toLowerCase().includes(aN) || aS.some(aU => aU.toLowerCase().includes(aN)) || aT.some(aU => aU.name.toLowerCase().includes(aN))) : aM, [aM, aN]);
  const aP = a5.useMemo(() => aM.reduce((aR, aS) => aR + aS.items.filter(aT => aT.name.toLowerCase().includes(aN)).length, 0), [aM, aN]);
  const aQ = !!aN && aO.length > 0 && !aO.some(aR => aR.name.toLowerCase().includes(aN)) && aO.some(aR => aR.keywords.some(aS => aS.toLowerCase().includes(aN)));
  return a7.jsxs("div", {
    className: "flex flex-col h-screen",
    children: [a7.jsx("div", {
      className: "shrink-0",
      children: a7.jsx(as, {})
    }), a7.jsxs("div", {
      className: "flex flex-1 overflow-hidden",
      children: [a7.jsxs("div", {
        className: a6(av["settings-panelColor"], av[`theme-${a1.theme || "default"}`], "w-60 shrink-0 overflow-y-auto p-2 pt-3"),
        children: [a7.jsxs("div", {
          className: "flex items-center max-w-52 h-7 rounded-lg mx-auto px-2",
          style: {
            backgroundColor: a1.settingsSearchBar || "#3c475a"
          },
          children: [a7.jsx(ar, {
            className: "w-4 mr-1.5"
          }), a7.jsx("input", {
            type: "text",
            placeholder: tb("filterSettings"),
            className: "bg-transparent outline-hidden w-full text-sm",
            value: aG,
            onChange: aR => aH(aR.target.value)
          })]
        }), aQ && a7.jsx("div", {
          className: "mt-2 text-xs text-gray-400 text-center px-2",
          children: "May contain what you're looking for"
        }), aN && aP > 1 && a7.jsxs("div", {
          className: "mt-2 text-xs text-gray-400 text-center px-2",
          children: [tb("foundMatches"), " ", aP, " ", tb("matchingSettings")]
        }), a7.jsx("div", {
          className: "flex flex-col gap-3 mt-5",
          children: aO.map(({
            name: aR,
            icon: aS,
            items: aT
          }) => {
            const aU = aN ? aT.filter(aV => aV.name.toLowerCase().includes(aN)) : [];
            return a7.jsxs("div", {
              className: a6("w-full flex flex-col rounded-xl duration-75 cursor-pointer px-5 py-2", aI !== aR && "bg-transparent hover:bg-[#ffffff23]"),
              style: {
                backgroundColor: aI === aR ? a1.settingsPanelItemBackgroundColor || "#405a77" : undefined
              },
              onClick: () => aJ(aV => aV === aR ? "" : aR),
              children: [a7.jsxs("div", {
                className: "flex items-center h-6",
                children: [a7.jsx(aS, {
                  className: "w-5"
                }), a7.jsx("p", {
                  className: "mx-4",
                  children: tb(TAB_LABEL_KEYS[aR] || aR)
                })]
              }), aU.length > 0 && a7.jsx("p", {
                className: "ml-9 text-xs text-gray-400 truncate",
                children: aU.map(aV => aV.name).join(", ")
              })]
            }, aR);
          })
        })]
      }), aK ? a7.jsx(X, {
        setting: aI
      }) : a7.jsx("div", {
        className: "flex-1 flex items-center justify-center text-sm",
        children: "Loading..."
      })]
    })]
  });
};
export { ee as default };