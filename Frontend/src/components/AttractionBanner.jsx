import React from "react";

const AttractionBanner = () => {
  return (
    <section className="mb-10 ">
      <div className="bg-(--light-clr) px-(--px-mobile) md:px-(--px-desktop) text-(--text-clr)">
        <h3 className="text-2xl sm:text-3xl md:text-4xl font-bold text-(--primary-clr)">
          Fresh Market Produce, Daily Delivered
        </h3>
        <ul className="mt-3">
          <li className="mt-2 md:text-lg">
            <b className="text-lg md:text-xl">Free Delivery </b> <br className="md:hidden" />
            Free delivery within 5 km radius. Outside area? Minimal charges
            apply.
          </li>
          <li className="mt-2 md:text-lg">
            <b className="text-lg md:text-xl">Same Day Delivery Available</b> <br className="md:hidden" /> Order before 1 PM, get
            delivered same day. Orders after 1 PM deliver next morning.
          </li>
          <li className="mt-2 md:text-lg">
            <b className="text-lg md:text-xl">Quality Guarantee </b> <br className="md:hidden" /> Not satisfied with quality? Complaint
            before 10 PM same day for full refund.
          </li>
        </ul>
      </div>
    </section>
  );
};

export default AttractionBanner;
