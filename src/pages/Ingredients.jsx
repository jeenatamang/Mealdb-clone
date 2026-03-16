import React from "react";
import axios from "axios";
import { useState, useEffect} from "react";
import {useNavigate} from "react-router-dom";

const Ingredients = () => {
    const [Text, setText] = useState([]);
    const [error, setError]= useState(null);
    const [Loading, setLoading]= useState(false);
    const nav= useNavigate();
    const fetchData= async () => {
        try {
            setLoading(true);
            const res= await axios.get("https://www.themealdb.com/api/json/v1/1/list.php?i=list");
            console.log(res);
            setText(res.data.meals);}
            catch(error){
                setError(error)
                    console.error("Error fetching data:error");}
                    finally {
                        setLoading(false);
                    }
    };
    useEffect (() => {
        fetchData();
    }, []);
    if(error){
        return <div>error: {error.message}</div>;
    }
    if(Loading){
        return <div>Loading...</div>
    }
    console.log("data", Text);
    return(
        <div className="flex flex-wrap gap-6 p-6 justify-center">
            {Text.slice(0,15).map((item,index) =>
            <div key={index} className="text-center" onClick={() => nav(`/categories/${item.strCategory}`)}>
                <img 
                src={item.strThumb}
                alt={item.strIngredient}
                className="w-full h-60 object-cover rounded-lg mb-4 cursor-pointer"
                />
                <h1 className="text-l text-orange-500 m-2 text-center cursor-pointer">{item.strIngredient}</h1>
            </div>
            )}
        </div>
    );
}
export default Ingredients;
