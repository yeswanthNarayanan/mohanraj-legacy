'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { Product } from '@/types/store';
import { db } from '@/lib/firebase';
import { collection, getDocs, doc, setDoc, deleteDoc } from 'firebase/firestore';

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

export function ProductsProvider({ children }: { children: React.ReactNode }) {
  const [products, setProducts] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  const fetchProducts = async () => {
    setIsLoading(true);
    let loadedProducts: Product[] = [];

    // 1. Try to fetch from Cloud Firestore if available
    if (db) {
      try {
        const querySnapshot = await getDocs(collection(db, 'products'));
        const firestoreList: Product[] = [];
        querySnapshot.forEach((docSnap) => {
          firestoreList.push(docSnap.data() as Product);
        });
        if (firestoreList.length > 0) {
          loadedProducts = firestoreList;
        }
      } catch (err) {
        console.warn('Could not fetch from Firestore, falling back to local storage:', err);
      }
    }

    // 2. Fall back to / sync with localStorage
    if (loadedProducts.length === 0) {
      try {
        const local = localStorage.getItem(LOCAL_STORAGE_KEY);
        if (local) {
          loadedProducts = JSON.parse(local);
        }
      } catch {
        // ignore
      }
    }

    setProducts(loadedProducts);
    setIsLoading(false);
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  const addProduct = async (product: Product) => {
    const updated = [product, ...products.filter((p) => p.id !== product.id)];
    setProducts(updated);

    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }

    if (db) {
      try {
        await setDoc(doc(db, 'products', product.id), {
          ...product,
          createdAt: new Date().toISOString(),
        });
      } catch (err) {
        console.error('Failed to save product to Firestore:', err);
      }
    }
  };

  const deleteProduct = async (productId: string) => {
    const updated = products.filter((p) => p.id !== productId);
    setProducts(updated);

    try {
      localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(updated));
    } catch {
      // ignore
    }

    if (db) {
      try {
        await deleteDoc(doc(db, 'products', productId));
      } catch (err) {
        console.error('Failed to delete product from Firestore:', err);
      }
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
        refreshProducts: fetchProducts,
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
