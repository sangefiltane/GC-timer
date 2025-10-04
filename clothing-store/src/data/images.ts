export const imagePlaceholders: Record<string, string> = {
  '/images/tee-white-1.jpg': '/next.svg',
  '/images/tee-white-2.jpg': '/next.svg',
  '/images/hoodie-black-1.jpg': '/next.svg',
  '/images/hoodie-black-2.jpg': '/next.svg',
  '/images/dress-floral-1.jpg': '/next.svg',
  '/images/dress-floral-2.jpg': '/next.svg',
  '/images/cap-navy-1.jpg': '/next.svg',
  '/images/cap-navy-2.jpg': '/next.svg',
  '/images/kids-rocket-1.jpg': '/next.svg',
  '/images/kids-rocket-2.jpg': '/next.svg',
};

export function getProductImage(src: string): string {
  return imagePlaceholders[src] ?? src;
}
