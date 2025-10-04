"use client";
import Image from "next/image";
import Link from "next/link";
import { useCartStore } from "@/store/cart";
import { getProductImage } from "@/data/images";

export default function CartPage() {
  const { items, setQuantity, removeItem, clear } = useCartStore();
  const subtotal = items.reduce((acc, it) => acc + it.price * it.quantity, 0);
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <h1 className="text-2xl font-semibold mb-6">Your cart</h1>
      {items.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-gray-600 dark:text-gray-300">Your cart is empty.</p>
          <Link href="/products" className="inline-block mt-4 px-4 py-2 rounded bg-black text-white dark:bg-white dark:text-black">
            Continue shopping
          </Link>
        </div>
      ) : (
        <div className="grid md:grid-cols-3 gap-8">
          <div className="md:col-span-2 space-y-4">
            {items.map((it) => (
              <div key={`${it.productId}-${it.size}-${it.color}`} className="flex gap-4 border rounded p-4">
                <div className="relative h-24 w-24">
                  <Image src={getProductImage(it.image)} alt={it.name} fill className="object-contain dark:invert" />
                </div>
                <div className="flex-1">
                  <div className="flex justify-between">
                    <div>
                      <h3 className="font-medium">{it.name}</h3>
                      <p className="text-sm text-gray-500">{it.color || ""} {it.size || ""}</p>
                    </div>
                    <button onClick={() => removeItem(it.productId, { size: it.size, color: it.color })} className="text-sm underline">
                      Remove
                    </button>
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button onClick={() => setQuantity(it.productId, it.quantity - 1, { size: it.size, color: it.color })} className="px-2 py-1 border rounded">-</button>
                      <span>{it.quantity}</span>
                      <button onClick={() => setQuantity(it.productId, it.quantity + 1, { size: it.size, color: it.color })} className="px-2 py-1 border rounded">+</button>
                    </div>
                    <div className="font-medium">${((it.price * it.quantity) / 100).toFixed(2)}</div>
                  </div>
                </div>
              </div>
            ))}
            <button onClick={() => clear()} className="text-sm underline">Clear cart</button>
          </div>
          <div className="border rounded p-4 h-fit">
            <h2 className="font-medium">Order summary</h2>
            <div className="mt-4 flex justify-between text-sm">
              <span>Subtotal</span>
              <span>${(subtotal / 100).toFixed(2)}</span>
            </div>
            <Link href="/checkout" className="mt-6 block text-center px-4 py-2 rounded bg-black text-white dark:bg-white dark:text-black">
              Checkout
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
