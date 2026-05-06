import { Link } from "react-router-dom";
import { allAssets } from "../assets/assets";
import { useState } from "react";

const Navbar = () => {
  const [isMenuActive, setIsMenuActive] = useState(false)

  return (
    <header className="flex items-center justify-between sm:gap-5 sticky top-0 z-10 shadow-lg shadow-black/20 px-(--px-mobile) sm:px-(--px-desktop) py-3 bg-(--secondary-clr)">
      <a href="/home">
        <h2 className="font-bold sm:font-black text-xl sm:text-2xl text-(--primary-clr)">
          ABS
        </h2>
      </a>
      <nav className={`flex sm:ml-auto gap-5 mobile-menu text-(--text-clr) ${isMenuActive ? "right-3!" : ""}`}>
        <Link onClick={()=> setIsMenuActive(false)} to="/" className=" link">
          Home
        </Link>
        <Link onClick={()=> setIsMenuActive(false)}
          to="/about"
          className=" link"
        >
          About
        </Link>
        <Link onClick={()=> setIsMenuActive(false)}
          to="/contact"
          className=" link"
        >
          Contact
        </Link>
      </nav>
      <Link to='https://wa.me/+918767221429' className="bg-(--primary-clr) hover:bg-(--accent-clr) hover:text-(--text-clr) transition text-(--light-clr) px-3 sm:px-5 py-1 text-sm sm:text-[16px] rounded-full font-medium cursor-pointer ml-auto sm:ml-0">
        Chat
      </Link>
      <button className="sm:hidden ml-2" onClick={()=> {setIsMenuActive(!isMenuActive)}}>
        <img className="w-7" src={allAssets.menuBar} alt="" />
      </button>
    </header>
  );
};

export default Navbar;
