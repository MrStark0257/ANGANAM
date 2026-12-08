export type DietaryType = 'veg' | 'non-veg';

export type DietaryTag = 'veg' | 'non-veg' | 'vegan' | 'jain' | 'gluten-free' | 'nut-free';

export type SpiceLevel = 0 | 1 | 2 | 3 | 4; // 0 = Sweet/Cooling, 1 = Mild, 2 = Balanced, 3 = Bold, 4 = Fiery

export type IndianRegion =
  | 'North Indian'
  | 'South Indian'
  | 'Gujarati'
  | 'Rajasthani'
  | 'Punjabi'
  | 'Maharashtrian'
  | 'Bengali'
  | 'Hyderabadi'
  | 'Kashmiri'
  | 'Goan'
  | 'Kerala'
  | 'Other Regional';

export type MenuCategoryId =
  | 'breakfast-snacks'
  | 'starters-appetizers'
  | 'street-food-chaat'
  | 'south-indian'
  | 'north-indian'
  | 'gujarati-regional-thalis'
  | 'veg-main-course'
  | 'non-veg-main-course'
  | 'dal-and-curry'
  | 'paneer-specialties'
  | 'biryani-and-pulao'
  | 'indian-breads-rotis'
  | 'rice-dishes'
  | 'tandoori-dishes'
  | 'seafood-specialties'
  | 'sweets-desserts'
  | 'beverages-chai-mocktails'
  | 'regional-festival-specials';

export interface CategoryMeta {
  id: MenuCategoryId;
  name: string;
  hindiTitle: string;
  tagline: string;
  image: string;
  featuredRegion: string;
}

export interface RegionMeta {
  id: IndianRegion;
  title: string;
  subtitle: string;
  heritageNote: string;
  signatureSpices: string[];
  accentHue: string;
  signatureDishId: string;
}

export interface DishItem {
  id: string;
  name: string;
  regionalName?: string;
  category: MenuCategoryId;
  region: IndianRegion;
  subRegion?: string;
  dietary: DietaryType;
  tags: DietaryTag[];
  spiceLevel: SpiceLevel;
  samplePrice: number;
  unitLabel?: string;
  description: string;
  ingredients: string[];
  cookingVessel: string;
  allergens: string[];
  pairingSuggestion: string;
  image: string;
  featured?: boolean;
  chefPick?: boolean;
  festivalName?: string;
  flavorProfile?: {
    warmth: number; // 1-5
    earthiness: number; // 1-5
    tang: number; // 1-5
    richness: number; // 1-5
  };
}

export interface OrderCartItem {
  dish: DishItem;
  quantity: number;
  spicePreference: 'Mild' | 'Traditional' | 'Extra Mirchi';
  jainRequest: boolean;
  notes?: string;
}

export interface CourtyardTable {
  id: string;
  code: string;
  zone: 'Jharokha Courtyard' | 'Rasoi Tandoor Counter' | 'Royal Diwan Booths' | 'Verandah Chaupal';
  seats: number;
  vantage: string;
  status: 'available' | 'reserved';
  x: number;
  y: number;
  shape: 'round' | 'rect' | 'booth';
}
