import React, { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { searchMeals } from "../api/mealdb";
import Loadingspinner from "../components/Loadingspinner";
import Mealcard from "../components/Mealcard";

const SearchResult = () => {
  const [searchParams] = useSearchParams();
  const query = searchParams.get("q") || "";
  const [meals, setMeals] = useState([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    if (!query) {
      setMeals([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    searchMeals(query)
      .then((res) => setMeals(res.data.meals || []))
      .catch((err) => {
        console.log(err);
      })
      .finally(() => {
        setLoading(false);
      });
  }, [query]);

  if (loading) return <Loadingspinner />;
  return (
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="text-3xl font-semibold mb-6 text-gray-500">
        Search Results for "{query}"
      </h1>
      {meals.length === 0 ? (
        <p>Bad</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {meals.map((meal) => (
            <Mealcard key={meal.idMeal} meal={meal} />
          ))}
        </div>
      )}
    </div>
  );
};

export default SearchResult;
