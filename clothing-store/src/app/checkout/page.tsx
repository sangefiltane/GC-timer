"use client";
import { FormEvent, useState } from "react";
import { useCartStore } from "@/store/cart";

export default function CheckoutPage() {
  const { items, clear } = useCartStore();
  const subtotal = items.reduce((acc, it) => acc + it.price * it.quantity, 0);
  const [status, setStatus] = useState<"idle" | "processing" | "success">("idle");

  function onSubmit(e: FormEvent) {
    e.preventDefault();
    setStatus("processing");
    setTimeout(() => {
      clear();
      setStatus("success");
    }, 1200);
  }

  if (status === "success") {
    return (
      <div className="mx-auto max-w-2xl px-4 py-16 text-center">
        <h1 className="text-2xl font-semibold">Order confirmed</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-300">Thanks for your purchase! A receipt has been emailed to you.</p>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 grid md:grid-cols-2 gap-8">
      <form onSubmit={onSubmit} className="space-y-4">
        <h1 className="text-2xl font-semibold mb-2">Checkout</h1>
        <div className="grid grid-cols-2 gap-4">
          <input required placeholder="First name" className="border rounded px-3 py-2 col-span-1" />
          <input required placeholder="Last name" className="border rounded px-3 py-2 col-span-1" />
        </div>
        <input required type="email" placeholder="Email" className="border rounded px-3 py-2 w-full" />
        <input required placeholder="Address" className="border rounded px-3 py-2 w-full" />
        <div className="grid grid-cols-3 gap-4">
          <input required placeholder="City" className="border rounded px-3 py-2 col-span-1" />
          <input required placeholder="State" className="border rounded px-3 py-2 col-span-1" />
          <input required placeholder="Zip" className="border rounded px-3 py-2 col-span-1" />
        </div>
        <input required placeholder="Card number" className="border rounded px-3 py-2 w-full" />
        <div className="grid grid-cols-2 gap-4">
          <input required placeholder="Exp (MM/YY)" className="border rounded px-3 py-2 col-span-1" />
          <input required placeholder="CVC" className="border rounded px-3 py-2 col-span-1" />
        </div>
        <button disabled={status === "processing"} className="w-full px-4 py-2 rounded bg-black text-white dark:bg-white dark:text-black">
          {status === "processing" ? "Processing..." : "Place order"}
        </button>
      </form>
      <div className="border rounded p-4 h-fit">
        <h2 className="font-medium">Order summary</h2>
        <div className="mt-4 space-y-2 text-sm">
          {items.map((it) => (
            <div key={`${it.productId}-${it.size}-${it.color}`} className="flex justify-between">
              <span>
                {it.name} {it.color ? `(${it.color})` : ""} {it.size ? `- ${it.size}` : ""} × {it.quantity}
              </span>
              <span>${((it.price * it.quantity) / 100).toFixed(2)}</span>
            </div>
          ))}
        </div>
        <div className="mt-4 flex justify-between">
          <span>Subtotal</span>
          <span>${(subtotal / 100).toFixed(2)}</span>
        </div>
      </div>
    </div>
  );
}
