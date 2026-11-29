'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import {
  UploadCloud,
  FolderPlus,
  Package,
  Layers,
  CheckCircle2,
  AlertCircle,
  Copy,
  Trash2,
  Plus,
  ArrowLeft,
  ShieldCheck,
  Lock,
  Unlock,
  KeyRound,
  Eye,
  EyeOff,
  LogOut,
  Pencil,
  XCircle,
} from 'lucide-react';
import WhatsAppIcon from '@/components/WhatsAppIcon';
import { isFirebaseConfigured } from '@/lib/firebase';
import { getWhatsAppProductUrl } from '@/utils/whatsapp';
import { DEPARTMENTS } from '@/data/mockData';
import { Product } from '@/types/store';
import { useProducts } from '@/context/ProductsContext';

interface UploadedMediaItem {
  id: string;
  name: string;
  url: string;
  category: string;
  size: string;
  uploadedAt: string;
}

export default function AdminPage() {
  // Authentication states
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(false);
  const [authChecking, setAuthChecking] = useState<boolean>(true);
  const [passcode, setPasscode] = useState<string>('');
  const [showPasscode, setShowPasscode] = useState<boolean>(false);
  const [authError, setAuthError] = useState<string>('');
  const [isLoggingIn, setIsLoggingIn] = useState<boolean>(false);
  const [sessionToken, setSessionToken] = useState<string>('');

  // Tab & Console states
  const [activeTab, setActiveTab] = useState<'upload' | 'products' | 'categories' | 'firebase'>('upload');
  const [firebaseActive, setFirebaseActive] = useState(false);

  // Products context
  const { products, addProduct, updateProduct, deleteProduct } = useProducts();
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [isDeletingMediaId, setIsDeletingMediaId] = useState<string | null>(null);

  // Categories list
  const [categories, setCategories] = useState(DEPARTMENTS);
  const [newCatName, setNewCatName] = useState('');
  const [newCatId, setNewCatId] = useState('');

  // Upload state
  const [uploadFile, setUploadFile] = useState<File | null>(null);
  const [uploadCategory, setUploadCategory] = useState<string>('fashion');
  const [uploadProgress, setUploadProgress] = useState<number>(0);
  const [isUploading, setIsUploading] = useState<boolean>(false);
  const [uploadedUrl, setUploadedUrl] = useState<string>('');
  const [uploadStatus, setUploadStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);
  const [copiedUrl, setCopiedUrl] = useState(false);

  // Stored media gallery
  const [mediaList, setMediaList] = useState<UploadedMediaItem[]>([]);
  const [selectedFilterCategory, setSelectedFilterCategory] = useState<string>('all');

  // New product form
  const [prodTitle, setProdTitle] = useState('');
  const [prodCategory, setProdCategory] = useState<string>('fashion');
  const [prodPrice, setProdPrice] = useState('');
  const [prodOriginalPrice, setProdOriginalPrice] = useState('');
  const [prodDiscountBadge, setProdDiscountBadge] = useState('');
  const [prodImageUrl, setProdImageUrl] = useState('');
  const [prodColorName, setProdColorName] = useState('');
  const [prodColorHex, setProdColorHex] = useState('#C06C54');
  const [isSavingProduct, setIsSavingProduct] = useState(false);

  // 1. Verify existing session on mount
  useEffect(() => {
    const checkAuth = async () => {
      try {
        const storedToken = sessionStorage.getItem('mohanraj_admin_token');
        const headers: Record<string, string> = {};
        if (storedToken) {
          headers['Authorization'] = `Bearer ${storedToken}`;
        }

        const res = await fetch('/api/admin/auth', { headers });
        if (res.ok) {
          const data = await res.json();
          if (data.authenticated) {
            setIsAuthenticated(true);
            if (storedToken) setSessionToken(storedToken);
            loadAdminData(storedToken || '');
          }
        }
      } catch {
        // Not authenticated
      } finally {
        setAuthChecking(false);
      }
    };

    checkAuth();
    setFirebaseActive(isFirebaseConfigured());
  }, []);

  const loadAdminData = (token: string) => {
    // Load local storage media cache
    try {
      const savedMedia = localStorage.getItem('mohanraj_legacy_media');
      if (savedMedia) {
        setMediaList(JSON.parse(savedMedia));
      }
    } catch {
      // ignore
    }

    // Fetch verified media list from secure endpoint
    const headers: Record<string, string> = {};
    if (token) headers['Authorization'] = `Bearer ${token}`;

    fetch('/api/upload', { headers })
      .then((res) => {
        if (!res.ok) throw new Error('Unauthorized');
        return res.json();
      })
      .then((data) => {
        if (data.items && data.items.length > 0) {
          setMediaList((prev) => {
            const existingUrls = new Set(prev.map((p) => p.url));
            const newItems = data.items.filter((i: any) => !existingUrls.has(i.url));
            return [...prev, ...newItems];
          });
        }
      })
      .catch(() => {});
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!passcode.trim()) {
      setAuthError('Please enter your admin passcode.');
      return;
    }

    setIsLoggingIn(true);
    setAuthError('');

    try {
      const res = await fetch('/api/admin/auth', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ passcode }),
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Invalid admin passcode.');
      }

      setIsAuthenticated(true);
      setSessionToken(data.token);
      sessionStorage.setItem('mohanraj_admin_token', data.token);
      setPasscode('');
      loadAdminData(data.token);
    } catch (err: unknown) {
      setAuthError(err instanceof Error ? err.message : 'Authentication failed.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    try {
      await fetch('/api/admin/auth', { method: 'DELETE' });
    } catch {
      // ignore
    }
    sessionStorage.removeItem('mohanraj_admin_token');
    setIsAuthenticated(false);
    setSessionToken('');
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setUploadFile(e.target.files[0]);
      setUploadStatus(null);
    }
  };

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!uploadFile) {
      alert('Please choose an image file to upload.');
      return;
    }

    setIsUploading(true);
    setUploadProgress(20);
    setUploadStatus(null);

    try {
      const formData = new FormData();
      formData.append('file', uploadFile);
      formData.append('category', uploadCategory);

      setUploadProgress(50);

      const headers: Record<string, string> = {};
      if (sessionToken) headers['Authorization'] = `Bearer ${sessionToken}`;

      const res = await fetch('/api/upload', {
        method: 'POST',
        headers,
        body: formData,
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to upload image');
      }

      setUploadProgress(100);
      const finalUrl = data.url;
      setUploadedUrl(finalUrl);
      setProdImageUrl(finalUrl);

      const newItem: UploadedMediaItem = {
        id: `media-${Date.now()}`,
        name: data.name || uploadFile.name,
        url: finalUrl,
        category: uploadCategory,
        size: data.size || `${Math.round(uploadFile.size / 1024)} KB`,
        uploadedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      const updated = [newItem, ...mediaList];
      setMediaList(updated);
      try {
        localStorage.setItem('mohanraj_legacy_media', JSON.stringify(updated.slice(0, 50)));
      } catch {
        // ignore
      }

      setUploadStatus({
        type: 'success',
        message: 'Image uploaded & saved successfully! You can now create a product with this image.',
      });
      setUploadFile(null);
    } catch (err: unknown) {
      const msg = err instanceof Error ? err.message : 'Upload failed. Please try again.';
      setUploadStatus({
        type: 'error',
        message: msg,
      });
    } finally {
      setIsUploading(false);
    }
  };

  const handleCopyUrl = (url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2000);
  };

  const handleAddCategory = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCatName.trim()) return;

    const id = newCatId.trim().toLowerCase() || newCatName.toLowerCase().replace(/[^a-z0-9]/g, '-');
    if (categories.some((c) => c.id === id)) {
      alert('A category with this ID already exists.');
      return;
    }

    const updated = [
      ...categories,
      {
        id,
        name: newCatName.trim(),
        icon: 'folder',
        count: 'New',
      },
    ];
    setCategories(updated);
    setNewCatName('');
    setNewCatId('');
    alert(`Category "${newCatName}" created successfully!`);
  };

  const handleCreateProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!prodTitle.trim() || !prodPrice || !prodImageUrl.trim()) {
      alert('Please fill out product title, price, and image URL.');
      return;
    }

    setIsSavingProduct(true);
    try {
      const prodData: Product = {
        id: editingProductId || `prod-${Date.now()}`,
        title: prodTitle.trim(),
        category: prodCategory,
        price: parseFloat(prodPrice),
        originalPrice: prodOriginalPrice ? parseFloat(prodOriginalPrice) : undefined,
        discountBadge: prodDiscountBadge.trim() || undefined,
        image: prodImageUrl.trim(),
        rating: 5.0,
        reviewsCount: 38 + Math.floor(Math.random() * 45),
        colors: prodColorName ? [{ name: prodColorName, hex: prodColorHex }] : undefined,
      };

      if (editingProductId) {
        await updateProduct(prodData);
        alert(`Product "${prodData.title}" updated successfully!`);
      } else {
        await addProduct(prodData);
        alert(`Product "${prodData.title}" published under "${prodData.category}" successfully!`);
      }

      // Reset form
      setEditingProductId(null);
      setProdTitle('');
      setProdPrice('');
      setProdOriginalPrice('');
      setProdDiscountBadge('');
      setProdImageUrl('');
      setProdColorName('');
    } catch (err: unknown) {
      alert('Failed to save product: ' + (err instanceof Error ? err.message : 'Unknown error'));
    } finally {
      setIsSavingProduct(false);
    }
  };

  const handleStartEditProduct = (item: Product) => {
    setEditingProductId(item.id);
    setProdTitle(item.title);
    setProdCategory(item.category);
    setProdPrice(item.price.toString());
    setProdOriginalPrice(item.originalPrice ? item.originalPrice.toString() : '');
    setProdDiscountBadge(item.discountBadge || '');
    setProdImageUrl(item.image);
    setProdColorName(item.colors?.[0]?.name || '');
    setProdColorHex(item.colors?.[0]?.hex || '#C06C54');
    setActiveTab('products');
    window.scrollTo({ top: 100, behavior: 'smooth' });
  };

  const handleCancelEdit = () => {
    setEditingProductId(null);
    setProdTitle('');
    setProdPrice('');
    setProdOriginalPrice('');
    setProdDiscountBadge('');
    setProdImageUrl('');
    setProdColorName('');
  };

  const handleDeleteMedia = async (media: UploadedMediaItem) => {
    if (!confirm(`Are you sure you want to permanently delete "${media.name}" from storage?`)) {
      return;
    }

    setIsDeletingMediaId(media.id);
    try {
      const headers: Record<string, string> = {
        'Content-Type': 'application/json',
      };
      if (sessionToken) headers['Authorization'] = `Bearer ${sessionToken}`;

      const res = await fetch('/api/upload', {
        method: 'DELETE',
        headers,
        body: JSON.stringify({ id: media.id, url: media.url }),
      });

      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || 'Failed to delete image');
      }

      const updated = mediaList.filter((m) => m.id !== media.id);
      setMediaList(updated);
      try {
        localStorage.setItem('mohanraj_legacy_media', JSON.stringify(updated.slice(0, 50)));
      } catch {
        // ignore
      }
      alert('Image deleted successfully!');
    } catch (err: unknown) {
      alert(err instanceof Error ? err.message : 'Error deleting image');
    } finally {
      setIsDeletingMediaId(null);
    }
  };

  const handleUseMediaForProduct = (media: UploadedMediaItem) => {
    setProdImageUrl(media.url);
    setProdCategory(media.category);
    const cleanName = media.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ');
    const formattedTitle = cleanName.charAt(0).toUpperCase() + cleanName.slice(1);
    setProdTitle(formattedTitle);
    setActiveTab('products');
  };

  const filteredMedia =
    selectedFilterCategory === 'all'
      ? mediaList
      : mediaList.filter((m) => m.category === selectedFilterCategory);

  // 2. Loading Spinner while checking existing session
  if (authChecking) {
    return (
      <div className="min-h-screen bg-[#111] flex items-center justify-center text-white">
        <div className="text-center space-y-3">
          <Lock className="w-8 h-8 mx-auto animate-pulse text-[#C06C54]" />
          <p className="text-xs uppercase tracking-widest text-neutral-400">Verifying Security Credentials...</p>
        </div>
      </div>
    );
  }

  // 3. SECURE AUTHENTICATION SCREEN FOR NON-AUTHENTICATED USERS
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-[#131212] flex items-center justify-center p-4">
        <div className="w-full max-w-md bg-[#1C1B1B] border border-neutral-800 rounded-3xl p-8 sm:p-10 shadow-2xl space-y-7 relative overflow-hidden">
          {/* Subtle luxury glow */}
          <div className="absolute top-0 right-0 w-40 h-40 bg-[#C06C54]/10 rounded-bl-full pointer-events-none" />

          {/* Logo & Shield */}
          <div className="text-center space-y-3">
            <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-neutral-900 border border-neutral-800 text-[#C06C54] shadow-inner mx-auto">
              <Lock className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight text-white flex items-center justify-center">
                MOHANRAJ <span className="text-[#C06C54] font-serif italic mx-1.5 font-light">LEGACY</span>
              </h1>
              <p className="text-[11px] font-bold uppercase tracking-widest text-neutral-400 mt-1">
                Restricted Administration Vault
              </p>
            </div>
          </div>

          {/* Security Notice */}
          <div className="p-3.5 rounded-xl bg-neutral-900/80 border border-neutral-800 text-[11px] text-neutral-400 leading-relaxed text-center">
            This management console is strictly confidential. Unauthorized access is forbidden.
          </div>

          {/* Login Form */}
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-[11px] font-bold uppercase tracking-wider text-neutral-300 mb-1.5">
                Admin Passcode
              </label>
              <div className="relative">
                <input
                  type={showPasscode ? 'text' : 'password'}
                  value={passcode}
                  onChange={(e) => {
                    setPasscode(e.target.value);
                    setAuthError('');
                  }}
                  placeholder="Enter administrator passcode"
                  className="w-full bg-neutral-900 border border-neutral-700 rounded-xl px-4 py-3 text-sm text-white placeholder:text-neutral-500 focus:outline-none focus:ring-2 focus:ring-[#C06C54]/40 focus:border-[#C06C54]"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => setShowPasscode(!showPasscode)}
                  className="absolute right-3.5 top-3.5 text-neutral-400 hover:text-white transition-colors"
                >
                  {showPasscode ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {authError && (
              <div className="p-3 rounded-xl bg-rose-950/40 border border-rose-800/60 text-rose-300 text-xs font-semibold flex items-center gap-2">
                <AlertCircle className="w-4 h-4 flex-shrink-0" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full bg-[#A83223] hover:bg-[#8F271B] disabled:opacity-50 text-white font-bold text-xs sm:text-sm py-3.5 rounded-xl shadow-lg shadow-rose-950/40 transition-all flex items-center justify-center gap-2"
            >
              <KeyRound className="w-4 h-4" />
              <span>{isLoggingIn ? 'Verifying Security Token...' : 'Unlock Admin Portal'}</span>
            </button>
          </form>

          <div className="pt-2 text-center">
            <Link
              href="/"
              className="text-xs text-neutral-500 hover:text-neutral-300 transition-colors inline-flex items-center gap-1.5"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>Return to Storefront</span>
            </Link>
          </div>
        </div>
      </div>
    );
  }

  // 4. AUTHENTICATED ADMIN CONSOLE
  return (
    <div className="min-h-screen bg-[#FBF9F5] text-on-surface">
      {/* 1. Admin Top Bar */}
      <header className="sticky top-0 z-40 bg-white border-b border-border-light shadow-xs">
        <div className="max-w-7xl mx-auto px-2.5 sm:px-6 lg:px-8 h-14 sm:h-16 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 sm:gap-3 min-w-0">
            <Link
              href="/"
              className="p-1.5 sm:p-2 text-on-surface-variant hover:text-primary transition-colors rounded-full hover:bg-surface-container flex-shrink-0"
              title="Return to store"
            >
              <ArrowLeft className="w-4 h-4 sm:w-5 sm:h-5" />
            </Link>
            <div className="min-w-0 flex items-center gap-1.5 sm:gap-2">
              <img
                src="/icon.png"
                alt="Mohanraj Legacy Emblem"
                className="w-6 h-6 sm:w-7 sm:h-7 rounded-full border border-primary/20 object-cover flex-shrink-0"
              />
              <span className="text-base sm:text-xl font-extrabold tracking-tight text-on-surface flex items-center truncate">
                MOHANRAJ <span className="text-primary font-serif italic mx-1 font-light">LEGACY</span>
                <span className="hidden sm:inline-block ml-2 text-[10px] font-black uppercase tracking-wider bg-primary/10 text-primary px-2 py-0.5 rounded">
                  Admin Console
                </span>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-1.5 sm:gap-2.5 flex-shrink-0">
            {/* Cloudinary CDN Badge */}
            <div className="hidden md:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border bg-blue-50 text-blue-700 border-blue-200">
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse" />
              <span>Cloudinary Active</span>
            </div>

            {/* Firebase Status Badge */}
            <div
              className={`hidden md:inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold border ${
                firebaseActive
                  ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                  : 'bg-amber-50 text-amber-700 border-amber-200'
              }`}
            >
              <span
                className={`w-2 h-2 rounded-full ${
                  firebaseActive ? 'bg-emerald-500 animate-pulse' : 'bg-amber-500'
                }`}
              />
              <span>{firebaseActive ? 'Firestore' : 'Local'}</span>
            </div>

            <Link
              href="/"
              className="text-xs font-bold text-primary hover:text-primary-container px-2.5 sm:px-3 py-1.5 rounded-full border border-primary/20 hover:border-primary transition-all flex items-center gap-1"
            >
              <span className="hidden sm:inline">View Storefront</span>
              <span className="sm:hidden">Store</span>
            </Link>

            {/* Logout & Lock Button */}
            <button
              onClick={handleLogout}
              className="p-1.5 sm:p-2 rounded-full bg-rose-50 text-rose-700 hover:bg-rose-100 transition-colors flex-shrink-0"
              title="Lock Admin Portal & Logout"
            >
              <LogOut className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* 2. Navigation Tabs */}
      <div className="bg-white border-b border-border-light sticky top-14 sm:top-16 z-30">
        <div className="max-w-7xl mx-auto px-2 sm:px-6 lg:px-8 flex space-x-1 sm:space-x-4 overflow-x-auto no-scrollbar">
          <button
            onClick={() => setActiveTab('upload')}
            className={`py-3 px-2 sm:px-3 border-b-2 font-bold text-xs sm:text-sm flex items-center gap-1.5 sm:gap-2 transition-all whitespace-nowrap ${
              activeTab === 'upload'
                ? 'border-primary text-primary'
                : 'border-transparent text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <UploadCloud className="w-4 h-4" />
            <span>
              <span className="sm:hidden">Upload</span>
              <span className="hidden sm:inline">Upload &amp; Categorize</span>
            </span>
            {mediaList.length > 0 && (
              <span className="bg-surface-container text-on-surface text-[10px] font-extrabold px-1.5 py-0.5 rounded-full">
                {mediaList.length}
              </span>
            )}
          </button>

          <button
            onClick={() => setActiveTab('products')}
            className={`py-3 px-2 sm:px-3 border-b-2 font-bold text-xs sm:text-sm flex items-center gap-1.5 sm:gap-2 transition-all whitespace-nowrap ${
              activeTab === 'products'
                ? 'border-primary text-primary'
                : 'border-transparent text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <Package className="w-4 h-4" />
            <span>
              <span className="sm:hidden">Catalog</span>
              <span className="hidden sm:inline">Products Manager</span>
            </span>
            <span className="bg-surface-container text-on-surface text-[10px] font-extrabold px-1.5 py-0.5 rounded-full">
              {products.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('categories')}
            className={`py-3 px-2 sm:px-3 border-b-2 font-bold text-xs sm:text-sm flex items-center gap-1.5 sm:gap-2 transition-all whitespace-nowrap ${
              activeTab === 'categories'
                ? 'border-primary text-primary'
                : 'border-transparent text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <Layers className="w-4 h-4" />
            <span>Categories</span>
            <span className="bg-surface-container text-on-surface text-[10px] font-extrabold px-1.5 py-0.5 rounded-full">
              {categories.length}
            </span>
          </button>

          <button
            onClick={() => setActiveTab('firebase')}
            className={`py-3 px-2 sm:px-3 border-b-2 font-bold text-xs sm:text-sm flex items-center gap-1.5 sm:gap-2 transition-all whitespace-nowrap ${
              activeTab === 'firebase'
                ? 'border-primary text-primary'
                : 'border-transparent text-on-surface-variant hover:text-on-surface'
            }`}
          >
            <ShieldCheck className="w-4 h-4" />
            <span>Firebase</span>
          </button>
        </div>
      </div>

      {/* 3. Main Content Panes */}
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-5 sm:py-8">
        {/* TAB 1: UPLOAD & CATEGORIZE */}
        {activeTab === 'upload' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Left Column: Upload Form */}
              <div className="lg:col-span-5 bg-white p-3.5 sm:p-6 lg:p-7 rounded-2xl sm:rounded-3xl border border-border-light shadow-sm space-y-5">
                <div>
                  <h2 className="text-lg font-extrabold text-on-surface">Upload Image File</h2>
                  <p className="text-xs text-on-surface-variant mt-0.5">
                    Images are saved directly to your website storage and permanently available.
                  </p>
                </div>

                <form onSubmit={handleUpload} className="space-y-4">
                  {/* Category Selection */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-on-surface mb-1.5">
                      Select Department / Category
                    </label>
                    <select
                      value={uploadCategory}
                      onChange={(e) => setUploadCategory(e.target.value)}
                      className="w-full bg-surface-container-low border border-border-light rounded-xl px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20"
                    >
                      <option value="fashion">Fashion &amp; Accessories</option>
                      <option value="decor">Home Décor &amp; Living</option>
                      <option value="furniture">Premium Furniture</option>
                      <option value="gifts">Gifts &amp; Lifestyle</option>
                    </select>
                  </div>

                  {/* Dropzone File Input */}
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-on-surface mb-1.5">
                      Image File (PNG, JPG, WEBP)
                    </label>
                    <label className="border-2 border-dashed border-border-light hover:border-primary/60 rounded-2xl p-6 flex flex-col items-center justify-center text-center cursor-pointer bg-surface-container-low/40 hover:bg-surface-container-low transition-all">
                      <UploadCloud className="w-8 h-8 text-primary mb-2" />
                      <span className="text-xs font-bold text-on-surface">
                        {uploadFile ? uploadFile.name : 'Click to browse or drop image here'}
                      </span>
                      <span className="text-[11px] text-on-surface-variant mt-1">
                        {uploadFile
                          ? `${(uploadFile.size / 1024).toFixed(1)} KB`
                          : 'Supports JPG, PNG, WEBP, SVG'}
                      </span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={handleFileChange}
                      />
                    </label>
                  </div>

                  {/* Upload Progress Bar */}
                  {isUploading && (
                    <div className="space-y-1.5">
                      <div className="flex justify-between text-xs font-semibold text-on-surface-variant">
                        <span>Uploading image...</span>
                        <span>{uploadProgress}%</span>
                      </div>
                      <div className="w-full bg-surface-container rounded-full h-2 overflow-hidden">
                        <div
                          className="bg-primary h-2 rounded-full transition-all duration-300"
                          style={{ width: `${uploadProgress}%` }}
                        />
                      </div>
                    </div>
                  )}

                  {/* Status Alerts */}
                  {uploadStatus && (
                    <div
                      className={`p-3.5 rounded-xl text-xs font-bold flex items-start gap-2 ${
                        uploadStatus.type === 'success'
                          ? 'bg-emerald-50 text-emerald-800 border border-emerald-200'
                          : 'bg-rose-50 text-rose-800 border border-rose-200'
                      }`}
                    >
                      {uploadStatus.type === 'success' ? (
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                      ) : (
                        <AlertCircle className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" />
                      )}
                      <span>{uploadStatus.message}</span>
                    </div>
                  )}

                  {/* Submit Button */}
                  <button
                    type="submit"
                    disabled={isUploading || !uploadFile}
                    className="w-full bg-primary hover:bg-[#8F271B] disabled:opacity-50 text-white font-bold text-xs sm:text-sm py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <UploadCloud className="w-4 h-4" />
                    <span>{isUploading ? 'Uploading Image...' : 'Upload Image to Storage'}</span>
                  </button>
                </form>

                {/* Latest Uploaded Result */}
                {uploadedUrl && (
                  <div className="pt-4 border-t border-border-light space-y-3">
                    <span className="text-xs font-bold text-on-surface">Uploaded Image URL:</span>
                    <div className="flex items-center gap-2">
                      <input
                        type="text"
                        readOnly
                        value={uploadedUrl}
                        className="flex-1 bg-surface-container-low border border-border-light px-3 py-1.5 rounded-lg text-xs font-mono text-on-surface-variant truncate"
                      />
                      <button
                        onClick={() => handleCopyUrl(uploadedUrl)}
                        className="bg-on-surface text-white text-xs font-bold px-3 py-1.5 rounded-lg hover:bg-primary transition-colors flex items-center gap-1 flex-shrink-0"
                      >
                        <Copy className="w-3.5 h-3.5" />
                        <span>{copiedUrl ? 'Copied!' : 'Copy'}</span>
                      </button>
                    </div>

                    <button
                      onClick={() => {
                        setProdImageUrl(uploadedUrl);
                        setProdCategory(uploadCategory);
                        setActiveTab('products');
                      }}
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold py-2.5 rounded-xl shadow-xs flex items-center justify-center gap-2"
                    >
                      <Plus className="w-4 h-4" />
                      <span>Create Product Using This Image &rarr;</span>
                    </button>
                  </div>
                )}
              </div>

              {/* Right Column: Media Gallery Organized by Category */}
              <div className="lg:col-span-7 bg-white p-3.5 sm:p-6 lg:p-7 rounded-2xl sm:rounded-3xl border border-border-light shadow-sm space-y-5">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-lg font-extrabold text-on-surface">Stored Media Gallery</h2>
                    <p className="text-xs text-on-surface-variant mt-0.5">
                      Uploaded product photography ready for your store
                    </p>
                  </div>

                  {/* Filter Pills */}
                  <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
                    {['all', 'fashion', 'decor', 'furniture', 'gifts'].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setSelectedFilterCategory(cat)}
                        className={`text-[11px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider transition-colors ${
                          selectedFilterCategory === cat
                            ? 'bg-primary text-white'
                            : 'bg-surface-container-low text-on-surface-variant hover:bg-surface-container'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Media Cards Grid or Empty State */}
                {filteredMedia.length > 0 ? (
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5 sm:gap-3.5 max-h-[580px] overflow-y-auto pr-1">
                    {filteredMedia.map((media) => (
                      <div
                        key={media.id}
                        className="group relative bg-surface-container-lowest border border-border-light rounded-2xl overflow-hidden shadow-2xs hover:shadow-md transition-all flex flex-col justify-between"
                      >
                        <div className="relative aspect-square w-full bg-surface-container overflow-hidden">
                          <img
                            src={media.url}
                            alt={media.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <span className="absolute top-2 left-2 bg-on-surface/85 backdrop-blur-xs text-white text-[9px] font-black uppercase px-2 py-0.5 rounded tracking-wide">
                            {media.category}
                          </span>
                        </div>

                        <div className="p-2.5 space-y-1.5">
                          <p className="text-xs font-bold text-on-surface truncate" title={media.name}>
                            {media.name}
                          </p>
                          <div className="flex items-center justify-between text-[10px] text-on-surface-variant">
                            <span>{media.size}</span>
                            <button
                              onClick={() => handleCopyUrl(media.url)}
                              className="text-primary hover:underline font-bold"
                            >
                              Copy
                            </button>
                          </div>
                          <div className="flex items-center gap-1.5 pt-0.5">
                            <button
                              onClick={() => handleUseMediaForProduct(media)}
                              className="flex-1 text-center text-[10px] font-bold bg-surface-container hover:bg-primary hover:text-white py-1.5 rounded-lg transition-colors"
                            >
                              + Use in Product
                            </button>
                            <button
                              onClick={() => handleDeleteMedia(media)}
                              disabled={isDeletingMediaId === media.id}
                              className="p-1.5 rounded-lg bg-rose-50 text-rose-600 hover:bg-rose-500 hover:text-white transition-colors disabled:opacity-50"
                              title="Delete image from storage"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-16 text-center border-2 border-dashed border-border-light rounded-2xl space-y-2">
                    <p className="text-sm font-bold text-on-surface">No images uploaded yet</p>
                    <p className="text-xs text-on-surface-variant max-w-sm mx-auto">
                      Use the upload box on the left to upload your own product photos into Fashion, Décor, Furniture, or Gifts.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: PRODUCT MANAGEMENT */}
        {activeTab === 'products' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Product Creation Form */}
              <div className="lg:col-span-5 bg-white p-3.5 sm:p-6 lg:p-7 rounded-2xl sm:rounded-3xl border border-border-light shadow-sm space-y-5">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-extrabold text-on-surface flex items-center gap-1.5">
                      {editingProductId && <Pencil className="w-4 h-4 text-primary" />}
                      <span>{editingProductId ? 'Edit Product Details' : 'Add New Product'}</span>
                    </h2>
                    <p className="text-xs text-on-surface-variant mt-0.5">
                      {editingProductId
                        ? 'Update pricing, category, image, or title'
                        : 'Publish your product to Mohanraj Legacy store & WhatsApp ordering'}
                    </p>
                  </div>
                  {editingProductId && (
                    <button
                      type="button"
                      onClick={handleCancelEdit}
                      className="text-xs font-bold text-rose-600 hover:text-rose-700 bg-rose-50 hover:bg-rose-100 px-3 py-1.5 rounded-xl flex items-center gap-1 transition-colors"
                    >
                      <XCircle className="w-3.5 h-3.5" />
                      <span>Cancel</span>
                    </button>
                  )}
                </div>

                <form onSubmit={handleCreateProduct} className="space-y-3.5">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-on-surface mb-1">
                      Product Title
                    </label>
                    <input
                      type="text"
                      value={prodTitle}
                      onChange={(e) => setProdTitle(e.target.value)}
                      placeholder="e.g. Italian Silk Scarf or Oak Armchair"
                      className="w-full bg-surface-container-low border border-border-light rounded-xl px-3 py-2 text-xs sm:text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-on-surface mb-1">
                        Category
                      </label>
                      <select
                        value={prodCategory}
                        onChange={(e) => setProdCategory(e.target.value)}
                        className="w-full bg-surface-container-low border border-border-light rounded-xl px-3 py-2 text-xs sm:text-sm font-semibold text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20"
                      >
                        <option value="fashion">Fashion &amp; Accessories</option>
                        <option value="decor">Home Décor &amp; Living</option>
                        <option value="furniture">Premium Furniture</option>
                        <option value="gifts">Gifts &amp; Lifestyle</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-on-surface mb-1">
                        Badge (Optional)
                      </label>
                      <input
                        type="text"
                        value={prodDiscountBadge}
                        onChange={(e) => setProdDiscountBadge(e.target.value)}
                        placeholder="e.g. TOP PICK, TRENDING"
                        className="w-full bg-surface-container-low border border-border-light rounded-xl px-3 py-2 text-xs sm:text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-on-surface mb-1">
                        Price (₹)
                      </label>
                      <input
                        type="number"
                        step="1"
                        value={prodPrice}
                        onChange={(e) => setProdPrice(e.target.value)}
                        placeholder="2499"
                        className="w-full bg-surface-container-low border border-border-light rounded-xl px-3 py-2 text-xs sm:text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20"
                        required
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-on-surface mb-1">
                        Original Price (₹)
                      </label>
                      <input
                        type="number"
                        step="1"
                        value={prodOriginalPrice}
                        onChange={(e) => setProdOriginalPrice(e.target.value)}
                        placeholder="3499"
                        className="w-full bg-surface-container-low border border-border-light rounded-xl px-3 py-2 text-xs sm:text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-on-surface mb-1">
                      Product Image URL
                    </label>
                    <input
                      type="url"
                      value={prodImageUrl}
                      onChange={(e) => setProdImageUrl(e.target.value)}
                      placeholder="Paste image URL or choose an image from Upload tab"
                      className="w-full bg-surface-container-low border border-border-light rounded-xl px-3 py-2 text-xs sm:text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-on-surface mb-1">
                        Color Variant Name
                      </label>
                      <input
                        type="text"
                        value={prodColorName}
                        onChange={(e) => setProdColorName(e.target.value)}
                        placeholder="e.g. Walnut"
                        className="w-full bg-surface-container-low border border-border-light rounded-xl px-3 py-2 text-xs sm:text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold uppercase tracking-wider text-on-surface mb-1">
                        Color Hex
                      </label>
                      <div className="flex items-center gap-2">
                        <input
                          type="color"
                          value={prodColorHex}
                          onChange={(e) => setProdColorHex(e.target.value)}
                          className="h-9 w-12 rounded-lg border border-border-light cursor-pointer"
                        />
                        <span className="text-xs font-mono">{prodColorHex}</span>
                      </div>
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={isSavingProduct}
                    className="w-full bg-primary hover:bg-[#8F271B] disabled:opacity-50 text-white font-bold text-xs sm:text-sm py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2 pt-3"
                  >
                    {editingProductId ? <Pencil className="w-4 h-4" /> : <Plus className="w-4 h-4" />}
                    <span>
                      {isSavingProduct
                        ? 'Saving...'
                        : editingProductId
                        ? 'Save & Update Product'
                        : 'Publish Product to Catalog'}
                    </span>
                  </button>
                </form>
              </div>

              {/* Products Table */}
              <div className="lg:col-span-7 bg-white p-3.5 sm:p-6 lg:p-7 rounded-2xl sm:rounded-3xl border border-border-light shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-base sm:text-lg font-extrabold text-on-surface">Store Catalog</h2>
                    <p className="text-xs text-on-surface-variant">Active products visible to customers</p>
                  </div>
                  <span className="text-xs font-bold bg-surface-container px-2.5 sm:px-3 py-1 rounded-full text-on-surface">
                    {products.length} Products
                  </span>
                </div>

                {products.length > 0 ? (
                  <div className="space-y-2.5 sm:space-y-0 sm:divide-y sm:divide-border-light max-h-[620px] overflow-y-auto pr-1">
                    {products.map((item) => (
                      <div
                        key={item.id}
                        className="p-3 sm:py-3.5 sm:px-2 rounded-2xl border border-border-light/70 sm:border-0 hover:bg-surface-container-low/40 transition-colors bg-surface-container-lowest sm:bg-transparent"
                      >
                        <div className="flex items-center justify-between gap-2.5">
                          {/* Image & Title & Price */}
                          <div className="flex items-center gap-2.5 sm:gap-3 min-w-0 flex-1">
                            <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-surface-container flex-shrink-0 border border-border-light/60">
                              <img
                                src={item.image}
                                alt={item.title}
                                className="w-full h-full object-cover"
                              />
                              {item.discountBadge && (
                                <span className="sm:hidden absolute top-0.5 left-0.5 bg-sale-red text-white text-[7.5px] font-black px-1 rounded shadow-xs">
                                  {item.discountBadge}
                                </span>
                              )}
                            </div>

                            <div className="min-w-0 flex-1">
                              <h4 className="text-xs sm:text-sm font-bold text-on-surface truncate" title={item.title}>
                                {item.title}
                              </h4>
                              <div className="flex items-center gap-1.5 sm:gap-2 text-[11px] text-on-surface-variant mt-0.5 flex-wrap">
                                <span className="uppercase font-semibold text-primary">{item.category}</span>
                                <span>•</span>
                                <span className="font-extrabold text-on-surface whitespace-nowrap">
                                  ₹{item.price.toLocaleString('en-IN')}
                                </span>
                                {item.originalPrice && (
                                  <span className="line-through text-on-surface-variant/70 text-[10px] whitespace-nowrap">
                                    ₹{item.originalPrice.toLocaleString('en-IN')}
                                  </span>
                                )}
                                {item.discountBadge && (
                                  <span className="hidden sm:inline-block bg-sale-red text-white text-[9px] font-black px-1.5 py-0.5 rounded">
                                    {item.discountBadge}
                                  </span>
                                )}
                              </div>
                            </div>
                          </div>

                          {/* Desktop/Tablet Inline Action Buttons */}
                          <div className="hidden sm:flex items-center gap-1.5 flex-shrink-0">
                            <button
                              onClick={() => handleStartEditProduct(item)}
                              className={`p-2 rounded-xl transition-colors ${
                                editingProductId === item.id
                                  ? 'bg-primary text-white shadow-xs'
                                  : 'bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white'
                              }`}
                              title="Edit product details"
                            >
                              <Pencil className="w-4 h-4" />
                            </button>

                            <a
                              href={getWhatsAppProductUrl(item.title, item.price)}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="p-2 rounded-xl bg-emerald-50 text-emerald-700 hover:bg-[#25D366] hover:text-white transition-colors"
                              title="Test WhatsApp Order Link"
                            >
                              <WhatsAppIcon className="w-4 h-4 fill-current" />
                            </a>

                            <button
                              onClick={() => {
                                if (confirm(`Are you sure you want to delete "${item.title}"?`)) {
                                  deleteProduct(item.id);
                                }
                              }}
                              className="p-2 rounded-xl bg-rose-50 text-rose-600 hover:bg-rose-500 hover:text-white transition-colors"
                              title="Delete Product"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>

                        {/* Mobile Action Buttons (Dedicated Touch-Friendly Row on small screens) */}
                        <div className="sm:hidden pt-2 mt-2 border-t border-border-light/60 flex items-center gap-2">
                          <button
                            type="button"
                            onClick={() => handleStartEditProduct(item)}
                            className={`flex-1 py-1.5 px-2 rounded-lg text-xs font-bold flex items-center justify-center gap-1.5 transition-colors ${
                              editingProductId === item.id
                                ? 'bg-primary text-white shadow-xs'
                                : 'bg-blue-50 text-blue-700 hover:bg-blue-600 hover:text-white'
                            }`}
                          >
                            <Pencil className="w-3.5 h-3.5" />
                            <span>{editingProductId === item.id ? 'Editing' : 'Edit'}</span>
                          </button>

                          <a
                            href={getWhatsAppProductUrl(item.title, item.price)}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="flex-1 py-1.5 px-2 rounded-lg text-xs font-bold bg-emerald-50 text-emerald-700 hover:bg-[#25D366] hover:text-white flex items-center justify-center gap-1.5 transition-colors"
                          >
                            <WhatsAppIcon className="w-3.5 h-3.5 fill-current" />
                            <span>WhatsApp</span>
                          </a>

                          <button
                            type="button"
                            onClick={() => {
                              if (confirm(`Are you sure you want to delete "${item.title}"?`)) {
                                deleteProduct(item.id);
                              }
                            }}
                            className="p-1.5 px-2.5 rounded-lg text-xs font-bold bg-rose-50 text-rose-600 hover:bg-rose-600 hover:text-white flex items-center justify-center transition-colors"
                            title="Delete Product"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="py-16 text-center border-2 border-dashed border-border-light rounded-2xl space-y-2">
                    <p className="text-sm font-bold text-on-surface">No products published yet</p>
                    <p className="text-xs text-on-surface-variant max-w-sm mx-auto">
                      All previous mock products have been cleared. Fill in the form on the left to add your first product.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: CATEGORIES MANAGER */}
        {activeTab === 'categories' && (
          <div className="space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
              {/* Add Category Form */}
              <div className="lg:col-span-5 bg-white p-3.5 sm:p-6 lg:p-7 rounded-2xl sm:rounded-3xl border border-border-light shadow-sm space-y-5">
                <div>
                  <h2 className="text-lg font-extrabold text-on-surface">Create New Category</h2>
                  <p className="text-xs text-on-surface-variant mt-0.5">
                    Add new product collections to Mohanraj Legacy navigation
                  </p>
                </div>

                <form onSubmit={handleAddCategory} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-on-surface mb-1">
                      Category Display Name
                    </label>
                    <input
                      type="text"
                      value={newCatName}
                      onChange={(e) => setNewCatName(e.target.value)}
                      placeholder="e.g. Handcrafted Leather Bags"
                      className="w-full bg-surface-container-low border border-border-light rounded-xl px-3 py-2 text-xs sm:text-sm text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20"
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold uppercase tracking-wider text-on-surface mb-1">
                      URL Slug ID (Optional)
                    </label>
                    <input
                      type="text"
                      value={newCatId}
                      onChange={(e) => setNewCatId(e.target.value)}
                      placeholder="e.g. leather-bags (auto-generated if empty)"
                      className="w-full bg-surface-container-low border border-border-light rounded-xl px-3 py-2 text-xs sm:text-sm font-mono text-on-surface focus:outline-none focus:ring-2 focus:ring-primary/20"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-primary hover:bg-[#8F271B] text-white font-bold text-xs sm:text-sm py-3 rounded-xl shadow-md transition-all flex items-center justify-center gap-2"
                  >
                    <FolderPlus className="w-4 h-4" />
                    <span>Create Category</span>
                  </button>
                </form>
              </div>

              {/* Existing Categories List */}
              <div className="lg:col-span-7 bg-white p-3.5 sm:p-6 lg:p-7 rounded-2xl sm:rounded-3xl border border-border-light shadow-sm space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <h2 className="text-lg font-extrabold text-on-surface">Mohanraj Legacy Collections</h2>
                    <p className="text-xs text-on-surface-variant">Live categories on navigation bar &amp; filter pills</p>
                  </div>
                  <span className="text-xs font-bold bg-surface-container px-3 py-1 rounded-full text-on-surface">
                    {categories.length} Categories
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {categories.map((cat) => (
                    <div
                      key={cat.id}
                      className="p-3.5 rounded-2xl bg-surface-container-low border border-border-light flex items-center justify-between"
                    >
                      <div>
                        <div className="text-xs sm:text-sm font-bold text-on-surface">{cat.name}</div>
                        <div className="text-[11px] font-mono text-on-surface-variant">ID: {cat.id}</div>
                      </div>
                      {cat.count && (
                        <span className="text-[10px] bg-white border border-border-light px-2 py-0.5 rounded-full font-semibold text-on-surface-variant">
                          {cat.count}
                        </span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 4: FIREBASE CONFIGURATION INSTRUCTIONS */}
        {activeTab === 'firebase' && (
          <div className="bg-white p-4 sm:p-8 rounded-2xl sm:rounded-3xl border border-border-light shadow-sm space-y-6">
            <div className="flex items-start justify-between">
              <div>
                <h2 className="text-xl font-extrabold text-on-surface">Firebase Integration</h2>
                <p className="text-xs sm:text-sm text-on-surface-variant mt-1">
                  Cloud Firestore is integrated for realtime database synchronization.
                </p>
              </div>
              <span
                className={`px-3 py-1 rounded-full text-xs font-bold ${
                  firebaseActive
                    ? 'bg-emerald-100 text-emerald-800'
                    : 'bg-amber-100 text-amber-800'
                }`}
              >
                {firebaseActive ? 'Connected to mohanraj-legacy' : 'Local Storage Mode'}
              </span>
            </div>

            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-200 text-xs text-emerald-900 leading-relaxed">
                <strong>Configured:</strong> Your <code>.env.local</code> credentials for project <code>mohanraj-legacy</code> are loaded. Products, orders, and cart information will sync to your Firestore database. Image uploads are saved directly to your website storage (<code>/uploads/</code>), requiring zero Blaze card billing.
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
