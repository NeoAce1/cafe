export type MenuCategoryId =
  | 'signature-coffee'
  | 'matcha-non-coffee'
  | 'croissants-pastries'
  | 'all-day-brunch';

export type DrinkTemperature = 'Iced' | 'Hot';
export type MilkOption = 'Regular' | 'Oat' | 'Soy';
export type FoodPrepOption = 'As-Is' | 'Warmed';

export interface MenuCategoryMeta {
  id: MenuCategoryId;
  label: string;
  spotlightTitle: string;
  description: string;
  provenance: string;
  image: string;
  imageAlt: string;
}

export interface MenuItem {
  id: string;
  category: MenuCategoryId;
  name: string;
  description: string;
  pricePhp: number;
  bestSeller?: boolean;
  isDrink: boolean;
  supportsMilk?: boolean;
  defaultTemp?: DrinkTemperature;
  houseTag: string;
}

export interface CartItem {
  cartItemId: string;
  menuItem: MenuItem;
  quantity: number;
  temperature: DrinkTemperature;
  milk: MilkOption;
  foodPrep: FoodPrepOption;
}

export const MILK_SURCHARGE_PHP: Record<MilkOption, number> = {
  Regular: 0,
  Oat: 35,
  Soy: 25,
};

export const MENU_CATEGORIES: MenuCategoryMeta[] = [
  {
    id: 'signature-coffee',
    label: 'Signature Coffee',
    spotlightTitle: 'Small-Batch Philippine Espresso',
    description:
      'Pulled fresh using washed Atok Benguet and natural Mt. Apo Arabica roasted weekly for chocolatey body and bright citrus finish.',
    provenance: 'Single-Origin & House Blend · Roasted in Quezon City',
    image: '/src/assets/images/menu_signature_coffee_1796107312950.jpg',
    imageAlt: 'Iced Spanish latte and espresso cup on warm linen cafe table',
  },
  {
    id: 'matcha-non-coffee',
    label: 'Matcha & Non-Coffee',
    spotlightTitle: 'Ceremonial Uji & Craft Infusions',
    description:
      'First-harvest Uji matcha hand-whisked to order alongside roasted hojicha, single-origin Davao tablea, and seasonal citrus sodas.',
    provenance: 'Kyoto Uji Matcha & South Cotabato Cacao',
    image: '/src/assets/images/menu_matcha_noncoffee_1796107314358.jpg',
    imageAlt: 'Layered iced ceremonial matcha latte in a fluted glass beside a bamboo whisk',
  },
  {
    id: 'croissants-pastries',
    label: 'Croissants & Pastries',
    spotlightTitle: '48-Hour Laminated Viennoiserie',
    description:
      'Baked in small trays from 7:00 AM daily using cultured butter, stone-milled flour, and dark Philippine couverture chocolate.',
    provenance: 'Baked Fresh Every Morning · Limited Daily Batches',
    image: '/src/assets/images/menu_croissants_pastries_1796107314314.jpg',
    imageAlt: 'Golden laminated butter croissants and pain au chocolat on a stoneware plate',
  },
  {
    id: 'all-day-brunch',
    label: 'All-Day Brunch',
    spotlightTitle: 'Hearty Plates & Country Sourdough',
    description:
      'Slow-fermented sourdough tartines, warm rice bowls, and soft-scrambled egg plates designed for unhurried mornings and work sessions.',
    provenance: 'Served 7:30 AM until 8:30 PM Daily',
    image: '/src/assets/images/menu_allday_brunch_1796107314780.jpg',
    imageAlt: 'Country sourdough toast with poached egg, avocado, and spiced olive oil',
  },
];

