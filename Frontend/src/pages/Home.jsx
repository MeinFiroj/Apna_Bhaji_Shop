import React from "react";
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import Categories from "../components/Categories";
import ItemsListContainer from "../components/ItemsListContainer";
import AttractionBanner from "../components/AttractionBanner";
import Footer from "../components/Footer";

const Home = () => {
  return (
    <main className="">
      {/* hero banner */}
      <Hero/>

      {/* Categories */}
      <Categories/>

      {/* Items list */}
      <ItemsListContainer/>

      {/* Attraction banner */}
      <AttractionBanner/>

      {/* <Footer/> */}
    </main>
  );
};

export default Home;
