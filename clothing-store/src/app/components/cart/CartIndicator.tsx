"use client";
import Link from "next/link";
import { useCartStore } from "@/store/cart";
import { ShoppingCartIcon } from "../icons";

export function CartIndicator() {
  const itemCount = useCartStore((s) => s.items.reduce((acc, it) => acc + it.quantity, 0));
  return (
    <Link href="/cart" className="relative inline-flex items-center gap-2">
      <ShoppingCartIcon className="h-6 w-6" />
      {itemCount > 0 && (
        <span className="absolute -top-2 -right-3 text-xs bg-black text-white dark:bg-white dark:text-black px-1.5 py-0.5 rounded-full">
          {itemCount}
        </span>
      )}
    </Link>
  );
}
