import Link from "next/link";
import { CartIndicator } from "./cart/CartIndicator";

export function Header() {
  return (
    <header className="border-b border-gray-200 dark:border-neutral-800">
      <div className="mx-auto max-w-6xl px-4 py-4 flex items-center justify-between">
        <Link href="/" className="text-xl font-semibold">
          CozyWear
        </Link>
        <nav className="flex items-center gap-6">
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <Link href="/products" className="hover:underline">
            Shop
          </Link>
          <Link href="/checkout" className="hover:underline">
            Checkout
          </Link>
          <CartIndicator />
        </nav>
      </div>
    </header>
  );
}
