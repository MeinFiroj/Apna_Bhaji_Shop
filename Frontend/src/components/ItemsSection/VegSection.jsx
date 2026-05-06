import { useState } from "react";
import ItemTemplate from "./ItemTemplate";
import { Link } from "react-router-dom";

const VegSection = () => {
  const [veggiesList, setVeggiesList] = useState([
    {
      name: "",
      image: "",
      firstPrice: 65,
      discPrice: 20,
      quantity : ''
    },
  ]);

  return (
    <div className="mb-6 pt-5 lg:px-(--px-desktop)">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-medium md:text-2xl text-(--text-clr)">
          The most ordered
        </h3>
        <Link
          className="text-(--primary-clr) underline text-[13px] font-medium md:text-[15px]"
          href=""
        >
          View all
        </Link>
      </div>
      <div
        className="w-full overflow-auto hide-scrollbar flex product-slider-container"
        onMouseEnter={(e) => {
          e.currentTarget.firstElementChild.style.animationPlayState = "paused";
          e.currentTarget.lastElementChild.style.animationPlayState = "paused";
        }}
        onMouseLeave={(e) => {
          e.currentTarget.firstElementChild.style.animationPlayState = "running";
          e.currentTarget.lastElementChild.style.animationPlayState = "running";
        }}
      >
        <div className="flex items-center gap-3 md:gap-5 w-fit product-slider pr-3 md:pr-5">
          <ItemTemplate />
          <ItemTemplate />
          <ItemTemplate />
          <ItemTemplate />
          <ItemTemplate />
          <ItemTemplate />
          <ItemTemplate />
        </div>
        <div
          aria-hidden
          className="flex items-center gap-3 md:gap-5 w-fit product-slider pr-3 md:pr-5"
        >
          <ItemTemplate />
          <ItemTemplate />
          <ItemTemplate />
          <ItemTemplate />
          <ItemTemplate />
          <ItemTemplate />
          <ItemTemplate />
        </div>
      </div>
    </div>
  );
};

export default VegSection;
