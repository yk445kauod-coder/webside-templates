export interface MenuItemSample {
  name: string; nameAr: string; description: string; descriptionAr: string;
  price: number; category: string; categoryAr: string; available: boolean; image: string; recommended?: boolean;
  ingredients?: string[]; ingredientsAr?: string[];
}
export interface Vertical {
  id: string;
  label: string;
  labelAr: string;
  brand: { name: string; nameAr: string };
  /** HSL triplet for --primary, e.g. "31 88% 55%". */
  primary: string;
  /** What a "menu item" is called in this business (UI copy). */
  itemWord: { en: string; ar: string };
  menu: Record<string, Record<string, MenuItemSample>>;
  staff: Record<string, { name: string; nameAr: string; role: string; roleAr: string; bio: string; bioAr: string }>;
}

type Row = [id: string, en: string, ar: string, price: number, star?: boolean];
/** Build a category map from compact rows so each vertical stays short and readable. */
export function category(en: string, ar: string, rows: Row[]): Record<string, MenuItemSample> {
  return Object.fromEntries(
    rows.map(([id, name, nameAr, price, star]) => [
      id,
      { name, nameAr, description: "Sample item", descriptionAr: "صنف تجريبي", price, category: en, categoryAr: ar, available: true, image: "", recommended: !!star },
    ]),
  );
}
export const sampleStaff = (role: string, roleAr: string) => ({
  "staff-1": { name: "Sample Person", nameAr: "اسم تجريبي", role, roleAr, bio: "Sample staff member.", bioAr: "موظف تجريبي." },
});
