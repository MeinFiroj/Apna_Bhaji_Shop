import React from "react";
import ItemTemplate from "./ItemsSection/ItemTemplate";
import VegSection from "./ItemsSection/VegSection";
import FruitsSection from "./ItemsSection/FruitsSection";
import NonVeg from "./ItemsSection/NonVegSection";
import GrocerySection from "./ItemsSection/GrocerySection";

const ItemsListContainer = () => {
  return (
    <section className="p-4 ">
      {/* Vegetables */}
      <VegSection/>

      {/* Fruits */}
      {/* <FruitsSection/> */}

      {/* Non-Veg */}
      {/* <NonVeg/> */}

      {/* Groceries */}
      {/* <GrocerySection/> */}
    </section>
  );
};

export default ItemsListContainer;
