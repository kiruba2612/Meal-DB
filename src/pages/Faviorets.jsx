import React, { useEffect } from "react";
import { useFavorites } from "../context/Favoritecontext";
import Mealcard from "../components/Mealcard";
import { Link } from "react-router-dom";
const Faviorets = () => {
  const { Favorites } = useFavorites();
  return (
    <div className="max-w-6xl mx-auto p-4 bg-gray-50 min-h-90%">
      <h1 className="text-2xl font-semibold text-gray-500 text-center">
        ♥ Favorite Meals
      </h1>
      <div className="bg-gray-50 shadow-2xl py-3 px-1">
        {Favorites.length === 0 ? (
          <p className="font-semibold text-2xl text-red-300 px-3 py-2 text-center">
            " You didn't add anything in the favorites list yet! "<br />
            <br />
            <Link to="/" className="text-blue-500 underline cursor-pointer">
              Explore Meals
            </Link>
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {Favorites.map((meal) => (
              <Mealcard key={meal.idMeal} meal={meal} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Faviorets;
