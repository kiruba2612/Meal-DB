import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Header = () => {
  const [Query, setQuery] = useState("");
  const navigate = useNavigate();

  const handleSearch = async (e) => {
    e.preventDefault();
    if (!Query.trim()) return;
    navigate(`/search?q=${encodeURIComponent(Query)}`);
  };
  return (
    <header className="bg-blue-700 text-white p-4 shadow">
      <nav className="max-w-6xl mx-auto flex flex-col sm:flex-row gap-4 items-center justify-between">
        <div className="flex items-center gap-6">
          <Link to="/" className="text-xl font-bold">
            MealDB
          </Link>
          <Link to="/">Catagories</Link>
          <Link to="/favorites">Faviorets</Link>
        </div>
        <form onSubmit={handleSearch} className="flex gap-2">
          <input
            type="text"
            className="bg-white px-3 py-1 rounded outline-none text-gray-800 w-48 sm:w-64"
            placeholder="Search Meals"
            value={Query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <button
            type="submit"
            className="bg-white text-emerald-900 px-3 py-1 rounded hover:bg-gray-150"
          >
            Search
          </button>
        </form>
      </nav>
    </header>
  );
};

export default Header;
