import React from "react";
import axios from "axios";
import { useState, useEffect } from "react";   
import { useNavigate } from "react-router-dom";

const RandomMeals = () => {
    const [meals, setMeals] = useState([]);
    const [error, setError] = useState(null);
    const [loading, setLoading]= useState(false);
    const nav= useNavigate();
    const fetchData = async () => {
        try {
            setLoading(true);
            const response = await axios.get("https://www.themealdb.com/api/json/v1/1/random.php");
            console.log(response);
            setMeals(response.data.meals);}
            catch(error){
                setError(error);
                console.error("Error fetching data:error");}
                finally {
                    setLoading(false);
                }
    };
    useEffect(() => {
        fetchData();
    }, []);
    if(error){
        return <div>error: {error.message}</div>;
    }
    if(loading){
        return <div>Loading...</div>
    }
    console.log("data", meals);
    return( 
        <div className="my-2 space-y-4 align-middle justify-center gap-6">
            {meals.map((item,index) =>
            <div key={index} className="text-center" onClick={() => nav(`/categories/${item.strCategory}`)}>
                <img 
                src={item.strMealThumb}
                alt={item.strMeal}
                className="w-full h-60 object-cover rounded-lg mb-4 cursor-pointer"
                />
                <h1 className="text-l text-orange-500  m-2 text-center cursor-pointer">{item.strCategory}</h1>

            </div>
            )}
        </div>
    );

};
export default RandomMeals;