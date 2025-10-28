import React from "react";

const FeatureCard = ({ img, featureTitle, featureDescription }) => {
  return (
    
      <div className="h-60  w-[90%] max-w-[450px] bg-black/40 rounded-md">
        <div className="h-20 w-20 ml-5 mt-6 rounded-full bg-linear-to-r from-pink-500 to-purple-600 border">
          <img src={img} className="w-14 p-2  mt-3 ml-3  " alt="" />
        </div>

        <div className="px-2 pb-4">
          <h2 className="text-2xl font-bold">{featureTitle}</h2>
          <p className="text-md text-gray-300">{featureDescription}</p>
        </div>
      </div>
   
  );
};

export default FeatureCard;
