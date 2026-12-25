export type CategorySlug =
  | 'all'
  | 'hoodies'
  | 'sweaters'
  | 'turtlenecks'
  | 'jackets'
  | 'overcoats'
  | 'henleys'
  | 'trousers'
  | 'women'
  | 'men';

export interface ProductColorOption {
  label: string;
  shortLabel: string;
  image: string;
}

export interface Product {
  id: string;
  slug: string;
  name: string;
  shortName: string;
  price: number;
  kicker: string;
  kickerAccent?: boolean;
  categories: Exclude<CategorySlug, 'all'>[];
  primaryCategoryLabel: string;
  primaryCategorySlug: Exclude<CategorySlug, 'all'>;
  defaultSize: string;
  sizes: string[];
  image: string;
  secondaryImage: string;
  description: string;
  fabricDetails: string;
  careInstructions: string;
  shippingDetails: string;
  colors: ProductColorOption[];
  isNewArrival?: boolean;
  colorName: string;
}

export const STUDIO_IMAGES = {
  heroCampaign:
    'https://lh3.googleusercontent.com/aida/ALJJyrD2MlP5OjgO0GOxHQc_P87qXBGJd2c4LQelvwngG9Jn9Km0uE1CkdfeHT8oVWHFlMxlO7Rq1mkarOfV_XNOHHbPPbhZWIZi2Znv9-OhnvmDPSR_mXlNHepz2Y8hG-RJW1QDTe2QJCkxitaPUDJCdw29fBk3Qyp6FCzHgZN-LdeNW-OPnP4HIaI0ClA_s_dIdnGzYpckIDVzfbscERPLsDtZNWuABmGuPWBde9iDtbuanom9JlyRmRc',
  catTrousers:
    'https://lh3.googleusercontent.com/aida/ALJJyrBjVDFCRxxHN4LdEM7BI6gvr68HGMEsEr92yYZSNmLFeox5ZfKNzn7Rur1tN7uQ30_zXPBiZ8fd8ikl4X6HriQR8q3fPr7MKm5xlkYd-GBks8mYQCndGRU4SMFRu6411mN1faDqMkv8demXoCkA6nQ8VsmWTfmGuOwn4JW_X6yoHkC85b06ZU9JJM8J92yWQQ0exhCKcD5hbB7PrzkcxlLeRuBQY6IoZvQFBR2h7DilR5AHlw42',
  catHoodies:
    'https://lh3.googleusercontent.com/aida/ALJJyrA8yPEAgbAHKVDhpxWpH1ytZw1P-y0_75_ADQuXwfeBu9xDFR1mGoRCjXAewsiAZCrst2g5Jd6Oem1SCoPPYeGAgina1m3SQXmvi9Ulo6YEmW9hv1eQ965XNjDnB21fMj5AdZFOvfzpMtzEBUDn2X8rFncHa1N0sT4b3jJDkPKJLe8oApaFeKaPJY0iTx7zsJl9JBERI_UWaRT2_DVmdzCAqpFQpOu6aA7f_Iu8HdQvcPhwemE',
  catWomen:
    'https://lh3.googleusercontent.com/aida/ALJJyrAsbvpT2Xhopb06A3rp5HkH1OeBeT5PWZQiGXvI28t7tZ3QT9Ns92ZT3uyOa_uxc1EwRxwZiGJaRVulEuhBX-gMH5WGJp8L2tpVsW_l7cb0Q0opVET5LYIn-Kf4GwXfrfd5ZJcisr1Tf6BJVFWTUGCinAR9AnOW_spEqGap-g1_JycJldWMiF1zhm29n92YfH_slfifTOr_v8adRPA2MngaIylF-U4J4DvnY9_23xsD1DfBBg',
  prodHoodieEspresso:
    'https://lh3.googleusercontent.com/aida/ALJJyrDVt_JUvY6XMe3BOMrK1eXObYLAP_lj2HEsMamOi0eHtnVUT2QRmOppBfo4xRPgg4_-I48h_PevfRF-COnN5-GfRzU817oyknwt-DGF4ViB3Lv92sajd3HheqxQq-5u6cVsDGimc-UYgZkXhSV5rs3CvMPu3GS30DkonpIUDEQm_u1qsxIUXsMuJkJc2y2ysXO2GYRDdIZ4-lL0boJh5IkHXcFdSJyCwT02-dBDm5_yX8Fb1MC32d-n0go4ghwMeQ',
  prodTrouserPleated:
    'https://lh3.googleusercontent.com/aida/ALJJyrDFPrz5LQV_xtaFNdj6j2Gl1RvP6AJ6FO6AYp0HDoxxVyY0AVyUZheJ7MrAkl7cwIJsb-0lRy_-mgCzIajAW58kkFVDarYsSTHNRg9XgGgdnLX5ducUuudyKT7WcSt1i-HYx5QHjeuq6qJ6stl5g6VyOAV0AT8T-qQ5szNDtJyqHp1-35zG6Ln3lckLas2h_iOTOCqa71aR2GLqxiuN1hDEsaVh5hOgSNVN69dDYkYPwKJ_5WKesFQgS5MUAOb3',
  prodWomenCoat:
    'https://lh3.googleusercontent.com/aida/ALJJyrAPOXACMcxqDdjL9ZJO9jwwy1QJjxO2Vw7QVvh8eYZAYk21f9W22lMw_Jx1y8H3kRKfLpcEbEw8K_8y0yj62Mv40K1DNwPfR05qV_tnPyTeVF--FRJA_wVNcnVq9CzbeuEC518SF1cWkJn0WlJraQH9XFG7AcwE6P7Z4glzBgYFjXG5tDQqzZa68MNXWOXOxiLhYQGEaYUXyODWmtZnhzKiqkf9YFiFsKiWd0fsbTUkLUhsrUBEZJKwl34',
  prodHoodieTerracotta:
    'https://lh3.googleusercontent.com/aida/ALJJyrB-gV6th4KxWFj2-FXwzRdj-EthVcpL2eJfilhQu6UpJqTyJLgF17JXUDtNEo-0dyxhILg1Nx_qukh-IH4cg4KKvH7nvDDoDWVgQncrKHEgPSGMJAfNd64HwqCkXLjUUkYQreBzfQR5595QvwLs5f4e2LTDmKqLCCcyyw3WU1COCuJ8BPTNvek0aGNAPuhsj1KMM1KvtsV7_CvtgzjnI8akALYxEmfSUVFPrGcikPT-qufIbQO3LnoBlYZDvoGfMdWy',
  prodTrouserBlack:
    'https://lh3.googleusercontent.com/aida/ALJJyrCEgCYsgXCf3VfLOcij_kdeGnr3__wZBQ6VfxIJ_EDvUPZPHyn4_SBNlxavJjl7wrg9dRQzI4O0mLn3SPGdRWDdktBfW8TP1sP3Qaay5z6kSnRaLhpHnIyVSzYNi9SXJMw6v-nLSXEI7Eyll9Mix8Jm7MbATf3hqZ0YHQMljqfn6XpqC92N6soSTgRPmZ3W--_EkJvUAUYdvwEodyBIEvshAAyGgkc2Ycf1Nz6FYMP2jhXCiJiVTKRsVUk3eA',
  prodWomenKnit:
    'https://lh3.googleusercontent.com/aida/ALJJyrA3GS5knxN5NenGBtAkCZ1aJNIfK4kRpDwdWk1oC10yGwWL8lJsMS0St5jKDm9PGBVYyk01XuxLTZpR9l3J1UO6Q30WpjsXCJIzfk_QBbbjbOu-aGpQC9cfiHHQhg9pknB3pzM6VJQp1GYnRf_0WPfdIu0zKUEOabeKg_idFSOJ11pTdcvddLK1zuSkKBTn1vTn_peQxHlu-2dfoTbYfFWSu2TWypKpx5PzQbo9lC4ZGR3FCo4uyTuvt1Y',
  aboutAtelier:
    'https://lh3.googleusercontent.com/aida/ALJJyrAlm4UxVbSH_pIYByAHYoStOZlYMGFrLrtlu1Lx_TSkz4IlZr4JO98uuvq_6LiZexP8mK6RzUcjgi4yCrL33IRHIc3dmZE5c1TB2r1rXNMtGqozz7z2d86EYfEYUN26YJxCPuqZldCoZkhTS2uT9iX_3DdGowpA2KuT8ZUQG_FexMA96JpDSSPO8d5YUKsqloEFG7e8-Jg8tZ9QFgZqmGoOapBFiHKsiY_pI53w_DlmXQBSZZ5dwVO_',
  brandMark:
    'https://lh3.googleusercontent.com/aida/ALJJyrDNosAL2mpCtTOBDszKljN60bt8GaYtQBVXqHTM0D9W4SeRNAgL2eUa9KDy5SUfNSJn72t65pUgan-bR52RIEWO4EWknJjRyksdSCb_6kk2ZG3iHYuJgGgXqztZ1YtvTdWMaQzAOY20ZQCs3aq8EZ9wnAGO0FO21BtNh8b0gAj1oGOd1PTBdMOKh2Vq4PXXcJkS7syNj4AgJW18be4MdRKHzNhiYfy-dQDQKQIZP_nifsXEUxlMCyQUQvVD',
  // Newly generated winter studio assets
  winterJacketEspresso: '/src/assets/images/winter_jacket_espresso_1798217686081.jpg',
  winterOvercoatCharcoal: '/src/assets/images/winter_overcoat_charcoal_1798217688232.jpg',
  winterSweaterOatmeal: '/src/assets/images/winter_sweater_oatmeal_1798217686630.jpg',
  winterTurtleneckCamel: '/src/assets/images/winter_turtleneck_camel_1798217685854.jpg',
  winterHenleyStone: '/src/assets/images/winter_henley_stone_1798217686754.jpg',
  winterPantsFlannel: '/src/assets/images/winter_pants_flannel_1798217687918.jpg',
} as const;

