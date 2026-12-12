import { ah as g } from "./CMTjp-pA.js";
import { ensureLoaderServiceWorker as h } from "./gPYhKO0R.js";
const a = "gms";
const o = new Set(["html", "htm", "css", "js", "mjs", "json", "xml", "txt", "md", "csv", "svg"]);
class i {
  constructor() {
    this.db = null;
  }
  async initDB() {
    if (this.db) {
      return this.db;
    } else {
      return new Promise((k, l) => {
        const m = indexedDB.open("gm loader db", 1);
        m.onerror = () => l(m.error);
        m.onsuccess = () => {
          this.db = m.result;
          k(this.db);
        };
        m.onupgradeneeded = n => {
          const p = n.target.result;
          if (!p.objectStoreNames.contains(a)) {
            p.createObjectStore(a, {
              keyPath: "id"
            });
          }
        };
      });
    }
  }
  async dbAction(j, k) {
    const l = await this.initDB();
    return new Promise((m, p) => {
      const q = l.transaction([a], j).objectStore(a);
      k(q, m, p);
    });
  }
  async saveGm(j, k) {
    return this.dbAction("readwrite", (l, m, n) => {
      const p = l.put({
        id: j,
        name: j,
        files: k,
        uploadDate: new Date().toISOString(),
        lastPlayed: new Date().toISOString()
      });
      p.onsuccess = () => m();
      p.onerror = () => n(p.error);
    });
  }
  async updateLastPlayed(j) {
    return this.dbAction("readwrite", (k, l, m) => {
      const n = k.get(j);
      n.onsuccess = () => {
        const p = n.result;
        if (p) {
          p.lastPlayed = new Date().toISOString();
          const q = k.put(p);
          q.onsuccess = () => l();
          q.onerror = () => m(q.error);
        } else {
          l();
        }
      };
      n.onerror = () => m(n.error);
    });
  }
  async cleanupOld() {
    return this.dbAction("readwrite", (k, l, m) => {
      const n = k.openCursor();
      const p = Date.now() - 259200000;
      n.onsuccess = q => {
        const r = q.target.result;
        if (r) {
          const s = r.value;
          if (new Date(s.lastPlayed || s.uploadDate).getTime() < p) {
            r.delete();
          }
          r.continue();
        } else {
          l();
        }
      };
      n.onerror = () => m(n.error);
    });
  }
  async getGm(j) {
    return this.dbAction("readonly", (k, l, m) => {
      const n = k.get(j);
      n.onsuccess = () => l(n.result);
      n.onerror = () => m(n.error);
    });
  }
  async getAllGms() {
    return this.dbAction("readonly", (k, l, m) => {
      const n = k.getAll();
      n.onsuccess = () => l(n.result || []);
      n.onerror = () => m(n.error);
    });
  }
  isBinary(j) {
    const k = j.split(".").pop().toLowerCase();
    return !o.has(k);
  }
  async extractZip(j) {
    const l = await fetch(j);
    const m = await l.blob();
    const p = await new g().loadAsync(m);
    const q = {};
    for (const [r, u] of Object.entries(p.files)) {
      if (!u.dir) {
        const v = this.isBinary(r);
        q[r] = {
          content: await u.async(v ? "base64" : "string"),
          mime: this.getMime(r),
          binary: v
        };
      }
    }
    return q;
  }
  async extractMultipleZips(j) {
    const k = {};
    for (const l of j) {
      const m = await this.extractZip(l);
      Object.assign(k, m);
    }
    return k;
  }
  getMime(j) {
    return {
      html: "text/html",
      htm: "text/html",
      css: "text/css",
      js: "application/javascript",
      mjs: "application/javascript",
      json: "application/json",
      xml: "application/xml",
      txt: "text/plain",
      md: "text/markdown",
      csv: "text/csv",
      png: "image/png",
      jpg: "image/jpeg",
      jpeg: "image/jpeg",
      gif: "image/gif",
      svg: "image/svg+xml",
      ico: "image/x-icon",
      webp: "image/webp",
      bmp: "image/bmp",
      avif: "image/avif",
      woff: "font/woff",
      woff2: "font/woff2",
      ttf: "font/ttf",
      otf: "font/otf",
      eot: "application/vnd.ms-fontobject",
      mp3: "audio/mpeg",
      wav: "audio/wav",
      ogg: "audio/ogg",
      m4a: "audio/mp4",
      aac: "audio/aac",
      mp4: "video/mp4",
      webm: "video/webm",
      ogv: "video/ogg",
      wasm: "application/wasm",
      zip: "application/zip",
      gz: "application/gzip",
      pdf: "application/pdf",
      data: "application/octet-stream",
      unityweb: "application/octet-stream",
      bundle: "application/octet-stream",
      bin: "application/octet-stream",
      dat: "application/octet-stream",
      mem: "application/octet-stream",
      asset: "application/octet-stream",
      resource: "application/octet-stream"
    }[j.split(".").pop().toLowerCase()] || "application/octet-stream";
  }
  async regSW() {
    try {
      return await h();
    } catch (k) {
      return null;
    }
  }
  async load(j, k) {
    await this.regSW();
    await this.initDB();
    const m = Array.isArray(j);
    const n = (m ? j[0] : j).split("?")[0].split("#")[0];
    const p = n.split("/").pop()?.replace(/\.zip$/i, "") || `gm-${Date.now()}`;
    const q = `./game/${p}/index.html`;
    if (await this.getGm(p)) {
      await this.updateLastPlayed(p);
      return {
        url: q,
        cached: true
      };
    }
    if (!navigator.onLine) {
      throw new Error("This game is not downloaded yet. Connect once to download it first.");
    }
    if (k) {
      k(true);
    }
    try {
      const r = m ? await this.extractMultipleZips(j) : await this.extractZip(j);
      await this.saveGm(p, r);
      return {
        url: q,
        cached: false
      };
    } finally {
      if (k) {
        k(false);
      }
    }
  }
}
export { i as default };