export const MENU_ITEMS: MenuItem[] = [
  // Signature Coffee
  {
    id: 'silong-spanish-latte',
    category: 'signature-coffee',
    name: 'Silong Spanish Latte',
    description:
      'Double ristretto of our Mt. Apo house blend folded with caramelized condensed milk and steamed velvety milk.',
    pricePhp: 185,
    bestSeller: true,
    isDrink: true,
    supportsMilk: true,
    defaultTemp: 'Iced',
    houseTag: 'House Signature',
  },
  {
    id: 'muscovado-oat-cortado',
    category: 'signature-coffee',
    name: 'Negros Muscovado Latte',
    description:
      'Rich double espresso sweetened gently with organic Negros muscovado syrup and topped with toasted cinnamon dust.',
    pricePhp: 195,
    bestSeller: true,
    isDrink: true,
    supportsMilk: true,
    defaultTemp: 'Iced',
    houseTag: 'Local Sweetness',
  },
  {
    id: 'sea-salt-crema-americano',
    category: 'signature-coffee',
    name: 'Sea Salt Crema Americano',
    description:
      'Crisp Atok single-origin double espresso over cold filtered water, crowned with salted vanilla cold foam.',
    pricePhp: 175,
    isDrink: true,
    supportsMilk: false,
    defaultTemp: 'Iced',
    houseTag: 'Single Origin',
  },
  {
    id: 'calamansi-espresso-tonic',
    category: 'signature-coffee',
    name: 'Calamansi Espresso Tonic',
    description:
      'Bright floral espresso floated over botanical tonic water and expressed fresh Philippine calamansi peel.',
    pricePhp: 180,
    isDrink: true,
    supportsMilk: false,
    defaultTemp: 'Iced',
    houseTag: 'Citrus Spark',
  },

  // Matcha & Non-Coffee
  {
    id: 'ceremonial-uji-matcha',
    category: 'matcha-non-coffee',
    name: 'Ceremonial Uji Matcha Latte',
    description:
      'Stone-milled first-harvest Uji matcha whisked with bamboo chasen for umami depth and zero bitterness.',
    pricePhp: 210,
    bestSeller: true,
    isDrink: true,
    supportsMilk: true,
    defaultTemp: 'Iced',
    houseTag: 'Kyoto Grade A',
  },
  {
    id: 'roasted-hojicha-latte',
    category: 'matcha-non-coffee',
    name: 'Toasted Hojicha Cloud',
    description:
      'Slow-roasted Japanese green tea with nutty caramel notes, poured over chilled milk and lightly sweetened.',
    pricePhp: 195,
    isDrink: true,
    supportsMilk: true,
    defaultTemp: 'Iced',
    houseTag: 'Low Caffeine',
  },
  {
    id: 'davao-tablea-tsokolate',
    category: 'matcha-non-coffee',
    name: 'Davao Tablea Tsokolate',
    description:
      'Heirloom single-estate Davao cacao slow-melted with a pinch of sea salt for a silky, bittersweet cup.',
    pricePhp: 185,
    bestSeller: true,
    isDrink: true,
    supportsMilk: true,
    defaultTemp: 'Hot',
    houseTag: 'Single Estate',
  },
  {
    id: 'hibiscus-dalandan-fizz',
    category: 'matcha-non-coffee',
    name: 'Hibiscus Dalandan Fizz',
    description:
      'Cold-steeped hibiscus flower tea brightened with local dalandan juice and sparkling mineral water.',
    pricePhp: 165,
    isDrink: true,
    supportsMilk: false,
    defaultTemp: 'Iced',
    houseTag: 'Caffeine Free',
  },

  // Croissants & Pastries
  {
    id: 'cultured-butter-croissant',
    category: 'croissants-pastries',
    name: 'Cultured Butter Croissant',
    description:
      'Honeycomb-layered French butter pastry with a shattering golden crust and tender, aromatic crumb.',
    pricePhp: 155,
    bestSeller: true,
    isDrink: false,
    houseTag: 'Baked 7:00 AM',
  },
  {
    id: 'pain-au-chocolat',
    category: 'croissants-pastries',
    name: 'Malagos Pain au Chocolat',
    description:
      'Flaky laminated dough wrapped around two batons of 65% dark Malagos chocolate and flaky sea salt.',
    pricePhp: 175,
    bestSeller: true,
    isDrink: false,
    houseTag: '65% Dark Cacao',
  },
  {
    id: 'tablea-almond-bostock',
    category: 'croissants-pastries',
    name: 'Espresso Almond Bostock',
    description:
      'Brioche soaked in coffee blossom syrup, baked with roasted almond frangipane and sliced almonds.',
    pricePhp: 185,
    isDrink: false,
    houseTag: 'Small Batch',
  },
  {
    id: 'burnt-basque-cheesecake',
    category: 'croissants-pastries',
    name: 'Burnt Basque Cheesecake',
    description:
      'Caramelized crust with a custard-soft vanilla bean center, served as a generous individual wedge.',
    pricePhp: 230,
    isDrink: false,
    houseTag: 'House Dessert',
  },

  // All-Day Brunch
  {
    id: 'avocado-poached-sourdough',
    category: 'all-day-brunch',
    name: 'Avocado & Poached Egg Toast',
    description:
      'Thick-cut country sourdough with smashed avocado, two soft-poached eggs, sesame dukkah, and chili oil.',
    pricePhp: 310,
    bestSeller: true,
    isDrink: false,
    houseTag: 'Country Sourdough',
  },
  {
    id: 'garlic-tapa-adlai-bowl',
    category: 'all-day-brunch',
    name: 'Braised Beef Tapa & Soft Egg',
    description:
      'Soy-calamansi braised beef brisket over warm garlic rice, pickled papaya atchara, and a jammy 6-minute egg.',
    pricePhp: 340,
    bestSeller: true,
    isDrink: false,
    houseTag: 'All-Day Favorite',
  },
  {
    id: 'brioche-egg-sando',
    category: 'all-day-brunch',
    name: 'Truffled Tamago Brioche Sando',
    description:
      'Fluffy Japanese-style soft-scrambled eggs with aged cheddar and chive aioli on griddled milk brioche.',
    pricePhp: 275,
    isDrink: false,
    houseTag: 'Warm Sandwich',
  },
  {
    id: 'brown-butter-ricotta-pancake',
    category: 'all-day-brunch',
    name: 'Wild Honey Ricotta Hotcakes',
    description:
      'Two thick whipped-ricotta pancakes finished with brown butter, roasted bananas, and Cordillera wild honey.',
    pricePhp: 290,
    isDrink: false,
    houseTag: 'Sweet Plate',
  },
];

