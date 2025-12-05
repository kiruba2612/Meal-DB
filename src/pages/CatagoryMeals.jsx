import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { fetchMealByCategory } from "../api/mealdb";
import Loadingspinner from "../components/Loadingspinner";
import Mealcard from "../components/Mealcard";
const CatagoryMeals = () => {
  const { category } = useParams();
  const [meals, setmeals] = useState([]);
  const [loading, setloading] = useState(true);
  useEffect(() => {
    setloading(true);
    fetchMealByCategory(category)
      .then((res) => setmeals(res.data.meals || []))
      .catch((err) => {
        console.log(err);
      })
      .finally(() => {
        setloading(false);
      });
  }, []);
  if (loading) return <Loadingspinner />;
  return (
    <div className="max-w-6xl mx-auto p-4">
      <h1 className="text-3xl font-bold capitalize mb-6 text-gray-400">
        {category} meals
      </h1>
      {meals.length == 0 ? (
        <p className="text-3xl font-bold text-center capitalize mb-6 text-gray-400">
          No Meals Found
        </p>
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

export default CatagoryMeals;
