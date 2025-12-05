import { BrowserRouter, Route, Routes } from "react-router-dom";
import "./App.css";
import Header from "./components/Header";
import Home from "./pages/Home";
import CatagoryMeals from "./pages/CatagoryMeals";
import MealDetail from "./pages/MealDetail";
import { FavoriteProvider } from "./context/Favoritecontext";
import Faviorets from "./pages/Faviorets";
import SearchResult from "./pages/SearchResult";
export const App = () => {
  return (
    <BrowserRouter>
      <FavoriteProvider>
        <Header />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path={`/category/:category`} element={<CatagoryMeals />} />
          <Route path={`meal/:id`} element={<MealDetail />} />
          <Route path={`favorites`} element={<Faviorets />} />
          <Route path={"/search"} element={<SearchResult />} />
          <Route
            path="*"
            element={
              <h1 className="text-center mt-20 text-5xl text-red-800">
                404 - Page Not Found
              </h1>
            }
          />
        </Routes>
      </FavoriteProvider>
    </BrowserRouter>
  );
};

export default App;
