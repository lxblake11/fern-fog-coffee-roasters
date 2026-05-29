"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import {
  createCart,
  getCart,
  addLineItem,
  updateLineItem,
  deleteLineItem,
  type MedusaCart,
} from "./medusa-cart";

const CART_KEY = "fernfog_cart_id";

export type CartLine = {
  key: string;        // Medusa line id
  productId: string;
  name: string;
  size: string;
  grind: string;
  price: number;
  qty: number;
};

function mapCart(cart: MedusaCart): CartLine[] {
  return cart.items.map((item) => {
    let size = "";
    let grind = "";
    for (const o of item.variant?.options ?? []) {
      if (o.option?.title === "Size") size = o.value;
      if (o.option?.title === "Grind") grind = o.value;
    }
    return {
      key: item.id,
      productId: item.variant?.product?.id ?? "",
      name: item.variant?.product?.title ?? item.product_title ?? "",
      size,
      grind,
      price: item.unit_price,
      qty: item.quantity,
    };
  });
}

type AddInput = {
  variantId: string;
  productId: string;
  name: string;
  size: string;
  grind: string;
  price: number;
};

type CartContextValue = {
  lines: CartLine[];
  count: number;
  subtotal: number;
  isOpen: boolean;
  isLoading: boolean;
  open: () => void;
  close: () => void;
  add: (line: AddInput, qty?: number) => Promise<void>;
  remove: (key: string) => Promise<void>;
  setQty: (key: string, qty: number) => Promise<void>;
};

const CartContext = createContext<CartContextValue | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [cartId, setCartId] = useState<string | null>(null);
  const [lines, setLines] = useState<CartLine[]>([]);
  const [subtotal, setSubtotal] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  // Hydrate from localStorage on mount
  useEffect(() => {
    const storedId = localStorage.getItem(CART_KEY);
    if (!storedId) return;
    (async () => {
      const cart = await getCart(storedId);
      if (cart) {
        setCartId(cart.id);
        setLines(mapCart(cart));
        setSubtotal(cart.subtotal);
      } else {
        localStorage.removeItem(CART_KEY);
      }
    })();
  }, []);

  const applyCart = useCallback((cart: MedusaCart) => {
    setCartId(cart.id);
    setLines(mapCart(cart));
    setSubtotal(cart.subtotal);
    localStorage.setItem(CART_KEY, cart.id);
  }, []);

  const add = useCallback(
    async (line: AddInput, qty: number = 1) => {
      setIsLoading(true);
      try {
        let id = cartId;
        if (!id) {
          const fresh = await createCart();
          id = fresh.id;
          applyCart(fresh);
        }
        const updated = await addLineItem(id, line.variantId, qty);
        applyCart(updated);
        setIsOpen(true);
      } finally {
        setIsLoading(false);
      }
    },
    [cartId, applyCart]
  );

  const setQty = useCallback(
    async (key: string, qty: number) => {
      if (!cartId) return;
      setIsLoading(true);
      try {
        const updated =
          qty <= 0
            ? await deleteLineItem(cartId, key)
            : await updateLineItem(cartId, key, qty);
        applyCart(updated);
      } finally {
        setIsLoading(false);
      }
    },
    [cartId, applyCart]
  );

  const remove = useCallback(
    async (key: string) => {
      if (!cartId) return;
      setIsLoading(true);
      try {
        const updated = await deleteLineItem(cartId, key);
        applyCart(updated);
      } finally {
        setIsLoading(false);
      }
    },
    [cartId, applyCart]
  );

  const count = lines.reduce((n, l) => n + l.qty, 0);

  const value: CartContextValue = {
    lines, count, subtotal, isOpen, isLoading,
    open: () => setIsOpen(true),
    close: () => setIsOpen(false),
    add, remove, setQty,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used within CartProvider");
  return ctx;
}
