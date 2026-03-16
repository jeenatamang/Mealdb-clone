import React from "react";
import axios from "axios";
import { useState, useEffect } from "react";   
import { useNavigate } from "react-router-dom"; 


const LatestMeals = () => {
    const [Meals, setMeals] = useState([]);
    const [error, setError] = useState(null);
    const [Loading, setLoading]= useState(false);
    const nav= useNavigate();

    const fetchData = async () => {
        try {
            setLoading(true);
            const response = await axios.get("https://www.themealdb.com/api/json/v1/1/categories.php");
            console.log(response);
            setMeals(response.data.categories);}
            catch (error){
            setError(error);
            console.error("Error fetching data:", error);}
            finally {
                setLoading(false);
            }    
        };
        useEffect(() => {
            fetchData();
        }, []);
        if (error){
            return <div>Error: {error.message}</div>;
        }
        if (Loading){
            return <div>Loading...</div>;
        }
        console.log("data", Meals);
        return (
            <div className="grid grid-cols-3 gap-6 p-6">
            {Meals.map((item,index) =>
            <div key={index} className="text-center" onClick={() => nav(`/categories/${item.strCategory}`)}>
                 <img
                src={item.strCategoryThumb}
                alt={item.strCategory}
                className="w-full h-60 object-cover rounded-lg mb-4 cursor-pointer"
                />
                <h1 className="text-l text-orange-500 m-2 text-center cursor-pointer">{item.strCategory}</h1>
               
            </div>
        )
        }
         </div>
        );
    };
export default LatestMeals;
