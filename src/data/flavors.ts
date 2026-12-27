export const THEME_TRANSITION_MS = 600;

export type FlavorCategory = 'semua' | 'segar' | 'manis' | 'best-seller';

export interface Flavor {
  id: string;
  indexLabel: string;
  name: string;
  /** Short expressive word(s) displayed large behind the product can */
  backdropTitle: string;
  /** Short product highlight badge shown on the Varian catalog card */
  badge: string;
  /** Filter categories matching the Varian catalog tabs */
  categories: Exclude<FlavorCategory, 'semua'>[];
  subtitle: string;
  description: string;
  /** Concise single-line main composition shown on the campaign layout */
  composition: string;
  /** Itemized main ingredients shown inside the product detail modal */
  ingredientsList: string[];
  servingNote: string;
  notes: string;
  volume: string;
  sugar: string;
  calories: string;
  price: number;
  image: string;
  /** Subtle horizontal optical offset (%) so the can cylinder centers over the backdrop title despite asymmetric base garnish */
  canOffsetX: number;
  /** True when the slide uses light ink on a deep rich radial gradient */
  isDarkTheme: boolean;
  /** Solid fallback canvas color */
  canvasBg: string;
  /** Full-page smooth radial gradient background */
  radialGradient: string;
  /** Solid drawer / modal background matching the active theme */
  modalBg: string;
  surfaceBg: string;
  borderColor: string;
  /** Giant display title color behind the product can */
  backdropInk: string;
  /** Primary action button fill */
  accent: string;
  accentHover: string;
  /** Primary action button label color */
  accentInk: string;
  /** Navbar cart button fill & ink */
  cartBtnBg: string;
  cartBtnInk: string;
  /** Text ink across the full-screen canvas */
  ink: string;
  mutedInk: string;
  /** Hairline ring framing the studio product card */
  cardRing: string;
  /** Soft shadow tuned to theme luminance */
  cardShadow: string;
  fallbackGradient: string;
}

