import React from "react";
import axios from "axios";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAPIhooks } from "../hooks/APIhooks";

const Ingredients = () => {
  const nav = useNavigate();
  const [text, loading, error] = useAPIhooks(
    "https://www.themealdb.com/api/json/v1/1/list.php?i=list",
  );

  if (error) {
    return <div>error: {error.message}</div>;
  }
  if (loading) {
    return <div>Loading...</div>;
  }
  console.log("data", text);
  return (
    <div className="flex flex-wrap gap-6 p-6 justify-center">
      {text.slice(0, 14).map((item, index) => (
        <div
          key={index}
          className="text-center"
          onClick={() => nav(`/categories/${item.strCategory}`)}
        >
          <img
            src={item.strThumb}
            alt={item.strIngredient}
            className="w-full h-60 object-cover rounded-lg mb-4 cursor-pointer"
          />
          <h1 className="text-l text-orange-500 m-2 text-center cursor-pointer">
            {item.strIngredient}
          </h1>
        </div>
      ))}
    </div>
  );
};
export default Ingredients;
