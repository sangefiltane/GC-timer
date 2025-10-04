import Link from "next/link";
import { products } from "@/data/products";
import { ProductCard } from "./components/ProductCard";

export default function Home() {
  const featured = products.filter((p) => p.featured);
  return (
    <div className="mx-auto max-w-6xl px-4 py-8">
      <section className="text-center py-10">
        <h1 className="text-3xl font-bold">CozyWear</h1>
        <p className="mt-2 text-gray-600 dark:text-gray-300">Comfort-first clothing for every day.</p>
        <div className="mt-6">
          <Link href="/products" className="px-4 py-2 rounded bg-black text-white dark:bg-white dark:text-black">
            Shop now
          </Link>
        </div>
      </section>
      <section className="mt-10">
        <h2 className="text-xl font-semibold mb-4">Featured</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {featured.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>
    </div>
  );
}
