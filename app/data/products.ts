export type Product = {
  id: string;
  slug: string;
  name: string;
  code: string;
  category: 'dresses' | 'abayas' | 'stoles';
  price: number;
  salePrice?: number;
  description: string;
  fabric: string;
  details: string[];
  images: string[];
  featured: boolean;
  inStock: boolean;
};

export const products: Product[] = [
  {
    id: 'NZ-001',
    slug: 'elegant-printed-dress',
    name: 'Elegant Printed Dress',
    code: 'NZ-001',
    category: 'dresses',
    price: 4000,
    description:
      'An elegant Pakistani unstitched dress with beautiful prints and embroidery.',
    fabric: 'Premium Quality Fabric',
    details: ['Unstitched Dress', 'Printed with Embroidery'],
    images: [],
    featured: true,
    inStock: true,
  },
  {
    id: 'NZ-002',
    slug: 'elegant-stitched-abaya',
    name: 'Elegant Stitched Abaya',
    code: 'NZ-002',
    category: 'abayas',
    price: 5000,
    description:
      'A graceful stitched abaya designed for timeless modest fashion.',
    fabric: 'Premium Quality Fabric',
    details: ['Stitched Abaya', 'Elegant Design'],
    images: [],
    featured: true,
    inStock: true,
  },
  {
    id: 'NZ-003',
    slug: 'premium-multicolor-stole',
    name: 'Premium Multicolor Stole',
    code: 'NZ-003',
    category: 'stoles',
    price: 1000,
    description:
      'A beautiful multicolor stole to complement your elegant look.',
    fabric: 'Premium Quality Fabric',
    details: ['Multicolor Stole', 'Versatile Style'],
    images: [],
    featured: true,
    inStock: true,
  },
];

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getProductsByCategory(category: Product['category']) {
  return products.filter((product) => product.category === category);
}
