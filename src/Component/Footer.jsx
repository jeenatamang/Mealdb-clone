import react from "react";
import { IoLogoFacebook } from "react-icons/io";
import { FaDiscord } from "react-icons/fa";
import { FaTwitter } from "react-icons/fa";
import { NavLink } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-black text-white ">
      <div className="flex items-start justify-between gap-x-10 py-8 px-16 text-m ">
        <div>
          <p>© 2026 TheMealDB</p>
          <p>Proudly built in the UK UK Flag Icon🇬🇧</p>
        </div>
        <div>
            <div>
          <ul className="flex gap-x-3 justify-center">
            <li>Socials:</li>
            <li>
              <NavLink
                to="https://www.facebook.com/Themealdb"
              >
                <IoLogoFacebook className="fill-blue-500 hover:bg-blue-700" />
              </NavLink>
            </li>
            <li>
              <NavLink
                to="https://www.twitter.com/Themealdb"
              >
                <FaTwitter className="fill-sky-400 hover:bg-sky-500"/>
              </NavLink>
            </li>
            <li>
              <NavLink
                to="https://www.discord.com/Themealdb">
                <FaDiscord className="fill-[#738ADB]" />
              </NavLink>
            </li>
          </ul>
        </div>
        <div>
            <ul className="flex gap-x-3 mt-4">
                <li><a href="https://www.thecocktaildb.com/"><img src="src\assets\pic1.png"/></a></li>
                <li><a href="https://www.theaudiodb.com/"><img src="src\assets\pic2.png"/></a></li>
                <li><a href="https://www.thesportsdb.com/"><img src="src\assets\pic3.png"/></a></li>
            </ul>
        </div>
        </div>
        <div>
          <ul className="flex gap-x-2">
            <li>Terms</li>
            <li>Privacy</li>
            <li>Contact</li>
            <li>Refunds</li>
          </ul>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
