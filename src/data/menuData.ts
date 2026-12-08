import type { DishItem, IndianRegion, MenuCategoryId } from '../types/menu';
import { assetUrl } from '../lib/utils';
import {
  COURTYARD_HOURS,
  COURTYARD_TABLES,
  FESTIVAL_CALENDAR,
  HERITAGE_VESSELS,
  INDIAN_REGIONS,
  MENU_CATEGORIES as RAW_MENU_CATEGORIES,
} from './categoriesAndRegions';
import { MENU_DISHES_PART_1 } from './menuDishesPart1';
import { MENU_DISHES_PART_2 } from './menuDishesPart2';

export { COURTYARD_HOURS, COURTYARD_TABLES, FESTIVAL_CALENDAR, HERITAGE_VESSELS, INDIAN_REGIONS };

export const MENU_CATEGORIES = RAW_MENU_CATEGORIES.map((category) => ({
  ...category,
  image: assetUrl(category.image),
}));

export const ALL_DISHES: DishItem[] = [...MENU_DISHES_PART_1, ...MENU_DISHES_PART_2].map((dish) => ({
  ...dish,
  image: assetUrl(dish.image),
}));

export const HERO_SPOTLIGHT_DISHES: DishItem[] = [
  ALL_DISHES.find((d) => d.id === 'royal-gujarati-thali')!,
  ALL_DISHES.find((d) => d.id === 'hyderabadi-dum-biryani')!,
  ALL_DISHES.find((d) => d.id === 'ghee-roast-masala-dosa')!,
  ALL_DISHES.find((d) => d.id === 'kerala-karimeen-pollichathu')!,
  ALL_DISHES.find((d) => d.id === 'courtyard-pani-puri')!,
  ALL_DISHES.find((d) => d.id === 'rajasthani-laal-maas')!,
  ALL_DISHES.find((d) => d.id === 'old-delhi-butter-chicken')!,
  ALL_DISHES.find((d) => d.id === 'ukadiche-modak-platter')!,
];

export interface ThaliSlotChoice {
  id: string;
  label: string;
  subLabel: string;
  region: IndianRegion;
  dietary: 'veg' | 'non-veg';
  samplePrice: number;
  image: string;
}

export interface ThaliSlotGroup {
  slotKey: 'starter' | 'curry1' | 'curry2' | 'dal' | 'breadRice' | 'sweetDrink';
  title: string;
  hindi: string;
  choices: ThaliSlotChoice[];
}

