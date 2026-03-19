import React from "react";
import { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate} from "react-router-dom";
import {  useAPIhooks} from "../hooks/APIhooks";

const Name = () =>{
    const nav= useNavigate();
    const [text, error, loading] = useAPIhooks("https://www.themealdb.com/api/json/v1/1/search.php?f=a")
    const letters= "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");
    const [selectedLetter, setSelectedLetter] = useState("a");

if (error) {
    return <div>Error: {error.message}</div>;
  }
  if (loading) {
    return <div>Loading...</div>;
  }
  console.log("data", text);
  return (
    <div className="grid grid-cols-3 gap-6 p-6">
      {text.map((item, index) => (
        <div
          key={index}
          className="text-center"
          onClick={() => nav(`/categories/${item.strCategory}`)}
        >
          <img
            src={item.strMealThumb}
            alt={item.strCategory}
            className="w-full h-60 object-cover rounded-lg mb-4 cursor-pointer"
          />
          <h1 className="text-l text-orange-500 m-2 text-center cursor-pointer">
            {item.strCategory}
          </h1>
        </div>
      ))}
    </div>
  );
}

export default Name;