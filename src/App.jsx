import { useState } from "react";
import Header from './Component/Header.jsx';
import { Routes,Route } from 'react-router-dom';
import Home from './pages/Home.jsx';
import API from './pages/API.jsx';
import Mainlayout from './Component/Mainlayout.jsx';
import reactLogo from "./assets/react.svg";
import viteLogo from "/vite.svg";
import CountryMeals from "./pages/CountryMeals";
import Categories from "./pages/Categories.jsx";
import CategoryDescription from "./pages/CategoryDescription.jsx";



function App() {
  const [count, setCount] = useState(0);

  return (
    <div className="">
      <Routes>
        <Route path="/" element={<Mainlayout />}>
        <Route index element={<Home />}  />
        <Route path="/api" element={<API />} />
        <Route path="/categories/:name" element={<Categories />} />
        <Route path="/country/:area" element={<CountryMeals />} />
        <Route path="/category-description/:id" element={<CategoryDescription />} />
        </Route>
      </Routes>
    </div>
  );
}

export default App;