export const CATEGORIES: {
  slug: Exclude<CategorySlug, 'all'>;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
}[] = [
  {
    slug: 'overcoats',
    title: 'Wool Overcoats',
    subtitle: 'Double-breasted & belted coats',
    image: STUDIO_IMAGES.winterOvercoatCharcoal,
    alt: 'Tailored charcoal virgin wool double-breasted overcoat',
  },
  {
    slug: 'jackets',
    title: 'Winter Jackets',
    subtitle: 'Structured wool blousons',
    image: STUDIO_IMAGES.winterJacketEspresso,
    alt: 'Structured espresso wool winter jacket',
  },
  {
    slug: 'sweaters',
    title: 'Sweaters',
    subtitle: 'Lofty merino & ribbed knits',
    image: STUDIO_IMAGES.winterSweaterOatmeal,
    alt: 'Heavyweight oatmeal ribbed merino crewneck sweater',
  },
  {
    slug: 'turtlenecks',
    title: 'Turtlenecks',
    subtitle: 'Cashmere-merino high necks',
    image: STUDIO_IMAGES.winterTurtleneckCamel,
    alt: 'Fine-ribbed camel cashmere-merino turtleneck sweater',
  },
  {
    slug: 'hoodies',
    title: 'Heavyweight Hoodies',
    subtitle: '460 GSM unisex fleece',
    image: STUDIO_IMAGES.catHoodies,
    alt: 'Heavyweight loopback cotton hoodies',
  },
  {
    slug: 'henleys',
    title: 'Thermal Henleys',
    subtitle: 'Waffle-knit layering tops',
    image: STUDIO_IMAGES.winterHenleyStone,
    alt: 'Heavyweight stone waffle-knit thermal henley',
  },
  {
    slug: 'trousers',
    title: 'Trousers & Pants',
    subtitle: 'Pleated, straight & flannel',
    image: STUDIO_IMAGES.winterPantsFlannel,
    alt: 'Tailored brushed wool flannel winter trousers',
  },
  {
    slug: 'women',
    title: 'Womenswear Edit',
    subtitle: 'Coats, knitwear & suiting',
    image: STUDIO_IMAGES.catWomen,
    alt: 'Womenswear tailored suiting and knitwear',
  },
];

