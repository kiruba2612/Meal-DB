import React from "react";

const FavioretButton = ({ meal, onToggle, isFav }) => {
  return (
    <button
      onClick={(e) => {
        onToggle(meal);
      }}
      className={`cursor-pointer absolute right-2 top-1 py-.5 px-2 rounded-full ${
        isFav ? "bg-red-500 text-white" : "bg-white/80 text-gray-700"
      }  text-xl transition`}
    >
      {isFav ? "♥" : "♡"}
    </button>
  );
};

export default FavioretButton;
