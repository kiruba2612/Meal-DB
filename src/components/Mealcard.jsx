import { Link } from "react-router-dom";
import FavioretButton from "./FavioretButton";
import { useFavorites } from "../context/Favoritecontext";
const Mealcard = ({ meal }) => {
  const { toggle, isFavorite } = useFavorites();
  const fav = isFavorite(meal.idMeal);
  return (
    <div title={meal.strMeal} className="relative">
      <FavioretButton meal={meal} onToggle={toggle} isFav={fav} />
      <Link
        to={`/meal/${meal.idMeal}`}
        className="block rounded overflow-hidden shadow hover:shadow-lg transition"
      >
        <img
          src={meal.strMealThumb}
          alt={meal.strMeal}
          className="w-full h-48 sm:h-60 object-cover"
        />
      </Link>
      <div className="p-3 text-center">
        <p className="font-medium text-gray-700 truncate">{meal.strMeal}</p>
      </div>
    </div>
  );
};

export default Mealcard;
