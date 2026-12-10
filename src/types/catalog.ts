/** The shapes the shop runs on. They mirror what a REST endpoint would return. */

export type Category =
  | 'dresses'
  | 'tops'
  | 'shirts'
  | 'trousers'
  | 'knitwear'
  | 'co-ords'
  | 'tailoring'
  | 'outerwear'
  | 'ethnic'
  | 'accessories'

export type ColourFamily = 'ivory' | 'camel' | 'brown' | 'black' | 'grey' | 'blue' | 'green' | 'red' | 'yellow'

export interface Photo {
  /** Unsplash photo id. Swap `photoUrl` in lib/photo.ts when real photography arrives. */
  id: string
  /** Photographer's Unsplash handle, for credit. */
  by: string
  alt: string
  /** Focal point, 0 to 1 from the top left. */
  x?: number
  y?: number
  /** Crop in towards the focal point. 1 is the whole frame. */
  zoom?: number
}

export interface Colour {
  name: string
  hex: string
  family: ColourFamily
  /** Index of the photo that shows this colour, when there is one. */
  photo?: number
}

export type SizeChart = 'women' | 'waist-women' | 'shoes-women' | 'one'

export interface Product {
  slug: string
  name: string
  category: Category
  /** Whole rupees. */
  price: number
  was?: number
  colours: Colour[]
  sizeChart: SizeChart
  soldOut?: string[]
  photos: Photo[]
  /** One line, for cards and search. */
  summary: string
  description: string
  fabric: string
  fit: string
  care: string
  details: string[]
  collections: string[]
  /** ISO date the piece was listed. */
  added: string
  /** Higher sells more. */
  popularity: number
  /** Slugs that go with this piece. */
  pairs?: string[]
}

export interface Collection {
  slug: string
  name: string
  line: string
  description: string
  photo: Photo
}

export interface Catalog {
  products: Product[]
  bySlug: Map<string, Product>
  collections: Collection[]
}

export interface User {
  name: string
  email: string
}
