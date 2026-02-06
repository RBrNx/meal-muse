export type MealType = 'breakfast' | 'lunch' | 'dinner';

export type CuisineOrigin =
  | 'italian'
  | 'indian'
  | 'mexican'
  | 'chinese'
  | 'japanese'
  | 'thai'
  | 'french'
  | 'american'
  | 'mediterranean'
  | 'british'
  | 'other';

export interface MealIdea {
  id: string;
  name: string;
  mealType: MealType;
  origin: CuisineOrigin;
  mainDish: string;
  side: string;
  additionalItem?: string;
  createdAt: Date;
}

export const CUISINE_ORIGINS: { value: CuisineOrigin; label: string; emoji: string }[] = [
  { value: 'italian', label: 'Italian', emoji: '🇮🇹' },
  { value: 'indian', label: 'Indian', emoji: '🇮🇳' },
  { value: 'mexican', label: 'Mexican', emoji: '🇲🇽' },
  { value: 'chinese', label: 'Chinese', emoji: '🇨🇳' },
  { value: 'japanese', label: 'Japanese', emoji: '🇯🇵' },
  { value: 'thai', label: 'Thai', emoji: '🇹🇭' },
  { value: 'french', label: 'French', emoji: '🇫🇷' },
  { value: 'american', label: 'American', emoji: '🇺🇸' },
  { value: 'mediterranean', label: 'Mediterranean', emoji: '🌊' },
  { value: 'british', label: 'British', emoji: '🇬🇧' },
  { value: 'other', label: 'Other', emoji: '🌍' },
];

export const MEAL_TYPES: { value: MealType; label: string; emoji: string }[] = [
  { value: 'breakfast', label: 'Breakfast', emoji: '🌅' },
  { value: 'lunch', label: 'Lunch', emoji: '☀️' },
  { value: 'dinner', label: 'Dinner', emoji: '🌙' },
];
