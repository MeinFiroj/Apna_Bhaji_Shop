import { allAssets } from "../assets/assets";

const About = () => {
  return (
    <main className="bg-(--secondary-clr) mb-px relative">
      <img
        className="absolute z-0 h-full w-full object-cover"
        src={allAssets.aboutBg}
        alt=""
      />
      <div className="p-(--px-mobile) md:px-30 md:py-10 relative bg-white/50 backdrop-blur-lg ">
        <img
          className="h-8 mb-2 w-full object-cover"
          src={allAssets.aboutBg}
          alt=""
        />
        <div>
          <h1 className="text-lg uppercase">About Us</h1>
          <p className="text-2xl font-light leading-7 max-w-200 ">
            We are Apna Bhaji Shop, your trusted source for fresh vegetables,
            fruits, and groceries delivered right to your doorstep.
          </p>
        </div>
        <div className="py-5 text-end">
          <h2 className="text-lg uppercase">Our Mission</h2>
          <p className="text-2xl font-light leading-7 max-w-200 ml-auto">
            To provide the freshest produce from local markets at affordable
            prices, making healthy eating convenient for everyone.
          </p>
        </div>
        <div className="py-5">
          <h2 className="text-lg uppercase">Why Choose Us?</h2>
          <ul className="text-xl md:text-2xl font-light leading-7 max-w-200 list-(--my-marker) pl-4">
            <li>Fresh produce sourced daily from trusted market vendors</li>
            <li>Same-day delivery available (order before 1 PM)</li>
            <li>Quality guaranteed or money back within 10 PM</li>
            <li>Free delivery within 5 km radius</li>
            <li>Transparent pricing, no hidden charges</li>
          </ul>
        </div>
        <div className="py-5 text-end">
          <h2 className="text-lg uppercase">Our Story</h2>
          <p className="text-2xl font-light leading-7 max-w-200 ml-auto">
            Started with a simple idea: bring market-fresh produce to your home
            without the hassle of visiting the market yourself. Today, we serve
            hundreds of happy customers.
          </p>
        </div>
        <div className="py-5">
          <h2 className="text-lg uppercase">Quality Promise</h2>
          <p className="text-2xl font-light leading-7 max-w-200 ">
            Every product is hand-picked for freshness and quality. Not
            satisfied? Full refund same day before 10 PM.
          </p>
        </div>
        <img
          className="h-8 mb-2 w-full object-cover"
          src={allAssets.aboutBg}
          alt=""
        />
      </div>
    </main>
  );
};

export default About;
