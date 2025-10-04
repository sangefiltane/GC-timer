import Image from "next/image";
import { notFound } from "next/navigation";
import { products } from "@/data/products";
import { getProductImage } from "@/data/images";
import { AddToCart } from "./parts/AddToCart";

export default async function ProductDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = products.find((p) => p.id === id);
  if (!product) return notFound();
  return (
    <div className="mx-auto max-w-6xl px-4 py-8 grid md:grid-cols-2 gap-8">
      <div>
        <div className="relative w-full aspect-square border rounded-md">
          <Image
            src={getProductImage(product.images[0])}
            alt={product.name}
            fill
            className="object-contain dark:invert"
          />
        </div>
        <div className="mt-4 grid grid-cols-4 gap-2">
          {product.images.map((img) => (
            <div key={img} className="relative aspect-square border rounded">
              <Image src={getProductImage(img)} alt="thumb" fill className="object-contain dark:invert" />
            </div>
          ))}
        </div>
      </div>
      <div>
        <h1 className="text-2xl font-semibold">{product.name}</h1>
        <p className="text-lg text-gray-700 dark:text-gray-300 mt-1">
          ${(product.price / 100).toFixed(2)}
        </p>
        <p className="mt-4 text-sm leading-6 text-gray-600 dark:text-gray-300">
          {product.description}
        </p>
        <AddToCart productId={product.id} />
      </div>
    </div>
  );
}
