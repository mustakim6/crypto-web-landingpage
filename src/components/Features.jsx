import React from "react";
import FeatureCard from "./FeatureCard";
import feature1 from "../assets/images/features/featureOne.svg";
import feature2 from "../assets/images/features/featureTwo.svg";
import feature3 from "../assets/images/features/featureThree.svg";

const Features = () => {
  return (
    <div> 
     {/* feature section-text */}
        <div id="features" className="text-center min-w-100% md:max-w-[650px] mx-auto space-y-3">
        <h3 className="text-xl font-bold text-fuchsia-500">
        FEATURES
      </h3>
      <h1 className="text-3xl md:text-4xl font-bold ">The Most Trusted Platform for Digital Currency</h1>
      <p className="text-md text-gray-100">
        Discover powerful tools designed to help you securely buy, sell, and
        manage your crypto assets — trusted by traders, investors, and
        businesses worldwide.
      </p>
      </div>

{/* feature card */}

<div className=" flex flex-col items-center md:flex-row md:justify-center gap-2 my-10 p-3">


        <FeatureCard
        img={feature1}
        featureTitle={"Secure Storage"}
        featureDescription={"Your crypto is protected with advanced encryption and offline cold wallets, ensuring top-tier security and privacy."}
        ></FeatureCard>

        <FeatureCard
        img={feature2}
        featureTitle={"Free to Use"}
        featureDescription={"Enjoy powerful portfolio tracking, live analytics, and account management tools — all without any hidden fees."}
        ></FeatureCard>

        <FeatureCard
        img={feature3}
        featureTitle={"Real-Time Price Data"}
        featureDescription={"Get live crypto prices, market updates, and real-time data from top global exchanges — all in one place, 24/7."}
        ></FeatureCard>
</div>

      </div>
   
  );
};

export default Features;
