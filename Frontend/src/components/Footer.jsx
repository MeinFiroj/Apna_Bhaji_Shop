import React from "react";
import { Link } from "react-router-dom";
import { allAssets } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="bg-(--secondary-clr)">
      <div className="flex text-(--text-clr) flex-wrap items-start justify-between gap-5 sm:flex-nowrap py-8 px-5 md:px-(--px-desktop)">
        <div className="">
          <h3 className="font-bold text-xl text-(--primary-clr) uppercase">
            Apna Bhaji Shop
          </h3>
          <p className="max-w-100">
            <span className="font-medium">Location :</span> Near New
            balaji big bajar, Vallabh Nagar, Pimpri, Pune, 411018
          </p>
          <p>
            <span className="font-medium">Email :</span>{" "}
            <a href="mailto:apnabhajishop@gmail.com">apnabhajishop@gmail.com</a>
          </p>
          <p>
            <span className="font-medium">Mobile :</span>{" "}
            <a href="tel:+918767221429">+91 8767221429</a>
          </p>
        </div>
        <div className="flex flex-col items-start">
          <h3 className="font-medium text-lg text-nowrap">Quick Links</h3>
          <Link to="/" className="link">
            Home
          </Link>
          <Link to="/about" className="link">
            About
          </Link>
          <Link to="/contact" className="link">
            Contact
          </Link>
          <Link to="/orders" className="link">
            Orders
          </Link>
        </div>
        <div>
          <h3 className="font-medium text-lg">Socials</h3>
          <div className="flex items-center">
            <a href="https://wa.me/+918767221429" className="inline-block mr-2">
            <img className="w-5" src={allAssets.wpIcon} alt="Whatsapp" />
          </a>
          <a href="https://instagram.com">
            <img className="w-5" src={allAssets.instaIcon} alt="Insta" />
          </a>
          </div>
          <h3 className="font-medium mt-2">Hours of operation</h3>
          <p>Mon - Sun (8 AM to 2 PM)</p>
          <p>Order before 1 PM for same-day delivery</p>
        </div>
      </div>
      <hr className="border-white" />
      <p className="py-5 text-center text-(--primary-clr)">
        &copy; 2026 | Apna Bhaji Shop
      </p>
    </footer>
  );
};

export default Footer;
