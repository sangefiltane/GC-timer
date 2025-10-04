"use client";
import Image from "next/image";
import Link from "next/link";
import { Product } from "@/data/products";
import { getProductImage } from "@/data/images";

export function ProductCard({ product }: { product: Product }) {
  const imageSrc = getProductImage(product.images[0]);
  return (
    <Link
      href={`/product/${product.id}`}
      className="group rounded-lg border border-transparent px-5 py-4 transition-colors hover:border-gray-300 hover:bg-gray-100 dark:hover:bg-neutral-800/30"
    >
      <div className="relative w-full h-48 mb-4">
        <Image
          src={imageSrc}
          alt={product.name}
          fill
          className="object-contain dark:invert"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="flex items-center justify-between">
        <h3 className="text-base font-semibold">{product.name}</h3>
        <span className="text-sm text-gray-600 dark:text-gray-300">
          ${(product.price / 100).toFixed(2)}
        </span>
      </div>
    </Link>
  );
}
