import React from "react";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import axios from "axios";

const CountryMeals = () => {
  const { area } = useParams();
  const [meals, setMeals] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  const fetchMeals = async () => {
    try {
      setLoading(true);
      const res = await axios.get(
        `https://www.themealdb.com/api/json/v1/1/filter.php?a=${area}`
      );
      setMeals(res.data.meals || []);
    } catch (error) {
      setError(error);
      console.error("Error fetching meals:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMeals();
  }, [area]);

  if (error) {
    return <div>Error: {error.message}</div>;
  }

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-6">{area} Meals</h1>

      <div className="grid grid-cols-3 gap-6">
        {meals.map((meal) => 
          <div key={meal.idMeal} className=" text-black p-4 rounded-lg">
            <img
              src={meal.strMealThumb}
              alt={meal.strMeal}
              className="w-full h-52 object-cover rounded-lg"
            />
            <h2 className="mt-3 text-black font-semibold">{meal.strMeal}</h2>
          </div>
        )}
      </div>     
    </div>
  );
};

export default CountryMeals;