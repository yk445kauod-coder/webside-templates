import { category as c, sampleStaff, type Vertical } from "./types";

export const VERTICALS: Vertical[] = [
  {
    id: "cafe", label: "Cafe", labelAr: "كافيه", brand: { name: "Your Cafe", nameAr: "كافيهك" },
    primary: "31 88% 55%", itemWord: { en: "Drink or snack", ar: "مشروب أو سناك" },
    menu: {
      hot: c("Hot Drinks", "مشروبات ساخنة", [["espresso", "Espresso", "إسبريسو", 55], ["flat-white", "Flat White", "فلات وايت", 85, true], ["cappuccino", "Cappuccino", "كابتشينو", 80], ["turkish", "Turkish Coffee", "قهوة تركي", 50], ["tea", "Tea", "شاي", 35], ["hibiscus", "Hot Karkade", "كركديه ساخن", 40]]),
      cold: c("Cold Drinks", "مشروبات باردة", [["iced-spanish", "Iced Spanish Latte", "آيس سبانش لاتيه", 95, true], ["iced-latte", "Iced Latte", "آيس لاتيه", 80], ["mint-lemonade", "Mint Lemonade", "ليمون بالنعناع", 65], ["orange", "Fresh Orange", "عصير برتقال", 70], ["iced-karkade", "Iced Karkade", "كركديه مثلج", 60]]),
      bites: c("Bites", "سناكس", [["croissant", "Butter Croissant", "كرواسون بالزبدة", 60], ["pistachio-roll", "Pistachio Roll", "رول فستق", 90, true], ["cheesecake", "Cheesecake Slice", "تشيز كيك", 95], ["feteer", "Honey Feteer", "فطير بالعسل", 120], ["brownie", "Brownie", "براوني", 70]]),
    },
    staff: sampleStaff("Barista", "باريستا"),
  },
  {
    id: "restaurant", label: "Restaurant", labelAr: "مطعم", brand: { name: "Your Restaurant", nameAr: "مطعمك" },
    primary: "10 70% 45%", itemWord: { en: "Dish", ar: "طبق" },
    menu: {
      starters: c("Starters", "مقبلات", [["soup", "Soup of the Day", "شوربة اليوم", 60], ["salad", "House Salad", "سلطة", 70]]),
      mains: c("Mains", "أطباق رئيسية", [["burger", "Signature Burger", "برجر", 160, true], ["grill", "Mixed Grill", "مشويات", 280], ["pasta", "Pasta", "باستا", 140]]),
      desserts: c("Desserts", "حلويات", [["umali", "Om Ali", "أم علي", 80, true]]),
    },
    staff: sampleStaff("Chef", "شيف"),
  },
  {
    id: "bakery", label: "Bakery & sweets", labelAr: "مخبز وحلويات", brand: { name: "Your Bakery", nameAr: "مخبزك" },
    primary: "28 75% 50%", itemWord: { en: "Product", ar: "منتج" },
    menu: {
      bread: c("Bread", "عيش", [["baguette", "Baguette", "باجيت", 25], ["toast", "Toast Loaf", "توست", 40]]),
      pastry: c("Pastry", "معجنات", [["croissant", "Croissant", "كرواسون", 45, true], ["danish", "Danish", "دانش", 50]]),
      cakes: c("Cakes", "تورت", [["choc", "Chocolate Cake", "تورتة شوكولاتة", 350, true]]),
    },
    staff: sampleStaff("Baker", "خباز"),
  },
  {
    id: "salon", label: "Salon & barber", labelAr: "صالون وحلاق", brand: { name: "Your Salon", nameAr: "صالونك" },
    primary: "330 60% 48%", itemWord: { en: "Service", ar: "خدمة" },
    menu: {
      hair: c("Hair", "شعر", [["cut", "Haircut", "قص شعر", 100, true], ["color", "Hair Color", "صبغة", 400], ["blow", "Blow Dry", "سشوار", 120]]),
      beard: c("Beard", "ذقن", [["trim", "Beard Trim", "تحديد ذقن", 60]]),
      care: c("Care", "عناية", [["facial", "Facial", "تنظيف بشرة", 250], ["mani", "Manicure", "مانيكير", 150]]),
    },
    staff: sampleStaff("Stylist", "مصفف"),
  },
  {
    id: "clinic", label: "Clinic", labelAr: "عيادة", brand: { name: "Your Clinic", nameAr: "عيادتك" },
    primary: "190 55% 38%", itemWord: { en: "Service", ar: "خدمة" },
    menu: {
      visits: c("Visits", "كشوفات", [["exam", "Examination", "كشف", 300, true], ["follow", "Follow-up", "إعادة كشف", 150]]),
      procedures: c("Procedures", "إجراءات", [["clean", "Cleaning", "تنظيف", 400], ["xray", "X-Ray", "أشعة", 200]]),
    },
    staff: sampleStaff("Doctor", "طبيب"),
  },
  {
    id: "gym", label: "Gym & fitness", labelAr: "جيم", brand: { name: "Your Gym", nameAr: "جيمك" },
    primary: "5 80% 50%", itemWord: { en: "Plan", ar: "اشتراك" },
    menu: {
      memberships: c("Memberships", "اشتراكات", [["month", "Monthly", "شهري", 600, true], ["quarter", "3 Months", "3 شهور", 1500], ["year", "Yearly", "سنوي", 5000]]),
      classes: c("Classes", "كلاسات", [["yoga", "Yoga", "يوجا", 150], ["box", "Boxing", "بوكسينج", 200]]),
      pt: c("Personal Training", "تدريب شخصي", [["pt1", "Single Session", "جلسة", 300]]),
    },
    staff: sampleStaff("Coach", "مدرب"),
  },
  {
    id: "shop", label: "Shop catalog", labelAr: "كتالوج محل", brand: { name: "Your Shop", nameAr: "محلك" },
    primary: "215 60% 45%", itemWord: { en: "Product", ar: "منتج" },
    menu: {
      featured: c("Featured", "مميز", [["p1", "Sample Product 1", "منتج تجريبي 1", 250, true], ["p2", "Sample Product 2", "منتج تجريبي 2", 180]]),
      all: c("All Products", "كل المنتجات", [["p3", "Sample Product 3", "منتج تجريبي 3", 90], ["p4", "Sample Product 4", "منتج تجريبي 4", 120]]),
    },
    staff: sampleStaff("Sales", "مبيعات"),
  },
];
