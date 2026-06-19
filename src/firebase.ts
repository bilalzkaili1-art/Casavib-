import { initializeApp } from 'firebase/app';
import { 
  getFirestore, 
  doc, 
  collection, 
  setDoc, 
  deleteDoc, 
  getDocs,
  getDoc
} from 'firebase/firestore';
import { Product, Category, Banner, Review, Order, StoreSettings } from './types';

const firebaseConfig = {
  apiKey: "AIzaSyAPXo90WAK6mWS8f83k_UXwJ3Kw4xPpuK8",
  authDomain: "casavib-35205.firebaseapp.com",
  projectId: "casavib-35205",
  storageBucket: "casavib-35205.firebasestorage.app",
  messagingSenderId: "61471079200",
  appId: "1:61471079200:web:90a58664e1e1c9db2d7545",
  measurementId: "G-B0R5G3XZ3D"
};

export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);

// Seeding helper to seed the database if it is empty
export async function seedDatabase(
  initialProducts: Product[],
  initialCategories: Category[],
  initialBanners: Banner[],
  initialReviews: Review[],
  defaultSettings: StoreSettings
) {
  try {
    const productsSnapshot = await getDocs(collection(db, 'products'));
    if (productsSnapshot.empty) {
      console.log('Seeding products...');
      for (const p of initialProducts) {
        await setDoc(doc(db, 'products', p.id), p);
      }
    }

    const categoriesSnapshot = await getDocs(collection(db, 'categories'));
    if (categoriesSnapshot.empty) {
      console.log('Seeding categories...');
      for (const c of initialCategories) {
        await setDoc(doc(db, 'categories', c.id), c);
      }
    }

    const bannersSnapshot = await getDocs(collection(db, 'banners'));
    if (bannersSnapshot.empty) {
      console.log('Seeding banners...');
      for (const b of initialBanners) {
        await setDoc(doc(db, 'banners', b.id), b);
      }
    }

    const reviewsSnapshot = await getDocs(collection(db, 'reviews'));
    if (reviewsSnapshot.empty) {
      console.log('Seeding reviews...');
      for (const r of initialReviews) {
        await setDoc(doc(db, 'reviews', r.id), r);
      }
    }

    const settingsDoc = await getDoc(doc(db, 'settings', 'store_settings'));
    if (!settingsDoc.exists()) {
      console.log('Seeding settings...');
      await setDoc(doc(db, 'settings', 'store_settings'), defaultSettings);
    }
  } catch (error) {
    console.error('Error seeding database: ', error);
  }
}

export async function syncProducts(newProducts: Product[]) {
  try {
    const querySnapshot = await getDocs(collection(db, 'products'));
    const currentIds = new Set(newProducts.map((p) => p.id));
    
    // Delete removed products
    for (const docSnap of querySnapshot.docs) {
      if (!currentIds.has(docSnap.id)) {
        await deleteDoc(doc(db, 'products', docSnap.id));
      }
    }
    // Set existing & new products
    for (const p of newProducts) {
      await setDoc(doc(db, 'products', p.id), p);
    }
  } catch (error) {
    console.error('Error syncing products: ', error);
  }
}

export async function syncCategories(newCategories: Category[]) {
  try {
    const querySnapshot = await getDocs(collection(db, 'categories'));
    const currentIds = new Set(newCategories.map((c) => c.id));
    for (const docSnap of querySnapshot.docs) {
      if (!currentIds.has(docSnap.id)) {
        await deleteDoc(doc(db, 'categories', docSnap.id));
      }
    }
    for (const c of newCategories) {
      await setDoc(doc(db, 'categories', c.id), c);
    }
  } catch (error) {
    console.error('Error syncing categories: ', error);
  }
}

export async function syncBanners(newBanners: Banner[]) {
  try {
    const querySnapshot = await getDocs(collection(db, 'banners'));
    const currentIds = new Set(newBanners.map((b) => b.id));
    for (const docSnap of querySnapshot.docs) {
      if (!currentIds.has(docSnap.id)) {
        await deleteDoc(doc(db, 'banners', docSnap.id));
      }
    }
    for (const b of newBanners) {
      await setDoc(doc(db, 'banners', b.id), b);
    }
  } catch (error) {
    console.error('Error syncing banners: ', error);
  }
}

export async function syncReviews(newReviews: Review[]) {
  try {
    const querySnapshot = await getDocs(collection(db, 'reviews'));
    const currentIds = new Set(newReviews.map((r) => r.id));
    for (const docSnap of querySnapshot.docs) {
      if (!currentIds.has(docSnap.id)) {
        await deleteDoc(doc(db, 'reviews', docSnap.id));
      }
    }
    for (const r of newReviews) {
      await setDoc(doc(db, 'reviews', r.id), r);
    }
  } catch (error) {
    console.error('Error syncing reviews: ', error);
  }
}

export async function syncOrders(newOrders: Order[]) {
  try {
    const querySnapshot = await getDocs(collection(db, 'orders'));
    const currentIds = new Set(newOrders.map((o) => o.id));
    for (const docSnap of querySnapshot.docs) {
      if (!currentIds.has(docSnap.id)) {
        await deleteDoc(doc(db, 'orders', docSnap.id));
      }
    }
    for (const o of newOrders) {
      await setDoc(doc(db, 'orders', o.id), o);
    }
  } catch (error) {
    console.error('Error syncing orders: ', error);
  }
}

export async function syncSettings(settings: StoreSettings) {
  try {
    await setDoc(doc(db, 'settings', 'store_settings'), settings);
  } catch (error) {
    console.error('Error syncing settings: ', error);
  }
}
