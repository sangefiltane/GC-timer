"use client";
import { useState, useMemo } from "react";
import { products } from "@/data/products";
import { useCartStore } from "@/store/cart";

export function AddToCart({ productId }: { productId: string }) {
  const product = useMemo(() => products.find((p) => p.id === productId)!, [productId]);
  const addItem = useCartStore((s) => s.addItem);
  const [size, setSize] = useState<string | undefined>(undefined);
  const [color, setColor] = useState<string | undefined>(undefined);

  return (
    <div className="mt-6 space-y-4">
      {product.sizes.length > 1 && (
        <div>
          <label className="text-sm font-medium">Size</label>
          <div className="mt-2 flex flex-wrap gap-2">
            {product.sizes.map((s) => (
              <button
                key={s}
                onClick={() => setSize(s)}
                className={`px-3 py-1 rounded border ${
                  size === s ? "bg-black text-white dark:bg-white dark:text-black" : "bg-transparent"
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      {product.colors.length > 0 && (
        <div>
          <label className="text-sm font-medium">Color</label>
          <div className="mt-2 flex flex-wrap gap-2">
            {product.colors.map((c) => (
              <button
                key={c}
                onClick={() => setColor(c)}
                className={`px-3 py-1 rounded border ${
                  color === c ? "bg-black text-white dark:bg-white dark:text-black" : "bg-transparent"
                }`}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      )}

      <button
        onClick={() => addItem(product, { size, color })}
        className="w-full sm:w-auto px-4 py-2 rounded bg-black text-white dark:bg-white dark:text-black"
      >
        Add to cart
      </button>
    </div>
  );
}
