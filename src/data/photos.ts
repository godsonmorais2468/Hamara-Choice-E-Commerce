import type { Photo } from '../types/catalog.ts'

const p = (id: string, alt: string, x = 0.5, y = 0.4): Photo => ({ id, by: 'Unsplash', alt, x, y })

/** Every photograph on the site, in one place. Placeholders from Unsplash. */
export const PHOTOS = {
  // Lehengas and bridal
  lehengaMaroon: p('1756483488645-5973a1a92e33', 'Woman in an ornate maroon lehenga'),
  bridalGold: p('1654764746225-e63f5e90facd', 'Woman in a red and gold bridal lehenga'),
  bridalRed: p('1610173827043-9db50e0d8ef9', 'Bride in red with gold jewellery and henna'),
  lehengaPink: p('1794893552686-6dcb717f20df', 'Woman in a pink embroidered lehenga and veil'),
  lehengaYellow: p('1767955694884-d4bf352c23c2', 'Woman in ornate yellow and maroon festive wear'),
  redGoldChair: p('1610047614256-023d7c028d0b', 'Woman in a red and gold outfit seated on a wooden armchair'),
  // Sarees
  sariPinkOrange: p('1617627143750-d86bc21e42bb', 'Woman in a pink and orange saree with gold jewellery'),
  sariColourful: p('1692992193981-d3d92fabd9cb', 'Woman in a colourful saree'),
  sariRedGold: p('1610047614301-13c63f00c032', 'Woman in a red and gold saree'),
  sariGreen: p('1770838447151-05a876cdee3d', 'Woman in a green saree smiling outdoors'),
  sariGreenJewel: p('1679006831648-7c9ea12e5807', 'Woman in a green saree and jewellery'),
  sariPinkBlue: p('1710967074868-2041e4f44c17', 'Woman in a pink and blue saree'),
  sariPinkBlue2: p('1732381915285-953ce9832512', 'Woman in a pink and blue silk saree'),
  sariPark: p('1739429942851-9083ee185d3d', 'Woman in a saree walking through a park'),
  // Suits, kurtas and co-ords
  kurtaRedEmb: p('1759840278276-fe8d58873dc3', 'Woman in a red kurta with intricate embroidery'),
  kurtaRedSmile: p('1759840278361-f1adc75529a1', 'Woman in a red kurta'),
  kurtaRedScarf: p('1759840278381-bf7d5e332050', 'Woman in a red kurta with a floral dupatta'),
  kurtaNavy: p('1766994063823-ed214f883548', 'Woman in a floral navy kurta and pants'),
  salwarPink: p('1790499401365-24d8268efe7f', 'Woman in a pink salwar kameez'),
  pinkOutfit: p('1776436817748-f8e10a7e75b0', 'Young woman in a pink suit seated outdoors'),
  pinkWalk: p('1780504863283-3157e6d141e1', 'Woman in a pink traditional outfit walking'),
  kurtaPinkFloral: p('1741847639057-b51a25d42892', 'Woman in a pink floral kurta and pants'),
  floralTunic: p('1768651925875-d1523ed07cb6', 'Woman in a floral print tunic and pants'),
  kurtaWhiteFloral: p('1745313452052-0e4e341f326c', 'Woman in a white floral kurta pyjama set'),
  patternedPants: p('1769063382610-6be8acb7552f', 'Woman in a patterned top and pants'),
  kurtaMaroon: p('1708534246055-d7b149acb731', 'Woman in a maroon kurta set sitting on the ground'),
  // Dress materials and accessories
  cloths: p('1717585679395-bbe39b5fb6bc', 'A pile of Indian dress materials on a table', 0.5, 0.5),
  blockPrint: p('1783764245498-31991c8a6cae', 'Block printed floral cotton on an orange ground', 0.5, 0.5),
  silkFolds: p('1606259457945-67dc66271ee6', 'Soft folds of cream silk', 0.5, 0.5),
  scarfFlower: p('1717586756136-d9a3eeb1fa6f', 'A dupatta with a woven flower', 0.5, 0.5),
  dupattaGrey: p('1773439878281-5aa23c34dcaa', 'Woman in a grey suit with a black embroidered dupatta'),
  greenPink: p('1773439878577-5969ffc1b198', 'Woman in a vibrant green and pink traditional outfit'),
  jhumkas: p('1762686130435-897de4b26aac', 'Rows of ornate jhumka earrings', 0.5, 0.5),
  earrings: p('1671642883395-0ab89c3ac890', 'A pair of red and white earrings', 0.5, 0.5),
  juttiRed: p('1777980653176-849502631cf6', 'Red embroidered juttis with gold accents', 0.5, 0.5),
  juttiOrange: p('1777980722937-f3f87cd0e226', 'Embroidered orange flat shoes', 0.5, 0.5),
  juttiTeal: p('1777980808039-c8be538797f0', 'Teal embroidered flat shoes with silver embellishment', 0.5, 0.5),
  // Login backdrop: full-length shots, framed on the dress
  loginBridal: p('1759906760638-eeffcb471e53', 'Bride in a sindoor red zardozi lehenga', 0.5, 0.95),
  loginPink: p('1794893552686-6dcb717f20df', 'Woman in a pink embroidered lehenga', 0.5, 0.95),
  loginAnarkali: p('1773439878514-65d4aeb43046', 'Woman in an indigo anarkali suit', 0.5, 0.9),
} satisfies Record<string, Photo>

/** The same photograph, cropped close. */
export const close = (photo: Photo, x: number, y: number, zoom = 2.2): Photo => ({
  ...photo,
  alt: `${photo.alt}, detail`,
  x,
  y,
  zoom,
})
