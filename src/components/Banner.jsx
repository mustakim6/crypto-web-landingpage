import React from "react";
import Button from "../sharedComponents/Button";

import bannerimg from "../assets/images/banner/banner.png";
import playbtn from "../assets/images/banner/playbutton.svg";
import Companies from './Companies';

const Banner = () => {
  return (
    <div id="home" className="bg-purple-900/80">
      <div className="flex flex-col md:flex-row p-4 w-10/12 mx-auto ">
        {/* banner text */}

        <div className=" space-y-4 text-center md:text-start w-50% ">

          <h1 className="text-3xl md:text-6xl  w-fit  font-bold  ">
            Buy, Sell & Accept Cryptocurrency with Ease
          </h1>
          <p className="text-lg w-fit ">
            A fast, secure, and user-friendly platform to trade Bitcoin,
            Ethereum, and other digital assets. Join millions embracing the
            future of finance.
          </p>

          {/* code for btn and video icon */}
          <div className=" flex items-center justify-center md:justify-start gap-4">
            <Button btnClass={" md:w-60  h-16"} btnText={"Get Started"}></Button>

            <span>
              <img src={playbtn} alt="" className="" />
            </span>
            <p className="text-lg">How It Works</p>
          </div>

        </div>

        {/* banner image */}

        <div className=" w-50%">
          <img src={bannerimg} alt="" />
        </div>
      </div>

      
      {/*div for list of Companies */}
     <div>
       <h1 className="text-3xl md:text-4xl font-semibold text-center my-2">Here is our Companies </h1>
      <Companies></Companies>
     </div>

    </div>
  );
};

export default Banner;
