import { useEffect, useState } from "react";
import LoadingSpinner from "../components/Loadingspinner";
import { fetchCategories } from "../api/mealdb";
import { Link } from "react-router-dom";
const Home = () => {
  const [categories, setcategories] = useState([]);
  const [loading, setloading] = useState(true);
  useEffect(() => {
    fetchCategories()
      .then((res) => setcategories(res.data.categories))
      .catch((err) => {
        console.log(err);
      })
      .finally(() => {
        setloading(false);
      });
  }, []);
  if (loading) return <LoadingSpinner />;
  return (
    <div className="max-w-6xl mx-auto p-3">
      <div className="text-center mb-10 mt-3">
        <h1 className="text-2xl md:text-3xl font-semibold text-blue-700 tracking-tight">
          Browse Meal Categories
        </h1>
        <p className="mt-2 text-lg text-gray-500 font-semibold">
          Discover flavourful dishes from different culture and cuisines and
          bring global cooking straight to your kitchen!
        </p>
        <div className=" mt-3 flex justify-center">
          <div className="h-1 w-36 bg-blue-600 rounded-full"></div>
        </div>
      </div>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
        {categories.map((cat) => (
          <Link
            to={`/category/${cat.strCategory}`}
            key={cat.idCategory}
            className="group cursor-pointer"
          >
            <img
              src={cat.strCategoryThumb}
              alt={cat.strCategory}
              className="w-full rounded-lg shadow p-1 group-hover:shadow-xl transition"
            />
            <p className="mt-2 font-medium text-center text-gray-500">
              {cat.strCategory}
            </p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Home;
