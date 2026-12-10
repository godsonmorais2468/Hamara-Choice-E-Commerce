import type { Category, Collection } from '../types/catalog.ts'
import { PHOTOS as P } from './photos.ts'

export const COLLECTIONS: Collection[] = [
  {
    slug: 'festive-wedding',
    name: 'Festive and Wedding',
    line: 'Lehengas, silks and zari',
    description: 'For weddings, pujas and the long dinners after.',
    photo: P.lehengaMaroon,
  },
  {
    slug: 'everyday-ethnic',
    name: 'Everyday Indian Wear',
    line: 'Suits, co-ords and cottons',
    description: 'Kurta sets and co-ord sets that do most of the work.',
    photo: P.kurtaRedEmb,
  },
  {
    slug: 'saree-edit',
    name: 'The Saree Edit',
    line: 'Handloom silks and cottons',
    description: 'Banarasi, Kanjivaram, chanderi and tissue.',
    photo: P.sariPinkOrange,
  },
]

export const CATEGORY_NAME: Record<Category, string> = {
  sarees: 'Sarees',
  lehengas: 'Lehengas',
  suits: 'Salwar and churidar suits',
  coords: 'Co-ord sets',
  materials: 'Dress materials',
  accessories: 'Dupattas and accessories',
}
