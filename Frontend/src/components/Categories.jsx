import React, { useState } from "react";
import { allAssets } from "../assets/assets";
import { Link } from "react-router-dom";

const Categories = () => {
  const [categories, setCategories] = useState([
    { title: "veggies", image: allAssets.veggiesBasket },
    { title: "fruits", image: allAssets.fruitsBasket },
    { title: "groceries", image: allAssets.groceryBasket },
    { title: "non-veg", image: allAssets.nonVegBasket },
  ]);
  return (
    <section className="p-4 md:px-(--px-desktop) grid gap-4 grid-cols-2 sm:grid-cols-2 md:grid-cols-4 ">
      {categories.map((ctgry, index) => {
        return (
          <Link to={`/categories/${ctgry.title}`} key={index} className={`shrink-0 text-center bg-(--accent-clr) rounded-2xl`}>
            <h3 className="font-medium text-sm sm:text-[16px] lg:text-lg py-1.5 text-(--primary-clr)">Apna Bhaji Shop</h3>
            <div
              className={`cursor-pointer overflow-hidden py-px px-3 bg-white`}
            >
              <img src={ctgry.image} alt="" />
            </div>
              <h3 className="py-2 font-medium text-sm sm:text-[16px] lg:text-lg tracking-widest text-(--text-clr) capitalize">{ctgry.title}</h3>
          </Link>
        );
      })}
    </section>
  );
};

export default Categories;
