"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useSyncExternalStore,
} from "react";
import type { CartItem } from "@/types/store";

const STORAGE_KEY = "mobile_store_cart_v1";
const EMPTY_ITEMS: CartItem[] = [];

const listeners = new Set<() => void>();
let cachedRaw: string | null = null;
let cachedItems: CartItem[] = EMPTY_ITEMS;

function subscribe(listener: () => void) {
  listeners.add(listener);
  const handleStorage = (e: StorageEvent) => {
    if (e.key === STORAGE_KEY) {
      listener();
    }
  };
  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

function getSnapshot(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRaw) {
      return cachedItems;
    }
    cachedRaw = raw;
    if (!raw) {
      cachedItems = EMPTY_ITEMS;
      return cachedItems;
    }
    const parsed = JSON.parse(raw) as CartItem[];
    cachedItems = Array.isArray(parsed) ? parsed : EMPTY_ITEMS;
    return cachedItems;
  } catch {
    return EMPTY_ITEMS;
  }
}

function getServerSnapshot(): CartItem[] {
  return EMPTY_ITEMS;
}

function writeItems(next: CartItem[]) {
  try {
    const raw = JSON.stringify(next);
    cachedRaw = raw;
    cachedItems = next;
    window.localStorage.setItem(STORAGE_KEY, raw);
  } catch {
    // Ignore storage quota errors
  }
  for (const listener of listeners) {
    listener();
  }
}

interface CartContextValue {
  items: CartItem[];
  totalCount: number;
  subtotalBdt: number;
  hydrated: boolean;
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => {
    ok: boolean;
    message?: string;
  };
  updateQuantity: (variantId: string, quantity: number) => void;
  removeItem: (variantId: string) => void;
  clearCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: React.ReactNode }) {
  const items = useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false
  );

  const addItem = useCallback(
    (newItem: Omit<CartItem, "quantity">, quantity = 1) => {
      if (newItem.maxStock <= 0) {
        return { ok: false, message: "This option is out of stock." };
      }

      const prev = getSnapshot();
      const existing = prev.find((i) => i.variantId === newItem.variantId);
      let limitReached = false;

      let next: CartItem[];
      if (existing) {
        const nextQty = Math.min(existing.quantity + quantity, newItem.maxStock);
        if (existing.quantity + quantity > newItem.maxStock) {
          limitReached = true;
        }
        next = prev.map((i) =>
          i.variantId === newItem.variantId
            ? { ...i, quantity: nextQty, maxStock: newItem.maxStock }
            : i
        );
      } else {
        const initialQty = Math.min(quantity, newItem.maxStock);
        next = [...prev, { ...newItem, quantity: initialQty }];
      }

      writeItems(next);

      if (limitReached) {
        return {
          ok: true,
          message: `Added up to available stock (${newItem.maxStock}).`,
        };
      }
      return { ok: true };
    },
    []
  );

  const updateQuantity = useCallback((variantId: string, quantity: number) => {
    const prev = getSnapshot();
    const next =
      quantity <= 0
        ? prev.filter((i) => i.variantId !== variantId)
        : prev.map((i) =>
            i.variantId === variantId
              ? { ...i, quantity: Math.min(quantity, Math.max(1, i.maxStock)) }
              : i
          );
    writeItems(next);
  }, []);

  const removeItem = useCallback((variantId: string) => {
    const prev = getSnapshot();
    writeItems(prev.filter((i) => i.variantId !== variantId));
  }, []);

  const clearCart = useCallback(() => {
    writeItems(EMPTY_ITEMS);
  }, []);

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const subtotalBdt = useMemo(
    () => items.reduce((sum, item) => sum + item.priceBdt * item.quantity, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      totalCount,
      subtotalBdt,
      hydrated,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    }),
    [
      items,
      totalCount,
      subtotalBdt,
      hydrated,
      addItem,
      updateQuantity,
      removeItem,
      clearCart,
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
