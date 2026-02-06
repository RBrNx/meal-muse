import { create } from 'zustand';
import { createJSONStorage } from 'expo-zustand-persist';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { devtools, persist } from 'zustand/middleware';
import { MealIdea } from '@library/types';

interface MealState {
  meals: MealIdea[];
  addMeal: (meal: MealIdea) => void;
  removeMeal: (id: string) => void;
  // getRandomMeals: (count: number) => MealIdea[];
  // getMealsByOrigin: (origins: CuisineOrigin[], countPerOrigin: number) => MealIdea[];
}

const useMealStore = create<MealState>()(
  devtools(
    persist(
      set => ({
        meals: [],
        addMeal: meal =>
          set(state => ({
            meals: [...state.meals, meal],
          })),
        removeMeal: id =>
          set(state => ({
            meals: state.meals.filter(meal => meal.id !== id),
          })),
      }),
      {
        name: 'meal-storage',
        storage: createJSONStorage(() => AsyncStorage),
      },
    ),
  ),
);

export default useMealStore;
