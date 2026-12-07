import React from "react";
import HeroSection from "./HeroSection";
import ProductGrid from "./ProductGrid";
import AboutSection from "./AboutSection";
import Footer from "./Footer";

const Section1 = ({ products, onOpenCollection }) => {
  return (
    <>
      <HeroSection
        onExploreClick={() => onOpenCollection("All Products")}
      />
      <ProductGrid
        products={products}
        viewMode="landing"
        onOpenDepartment={onOpenCollection}
      />
      <AboutSection onOpenCollection={onOpenCollection} />
      <Footer />
    </>
  );
};

export default Section1;