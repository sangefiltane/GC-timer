import { create } from "zustand";
import { persist } from "zustand/middleware";
import { Product } from "@/data/products";

type CartItem = {
  productId: string;
  name: string;
  price: number; // cents
  image: string;
  size?: string;
  color?: string;
  quantity: number;
};

type CartState = {
  items: CartItem[];
  addItem: (product: Product, options?: { size?: string; color?: string }) => void;
  removeItem: (productId: string, options?: { size?: string; color?: string }) => void;
  setQuantity: (productId: string, quantity: number, options?: { size?: string; color?: string }) => void;
  clear: () => void;
};

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product, options) => {
        const { size, color } = options || {};
        const existing = get().items.find(
          (it) => it.productId === product.id && it.size === size && it.color === color
        );
        if (existing) {
          set({
            items: get().items.map((it) =>
              it === existing ? { ...it, quantity: it.quantity + 1 } : it
            ),
          });
        } else {
          set({
            items: [
              ...get().items,
              {
                productId: product.id,
                name: product.name,
                price: product.price,
                image: product.images[0],
                size,
                color,
                quantity: 1,
              },
            ],
          });
        }
      },
      removeItem: (productId, options) => {
        const { size, color } = options || {};
        set({
          items: get().items.filter(
            (it) => !(it.productId === productId && it.size === size && it.color === color)
          ),
        });
      },
      setQuantity: (productId, quantity, options) => {
        const { size, color } = options || {};
        set({
          items: get().items
            .map((it) =>
              it.productId === productId && it.size === size && it.color === color
                ? { ...it, quantity }
                : it
            )
            .filter((it) => it.quantity > 0),
        });
      },
      clear: () => set({ items: [] }),
    }),
    { name: "cozywear-cart" }
  )
);
