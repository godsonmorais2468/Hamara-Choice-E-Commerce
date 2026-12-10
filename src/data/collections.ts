import type { Category, Collection } from '../types/catalog.ts'
import { PHOTOS as P } from './photos.ts'

export const COLLECTIONS: Collection[] = [
  {
    slug: 'everyday-essentials',
    name: 'Everyday Essentials',
    line: 'Linen, cotton, good knitwear',
    description: 'The shirts, trousers and knits that do most of the work.',
    photo: { ...P.knitLean, x: 0.5, y: 0.3 },
  },
  {
    slug: 'contemporary-style',
    name: 'Contemporary Style',
    line: 'Coats, suits and sharp lines',
    description: 'Tailoring that moves. Long coats and soft suits.',
    photo: P.tiledCoat,
  },
  {
    slug: 'occasion-wear',
    name: 'Occasion Wear',
    line: 'Gowns, silks and ceremony',
    description: 'For weddings, receptions and the long dinners after.',
    photo: { ...P.duskGown, y: 0.45 },
  },
]

export const CATEGORY_NAME: Record<Category, string> = {
  dresses: 'Dresses',
  tops: 'Tops',
  shirts: 'Shirts',
  trousers: 'Trousers',
  knitwear: 'Knitwear',
  'co-ords': 'Co-ord sets',
  tailoring: 'Tailoring',
  outerwear: 'Coats',
  ethnic: 'Indian wear',
  accessories: 'Accessories',
}
