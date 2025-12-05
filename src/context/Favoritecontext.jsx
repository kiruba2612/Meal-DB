import { createContext, useContext, useState, useEffect } from "react";

const FavoriteContext = createContext();
const STORAGE_KEY = "mealdb-favorites";
const LoadFavioretsFromStorage = () => {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];

    // Ensure it is ALWAYS an array
    return Array.isArray(parsed) ? parsed : [];
  } catch (err) {
    console.log("Failed to parse favorites from local storage", err);
    return [];
  }
};

export const FavoriteProvider = ({ children }) => {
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
  const isFavorite = (id) => Favorites.some((m) => m.idMeal === id);
  return (
    <FavoriteContext.Provider value={{ Favorites, toggle, isFavorite }}>
      {children}
    </FavoriteContext.Provider>
  );
};

export const useFavorites = () => {
  const context = useContext(FavoriteContext);
  if (!context) {
    throw new Error("Something went wrong");
  }
  return context;
};
