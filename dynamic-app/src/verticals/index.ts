import { VERTICALS } from "./all";
export type { Vertical } from "./types";
export { VERTICALS };

/** Pick the business type at build time: `VITE_VERTICAL=salon npm run build`. Defaults to cafe. */
const wanted = (import.meta.env.VITE_VERTICAL as string | undefined) ?? "cafe";
export const vertical = VERTICALS.find((v) => v.id === wanted) ?? VERTICALS[0];