export const HOODIE_COLORS: ProductColorOption[] = [
  {
    label: 'Deep Espresso',
    shortLabel: 'Espresso',
    image: STUDIO_IMAGES.prodHoodieEspresso,
  },
  {
    label: 'Terracotta Rust',
    shortLabel: 'Terracotta',
    image: STUDIO_IMAGES.prodHoodieTerracotta,
  },
  {
    label: 'Oatmeal Sand',
    shortLabel: 'Oatmeal',
    image: STUDIO_IMAGES.catHoodies,
  },
];

export const TROUSER_COLORS: ProductColorOption[] = [
  {
    label: 'Warm Stone',
    shortLabel: 'Warm Stone',
    image: STUDIO_IMAGES.prodTrouserPleated,
  },
  {
    label: 'Charcoal',
    shortLabel: 'Charcoal',
    image: STUDIO_IMAGES.prodTrouserBlack,
  },
  {
    label: 'Taupe Flannel',
    shortLabel: 'Taupe',
    image: STUDIO_IMAGES.winterPantsFlannel,
  },
  {
    label: 'Espresso',
    shortLabel: 'Espresso',
    image: STUDIO_IMAGES.catTrousers,
  },
];

export const PRODUCTS: Product[] = [
  {
    id: 'atelier-loopback-hoodie-espresso',
    slug: 'atelier-loopback-hoodie',
    name: 'Atelier Loopback Hoodie — Espresso',
    shortName: 'Atelier Loopback Hoodie',
    price: 148,
    kicker: 'Unisex · 460 GSM Hoodie',
    categories: ['hoodies', 'men', 'women'],
    primaryCategoryLabel: 'Hoodies',
    primaryCategorySlug: 'hoodies',
    defaultSize: 'M',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    image: STUDIO_IMAGES.prodHoodieEspresso,
    secondaryImage: STUDIO_IMAGES.catHoodies,
    colorName: 'Deep Espresso',
    description:
      'Cut with a relaxed, boxy drop-shoulder silhouette for both men and women. Knitted in Barcelos, Portugal from 100% organic loopback cotton with a double-lined hood and tonal ribbed cuffs.',
    fabricDetails:
      '100% GOTS-certified organic cotton, 460 GSM diagonal loopback weave. Pre-shrunk and enzyme-washed for a soft, structured handfeel.',
    careInstructions:
      'Machine wash cold at 30°C on a gentle cycle. Do not tumble dry. Dry flat away from direct sunlight.',
    shippingDetails:
      'Dispatched within 24 hours. Complimentary express shipping on orders over $180, with free size exchanges within 30 days.',
    colors: HOODIE_COLORS,
    isNewArrival: true,
  },
  {
    id: 'bologna-double-breasted-overcoat',
    slug: 'bologna-wool-overcoat',
    name: 'Bologna Wool Overcoat — Charcoal',
    shortName: 'Bologna Wool Overcoat',
    price: 420,
    kicker: 'Men · Virgin Wool Overcoat',
    categories: ['overcoats', 'men'],
    primaryCategoryLabel: 'Overcoats',
    primaryCategorySlug: 'overcoats',
    defaultSize: 'M',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    image: STUDIO_IMAGES.winterOvercoatCharcoal,
    secondaryImage: STUDIO_IMAGES.winterTurtleneckCamel,
    colorName: 'Charcoal Slate',
    description:
      'Full-length architectural double-breasted overcoat designed to layer effortlessly over tailored suiting and heavyweight knitwear. Cut with peak lapels, horn buttons, and a crisp center back vent.',
    fabricDetails:
      '85% mulesing-free Italian virgin wool (560 g/m² melton), 15% recycled cashmere. Fully lined in breathable Bemberg cupro.',
    careInstructions:
      'Brush lightly with a soft garment brush after wear. Dry clean only. Hang on a wide sculpted cedar hanger.',
    shippingDetails:
      'Ships in a reusable cotton garment bag with complimentary express delivery and 30-day studio returns.',
    colors: [
      {
        label: 'Charcoal Slate',
        shortLabel: 'Charcoal',
        image: STUDIO_IMAGES.winterOvercoatCharcoal,
      },
      {
        label: 'Camel Sand',
        shortLabel: 'Camel',
        image: STUDIO_IMAGES.prodWomenCoat,
      },
    ],
    isNewArrival: true,
  },
  {
    id: 'barcelos-ribbed-wool-sweater',
    slug: 'barcelos-wool-sweater',
    name: 'Barcelos Ribbed Sweater — Oatmeal',
    shortName: 'Barcelos Ribbed Sweater',
    price: 175,
    kicker: 'Unisex · Merino Sweater',
    categories: ['sweaters', 'men', 'women'],
    primaryCategoryLabel: 'Sweaters',
    primaryCategorySlug: 'sweaters',
    defaultSize: 'M',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    image: STUDIO_IMAGES.winterSweaterOatmeal,
    secondaryImage: STUDIO_IMAGES.winterTurtleneckCamel,
    colorName: 'Oatmeal Heather',
    description:
      'Heavy 5-gauge fisherman rib crewneck knitted for deep winter warmth with lofty texture and relaxed drop shoulders. Holds its shape season after season without pilling.',
    fabricDetails:
      '100% RWS-certified extra-fine merino wool spun in northern Italy and linked by hand for seamless comfort.',
    careInstructions:
      'Air out between wears. Hand wash cold with gentle wool detergent and dry flat on a clean towel.',
    shippingDetails:
      'Dispatched within 24 hours. Complimentary express shipping on orders over $180, with free exchanges within 30 days.',
    colors: [
      {
        label: 'Oatmeal Heather',
        shortLabel: 'Oatmeal',
        image: STUDIO_IMAGES.winterSweaterOatmeal,
      },
    ],
    isNewArrival: true,
  },
  {
    id: 'cortina-wool-field-jacket',
    slug: 'cortina-wool-jacket',
    name: 'Cortina Wool Blouson Jacket — Espresso',
    shortName: 'Cortina Wool Blouson Jacket',
    price: 295,
    kicker: 'Men · Winter Jacket',
    categories: ['jackets', 'men'],
    primaryCategoryLabel: 'Jackets',
    primaryCategorySlug: 'jackets',
    defaultSize: 'M',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    image: STUDIO_IMAGES.winterJacketEspresso,
    secondaryImage: STUDIO_IMAGES.winterOvercoatCharcoal,
    colorName: 'Deep Espresso',
    description:
      'Structured cropped winter blouson crafted in dense herringbone wool with a clean point collar, concealed two-way zip, and tortoiseshell horn buttons. Built for crisp daily commutes.',
    fabricDetails:
      '80% Italian virgin wool, 20% recycled polyamide with quilted viscose-blend sleeve lining and twin internal welt pockets.',
    careInstructions:
      'Dry clean only. Steam lightly from the inside to preserve the natural herringbone nap.',
    shippingDetails:
      'Qualifies for complimentary express shipping. Free size exchanges and 30-day returns.',
    colors: [
      {
        label: 'Deep Espresso',
        shortLabel: 'Espresso',
        image: STUDIO_IMAGES.winterJacketEspresso,
      },
    ],
    isNewArrival: true,
  },
  {
    id: 'como-cashmere-turtleneck-camel',
    slug: 'como-merino-turtleneck',
    name: 'Como Cashmere-Merino Turtleneck — Camel',
    shortName: 'Como Ribbed Turtleneck',
    price: 188,
    kicker: 'Men · Turtleneck',
    categories: ['turtlenecks', 'sweaters', 'men'],
    primaryCategoryLabel: 'Turtlenecks',
    primaryCategorySlug: 'turtlenecks',
    defaultSize: 'M',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    image: STUDIO_IMAGES.winterTurtleneckCamel,
    secondaryImage: STUDIO_IMAGES.prodWomenKnit,
    colorName: 'Camel Taupe',
    description:
      'Sleek fine-ribbed turtleneck blended from cashmere and extra-fine merino wool. Designed to wear cleanly solo or layer smoothly underneath structured jackets and wool overcoats.',
    fabricDetails:
      '70% RWS extra-fine merino wool, 30% Grade-A Inner Mongolian cashmere. 12-gauge full-fashioned knit.',
    careInstructions:
      'Hand wash cold or dry clean. Reshape and dry flat away from direct heat.',
    shippingDetails:
      'Qualifies for complimentary express shipping. Free size exchanges within 30 days.',
    colors: [
      {
        label: 'Camel Taupe',
        shortLabel: 'Camel',
        image: STUDIO_IMAGES.winterTurtleneckCamel,
      },
      {
        label: 'Ivory',
        shortLabel: 'Ivory',
        image: STUDIO_IMAGES.prodWomenKnit,
      },
    ],
    isNewArrival: true,
  },
  {
    id: 'heavyweight-waffle-henley-stone',
    slug: 'waffle-thermal-henley',
    name: 'Heavyweight Waffle Henley — Warm Stone',
    shortName: 'Heavyweight Waffle Henley',
    price: 98,
    kicker: 'Men & Women · Thermal Henley',
    categories: ['henleys', 'men', 'women'],
    primaryCategoryLabel: 'Henleys',
    primaryCategorySlug: 'henleys',
    defaultSize: 'M',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    image: STUDIO_IMAGES.winterHenleyStone,
    secondaryImage: STUDIO_IMAGES.winterSweaterOatmeal,
    colorName: 'Warm Stone',
    description:
      'Substantial 340 GSM organic cotton waffle-knit henley built to trap warmth as a winter base layer or stand alone. Detailed with woven cotton placket facing and genuine horn buttons.',
    fabricDetails:
      '100% GOTS-certified organic cotton waffle weave, 340 GSM. Reinforced box-stitch placket and ribbed cuffs.',
    careInstructions:
      'Machine wash cold with like colors. Reshape while damp and dry flat or hang in shade.',
    shippingDetails:
      'Dispatched within 24 hours. Complimentary express shipping on orders over $180, with free 30-day exchanges.',
    colors: [
      {
        label: 'Warm Stone',
        shortLabel: 'Warm Stone',
        image: STUDIO_IMAGES.winterHenleyStone,
      },
    ],
    isNewArrival: true,
  },
  {
    id: 'sienna-belted-wool-coat',
    slug: 'sienna-belted-wool-coat',
    name: 'Sienna Belted Wool Coat — Camel',
    shortName: 'Sienna Belted Wool Coat',
    price: 340,
    kicker: 'Women · Wool Overcoat',
    categories: ['overcoats', 'jackets', 'women'],
    primaryCategoryLabel: 'Overcoats',
    primaryCategorySlug: 'overcoats',
    defaultSize: 'S',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    image: STUDIO_IMAGES.prodWomenCoat,
    secondaryImage: STUDIO_IMAGES.catWomen,
    colorName: 'Camel Sand',
    description:
      'Unstructured double-faced overcoat hand-finished with blind seams for weightless warmth. Designed with generous raglan sleeves to layer effortlessly over knitwear and tailoring.',
    fabricDetails:
      '90% double-faced virgin wool, 10% cashmere milled in northern Italy. Includes a detachable tonal waist tie and concealed horn button closure.',
    careInstructions:
      'Air out on a wide sculpted hanger between wears. Dry clean only. Store folded in a breathable cotton garment bag off-season.',
    shippingDetails:
      'Ships in a reusable cotton studio garment bag with complimentary express delivery and 30-day studio returns.',
    colors: [
      {
        label: 'Camel Sand',
        shortLabel: 'Camel',
        image: STUDIO_IMAGES.prodWomenCoat,
      },
      {
        label: 'Studio Suiting Edit',
        shortLabel: 'Lookbook',
        image: STUDIO_IMAGES.catWomen,
      },
    ],
    isNewArrival: true,
  },
  {
    id: 'flannel-pleated-winter-pants',
    slug: 'flannel-winter-pants',
    name: 'Brushed Flannel Winter Pants — Taupe',
    shortName: 'Brushed Flannel Pants',
    price: 198,
    kicker: 'Men & Women · Winter Pants',
    categories: ['trousers', 'men', 'women'],
    primaryCategoryLabel: 'Trousers & Pants',
    primaryCategorySlug: 'trousers',
    defaultSize: '32',
    sizes: ['28', '30', '32', '34', '36'],
    image: STUDIO_IMAGES.winterPantsFlannel,
    secondaryImage: STUDIO_IMAGES.prodTrouserPleated,
    colorName: 'Deep Taupe',
    description:
      'Heavyweight brushed wool flannel trousers tailored for cold-weather comfort. Features crisp single forward pleats, warm natural handfeel, and a clean tapered line that anchors boots or loafers.',
    fabricDetails:
      '92% brushed Italian virgin wool flannel (340 g/m²), 8% cashmere. Half-lined to the knee in smooth cupro with 4 cm hem allowance.',
    careInstructions:
      'Brush lightly after wear and steam vertically. Dry clean only.',
    shippingDetails:
      'Qualifies for complimentary express shipping. Free size exchanges and 30-day returns.',
    colors: [
      {
        label: 'Deep Taupe',
        shortLabel: 'Taupe',
        image: STUDIO_IMAGES.winterPantsFlannel,
      },
      {
        label: 'Warm Stone',
        shortLabel: 'Warm Stone',
        image: STUDIO_IMAGES.prodTrouserPleated,
      },
      {
        label: 'Charcoal',
        shortLabel: 'Charcoal',
        image: STUDIO_IMAGES.prodTrouserBlack,
      },
    ],
    isNewArrival: true,
  },
  {
    id: 'double-pleated-trouser-stone',
    slug: 'double-pleated-trouser',
    name: 'Double-Pleated Trouser — Warm Stone',
    shortName: 'Double-Pleated Trouser',
    price: 195,
    kicker: 'Men & Women · Wool Trousers',
    categories: ['trousers', 'men', 'women'],
    primaryCategoryLabel: 'Trousers & Pants',
    primaryCategorySlug: 'trousers',
    defaultSize: '32',
    sizes: ['28', '30', '32', '34', '36'],
    image: STUDIO_IMAGES.prodTrouserPleated,
    secondaryImage: STUDIO_IMAGES.prodTrouserBlack,
    colorName: 'Warm Stone',
    description:
      'Architectural double forward pleats lend fluid volume through the thigh before tapering subtly to a clean cuffless hem. Woven in Biella, Italy from breathable virgin wool with natural crease recovery.',
    fabricDetails:
      '78% mulesing-free Italian virgin wool, 20% recycled polyamide, 2% elastane. Half-lined to the knee in breathable cupro with horn buttons and a 4 cm internal hem allowance.',
    careInstructions:
      'Brush lightly after wear and steam to refresh between dry cleanings. Dry clean only with a trusted eco-solvent cleaner.',
    shippingDetails:
      'Qualifies for complimentary express shipping. Free size exchanges and returns within 30 days of delivery.',
    colors: TROUSER_COLORS,
  },
  {
    id: 'atelier-loopback-hoodie-terracotta',
    slug: 'atelier-loopback-hoodie-terracotta',
    name: 'Atelier Loopback Hoodie — Terracotta',
    shortName: 'Atelier Loopback Hoodie',
    price: 148,
    kicker: 'Limited Shade · 460 GSM Hoodie',
    kickerAccent: true,
    categories: ['hoodies', 'men', 'women'],
    primaryCategoryLabel: 'Hoodies',
    primaryCategorySlug: 'hoodies',
    defaultSize: 'L',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    image: STUDIO_IMAGES.prodHoodieTerracotta,
    secondaryImage: STUDIO_IMAGES.prodHoodieEspresso,
    colorName: 'Terracotta Rust',
    description:
      'Small-batch garment-dyed edition of our flagship 460 GSM loopback hoodie. Finished in a muted earth terracotta pigment that softens and deepens gracefully with each wash.',
    fabricDetails:
      '100% GOTS-certified organic cotton, 460 GSM diagonal loopback weave. Double-lined hood, no-drawstring minimalist neckline, and heavyweight 2x2 ribbed trim.',
    careInstructions:
      'Wash separately on first cycle. Machine wash cold inside out at 30°C. Reshape and dry flat away from direct sunlight.',
    shippingDetails:
      'Dispatched within 24 hours. Complimentary express shipping on orders over $180, with free size exchanges within 30 days.',
    colors: [
      {
        label: 'Terracotta Rust',
        shortLabel: 'Terracotta',
        image: STUDIO_IMAGES.prodHoodieTerracotta,
      },
      {
        label: 'Deep Espresso',
        shortLabel: 'Espresso',
        image: STUDIO_IMAGES.prodHoodieEspresso,
      },
      {
        label: 'Oatmeal Sand',
        shortLabel: 'Oatmeal',
        image: STUDIO_IMAGES.catHoodies,
      },
    ],
  },
  {
    id: 'relaxed-straight-trouser-charcoal',
    slug: 'relaxed-straight-trouser',
    name: 'Relaxed Straight Trouser — Charcoal',
    shortName: 'Relaxed Straight Trouser',
    price: 185,
    kicker: 'Men · Tailored Pants',
    categories: ['trousers', 'men'],
    primaryCategoryLabel: 'Trousers & Pants',
    primaryCategorySlug: 'trousers',
    defaultSize: '32',
    sizes: ['28', '30', '32', '34', '36'],
    image: STUDIO_IMAGES.prodTrouserBlack,
    secondaryImage: STUDIO_IMAGES.prodTrouserPleated,
    colorName: 'Charcoal',
    description:
      'Clean flat-front silhouette crafted for crisp vertical drape from hip to shoe. Tailored with an extended button tab closure, slanted side pockets, and buttoned welt pockets at the rear.',
    fabricDetails:
      '100% tropical-weight Italian virgin wool twill (245 g/m²). Breathable across three seasons with crisp crease resistance.',
    careInstructions:
      'Press lightly through a damp cloth or steam vertically. Dry clean only when necessary.',
    shippingDetails:
      'Qualifies for complimentary express shipping. Free size exchanges and 30-day returns.',
    colors: [
      {
        label: 'Charcoal',
        shortLabel: 'Charcoal',
        image: STUDIO_IMAGES.prodTrouserBlack,
      },
      {
        label: 'Warm Stone',
        shortLabel: 'Warm Stone',
        image: STUDIO_IMAGES.prodTrouserPleated,
      },
    ],
  },
  {
    id: 'ribbed-merino-knit-ivory',
    slug: 'ribbed-merino-knit',
    name: 'Ribbed Merino Turtleneck — Ivory',
    shortName: 'Ribbed Merino Turtleneck',
    price: 165,
    kicker: 'Women · Merino Turtleneck',
    categories: ['turtlenecks', 'sweaters', 'women'],
    primaryCategoryLabel: 'Turtlenecks',
    primaryCategorySlug: 'turtlenecks',
    defaultSize: 'S',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    image: STUDIO_IMAGES.prodWomenKnit,
    secondaryImage: STUDIO_IMAGES.catWomen,
    colorName: 'Ivory',
    description:
      'Fine-gauge turtleneck knitted in an architectural vertical rib that holds its line beneath structured outerwear. Soft extra-fine merino regulates warmth without bulk.',
    fabricDetails:
      '100% RWS-certified extra-fine merino wool, 12-gauge full-fashioned knit with linked collar seam and elongated cuffs.',
    careInstructions:
      'Hand wash cold with wool detergent or air between wears. Gently press water out in a towel and dry flat.',
    shippingDetails:
      'Dispatched within 24 hours. Complimentary express shipping on orders over $180, with free exchanges within 30 days.',
    colors: [
      {
        label: 'Ivory',
        shortLabel: 'Ivory',
        image: STUDIO_IMAGES.prodWomenKnit,
      },
      {
        label: 'Camel Taupe',
        shortLabel: 'Camel',
        image: STUDIO_IMAGES.winterTurtleneckCamel,
      },
    ],
  },
  {
    id: 'boxy-studio-hoodie-oatmeal',
    slug: 'boxy-studio-hoodie',
    name: 'Boxy Studio Hoodie — Oatmeal',
    shortName: 'Boxy Studio Hoodie',
    price: 148,
    kicker: 'Unisex · 460 GSM Hoodie',
    categories: ['hoodies', 'men', 'women'],
    primaryCategoryLabel: 'Hoodies',
    primaryCategorySlug: 'hoodies',
    defaultSize: 'M',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    image: STUDIO_IMAGES.catHoodies,
    secondaryImage: STUDIO_IMAGES.prodHoodieEspresso,
    colorName: 'Oatmeal Sand',
    description:
      'Undyed heather fleece capturing the natural tonal variation of organic cotton yarn. Cut in a structured, slightly cropped boxy proportion that pairs cleanly with pleated trousers.',
    fabricDetails:
      '100% GOTS-certified organic cotton, 460 GSM diagonal loopback fleece milled and sewn in Barcelos, Portugal.',
    careInstructions:
      'Machine wash cold at 30°C with like colors. Do not bleach or tumble dry. Dry flat.',
    shippingDetails:
      'Dispatched within 24 hours. Complimentary express shipping on orders over $180, with free size exchanges within 30 days.',
    colors: [
      {
        label: 'Oatmeal Sand',
        shortLabel: 'Oatmeal',
        image: STUDIO_IMAGES.catHoodies,
      },
      {
        label: 'Deep Espresso',
        shortLabel: 'Espresso',
        image: STUDIO_IMAGES.prodHoodieEspresso,
      },
      {
        label: 'Terracotta Rust',
        shortLabel: 'Terracotta',
        image: STUDIO_IMAGES.prodHoodieTerracotta,
      },
    ],
  },
  {
    id: 'wide-leg-studio-trouser-espresso',
    slug: 'wide-leg-studio-trouser',
    name: 'Wide-Leg Studio Trouser — Espresso',
    shortName: 'Wide-Leg Studio Trouser',
    price: 210,
    kicker: 'Women · Tailored Trousers',
    categories: ['trousers', 'women'],
    primaryCategoryLabel: 'Trousers & Pants',
    primaryCategorySlug: 'trousers',
    defaultSize: 'M',
    sizes: ['XS', 'S', 'M', 'L', 'XL'],
    image: STUDIO_IMAGES.catTrousers,
    secondaryImage: STUDIO_IMAGES.prodTrouserPleated,
    colorName: 'Espresso',
    description:
      'High-waisted wide-leg silhouette sculpted with crisp pressed creases and generous movement. Tailored in deep espresso virgin wool to anchor tonal autumn-winter wardrobes.',
    fabricDetails:
      '80% Italian virgin wool, 20% recycled polyamide. Fully lined waistband with concealed hook-and-bar closure and 4 cm hem allowance.',
    careInstructions:
      'Steam lightly to preserve the pressed leg crease. Dry clean only.',
    shippingDetails:
      'Qualifies for complimentary express shipping. Free size exchanges and returns within 30 days.',
    colors: [
      {
        label: 'Espresso',
        shortLabel: 'Espresso',
        image: STUDIO_IMAGES.catTrousers,
      },
      {
        label: 'Warm Stone',
        shortLabel: 'Warm Stone',
        image: STUDIO_IMAGES.prodTrouserPleated,
      },
    ],
  },
];

export const FREE_SHIPPING_THRESHOLD = 180;

export function formatCurrency(amount: number): string {
  return `$${amount.toFixed(2)}`;
}
