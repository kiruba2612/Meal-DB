import { useEffect, useState } from "react";

const STORAGE_KEY = "mealdb-favorites";

const LoadFavioretsFromStorage = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch (err) {
    console.log("Failed to parse favorites from local storage", err);
    return [];
  }
};

export default function useFavorites() {
  const [Favorites, setFavorites] = useState(LoadFavioretsFromStorage);
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(Favorites));
    } catch (err) {
      console.log("failed to save Favorites", err);
    }
  }, [Favorites]);

  const toggle = (meal) => {
    setFavorites((prev) => {
      const exists = prev.some((m) => m.idMeal === meal.idMeal);
      return exists
        ? prev.filter((m) => m.idMeal !== meal.idMeal)
        : [...prev, meal];
    });
  };
  const isFavorite = (meal) => Favorites.some((m) => m.idMeal === meal.idMeal);
  return { Favorites, toggle, isFavorite };
}
