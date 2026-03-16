import react from "react";
import { NavLink } from "react-router-dom";
const Header = () => {
  return (
    <div className="flex items-center justify-between bg-stone-900 px-16 py-4">
      <img
        src="../src/assets/logo.svg"
        alt="TheMealDBLogo"
        title="TheMealDBlogo"
        className="w-76"
      ></img>
        <ul className=" flex gap-x-5 justify-center mt-2">
          <li>
            <NavLink
              to="/home"
              className="text-white border-none bg-red-700 px-3 py-2  rounded-l"
            >
              Home
            </NavLink>
          </li>
          <li>
            <a
              href="https://www.themealdb.com/api.php"
              className="text-white w-16 px-3 py-2 rounded-r hover:bg-red-700 "
            >
              API
            </a>
          </li>
          <li>
            <input
              type="text"
              placeholder="Search"
              className="text-gray-500 border-none bg-white px-3 py-2 rounded w-28"
            />
          </li>
        </ul>
      </div>

  );
};
export default Header;
