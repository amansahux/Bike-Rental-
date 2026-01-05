import React from "react";

import HeroSection from "../home/HeroSection";
import Section2 from "../home/Section2";
import VeichelsCollection from "../home/VeichelsCollection";
import Testimonials from "../home/Testimonials";
import RentalCategory from "../home/RentalCatagory";
import StepsSection from "../home/StepsSection";
import CareSection from "../home/CareSection";

const Main = () => {
  return (
    <main>
      <HeroSection />
      <Section2 />
      <VeichelsCollection />
      <Testimonials />
      {/* <RentalCategory /> */}
      <StepsSection />
      <CareSection />
    </main>
  );
};

export default Main;
