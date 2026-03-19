import React from "react";
import { useParams } from "react-router-dom";
import { useAPIhooks } from "../hooks/APIhooks";
import {useNavigate} from "react-router-dom";

const CategoryDescription = () => {
    const nav= useNavigate();
    const { id } = useParams();
    console.log("name", id);
    const [text, error, loading] = useAPIhooks(
        `https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`,
        { });
    if (error) {
    return <div>Error: {error.message}</div>;
  }

  if (loading) {
    return <div>Loading...</div>;
  }
  if (!text) {
    return <div>No meal found</div>;
  }

  return (
    <div className="max-w-5xl mx-auto p-6">
  {text.map((item, index) => {
    const videoId = item.strYoutube?.split("=")[1];

    return (
      <div key={index} className="bg-white shadow-lg rounded-xl p-6 mb-8">
        
        {/* Top Section */}
        <div className="flex gap-6">
          <img
            src={item.strMealThumb}
            alt={item.strMeal}
            className="h-80 w-80 rounded-xl object-cover"
          />

          <div>
            <h1 className="text-3xl font-bold mb-4">{item.strMeal}</h1>

            <p className="text-lg mb-2">
              <span className="font-semibold">Category:</span>{" "}
              {item.strCategory}
            </p>

            <p className="text-lg mb-2">
              <span className="font-semibold">Area:</span> {item.strArea}
            </p>
          </div>
        </div>

        <div>
          <h2 className="text-2xl font-bold mt-6 mb-3">Instructions</h2>

          <p className="text-gray-700 leading-7 whitespace-pre-line">
            {item.strInstructions}
          </p>

          {/* YouTube */}
          {videoId && (
            <iframe
              src={`https://www.youtube.com/embed/${videoId}`}
              className="w-full h-64 mt-6 rounded-lg"
              allowFullScreen
            ></iframe>
          )}
        </div>

      </div>
    );
  })}
</div>
  );
};

export default CategoryDescription;