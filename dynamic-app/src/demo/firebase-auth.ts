// Demo build only (VITE_DEMO=1): a local stand-in for Firebase Auth.
export type User = { uid: string; displayName: string | null; email: string | null; photoURL: string | null; isAnonymous: boolean };
type Cb = (u: User | null) => void;
const cbs = new Set<Cb>();
const authObj: { currentUser: User | null } = { currentUser: null };
const setUser = (u: User | null) => { authObj.currentUser = u; cbs.forEach((cb) => cb(u)); };
const mk = (over: Partial<User>): User => ({ uid: "demo-" + Math.random().toString(36).slice(2, 8), displayName: null, email: null, photoURL: null, isAnonymous: false, ...over });

export const getAuth = (_app?: unknown) => authObj;
export const onAuthStateChanged = (_a: unknown, cb: Cb) => { cbs.add(cb); queueMicrotask(() => cb(authObj.currentUser)); return () => cbs.delete(cb); };
export const signInAnonymously = async () => { const u = mk({ isAnonymous: true }); setUser(u); return { user: u }; };
export const signInWithPopup = async () => { const u = mk({ displayName: "Demo guest", email: "demo@example.com" }); setUser(u); return { user: u }; };
export const signInWithEmailAndPassword = async (_a: unknown, email: string) => { const u = mk({ email }); setUser(u); return { user: u }; };
export const createUserWithEmailAndPassword = signInWithEmailAndPassword;
export const signOut = async () => setUser(null);
export const updateProfile = async (u: User, p: Partial<User>) => { Object.assign(u, p); };
export class GoogleAuthProvider {}
