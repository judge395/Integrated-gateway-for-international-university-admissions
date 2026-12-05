import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowLeft,
  Search,
  ShoppingBag,
  Plus,
  Minus,
  Trash2,
  X,
  CheckCircle2,
  Video,
} from 'lucide-react';
import {
  CartItem,
  Language,
  Product,
  StoreCategory,
  StoreOrder,
} from '../types';
import { UI_COPY } from '../data/translations';
import { ProductVisual } from './VisualArt';

interface StorePortalProps {
  lang: Language;
  categories: StoreCategory[];
  products: Product[];
  onBackHome: () => void;
  onPlaceOrder: (order: StoreOrder) => void;
}

export const StorePortal: React.FC<StorePortalProps> = ({
  lang,
  categories,
  products,
  onBackHome,
  onPlaceOrder,
}) => {
  const t = UI_COPY[lang].store;

  const [activeCategoryId, setActiveCategoryId] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutMode, setCheckoutMode] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [modalVariant, setModalVariant] = useState('');
  const [modalQty, setModalQty] = useState(1);

  // Checkout form state
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'bkash' | 'nagad' | 'card'>('cod');
  const [orderNote, setOrderNote] = useState('');
  const [confirmedOrder, setConfirmedOrder] = useState<StoreOrder | null>(null);

  const liveCategory = categories.find((c) => c.visualType === 'live');
  const isLiveFilter =
    liveCategory && activeCategoryId === liveCategory.id;

  const filteredProducts = products.filter((product) => {
    const matchesCategory =
      activeCategoryId === 'all'
        ? true
        : isLiveFilter
        ? product.categoryId === activeCategoryId || product.isLiveShopping
        : product.categoryId === activeCategoryId;

    const q = searchQuery.toLowerCase().trim();
    const matchesSearch =
      !q ||
      product.name[lang].toLowerCase().includes(q) ||
      product.description[lang].toLowerCase().includes(q) ||
      product.specs[lang].toLowerCase().includes(q);

    return matchesCategory && matchesSearch;
  });

  const totalCartItems = cart.reduce((sum, item) => sum + item.quantity, 0);

  const cartDetails = cart
    .map((item) => {
      const prod = products.find((p) => p.id === item.productId);
      if (!prod) return null;
      return {
        ...item,
        product: prod,
        lineTotal: prod.priceBdt * item.quantity,
      };
    })
    .filter(Boolean) as {
    productId: string;
    variant: string;
    quantity: number;
    product: Product;
    lineTotal: number;
  }[];

  const subtotalBdt = cartDetails.reduce((sum, item) => sum + item.lineTotal, 0);
  const deliveryFeeBdt = subtotalBdt === 0 ? 0 : subtotalBdt >= 5000 ? 0 : 120;
  const totalBdt = subtotalBdt + deliveryFeeBdt;

  const addToCart = (product: Product, variant?: string, qty = 1) => {
    if (product.stock <= 0) return;
    const chosenVariant = variant || product.variants[0] || 'Standard';
    setCart((prev) => {
      const existingIdx = prev.findIndex(
        (item) =>
          item.productId === product.id && item.variant === chosenVariant
      );
      if (existingIdx >= 0) {
        const updated = [...prev];
        updated[existingIdx] = {
          ...updated[existingIdx],
          quantity: updated[existingIdx].quantity + qty,
        };
        return updated;
      }
      return [...prev, { productId: product.id, variant: chosenVariant, quantity: qty }];
    });
    setConfirmedOrder(null);
  };

  const updateCartQty = (productId: string, variant: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.productId === productId && item.variant === variant
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeCartItem = (productId: string, variant: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.variant === variant)
      )
    );
  };

  const openQuickView = (product: Product) => {
    setSelectedProduct(product);
    setModalVariant(product.variants[0] || 'Standard');
    setModalQty(1);
  };

  const handlePlaceOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName.trim() || !phone.trim() || !address.trim() || cartDetails.length === 0) {
      return;
    }

    const newOrder: StoreOrder = {
      id: `EDX-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toISOString(),
      customerName: customerName.trim(),
      phone: phone.trim(),
      city: city.trim() || 'Dhaka',
      address: address.trim(),
      paymentMethod,
      note: orderNote.trim(),
      items: cartDetails.map((d) => ({
        productId: d.productId,
        name: d.product.name,
        variant: d.variant,
        quantity: d.quantity,
        unitPriceBdt: d.product.priceBdt,
      })),
      subtotalBdt,
      deliveryFeeBdt,
      totalBdt,
      status: 'confirmed',
    };

    onPlaceOrder(newOrder);
    setConfirmedOrder(newOrder);
    setCart([]);
    setCheckoutMode(false);
    setCustomerName('');
    setPhone('');
    setCity('');
    setAddress('');
    setOrderNote('');
  };

  const formatBdt = (amount: number) =>
    `৳${amount.toLocaleString('en-US')}`;

  return (
    <section className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Top Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <button
          type="button"
          onClick={onBackHome}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 hover:text-[#0B2358] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>{t.backHome}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            setCheckoutMode(false);
            setCartOpen(true);
          }}
          className="inline-flex items-center gap-2.5 rounded-xl bg-[#0B2358] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#133378] whitespace-nowrap shrink-0"
        >
          <ShoppingBag className="h-4 w-4 text-[#E5C16C]" />
          <span>{t.cartBtn}</span>
          <span className="font-mono-num rounded-md bg-white/15 px-2 py-0.5 text-xs">
            {totalCartItems}
          </span>
        </button>
      </div>

      {/* Store Hero Header */}
      <div className="mt-6 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-2xl">
          <p className="text-xs font-semibold tracking-wider text-[#C89B3C] uppercase">
            {t.eyebrow}
          </p>
          <h1 className="mt-2 text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900">
            {t.title}
          </h1>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            {t.subtitle}
          </p>
        </div>

        <div className="relative w-full lg:w-80">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder={t.searchPlaceholder}
            className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#0B2358] focus:outline-none"
          />
        </div>
      </div>

      {/* 5 Category Cards + All Items Filter */}
      <div className="mt-8 grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
        <button
          type="button"
          onClick={() => setActiveCategoryId('all')}
          className={`flex flex-col items-start justify-between rounded-xl border p-4 text-left transition-all ${
            activeCategoryId === 'all'
              ? 'border-[#0B2358] bg-[#0B2358] text-white shadow-sm'
              : 'border-slate-200 bg-white text-slate-800 hover:border-[#0B2358]/40'
          }`}
        >
          <span className="text-sm font-bold">{t.allCategories}</span>
          <span
            className={`mt-2 font-mono-num text-xs ${
              activeCategoryId === 'all' ? 'text-slate-200' : 'text-slate-500'
            }`}
          >
            {products.length}
          </span>
        </button>

        {categories.map((cat) => {
          const isActive = activeCategoryId === cat.id;
          const count =
            cat.visualType === 'live'
              ? products.filter((p) => p.categoryId === cat.id || p.isLiveShopping).length
              : products.filter((p) => p.categoryId === cat.id).length;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setActiveCategoryId(cat.id)}
              className={`flex flex-col items-start justify-between rounded-xl border p-4 text-left transition-all ${
                isActive
                  ? 'border-[#0B2358] bg-[#0B2358] text-white shadow-sm'
                  : 'border-slate-200 bg-white text-slate-800 hover:border-[#0B2358]/40'
              }`}
            >
              <span className="text-sm font-bold leading-snug">
                {cat.name[lang]}
              </span>
              <span
                className={`mt-2 font-mono-num text-xs ${
                  isActive ? 'text-slate-200' : 'text-slate-500'
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      {/* Live Shopping Spotlight Banner when Live Shopping selected */}
      {isLiveFilter && (
        <div className="mt-6 rounded-2xl bg-[#0B2358] p-6 text-white flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div className="flex items-start gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-[#E5C16C]">
              <Video className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-lg font-bold">{t.liveBannerTitle}</h2>
              <p className="mt-1 text-sm text-slate-200">{t.liveBannerDesc}</p>
            </div>
          </div>
          <span className="font-mono-num text-xs font-semibold text-[#E5C16C] whitespace-nowrap">
            {filteredProducts.length} {t.liveBadge}
          </span>
        </div>
      )}

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-12 text-center text-sm text-slate-500">
          {t.noProducts}
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map((product) => {
            const cat = categories.find((c) => c.id === product.categoryId);
            return (
              <div
                key={product.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md"
              >
                <button
                  type="button"
                  onClick={() => openQuickView(product)}
                  className="block w-full text-left focus-visible:outline-none"
                >
                  <ProductVisual type={product.visualType} title={product.name[lang]} />
                </button>

                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                      <span className="font-medium uppercase tracking-wide">
                        {cat ? cat.name[lang] : ''}
                      </span>
                      <span>
                        {product.stock > 0 ? t.inStock : t.outOfStock}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => openQuickView(product)}
                      className="mt-2 block text-left"
                    >
                      <h3 className="text-base font-bold text-slate-900 group-hover:text-[#0B2358] transition-colors">
                        {product.name[lang]}
                      </h3>
                    </button>

                    <p className="mt-1.5 text-xs text-slate-500 line-clamp-2">
                      {product.specs[lang]}
                    </p>

                    {product.isLiveShopping && product.liveSchedule && (
                      <p className="mt-2 text-xs font-medium text-[#9A6B12]">
                        {product.liveSchedule[lang]}
                      </p>
                    )}
                  </div>

                  <div className="mt-5 border-t border-slate-100 pt-4">
                    <div className="flex items-baseline gap-2">
                      <span className="font-mono-num text-lg font-bold text-slate-900">
                        {formatBdt(product.priceBdt)}
                      </span>
                      {product.originalPriceBdt && (
                        <span className="font-mono-num text-xs text-slate-400 line-through">
                          {formatBdt(product.originalPriceBdt)}
                        </span>
                      )}
                    </div>

                    <div className="mt-3 flex items-center gap-2">
                      <button
                        type="button"
                        disabled={product.stock <= 0}
                        onClick={() => addToCart(product)}
                        className="flex-1 rounded-lg bg-[#0B2358] px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#133378] disabled:bg-slate-200 disabled:text-slate-400 whitespace-nowrap"
                      >
                        {t.addToCart}
                      </button>
                      <button
                        type="button"
                        onClick={() => openQuickView(product)}
                        className="rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-50 whitespace-nowrap"
                      >
                        {t.viewDetails}
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Product Quick View / Detail Modal */}
      <AnimatePresence>
        {selectedProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 10 }}
              className="relative w-full max-w-2xl overflow-hidden rounded-2xl bg-white shadow-2xl border border-slate-200"
            >
              <button
                type="button"
                onClick={() => setSelectedProduct(null)}
                className="absolute right-4 top-4 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 text-slate-700 shadow-sm hover:bg-slate-100"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="grid grid-cols-1 sm:grid-cols-2">
                <div className="bg-slate-100 flex items-center">
                  <ProductVisual
                    type={selectedProduct.visualType}
                    title={selectedProduct.name[lang]}
                  />
                </div>

                <div className="p-6 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      {selectedProduct.stock > 0 ? t.inStock : t.outOfStock}
                    </p>
                    <h3 className="mt-1 text-xl font-bold text-slate-900">
                      {selectedProduct.name[lang]}
                    </h3>
                    <div className="mt-2 flex items-baseline gap-2">
                      <span className="font-mono-num text-xl font-bold text-[#0B2358]">
                        {formatBdt(selectedProduct.priceBdt)}
                      </span>
                      {selectedProduct.originalPriceBdt && (
                        <span className="font-mono-num text-xs text-slate-400 line-through">
                          {formatBdt(selectedProduct.originalPriceBdt)}
                        </span>
                      )}
                    </div>
                    <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                      {selectedProduct.description[lang]}
                    </p>

                    <div className="mt-4 border-t border-slate-100 pt-3">
                      <span className="block text-xs font-semibold text-slate-800">
                        {t.specsLabel}
                      </span>
                      <p className="mt-1 text-xs text-slate-500">
                        {selectedProduct.specs[lang]}
                      </p>
                    </div>

                    {selectedProduct.variants.length > 0 && (
                      <div className="mt-4">
                        <span className="block text-xs font-semibold text-slate-800 mb-2">
                          {t.variantLabel}
                        </span>
                        <div className="flex flex-wrap gap-2">
                          {selectedProduct.variants.map((v) => (
                            <button
                              key={v}
                              type="button"
                              onClick={() => setModalVariant(v)}
                              className={`rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                                modalVariant === v
                                  ? 'border-[#0B2358] bg-[#0B2358] text-white'
                                  : 'border-slate-200 text-slate-700 hover:border-slate-400'
                              }`}
                            >
                              {v}
                            </button>
                          ))}
                        </div>
                      </div>
                    )}

                    <div className="mt-4 flex items-center gap-3">
                      <span className="text-xs font-semibold text-slate-800">
                        {t.quantityLabel}:
                      </span>
                      <div className="inline-flex items-center rounded-lg border border-slate-200">
                        <button
                          type="button"
                          onClick={() => setModalQty((q) => Math.max(1, q - 1))}
                          className="p-2 text-slate-600 hover:bg-slate-50"
                        >
                          <Minus className="h-3.5 w-3.5" />
                        </button>
                        <span className="font-mono-num px-3 text-xs font-semibold">
                          {modalQty}
                        </span>
                        <button
                          type="button"
                          onClick={() => setModalQty((q) => q + 1)}
                          className="p-2 text-slate-600 hover:bg-slate-50"
                        >
                          <Plus className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 flex gap-2">
                    <button
                      type="button"
                      disabled={selectedProduct.stock <= 0}
                      onClick={() => {
                        addToCart(selectedProduct, modalVariant, modalQty);
                        setSelectedProduct(null);
                      }}
                      className="flex-1 rounded-xl border border-[#0B2358] px-4 py-2.5 text-xs font-semibold text-[#0B2358] hover:bg-slate-50"
                    >
                      {t.addToCart}
                    </button>
                    <button
                      type="button"
                      disabled={selectedProduct.stock <= 0}
                      onClick={() => {
                        addToCart(selectedProduct, modalVariant, modalQty);
                        setSelectedProduct(null);
                        setCheckoutMode(true);
                        setCartOpen(true);
                      }}
                      className="flex-1 rounded-xl bg-[#0B2358] px-4 py-2.5 text-xs font-semibold text-white hover:bg-[#133378]"
                    >
                      {t.buyNow}
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Slide-Over Cart & Checkout Drawer */}
      <AnimatePresence>
        {cartOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 backdrop-blur-xs"
            role="dialog"
            aria-modal="true"
          >
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="flex h-full w-full max-w-md flex-col bg-white shadow-2xl"
            >
              <div className="flex items-center justify-between border-b border-slate-200 px-6 py-4">
                <h2 className="text-lg font-bold text-slate-900">
                  {confirmedOrder
                    ? t.orderConfirmedTitle
                    : checkoutMode
                    ? t.checkoutTitle
                    : t.cartTitle}
                </h2>
                <button
                  type="button"
                  onClick={() => setCartOpen(false)}
                  className="flex h-9 w-9 items-center justify-center rounded-lg text-slate-500 hover:bg-slate-100"
                  aria-label="Close Cart"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto p-6">
                {confirmedOrder ? (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6">
                    <div className="flex items-center gap-3">
                      <CheckCircle2 className="h-6 w-6 text-emerald-700 shrink-0" />
                      <div>
                        <p className="text-base font-bold text-emerald-950">
                          {t.orderConfirmedTitle}
                        </p>
                        <p className="font-mono-num text-xs text-emerald-800">
                          {t.orderRef}: {confirmedOrder.id}
                        </p>
                      </div>
                    </div>
                    <p className="mt-3 text-sm text-emerald-900 leading-relaxed">
                      {t.orderConfirmedDesc}
                    </p>
                    <div className="mt-4 space-y-2 border-t border-emerald-200 pt-4 text-xs text-emerald-900">
                      <p>
                        <span className="font-semibold">{t.customerName}:</span>{' '}
                        {confirmedOrder.customerName}
                      </p>
                      <p>
                        <span className="font-semibold">{t.phone}:</span>{' '}
                        {confirmedOrder.phone}
                      </p>
                      <p>
                        <span className="font-semibold">{t.total}:</span>{' '}
                        <span className="font-mono-num font-bold">
                          {formatBdt(confirmedOrder.totalBdt)}
                        </span>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setConfirmedOrder(null);
                        setCartOpen(false);
                      }}
                      className="mt-5 w-full rounded-xl bg-emerald-700 py-2.5 text-sm font-semibold text-white hover:bg-emerald-800"
                    >
                      {t.continueShopping}
                    </button>
                  </div>
                ) : checkoutMode ? (
                  <form id="checkout-form" onSubmit={handlePlaceOrder} className="space-y-4">
                    <button
                      type="button"
                      onClick={() => setCheckoutMode(false)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#0B2358] hover:underline"
                    >
                      <ArrowLeft className="h-3.5 w-3.5" />
                      <span>{t.backToCart}</span>
                    </button>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {t.customerName} *
                      </label>
                      <input
                        type="text"
                        required
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#0B2358] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {t.phone} *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#0B2358] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {t.city} *
                      </label>
                      <input
                        type="text"
                        required
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#0B2358] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {t.address} *
                      </label>
                      <textarea
                        rows={2}
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#0B2358] focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-2">
                        {t.paymentMethod}
                      </label>
                      <div className="grid grid-cols-1 gap-2">
                        {(
                          [
                            { id: 'cod', label: t.cod },
                            { id: 'bkash', label: t.bkash },
                            { id: 'nagad', label: t.nagad },
                            { id: 'card', label: t.card },
                          ] as const
                        ).map((pm) => (
                          <label
                            key={pm.id}
                            className={`flex items-center gap-3 rounded-xl border px-3.5 py-2.5 text-sm cursor-pointer transition-colors ${
                              paymentMethod === pm.id
                                ? 'border-[#0B2358] bg-slate-50 font-semibold text-[#0B2358]'
                                : 'border-slate-200 text-slate-700'
                            }`}
                          >
                            <input
                              type="radio"
                              name="paymentMethod"
                              checked={paymentMethod === pm.id}
                              onChange={() => setPaymentMethod(pm.id)}
                            />
                            <span>{pm.label}</span>
                          </label>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700 mb-1">
                        {t.orderNote}
                      </label>
                      <input
                        type="text"
                        value={orderNote}
                        onChange={(e) => setOrderNote(e.target.value)}
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm focus:border-[#0B2358] focus:outline-none"
                      />
                    </div>
                  </form>
                ) : cartDetails.length === 0 ? (
                  <div className="py-16 text-center">
                    <ShoppingBag className="mx-auto h-10 w-10 text-slate-300" />
                    <p className="mt-4 text-sm font-semibold text-slate-800">
                      {t.cartEmpty}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {t.cartEmptyHint}
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cartDetails.map((item) => (
                      <div
                        key={`${item.productId}-${item.variant}`}
                        className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4"
                      >
                        <div className="flex-1">
                          <h4 className="text-sm font-semibold text-slate-900">
                            {item.product.name[lang]}
                          </h4>
                          <p className="mt-0.5 text-xs text-slate-500">
                            {item.variant}
                          </p>
                          <p className="mt-1 font-mono-num text-xs font-semibold text-[#0B2358]">
                            {formatBdt(item.lineTotal)}
                          </p>
                        </div>

                        <div className="flex items-center gap-2">
                          <div className="inline-flex items-center rounded-lg border border-slate-200">
                            <button
                              type="button"
                              onClick={() =>
                                updateCartQty(item.productId, item.variant, -1)
                              }
                              className="p-1.5 text-slate-600 hover:bg-slate-50"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="font-mono-num px-2 text-xs font-semibold">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateCartQty(item.productId, item.variant, 1)
                              }
                              className="p-1.5 text-slate-600 hover:bg-slate-50"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <button
                            type="button"
                            onClick={() =>
                              removeCartItem(item.productId, item.variant)
                            }
                            className="p-1.5 text-slate-400 hover:text-red-600"
                            aria-label="Remove item"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {!confirmedOrder && cartDetails.length > 0 && (
                <div className="border-t border-slate-200 bg-slate-50 p-6 space-y-3">
                  <div className="flex justify-between text-xs text-slate-600">
                    <span>{t.subtotal}</span>
                    <span className="font-mono-num font-semibold text-slate-900">
                      {formatBdt(subtotalBdt)}
                    </span>
                  </div>
                  <div className="flex justify-between text-xs text-slate-600">
                    <span>{t.delivery}</span>
                    <span className="font-mono-num font-semibold text-slate-900">
                      {deliveryFeeBdt === 0 ? t.freeDelivery : formatBdt(deliveryFeeBdt)}
                    </span>
                  </div>
                  {deliveryFeeBdt > 0 && (
                    <p className="text-[11px] text-slate-500">{t.freeDeliveryHint}</p>
                  )}
                  <div className="flex justify-between border-t border-slate-200 pt-3 text-base font-bold text-slate-900">
                    <span>{t.total}</span>
                    <span className="font-mono-num text-[#0B2358]">
                      {formatBdt(totalBdt)}
                    </span>
                  </div>

                  {checkoutMode ? (
                    <button
                      type="submit"
                      form="checkout-form"
                      className="w-full rounded-xl bg-[#0B2358] py-3 text-sm font-semibold text-white hover:bg-[#133378]"
                    >
                      {t.placeOrder}
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setCheckoutMode(true)}
                      className="w-full rounded-xl bg-[#0B2358] py-3 text-sm font-semibold text-white hover:bg-[#133378]"
                    >
                      {t.proceedCheckout}
                    </button>
                  )}
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
