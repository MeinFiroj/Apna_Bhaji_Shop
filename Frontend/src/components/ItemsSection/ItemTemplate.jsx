import React from "react";
import { allAssets } from "../../assets/assets";
import { Link } from "react-router-dom";

const ItemTemplate = ({id}) => {
  return (
    <Link to={`/categories/:sub-cat/${id}`} className="w-[clamp(150px,30vw,300px)] rounded-2xl shrink-0 overflow-hidden">
      <div className="bg-(--accent-clr) text-center"><span className="inline-block rotate-90 text-white font-medium text-3xl leading-0 md:leading-5">I</span></div>
      <h2 className="text-center bg-(--accent-clr) pb-1 text-[15px] md:text-[16px] lg:text-[18px] -mt-2">Vegetables</h2>
      <div className="px-0.5 bg-(--accent-clr)">
        <img className="max-h-50 w-full object-cover" src={allAssets.fruitsBasket} alt="" />
      </div>
      <div
        className="flex items-end justify-center gap-1 p-2 md:p-2 bg-(--accent-clr)
        "
      >
        <small className="line-through md:text-sm">{allAssets.rupeeIcon}65</small>
        <big className="font-medium text-lg md:text-xl">{allAssets.rupeeIcon}24</big>
        <small className="md:text-sm mb-1">(250gms)</small>
      </div>
    </Link>
  );
};

export default ItemTemplate;
