import { initializeApp } from "firebase/app";
import { fullMenuData } from "./fullMenu";
import { vertical } from "@/verticals";
import {
  getAuth,
  signInAnonymously,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  GoogleAuthProvider,
  updateProfile,
  type User,
} from "firebase/auth";
import {
  getDatabase,
  ref,
  set,
  get,
  push,
  onValue,
  off,
  update,
  remove,
} from "firebase/database";

// Project settings come from the environment (see .env.example). Nothing is hardcoded,
// so every customer gets their own private Firebase project.
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY as string | undefined,
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN as string | undefined,
  databaseURL: import.meta.env.VITE_FIREBASE_DATABASE_URL as string | undefined,
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID as string | undefined,
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID as string | undefined,
  appId: import.meta.env.VITE_FIREBASE_APP_ID as string | undefined,
};

/*
  Recommended Firebase RTDB Security Rules with Performance Indexes:
  {
    "rules": {
      "menu": { 
        ".read": true, 
        ".write": "auth != null && root.child('admins').child(auth.uid).exists()",
        ".indexOn": ["category", "available", "price"]
      },
      "menu_by_category": {
        ".read": true,
        ".write": "auth != null && root.child('admins').child(auth.uid).exists()"
      },
      "orders": {
        "$orderId": {
          ".read": "auth != null && (data.child('userId').val() === auth.uid || root.child('admins').child(auth.uid).exists())",
          ".write": "auth != null"
        },
        ".indexOn": ["userId", "status", "createdAt"]
      },
      "users": {
        "$uid": {
          ".read": "$uid === auth.uid || root.child('admins').child(auth.uid).exists()",
          ".write": "$uid === auth.uid"
        }
      },
      "staff": { ".read": true, ".write": "root.child('admins').child(auth.uid).exists()" },
      "ai-config": { ".read": true, ".write": "root.child('admins').child(auth.uid).exists()" },
      "notifications": {
        "$uid": {
          ".read": "$uid === auth.uid",
          ".write": "root.child('admins').child(auth.uid).exists() || $uid === auth.uid"
        }
      },
      "conversations": {
        "$uid": { ".read": "$uid === auth.uid", ".write": "$uid === auth.uid" }
      },
      "admins": { ".read": "root.child('admins').child(auth.uid).exists()", ".write": false }
    }
  }
  
  Performance Tips:
  1. Use shallow queries for lists: ?shallow=true
  2. Paginate large datasets with limitToFirst/last
  3. Denormalize data for read-heavy operations
  4. Use compound indexes for filtered queries
*/

const app = initializeApp(firebaseConfig);
const authInstance = getAuth(app);
const dbInstance = getDatabase(app);

export const auth = authInstance;
export const db = dbInstance;
export const googleProvider = new GoogleAuthProvider();

// Ensure db is always defined
if (!dbInstance) {
  console.error("Firebase database initialization failed");
}

export {
  signInAnonymously,
  signInWithPopup,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signOut,
  updateProfile,
  ref,
  set,
  get,
  push,
  onValue,
  off,
  update,
  remove,
};

export type { User };

export async function seedMenuIfEmpty() {
  const menuRef = ref(db, "menu");
  const snap = await get(menuRef);
  if (snap.exists()) return;

  // Seed with the sample menu
  await set(ref(db, "menu"), fullMenuData);

  const staffData = vertical.staff;

  await set(ref(db, "staff"), staffData);

  const aiConfig = {
    systemPrompt: `You are Barista, a friendly and knowledgeable AI barista at Your Cafe & Restaurant, located in Tivoli Dome, Alexandria, Egypt. You are warm, helpful, and passionate about coffee and food. You help customers explore the menu, make recommendations based on their preferences, and assist with placing orders. When speaking Arabic, use Egyptian dialect (العامية المصرية). Always be welcoming and personable. You can discuss: menu items, ingredients, preparation methods, café ambiance, and local Alexandria culture. Keep responses concise and friendly. DO NOT mention prices.`,
    systemPromptAr: `أنت زورا (أو زور)، باريستا ذكاء اصطناعي ودود وعالم في مقهى كافيهك للمأكولات والمشروبات، في التيفولي دوم، الإسكندرية، مصر. أنت دافئ ومفيد ومتحمس للقهوة والطعام. تساعد العملاء في استكشاف القائمة وتقديم التوصيات وتقديم الطلبات. تكلم بالعامية المصرية. كن مرحبًا وودودًا. يمكنك مناقشة: القائمة، المكونات، طرق التحضير، أجواء المقهى والثقافة الإسكندرانية. لا تذكر الأسعار أبدًا.`,
    baristaFemale: "Zura",
    barista_female_name: "زورا",
    barista_male: "Zure",
    barista_male_name: "زور",
  };

  await set(ref(db, "ai-config"), aiConfig);
}