const RAW_THALI_COMPOSER_GROUPS: ThaliSlotGroup[] = [
  {
    slotKey: 'starter',
    title: '1. Farsan / Starter Bowl',
    hindi: 'फ़रसाण / कबाब',
    choices: [
      { id: 'slot-dhokla', label: 'Khaman Dhokla & Khandvi', subLabel: 'Gujarati Steamed Farsan', region: 'Gujarati', dietary: 'veg', samplePrice: 120, image: '/images/katori-khandvi.webp' },
      { id: 'slot-galouti', label: 'Awadhi Galouti Bites', subLabel: 'Smoked Minced Lamb', region: 'North Indian', dietary: 'non-veg', samplePrice: 210, image: '/images/cat-starters.webp' },
      { id: 'slot-chaat', label: 'Crisp Dahi Puri Shots', subLabel: 'Mumbai Courtyard Chaat', region: 'Maharashtrian', dietary: 'veg', samplePrice: 110, image: '/images/cat-chaat.webp' },
      { id: 'slot-vada', label: 'Mini Medu Vada & Chutney', subLabel: 'South Indian Crisp', region: 'South Indian', dietary: 'veg', samplePrice: 115, image: '/images/cat-south-indian.webp' },
    ],
  },
  {
    slotKey: 'curry1',
    title: '2. Primary Curry / Paneer',
    hindi: 'मुख्य शाकाहारी / पनीर',
    choices: [
      { id: 'slot-paneer-butter', label: 'Paneer Butter Masala', subLabel: 'Silky Tomato Cashew', region: 'North Indian', dietary: 'veg', samplePrice: 195, image: '/images/katori-paneer.webp' },
      { id: 'slot-undhiyu', label: 'Surti Clay-Pot Undhiyu', subLabel: 'Winter Yam & Muthiya', region: 'Gujarati', dietary: 'veg', samplePrice: 195, image: '/images/cat-veg-mains.webp' },
      { id: 'slot-butter-chicken', label: 'Old Delhi Murgh Makhani', subLabel: 'Smoked Tomato Chicken', region: 'North Indian', dietary: 'non-veg', samplePrice: 245, image: '/images/dish-butter-chicken.webp' },
      { id: 'slot-avial', label: 'Travancore Coconut Avial', subLabel: 'Kerala Vegetable & Curd', region: 'Kerala', dietary: 'veg', samplePrice: 185, image: '/images/cat-south-indian.webp' },
    ],
  },
  {
    slotKey: 'curry2',
    title: '3. Second Regional Curry',
    hindi: 'प्रांतीय विशेष',
    choices: [
      { id: 'slot-palak-paneer', label: 'Lasooni Palak Paneer', subLabel: 'Emerald Baby Spinach', region: 'Punjabi', dietary: 'veg', samplePrice: 190, image: '/images/katori-palak.webp' },
      { id: 'slot-rogan-josh', label: 'Kashmiri Mutton Rogan Josh', subLabel: 'Saffron & Fennel Lamb', region: 'Kashmiri', dietary: 'non-veg', samplePrice: 270, image: '/images/dish-rogan-josh.webp' },
      { id: 'slot-laal-maas', label: 'Jodhpuri Laal Maas', subLabel: 'Mathania Chilli Mutton', region: 'Rajasthani', dietary: 'non-veg', samplePrice: 275, image: '/images/cat-nonveg-mains.webp' },
      { id: 'slot-goan-prawn', label: 'Goan Coconut Prawn Curry', subLabel: 'Tangy Kokum Seafood', region: 'Goan', dietary: 'non-veg', samplePrice: 265, image: '/images/cat-seafood.webp' },
    ],
  },
  {
    slotKey: 'dal',
    title: '4. Heirloom Dal / Sambhar',
    hindi: 'दाल / सांभर',
    choices: [
      { id: 'slot-dal-makhani', label: '24-Hr Charcoal Dal Makhani', subLabel: 'Black Urad & Butter', region: 'Punjabi', dietary: 'veg', samplePrice: 175, image: '/images/katori-dal.webp' },
      { id: 'slot-gujarati-dal', label: 'Gujarati Khatti-Meethi Dal', subLabel: 'Kokum, Jaggery & Peanut', region: 'Gujarati', dietary: 'veg', samplePrice: 145, image: '/images/cat-dal-curry.webp' },
      { id: 'slot-panchmel', label: 'Rajasthani Panchmel Dal', subLabel: 'Five-Lentil Royal Blend', region: 'Rajasthani', dietary: 'veg', samplePrice: 160, image: '/images/cat-dal-curry.webp' },
      { id: 'slot-sambhar', label: 'Udupi Drumstick Sambhar', subLabel: 'Tamarind & Roasted Spice', region: 'South Indian', dietary: 'veg', samplePrice: 140, image: '/images/cat-south-indian.webp' },
    ],
  },
  {
    slotKey: 'breadRice',
    title: '5. Breads & Fragrant Rice',
    hindi: 'रोटी व चावल',
    choices: [
      { id: 'slot-jeera-luchi', label: 'Jeera Basmati & Crisp Luchi', subLabel: 'Balanced North-East Combo', region: 'Bengali', dietary: 'veg', samplePrice: 165, image: '/images/katori-rice.webp' },
      { id: 'slot-naan-rice', label: 'Garlic Naan & Saffron Rice', subLabel: 'Clay Tandoor Favorite', region: 'North Indian', dietary: 'veg', samplePrice: 185, image: '/images/cat-breads.webp' },
      { id: 'slot-bajra-thepla', label: 'Bajra Rotlo & Methi Thepla', subLabel: 'Millet & Fenugreek Hearth', region: 'Gujarati', dietary: 'veg', samplePrice: 160, image: '/images/cat-breads.webp' },
      { id: 'slot-parotta-curd', label: 'Malabar Parotta & Curd Rice', subLabel: 'Flaky Bread & Thayir Sadam', region: 'Kerala', dietary: 'veg', samplePrice: 175, image: '/images/cat-rice.webp' },
    ],
  },
  {
    slotKey: 'sweetDrink',
    title: '6. Mithai & Cooling Drink',
    hindi: 'मिष्ठान्न व पेय',
    choices: [
      { id: 'slot-gulab-lassi', label: 'Gulab Jamun & Saffron Lassi', subLabel: 'Classic Courtyard Finale', region: 'North Indian', dietary: 'veg', samplePrice: 195, image: '/images/katori-gulab.webp' },
      { id: 'slot-rasmalai-chai', label: 'Kesar Rasmalai & Kulhad Chai', subLabel: 'Royal Bengal & Assam', region: 'Bengali', dietary: 'veg', samplePrice: 205, image: '/images/cat-sweets.webp' },
      { id: 'slot-modak-solkadhi', label: 'Ukadiche Modak & Solkadhi', subLabel: 'Konkan Sweet & Kokum Cooler', region: 'Maharashtrian', dietary: 'veg', samplePrice: 215, image: '/images/cat-festival.webp' },
      { id: 'slot-payasam-kaapi', label: 'Ada Payasam & Filter Kaapi', subLabel: 'Kerala & Tamil Finale', region: 'Kerala', dietary: 'veg', samplePrice: 200, image: '/images/cat-beverages.webp' },
    ],
  },
];

