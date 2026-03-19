import react from "react";
import axios from "axios";
import {useState, useEffect} from "react";
import LatestMeals from "./LatestMeals.jsx";
import RandomMeals from "./RandomMeals.jsx";
import Ingredients from "./Ingredients.jsx";
import Country from "./Country.jsx";
import Name from "./Name.jsx";
  
const Home = () => {
  return (
    <main className=" bg-stone-900 text-white flex flex-col items-center justify-center">
      <div className=" flex items-center justify-center gap-x-10">
        <div>
          <img
            src="src/assets/meal-icon.png"
            alt="meal picture"
            className="w-50 h-50 cursor-pointer"
          />
        </div>
        <div className="text-white text-center p-1 my-8">
          <h1 className="text-4xl font-semibold mb-3">Welcome to TheMealDB</h1>
          <p>
            Welcome to TheMealDB: An open, crowd-sourced database of recipes
            from around the world.
          </p>
          <p>
            We offer a <span className="text-orange-500 cursor-pointer hover:text-yellow-400">free recipe API</span> for anyone wanting to use it, with
            additional premiun features if <br></br> required.
          </p>
          <div className="flex gap-x-0.5 justify-center mt-3">
            <button className="bg-green-500 m-2 rounded-sm text-white px-4 py-2">
              Free API
            </button>
            <button className="bg-yellow-500 m-2 rounded-sm text-white px-4 py-2">
              Go premium
            </button>
          </div>
          <div className="text-center mt-3">
            <p>
              Click above to upgrade the free Recipe API to premium for <span className="text-orange-500 hover:text-yellow-400 cursor-pointer">$10
              lifetime one-off</span> <br></br>
              293 premium supporters.
            </p>
          </div>
        </div>
        <div>
          <img
            src="src/assets/meal-icon.png"
            alt="meal picture"
            className="w-48 h-48"
          />
        </div>
      </div>
      <div>
        <img src="src/assets/separator.jpg" className="w-280"></img>
      </div>
      <div className="text-center mt-8 mb-4">
        <input type="text" placeholder="Search for a Meal..." className="text-gray-800 border-none bg-white px-3 py-1.5 rounded w-60" />
        <div className="flex items-center justify-center gap-x-3 mt-5">
          <img src="src\assets\meal-icon6.png"></img>
          <h1><span className="font-bold">Total meals:</span> 598</h1>
          <img src="src/assets/meal-icon4.png"></img>
          <h2><span className="font-bold">Total Ingredients:</span> 877</h2>
          <img src="src/assets/image2.png"></img>
          <h3><span className="font-bold">Images:</span> 598</h3>
        </div>
      </div>
      <div>
        <img src="src/assets/separator.jpg" className="w-280"></img>
      </div>
      <div>
        <h1 className="text-2xl font-semibold mt-2 mb-4">Latest meals</h1>
      </div>
      <LatestMeals />
      <div>
        <img src="src/assets/separator.jpg" className="w-280"></img>
      </div>
      <div>
        <h1 className="text-2xl font-semibold mt-2 mb-4">Random meals</h1>
      </div>
      <div>
        <RandomMeals />
      </div>
      <div>
        <img src="src/assets/separator.jpg" className="w-280"></img>
      </div>
      <div>
        <h1 className="text-2xl font-semibold mt-2 mb-4">Popular Ingredients</h1>
      </div>
      <div>  
        <Ingredients />
      </div>
      
      <div>
        <img src="src/assets/separator.jpg" className="w-280"></img>
      </div>
      <div className="mb-4 mt-2 text-center">
      <div>
        <h1 className="text-xl font-semibold mt-2">Browse Country</h1>
      </div>
        <Country />
      <div>
        <h1 className="text-xl font-semibold mt-2">Browse by Name</h1>
      </div>
        <Name />
      </div>
    </main>
  );
};
export default Home;