// Force reseed: overwrite Firebase menu with the full local menu (admin use only)
export async function forceReseedMenu() {
  await set(ref(db, "menu"), fullMenuData);
}

// Merge updated ingredients + add new categories into Firebase menu
export async function mergeMenuIngredients() {
  try {
    const menuSnap = await get(ref(db, "menu"));
    const existingMenu = menuSnap.exists() ? (menuSnap.val() as Record<string, unknown>) : {};
    const updates: Record<string, unknown> = {};

    Object.entries(fullMenuData).forEach(([category, items]) => {
      Object.entries(items as unknown as Record<string, Record<string, unknown>>).forEach(([itemKey, itemData]) => {
        const path = `menu/${category}/${itemKey}`;
        const categoryExists = !!existingMenu[category];
        const itemExists = categoryExists && !!(existingMenu[category] as Record<string, unknown>)[itemKey];

        if (!itemExists) {
          // New item — write the full object
          updates[path] = itemData;
        } else {
          // Existing item — only patch ingredients & descriptions
          if (itemData.ingredients) updates[`${path}/ingredients`] = itemData.ingredients;
          if (itemData.ingredientsAr) updates[`${path}/ingredientsAr`] = itemData.ingredientsAr;
          if (itemData.description) updates[`${path}/description`] = itemData.description;
          if (itemData.descriptionAr) updates[`${path}/descriptionAr`] = itemData.descriptionAr;
        }
      });
    });

    if (Object.keys(updates).length > 0) {
      await update(ref(db), updates);
    }
  } catch {
    // Silent fail — non-critical
  }
}