export const FLAVORS: Flavor[] = [
  {
    id: 'strawberry-burst',
    indexLabel: '01',
    name: 'Strawberry Burst',
    backdropTitle: 'Strawberry',
    badge: 'Terlaris',
    categories: ['segar', 'manis', 'best-seller'],
    subtitle: 'Segar & manis lembut',
    description:
      'Paduan stroberi matang dengan soda halus dan aroma daun mint yang ringan untuk menyegarkan harimu.',
    composition: 'Sari stroberi · Daun mint · Air soda',
    ingredientsList: [
      'Sari buah stroberi segar',
      'Ekstrak daun mint alami',
      'Air berkarbonasi halus',
      'Gula tebu rendah kalori',
    ],
    servingNote: 'Paling nikmat disajikan dingin pada suhu 4–6 °C.',
    notes: 'Stroberi segar · Mint tipis · Soda halus',
    volume: '250 ml',
    sugar: '4 g gula',
    calories: '35 kkal',
    price: 24000,
    image: '/src/assets/images/cutout_strawberry-burst.png',
    canOffsetX: 0,
    isDarkTheme: true,
    canvasBg: '#7A1629',
    radialGradient:
      'radial-gradient(ellipse 75% 75% at 50% 48%, #F47A92 0%, #C62D48 48%, #681122 100%)',
    modalBg: '#5A101E',
    surfaceBg: 'rgba(255, 240, 243, 0.14)',
    borderColor: 'rgba(255, 232, 236, 0.24)',
    backdropInk: 'rgba(255, 244, 246, 0.16)',
    accent: '#FFF3F5',
    accentHover: '#FFE0E6',
    accentInk: '#6E1324',
    cartBtnBg: '#FFF3F5',
    cartBtnInk: '#6E1324',
    ink: '#FFF7F8',
    mutedInk: '#F5D4DB',
    cardRing: 'rgba(255, 245, 247, 0.34)',
    cardShadow: '0 32px 64px -20px rgba(48, 4, 14, 0.45)',
    fallbackGradient: 'linear-gradient(145deg, #F4EAE9 0%, #E6C8CB 100%)',
  },
  {
    id: 'mango-tropical',
    indexLabel: '02',
    name: 'Mango Tropical',
    backdropTitle: 'Mango',
    badge: 'Terlaris',
    categories: ['manis', 'best-seller'],
    subtitle: 'Hangat & tropis cerah',
    description:
      'Rasa mangga matang yang juicy berpadu dengan sentuhan aprikot ringan yang pas dinikmati dingin siang hari.',
    composition: 'Sari mangga · Aprikot · Air soda',
    ingredientsList: [
      'Puree mangga matang tropis',
      'Konsentrat aprikot ringan',
      'Air berkarbonasi halus',
      'Sentuhan jeruk nipis',
    ],
    servingNote: 'Kocok lembut sebelum dibuka dan nikmati dingin.',
    notes: 'Mangga matang · Aprikot · Karbonasi ringan',
    volume: '250 ml',
    sugar: '5 g gula',
    calories: '40 kkal',
    price: 24000,
    image: '/src/assets/images/cutout_mango-tropical.png',
    canOffsetX: 0,
    isDarkTheme: true,
    canvasBg: '#A63E06',
    radialGradient:
      'radial-gradient(ellipse 56% 68% at 50% 48%, #FFE159 0%, #DF740C 48%, #8F2F04 100%)',
    modalBg: '#7E2804',
    surfaceBg: 'rgba(255, 249, 230, 0.16)',
    borderColor: 'rgba(255, 242, 209, 0.28)',
    backdropInk: 'rgba(255, 250, 214, 0.17)',
    accent: '#FFF9E8',
    accentHover: '#FFEDBF',
    accentInk: '#7A2703',
    cartBtnBg: '#FFF9E8',
    cartBtnInk: '#7A2703',
    ink: '#FFFDF7',
    mutedInk: '#FCE4B8',
    cardRing: 'rgba(255, 248, 224, 0.40)',
    cardShadow: '0 32px 64px -20px rgba(74, 24, 0, 0.42)',
    fallbackGradient: 'linear-gradient(145deg, #F5E7D2 0%, #EBCAA0 100%)',
  },
  {
    id: 'matcha-zen',
    indexLabel: '03',
    name: 'Matcha Zen',
    backdropTitle: 'Matcha',
    badge: 'Rendah Gula',
    categories: ['segar'],
    subtitle: 'Tenang & seimbang',
    description:
      'Seduhan daun teh hijau pilihan dengan karakter botanical bersih yang tenang dan menyegarkan.',
    composition: 'Teh hijau Jepang · Botanical · Soda lembut',
    ingredientsList: [
      'Seduhan daun matcha pilihan',
      'Ekstrak teh hijau Jepang',
      'Air berkarbonasi lembut',
      'Sedikit pemanis tebu',
    ],
    servingNote: 'Cocok dinikmati dingin saat jeda kerja atau sore hari.',
    notes: 'Teh hijau Jepang · Botanical · Renyah bersih',
    volume: '250 ml',
    sugar: '2 g gula',
    calories: '25 kkal',
    price: 26000,
    image: '/src/assets/images/cutout_matcha-zen.png',
    canOffsetX: 0,
    isDarkTheme: true,
    canvasBg: '#1D331E',
    radialGradient:
      'radial-gradient(ellipse 75% 75% at 50% 48%, #9BB88C 0%, #4E7246 50%, #1C311C 100%)',
    modalBg: '#182A18',
    surfaceBg: 'rgba(240, 248, 236, 0.14)',
    borderColor: 'rgba(224, 240, 219, 0.24)',
    backdropInk: 'rgba(235, 247, 229, 0.15)',
    accent: '#EFF6EC',
    accentHover: '#DCEAD7',
    accentInk: '#1A301B',
    cartBtnBg: '#EFF6EC',
    cartBtnInk: '#1A301B',
    ink: '#F4FAF2',
    mutedInk: '#CCE0C5',
    cardRing: 'rgba(238, 247, 235, 0.30)',
    cardShadow: '0 32px 64px -20px rgba(8, 20, 9, 0.48)',
    fallbackGradient: 'linear-gradient(145deg, #E3E8E2 0%, #C5D4C3 100%)',
  },
  {
    id: 'blueberry-mist',
    indexLabel: '04',
    name: 'Blueberry Mist',
    backdropTitle: 'Blueberry',
    badge: 'Baru',
    categories: ['segar', 'manis'],
    subtitle: 'Sejuk & aromatik',
    description:
      'Kombinasi bluberi liar dan aroma lavender lembut yang menghadirkan sensasi dingin dan menenangkan.',
    composition: 'Bluberi liar · Infusi lavender · Air soda',
    ingredientsList: [
      'Sari bluberi liar pilihan',
      'Infusi bunga lavender lembut',
      'Air berkarbonasi halus',
      'Perasan lemon tipis',
    ],
    servingNote: 'Sajikan dengan es batu untuk aroma floral yang segar.',
    notes: 'Bluberi liar · Lavender · Aroma floral',
    volume: '250 ml',
    sugar: '4 g gula',
    calories: '32 kkal',
    price: 26000,
    image: '/src/assets/images/cutout_blueberry-mist.png',
    canOffsetX: 0,
    isDarkTheme: true,
    canvasBg: '#131C3E',
    radialGradient:
      'radial-gradient(ellipse 75% 75% at 50% 48%, #A597E0 0%, #444C96 50%, #111A3A 100%)',
    modalBg: '#0E1630',
    surfaceBg: 'rgba(236, 238, 255, 0.14)',
    borderColor: 'rgba(222, 226, 255, 0.24)',
    backdropInk: 'rgba(235, 238, 255, 0.15)',
    accent: '#F0F2FF',
    accentHover: '#DCE0FA',
    accentInk: '#162047',
    cartBtnBg: '#F0F2FF',
    cartBtnInk: '#162047',
    ink: '#F4F6FF',
    mutedInk: '#CBCFE8',
    cardRing: 'rgba(235, 238, 255, 0.30)',
    cardShadow: '0 32px 64px -20px rgba(6, 10, 28, 0.52)',
    fallbackGradient: 'linear-gradient(145deg, #E5E7F4 0%, #C7CBE9 100%)',
  },
  {
    id: 'citrus-zing',
    indexLabel: '05',
    name: 'Citrus Zing',
    backdropTitle: 'Citrus',
    badge: 'Terlaris',
    categories: ['segar', 'best-seller'],
    subtitle: 'Asam segar & ceria',
    description:
      'Perasan yuzu dan jeruk nipis segar dengan gelembung renyah untuk langsung membangkitkan semangat.',
    composition: 'Perasan yuzu · Jeruk nipis · Zest citrus',
    ingredientsList: [
      'Perasan buah yuzu Jepang',
      'Sari jeruk nipis segar',
      'Minyak alami kulit lemon',
      'Air berkarbonasi renyah',
    ],
    servingNote: 'Nikmati langsung dari kaleng dingin bersama irisan jeruk.',
    notes: 'Yuzu Jepang · Jeruk nipis · Zest segar',
    volume: '250 ml',
    sugar: '3 g gula',
    calories: '28 kkal',
    price: 24000,
    image: '/src/assets/images/cutout_citrus-zing.png',
    canOffsetX: 0,
    isDarkTheme: false,
    canvasBg: '#F5E95B',
    radialGradient:
      'radial-gradient(ellipse 75% 75% at 50% 48%, #BBE852 0%, #E0EE5A 48%, #F9E547 100%)',
    modalBg: '#F8F2B8',
    surfaceBg: 'rgba(31, 46, 7, 0.08)',
    borderColor: 'rgba(31, 46, 7, 0.18)',
    backdropInk: 'rgba(31, 46, 7, 0.11)',
    accent: '#213308',
    accentHover: '#162205',
    accentInk: '#F6FBE0',
    cartBtnBg: '#213308',
    cartBtnInk: '#F6FBE0',
    ink: '#1D2907',
    mutedInk: '#3D4F15',
    cardRing: 'rgba(31, 46, 7, 0.12)',
    cardShadow: '0 28px 56px -22px rgba(45, 58, 6, 0.28)',
    fallbackGradient: 'linear-gradient(145deg, #F4F0D6 0%, #E3DC9E 100%)',
  },
  {
    id: 'lychee-rose',
    indexLabel: '06',
    name: 'Lychee Rose',
    backdropTitle: 'Lychee',
    badge: 'Baru',
    categories: ['manis'],
    subtitle: 'Harum & elegan',
    description:
      'Manis lembut buah leci tropis berpadu kelopak mawar harum dalam racikan soda botanical yang ringan.',
    composition: 'Sari leci · Kelopak mawar · Air soda',
    ingredientsList: [
      'Sari buah leci tropis',
      'Air suling kelopak mawar',
      'Air berkarbonasi halus',
      'Gula tebu rendah kalori',
    ],
    servingNote: 'Ideal disajikan dingin pada suhu 4–6 °C di gelas tinggi.',
    notes: 'Leci manis · Kelopak mawar · Finish lembut',
    volume: '250 ml',
    sugar: '4 g gula',
    calories: '34 kkal',
    price: 26000,
    image: '/src/assets/images/cutout_lychee-rose.png',
    canOffsetX: 0,
    isDarkTheme: false,
    canvasBg: '#FBF5F7',
    radialGradient:
      'radial-gradient(ellipse 75% 75% at 50% 48%, #F7BDD0 0%, #FAE1E9 52%, #FFFDFD 100%)',
    modalBg: '#FCF4F6',
    surfaceBg: 'rgba(130, 34, 72, 0.06)',
    borderColor: 'rgba(130, 34, 72, 0.15)',
    backdropInk: 'rgba(140, 39, 82, 0.10)',
    accent: '#822248',
    accentHover: '#681B3A',
    accentInk: '#FFF8FA',
    cartBtnBg: '#3A1B28',
    cartBtnInk: '#FFF7FA',
    ink: '#2E1520',
    mutedInk: '#6B4254',
    cardRing: 'rgba(130, 34, 72, 0.10)',
    cardShadow: '0 28px 56px -22px rgba(92, 24, 52, 0.22)',
    fallbackGradient: 'linear-gradient(145deg, #EFE1E3 0%, #DFBEC5 100%)',
  },
];
