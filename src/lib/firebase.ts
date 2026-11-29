import { initializeApp, getApps, getApp, FirebaseApp } from 'firebase/app';
import { getFirestore, Firestore, collection, doc, setDoc, getDocs, getDoc } from 'firebase/firestore';
import { getStorage, FirebaseStorage, ref, uploadBytesResumable, getDownloadURL } from 'firebase/storage';
import { Product, CartItem } from '@/types/store';

// Firebase configuration from environment variables
const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY || '',
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN || '',
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID || '',
  storageBucket: process.env.NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET || '',
  messagingSenderId: process.env.NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID || '',
  appId: process.env.NEXT_PUBLIC_FIREBASE_APP_ID || '',
};

export const isFirebaseConfigured = (): boolean => {
  return Boolean(
    firebaseConfig.apiKey &&
    firebaseConfig.projectId &&
    firebaseConfig.storageBucket
  );
};

let app: FirebaseApp | null = null;
let db: Firestore | null = null;
let storage: FirebaseStorage | null = null;

if (typeof window !== 'undefined' || isFirebaseConfigured()) {
  try {
    if (isFirebaseConfigured()) {
      app = getApps().length > 0 ? getApp() : initializeApp(firebaseConfig);
      db = getFirestore(app);
      storage = getStorage(app);
    }
  } catch (err) {
    console.warn('Firebase initialization skipped or error:', err);
  }
}

export { app, db, storage };

/**
 * Upload an image file to Firebase Storage under a designated category folder.
 * Returns the public download URL.
 */
export async function uploadProductImage(
  file: File,
  category: string = 'general',
  onProgress?: (percent: number) => void
): Promise<string> {
  if (!storage) {
    throw new Error('Firebase Storage is not initialized. Please verify your .env.local credentials.');
  }

  // Clean filename and create unique path: products/<category>/<timestamp>-<name>
  const cleanName = file.name.replace(/[^a-zA-Z0-9.-]/g, '_');
  const path = `products/${category}/${Date.now()}-${cleanName}`;
  const storageRef = ref(storage, path);

  return new Promise((resolve, reject) => {
    const uploadTask = uploadBytesResumable(storageRef, file);

    uploadTask.on(
      'state_changed',
      (snapshot) => {
        const progress = (snapshot.bytesTransferred / snapshot.totalBytes) * 100;
        if (onProgress) onProgress(Math.round(progress));
      },
      (error) => {
        reject(error);
      },
      async () => {
        try {
          const downloadUrl = await getDownloadURL(uploadTask.snapshot.ref);
          resolve(downloadUrl);
        } catch (err) {
          reject(err);
        }
      }
    );
  });
}

/**
 * Save or update a product document in Firestore
 */
export async function saveProductToFirestore(product: Product): Promise<void> {
  if (!db) {
    throw new Error('Firestore is not initialized.');
  }
  const productRef = doc(db, 'products', product.id);
  await setDoc(productRef, {
    ...product,
    updatedAt: new Date().toISOString(),
  });
}

/**
 * Save user cart data to Firestore
 */
export async function saveCartToFirestore(
  sessionId: string,
  items: CartItem[],
  subtotal: number
): Promise<void> {
  if (!db) return;
  try {
    const cartRef = doc(db, 'carts', sessionId);
    await setDoc(
      cartRef,
      {
        sessionId,
        items,
        itemCount: items.reduce((acc, curr) => acc + curr.quantity, 0),
        subtotal,
        updatedAt: new Date().toISOString(),
      },
      { merge: true }
    );
  } catch (err) {
    console.error('Failed to sync cart to Firestore:', err);
  }
}

/**
 * Save WhatsApp order record to Firestore for store admin tracking
 */
export async function saveOrderToFirestore(
  orderId: string,
  sessionId: string,
  items: CartItem[],
  total: number
): Promise<void> {
  if (!db) return;
  try {
    const orderRef = doc(db, 'orders', orderId);
    await setDoc(orderRef, {
      orderId,
      sessionId,
      items,
      total,
      status: 'pending_whatsapp_confirmation',
      createdAt: new Date().toISOString(),
    });
  } catch (err) {
    console.error('Failed to record order in Firestore:', err);
  }
}