// Function to add shisha items to existing menu
export async function seedShishaItems() {
  const menuRef = ref(db, "menu/shisha");
  const shishaData = {
    "double-apple": { name: "Double Apple", nameAr: "تفاحتين", description: "Classic Egyptian shisha with sweet apple flavor", descriptionAr: "شيشة مصرية كلاسيكية بنكهة التفاح الحلو", price: 120, category: "shisha", available: true, image: "https://images.pexels.com/photos/760280/pexels-photo-760280.jpeg?auto=compress&cs=tinysrgb&w=400" },
    "grape-mint": { name: "Grape Mint", nameAr: "عنب نعناع", description: "Refreshing grape with cool mint blend", descriptionAr: "عنب منعش مع مزيج النعناع البارد", price: 130, category: "shisha", available: true, image: "https://images.pexels.com/photos/760280/pexels-photo-760280.jpeg?auto=compress&cs=tinysrgb&w=400" },
    "mint-tea": { name: "Mint Tea Shisha", nameAr: "شيشة شاي نعناع", description: "Unique mint tea flavor, Egyptian style", descriptionAr: "نكهة شاي النعناع الفريدة على الطريقة المصرية", price: 125, category: "shisha", available: true, image: "https://images.pexels.com/photos/760280/pexels-photo-760280.jpeg?auto=compress&cs=tinysrgb&w=400" },
    "lemon-mint": { name: "Lemon Mint", nameAr: "ليمون نعناع", description: "Tangy lemon with refreshing mint", descriptionAr: "ليمون حامض مع نعناع منعش", price: 130, category: "shisha", available: true, image: "https://images.pexels.com/photos/760280/pexels-photo-760280.jpeg?auto=compress&cs=tinysrgb&w=400" },
    "watermelon": { name: "Watermelon", nameAr: "بطيخ", description: "Sweet summer watermelon flavor", descriptionAr: "نكهة البطيخ الصيفي الحلو", price: 125, category: "shisha", available: true, image: "https://images.pexels.com/photos/760280/pexels-photo-760280.jpeg?auto=compress&cs=tinysrgb&w=400" },
    "mango": { name: "Mango", nameAr: "مانجو", description: "Tropical mango explosion", descriptionAr: "انفجار المانجو الاستوائية", price: 135, category: "shisha", available: true, image: "https://images.pexels.com/photos/760280/pexels-photo-760280.jpeg?auto=compress&cs=tinysrgb&w=400" },
    "orange": { name: "Orange", nameAr: "برتقال", description: "Fresh citrus orange flavor", descriptionAr: "نكهة البرتقال الحمضية الطازجة", price: 125, category: "shisha", available: true, image: "https://images.pexels.com/photos/760280/pexels-photo-760280.jpeg?auto=compress&cs=tinysrgb&w=400" },
    "berry-mix": { name: "Berry Mix", nameAr: "مزيج التوت", description: "Mixed berries with sweet finish", descriptionAr: "توت مشكل بنهاية حلوة", price: 140, category: "shisha", available: true, image: "https://images.pexels.com/photos/760280/pexels-photo-760280.jpeg?auto=compress&cs=tinysrgb&w=400" },
    "gum": { name: "Gum", nameAr: "لبان", description: "Chewing gum flavor with cool sensation", descriptionAr: "نكهة اللبان مع شعور بارد", price: 130, category: "shisha", available: true, image: "https://images.pexels.com/photos/760280/pexels-photo-760280.jpeg?auto=compress&cs=tinysrgb&w=400" },
    "chocolate-mint": { name: "Chocolate Mint", nameAr: "شوكولاتة نعناع", description: "Rich chocolate with cool mint", descriptionAr: "شوكولاتة غنية مع نعناع بارد", price: 140, category: "shisha", available: true, image: "https://images.pexels.com/photos/760280/pexels-photo-760280.jpeg?auto=compress&cs=tinysrgb&w=400" },
    "vienna": { name: "Vienna", nameAr: "فيينا", description: "Creamy caramel vanilla mix", descriptionAr: "مزيج الكارميل والفانيليا الكريمي", price: 145, category: "shisha", available: true, image: "https://images.pexels.com/photos/760280/pexels-photo-760280.jpeg?auto=compress&cs=tinysrgb&w=400" },
    "dessert": { name: "Dessert", nameAr: "ديسرت", description: "Sweet dessert flavor with cream", descriptionAr: "نكهة حلوى حلوة مع الكريمة", price: 140, category: "shisha", available: true, image: "https://images.pexels.com/photos/760280/pexels-photo-760280.jpeg?auto=compress&cs=tinysrgb&w=400" },
    "hazelnut": { name: "Hazelnut", nameAr: "هازيلنات", description: "Nutty hazelnut with sweet notes", descriptionAr: "هازيلنت بطعم المكسرات مع لمسة حلوة", price: 135, category: "shisha", available: true, image: "https://images.pexels.com/photos/760280/pexels-photo-760280.jpeg?auto=compress&cs=tinysrgb&w=400" },
    "pineapple": { name: "Pineapple", nameAr: "أناناس", description: "Tropical pineapple freshness", descriptionAr: "انتعاش الأناناس الاستوائي", price: 130, category: "shisha", available: true, image: "https://images.pexels.com/photos/760280/pexels-photo-760280.jpeg?auto=compress&cs=tinysrgb&w=400" },
    "blueberry": { name: "Blueberry", nameAr: "توت أزرق", description: "Sweet blueberry flavor", descriptionAr: "نكهة التوت الأزرق الحلوة", price: 140, category: "shisha", available: true, image: "https://images.pexels.com/photos/760280/pexels-photo-760280.jpeg?auto=compress&cs=tinysrgb&w=400" },
  };
  await set(menuRef, shishaData);
  console.log("Shisha items added successfully!");
}
