// Demo build only (VITE_DEMO=1): an in-memory stand-in for the Realtime Database.
// Lets the template run for previews and screenshots with no Firebase project.
type Json = unknown;
type Listener = (snap: Snap) => void;

let tree: Record<string, Json> = {};
const listeners = new Map<string, Set<Listener>>();

const parts = (p: string) => p.split("/").filter(Boolean);
function read(path: string): Json {
  let cur: Json = tree;
  for (const k of parts(path)) {
    if (cur && typeof cur === "object" && k in (cur as Record<string, Json>)) cur = (cur as Record<string, Json>)[k];
    else return null;
  }
  return cur ?? null;
}
function write(path: string, value: Json) {
  const ks = parts(path);
  if (ks.length === 0) { tree = (value as Record<string, Json>) ?? {}; return; }
  let cur = tree as Record<string, Json>;
  for (const k of ks.slice(0, -1)) {
    if (!cur[k] || typeof cur[k] !== "object") cur[k] = {};
    cur = cur[k] as Record<string, Json>;
  }
  const last = ks[ks.length - 1];
  if (value === null || value === undefined) delete cur[last];
  else cur[last] = value;
}

class Snap {
  constructor(private p: string) {}
  get key() { return parts(this.p).pop() ?? null; }
  val() { const v = read(this.p); return v === undefined ? null : JSON.parse(JSON.stringify(v ?? null)); }
  exists() { return read(this.p) !== null; }
  child(k: string) { return new Snap(`${this.p}/${k}`); }
  forEach(cb: (s: Snap) => boolean | void) {
    const v = read(this.p);
    if (v && typeof v === "object") for (const k of Object.keys(v as object)) if (cb(new Snap(`${this.p}/${k}`)) === true) return true;
    return false;
  }
  hasChildren() { const v = read(this.p); return !!v && typeof v === "object" && Object.keys(v as object).length > 0; }
  get size() { const v = read(this.p); return v && typeof v === "object" ? Object.keys(v as object).length : 0; }
}

const related = (a: string, b: string) => { const x = parts(a).join("/"), y = parts(b).join("/"); return x === y || x.startsWith(y + "/") || y.startsWith(x + "/") || x === "" || y === ""; };
function notify(path: string) {
  for (const [lp, set] of listeners) if (related(lp, path)) for (const cb of [...set]) cb(new Snap(lp));
}

export const getDatabase = (_app?: unknown) => ({ demo: true });
export const ref = (_db: unknown, path = "") => ({ path: parts(path).join("/"), key: parts(path).pop() ?? null });
export const get = async (r: { path: string }) => new Snap(r.path);
export const set = async (r: { path: string }, value: Json) => { write(r.path, value ?? null); notify(r.path); };
export const update = async (r: { path: string }, values: Record<string, Json>) => {
  for (const [k, v] of Object.entries(values)) write(`${r.path}/${k}`, v ?? null);
  notify(r.path);
};
export const remove = async (r: { path: string }) => { write(r.path, null); notify(r.path); };
export const push = (r: { path: string }, value?: Json) => {
  const key = "k" + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
  const child = { path: `${r.path}/${key}`.replace(/^\//, ""), key };
  const p = value === undefined ? Promise.resolve(child) : set(child, value).then(() => child);
  return Object.assign(p, child);
};
export const onValue = (r: { path: string }, cb: Listener) => {
  const set_ = listeners.get(r.path) ?? new Set<Listener>();
  set_.add(cb); listeners.set(r.path, set_);
  queueMicrotask(() => cb(new Snap(r.path)));
  return () => set_.delete(cb);
};
export const off = (r: { path: string }) => { listeners.delete(r.path); };
export const serverTimestamp = () => Date.now();
export const query = (r: unknown) => r;
export const orderByChild = () => ({});
export const limitToLast = () => ({});
export const limitToFirst = () => ({});
export const equalTo = () => ({});
