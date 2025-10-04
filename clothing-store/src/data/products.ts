export type Product = {
  id: string;
  name: string;
  price: number; // price in cents
  description: string;
  images: string[];
  colors: string[];
  sizes: string[];
  featured?: boolean;
  category: 'men' | 'women' | 'kids' | 'accessories';
};

export const products: Product[] = [
  {
    id: 'tee-classic-white',
    name: 'Classic Tee — White',
    price: 1999,
    description:
      'Premium cotton crew neck tee with a relaxed fit. Pre-shrunk and soft-washed for comfort.',
    images: ['/images/tee-white-1.jpg', '/images/tee-white-2.jpg'],
    colors: ['white', 'black', 'heather gray'],
    sizes: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
    featured: true,
    category: 'men',
  },
  {
    id: 'hoodie-fleece-black',
    name: 'Fleece Hoodie — Black',
    price: 4999,
    description:
      'Midweight fleece hoodie with kangaroo pocket and rib cuffs. Cozy layer for cool days.',
    images: ['/images/hoodie-black-1.jpg', '/images/hoodie-black-2.jpg'],
    colors: ['black', 'navy', 'forest'],
    sizes: ['S', 'M', 'L', 'XL'],
    featured: true,
    category: 'men',
  },
  {
    id: 'dress-summer-floral',
    name: 'Summer Dress — Floral',
    price: 6999,
    description:
      'Lightweight woven dress with adjustable straps and flowy skirt. Perfect for warm days.',
    images: ['/images/dress-floral-1.jpg', '/images/dress-floral-2.jpg'],
    colors: ['floral multi'],
    sizes: ['XS', 'S', 'M', 'L'],
    featured: true,
    category: 'women',
  },
  {
    id: 'cap-dad-navy',
    name: 'Dad Cap — Navy',
    price: 2499,
    description:
      'Classic unstructured cap with adjustable strap and curved brim. Embroidered logo.',
    images: ['/images/cap-navy-1.jpg', '/images/cap-navy-2.jpg'],
    colors: ['navy', 'khaki', 'black'],
    sizes: ['OS'],
    category: 'accessories',
  },
  {
    id: 'kids-tee-rocket',
    name: 'Kids Tee — Rocket Print',
    price: 1599,
    description:
      'Soft cotton tee with playful rocket print. Durable for everyday adventures.',
    images: ['/images/kids-rocket-1.jpg', '/images/kids-rocket-2.jpg'],
    colors: ['sky', 'navy'],
    sizes: ['2T', '3T', '4T', '5', '6', '7'],
    category: 'kids',
  },
];
