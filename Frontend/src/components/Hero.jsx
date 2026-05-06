import { Link } from "react-router-dom";
import { allAssets } from "../assets/assets";


const Hero = () => {
  return (
    <section className="h-80 md:h-100 p-3 md:py-4">
      <div className="h-full bg-(--secondary-clr) rounded-lg">
        <div className="h-full w-full rounded-lg overflow-hidden relative">
          <img
            className="h-full w-full object-cover object-[50%_10%]"
            src={allAssets.heroImg}
            loading="lazy"
            alt="Hero Background Image"
          />
          <div className=" bg-black/20 backdrop-blur w-full h-full flex flex-col items-center justify-center gap-2 absolute top-0 left-0 p-3 md:p-10 text-(--light-clr) text-center">
            <h2 className="text-[clamp(20px,10vw,50px)] leading-[clamp(20px,10vw,50px)] font-medium">
              Fresh Vegetables & Fruits Delivered to Your Door
            </h2>
            <p className="leading-5 sm:text-[17px] md:text-[18px] lg:text-[20px] lg:leading-7 font-light">
                Quality produce sourced fresh daily from market. <br className="hidden sm:block" /> Order now and get farm-fresh vegetables and fruits at your doorstep.
            </p>
            <Link to='/categories/veggies' className="bg-(--primary-clr) hover:bg-(--secondary-clr) transition px-7 py-2 box-shadow rounded cursor-pointer mt-2">
                Shop Now
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