export const THALI_COMPOSER_GROUPS: ThaliSlotGroup[] = RAW_THALI_COMPOSER_GROUPS.map((group) => ({
  ...group,
  choices: group.choices.map((choice) => ({
    ...choice,
    image: assetUrl(choice.image),
  })),
}));

export const ORDER_ADDONS = [
  { id: 'addon-papad', name: 'Roasted Urad & Khichiya Papad Trio', samplePrice: 65 },
  { id: 'addon-raita', name: 'Burhani Garlic / Boondi Raita', samplePrice: 85 },
  { id: 'addon-chutney', name: 'Mint-Coriander & Sweet Mango Chunda Duo', samplePrice: 55 },
  { id: 'addon-kulhad-chai', name: 'Hot Kulhad Masala Chai Flask (Serves 2)', samplePrice: 195 },
];

export function getCourtyardLiveStatus(now: Date = new Date()): {
  isOpen: boolean;
  label: string;
  session: string;
} {
  const mins = now.getHours() * 60 + now.getMinutes();
  const openMins = COURTYARD_HOURS.openHour * 60 + COURTYARD_HOURS.openMinute;
  const closeMins = COURTYARD_HOURS.closeHour * 60 + COURTYARD_HOURS.closeMinute;

  if (mins >= openMins && mins < closeMins) {
    let session = 'Evening Rasoi & Tandoor';
    if (mins < 15 * 60 + 30) session = 'Morning Tiffin & Regional Thali';
    else if (mins < 18 * 60 + 30) session = 'Courtyard Chai, Chaat & Farsan';
    return {
      isOpen: true,
      label: 'Courtyard Open Now · Until 23:30',
      session,
    };
  }

  return {
    isOpen: false,
    label: 'Courtyard Opens Daily at 11:30 AM',
    session: 'Pre-Orders & Table Bookings Open 24/7',
  };
}

export function getCategoryName(categoryId: MenuCategoryId): string {
  return MENU_CATEGORIES.find((c) => c.id === categoryId)?.name ?? categoryId;
}

export function getRegionMeta(regionId: IndianRegion) {
  return INDIAN_REGIONS.find((r) => r.id === regionId);
}
