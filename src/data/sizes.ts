import type { Product, SizeChart } from '../types/catalog.ts'

export interface Size {
  id: string
  /** What the size measures, in words. */
  fits: string
}

export const SIZES: Record<Exclude<SizeChart, 'one'>, { label: string; sizes: Size[] }> = {
  women: {
    label: 'Size',
    sizes: [
      { id: 'XS', fits: 'Bust 82 cm, waist 64 cm' },
      { id: 'S', fits: 'Bust 87 cm, waist 69 cm' },
      { id: 'M', fits: 'Bust 92 cm, waist 74 cm' },
      { id: 'L', fits: 'Bust 98 cm, waist 80 cm' },
      { id: 'XL', fits: 'Bust 104 cm, waist 87 cm' },
    ],
  },
  'waist-women': {
    label: 'Waist',
    sizes: [
      { id: '26', fits: 'Waist 66 cm, hip 91 cm' },
      { id: '28', fits: 'Waist 71 cm, hip 96 cm' },
      { id: '30', fits: 'Waist 76 cm, hip 101 cm' },
      { id: '32', fits: 'Waist 81 cm, hip 106 cm' },
      { id: '34', fits: 'Waist 86 cm, hip 111 cm' },
    ],
  },
  'shoes-women': {
    label: 'Shoe size (EU)',
    sizes: [
      { id: '36', fits: 'Foot length 23 cm' },
      { id: '37', fits: 'Foot length 23.7 cm' },
      { id: '38', fits: 'Foot length 24.3 cm' },
      { id: '39', fits: 'Foot length 25 cm' },
      { id: '40', fits: 'Foot length 25.7 cm' },
    ],
  },
}

export const ONE_SIZE = 'One size'

/** The sizes a piece comes in. Empty for things that have only one. */
export const sizesOf = (p: Product): Size[] => (p.sizeChart === 'one' ? [] : SIZES[p.sizeChart].sizes)
export const sizeLabel = (p: Product) => (p.sizeChart === 'one' ? 'Size' : SIZES[p.sizeChart].label)
