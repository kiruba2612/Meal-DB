import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { useFavorites } from "../context/Favoritecontext";
import { fetchMealById } from "../api/mealdb";
import Loadingspinner from "../components/Loadingspinner";
import FavioretButton from "../components/FavioretButton";
const MealDetail = () => {
  const { id } = useParams();
  const [meal, setMeal] = useState(null);
  const [loading, setLoading] = useState(true);
  const { toggle, isFavorite } = useFavorites();
  useEffect(() => {
    setLoading(true);
    fetchMealById(id)
      .then((res) => setMeal(res.data.meals?.[0] || null))
      .catch((err) => console.log(err))
      .finally(() => setLoading(false));
  }, [id]);
  if (loading) return <Loadingspinner />;
  if (!meal)
    return (
      <p className="text-center text-xl mt-20 text-gray-600">Meal not Found</p>
    );
  const ingredients = [];
  for (let i = 1; i <= 20; i++) {
    const ing = meal[`strIngredient${i}`];
    const measure = meal[`strMeasure${i}`];
    if (ing?.trim()) ingredients.push(`${measure} ${ing}`);
  }

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-2xl md:text-2xl font-semibold text-gray-500 text-center mb-8 ">
        {meal.strMeal}
      </h1>
      <div className="grid md:grid-cols-2 gap-10">
        <div className="relative">
          <img
            src={meal.strMealThumb}
            alt={meal.strMeal}
            className="w-full rounded shadow-sm"
          />
          <div className="absolute top-4 right-4">
            <FavioretButton
              meal={meal}
              onToggle={toggle}
              isFav={isFavorite(meal.idMeal)}
            />
          </div>
        </div>
        <div className="space-y-6">
          <div className="flex gap-4 text-sm">
            <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full font-medium">
              {meal.strArea}
            </span>
            <span className="px-4 py-2 bg-blue-100 text-blue-700 rounded-full font-medium">
              {meal.strCategory}
            </span>
          </div>
          <div>
            <h2 className="text-1xl font-semibold text-gray-800 mb-4">
              Ingredients
            </h2>
            <ul className="space-y-1">
              {ingredients.map((item, index) => (
                <li key={index} className="flex gap-3 items-center">
                  <span>o</span>
                  <span className="text-gray-600">{item}</span>
                </li>
              ))}
            </ul>
          </div>
          {meal.strYoutube && (
            <a
              href={meal.strYoutube}
              target="_blank"
              className="inline-block bg-blue-500 text-white px-2 py-2 rounded font-medium hover:bg-blue-700 transition cursor-pointer"
            >
              Watch Video
            </a>
          )}
        </div>
      </div>
      <div className="mt-12 bg-white rounded-xl shadow-sm p-8">
        <h2 className="text-2xl font-semibold text-gray-400 mb-6">
          Instructions
        </h2>
        <div className="text-gray-700 leading-relaxed space-y-4">
          <p>{meal.strInstructions}</p>
        </div>
      </div>
    </div>
  );
};

export default MealDetail;