export const CAFE_INFO = {
  name: 'Silong Coffee',
  neighborhood: "Teacher's Village, Quezon City",
  address: "48 Maginhawa St., Teacher's Village East, Quezon City 1101",
  heroImage: '/src/assets/images/hero_silong_cafe_1796107314608.jpg',
  storyImage: '/src/assets/images/story_cafe_interior_1796107316041.jpg',
  hours: [
    { days: 'Monday – Thursday', time: '7:30 AM – 9:30 PM' },
    { days: 'Friday – Sunday', time: '7:30 AM – 10:30 PM' },
  ],
  parkingNote:
    'Three dedicated curbside slots right outside the café gate, plus calm street parking along Magiting St. and Malingap St. (2-minute walk).',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=48+Maginhawa+St+Teachers+Village+Quezon+City',
  messengerUrl: 'https://m.me/silongcoffeeqc',
  socials: [
    { label: 'Instagram', handle: '@silongcoffee.qc', url: 'https://instagram.com' },
    { label: 'Facebook', handle: 'Silong Coffee QC', url: 'https://facebook.com' },
    { label: 'TikTok', handle: '@silongcoffee', url: 'https://tiktok.com' },
  ],
};

export function getCartItemUnitPrice(item: CartItem): number {
  const milkExtra = item.menuItem.isDrink && item.menuItem.supportsMilk
    ? MILK_SURCHARGE_PHP[item.milk]
    : 0;
  return item.menuItem.pricePhp + milkExtra;
}
