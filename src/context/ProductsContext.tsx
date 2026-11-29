'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product } from '@/types/store';
import { db } from '@/lib/firebase';
import { collection, doc, setDoc, deleteDoc, onSnapshot, getDocs } from 'firebase/firestore';
import { INITIAL_PRODUCTS } from '@/data/initialProducts';

interface ProductsContextType {
  products: Product[];
  isLoading: boolean;
  addProduct: (product: Product) => Promise<void>;
  updateProduct: (product: Product) => Promise<void>;
  deleteProduct: (productId: string) => Promise<void>;
  refreshProducts: () => Promise<void>;
}

const ProductsContext = createContext<ProductsContextType | undefined>(undefined);

const LOCAL_STORAGE_KEY = 'mohanraj_legacy_products';

/**
 * Remove any undefined values recursively because Firestore rejects undefined fields.
 */
function sanitizeForFirestore(obj: any): any {
  if (obj === null || obj === undefined) return null;
  if (Array.isArray(obj)) return obj.map(sanitizeForFirestore);
  if (typeof obj === 'object') {
    const clean: Record<string, any> = {};
    for (const [key, val] of Object.entries(obj)) {
      if (val !== undefined) {
        clean[key] = sanitizeForFirestore(val);
      }
    }
    return clean;
  }
  return obj;
}

export function ProductsProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [isLoading, setIsLoading] = useState(true);

  // 1. Initial and Real-Time Sync with Cloud Firestore
  useEffect(() => {
    let unsubscribe: (() => void) | undefined;

    if (db) {
      try {
        const prodColRef = collection(db, 'products');
        unsubscribe = onSnapshot(
          prodColRef,
          (snapshot) => {
            const list: Product[] = [];
            snapshot.forEach((d) => {
              list.push(d.data() as Product);
            });

            if (list.length > 0) {
              setProducts(list);
              try {
                localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(list));
              } catch {}
            } else {
              // If collection is empty, fall back to server API
              fetchServerFallback();
            }
            setIsLoading(false);
          },
          (err) => {
            console.warn('Firestore real-time listener error, falling back to server catalog:', err);
            fetchServerFallback();
          }
        );
      } catch (err) {
        console.warn('Firestore initialization error:', err);
        fetchServerFallback();
      }
    } else {
      fetchServerFallback();
    }

    return () => {
      if (unsubscribe) unsubscribe();
    };
  }, []);

  const fetchServerFallback = async () => {
    setIsLoading(true);
    let loadedProducts: Product[] = [];

    // A. Fetch from server API
    try {
      const res = await fetch('/api/products');
      if (res.ok) {
        const data = await res.json();
        if (data.products && Array.isArray(data.products) && data.products.length > 0) {
          loadedProducts = data.products;
        }
      }
    } catch (err) {
      console.warn('Could not fetch from /api/products:', err);
    }

    // B. Local storage fallback
    if (loadedProducts.length === 0) {
      try {
        const local = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (local) {
          const parsed = JSON.parse(local);
          if (Array.isArray(parsed) && parsed.length > 0) {
            loadedProducts = parsed;
          }
        }
      } catch {}
    }

    // C. Default bundled catalog
    if (loadedProducts.length === 0) {
      loadedProducts = INITIAL_PRODUCTS;
    }

    setProducts(loadedProducts);
    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(loadedProducts));
    } catch {}
    setIsLoading(false);
  };

  const addProduct = async (product: Product) => {
    // Optimistic UI update
    const updated = [product, ...products.filter((p) => p.id !== product.id)];
    setProducts(updated);

    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
    } catch {}

    // 1. Direct Save to Firebase Firestore (Sanitized to prevent undefined errors)
    if (db) {
      try {
        const cleanData = sanitizeForFirestore({
          ...product,
          updatedAt: new Date().toISOString(),
        });
        await setDoc(doc(db, 'products', product.id), cleanData);
        console.log(`Product "${product.title}" saved to Cloud Firestore!`);
      } catch (err: any) {
        console.error('Firestore save failed:', err?.message || err);
        alert('Warning: Could not save to Firestore: ' + (err?.message || 'Database error'));
      }
    }

    // 2. Also persist to server API for static file redundancy
    try {
      await fetch('/api/products', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ product }),
      });
    } catch (err) {
      console.warn('Server API save failed:', err);
    }
  };

  const deleteProduct = async (productId: string) => {
    // Optimistic UI update
    const updated = products.filter((p) => p.id !== productId);
    setProducts(updated);

    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
    } catch {}

    // 1. Delete from Firebase Firestore
    if (db) {
      try {
        await deleteDoc(doc(db, 'products', productId));
        console.log(`Product ${productId} deleted from Cloud Firestore!`);
      } catch (err: any) {
        console.error('Firestore delete failed:', err?.message || err);
      }
    }

    // 2. Delete from server API
    try {
      await fetch('/api/products', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: productId }),
      });
    } catch (err) {
      console.warn('Server API delete failed:', err);
    }
  };

  return (
    <ProductsContext.Provider
      value={{
        products,
        isLoading,
        addProduct,
        updateProduct: addProduct,
        deleteProduct,
        refreshProducts: fetchServerFallback,
      }}
    >
      {children}
    </ProductsContext.Provider>
  );
}

export function useProducts() {
  const ctx = useContext(ProductsContext);
  if (!ctx) throw new Error('useProducts must be used inside ProductsProvider');
  return ctx;
}
