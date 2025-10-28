import React from "react";
import instaImg from "../assets/images/footer/insta.svg";
import youtubeImg from "../assets/images/footer/youtube.svg";
import twitterImg from "../assets/images/footer/twitter.svg";
import dribbleImg from "../assets/images/footer/dribble.svg";
import addressImg from "../assets/images/footer/address.svg";
import numberImg from "../assets/images/footer/number.svg";
import emailImg from "../assets/images/footer/email.svg";
import logoImg from "../assets/images/logo/logo.svg";

const Footer = () => {
  return (
    <div>
      <div id="footer" className=" my-6 w-[90%] mx-auto  flex flex-col md:flex-row gap-6 md:gap-70 ">
        <div className="w-[90%] max-w-96 space-y-3 p-2">
          <img src={logoImg} alt="" />
          <p className="text-gray-50 font-semibold">
            Cryptocurrency is a type of virtual currency that uses cryptography
            to secure transactions that are digitally recorded on a distributed
            ledger, such as a blockchain.
          </p>
          <div className="flex gap-4">
            <img src={instaImg} alt="" />
            <img src={youtubeImg} alt="" />
            <img src={dribbleImg} alt="" />
            <img src={twitterImg} alt="" />
          </div>
        </div>

        {/* useful links and contact us div */}
        <div className="  gap-20  flex ">
          <div className="w-[90%] max-w-96 ">
            <h1 className="text-2xl font-bold">Useful links</h1>
            <ul className="text-gray-50 p-2 space-y-3">
              <li className="hover:text-blue-500 w-fit"><a href="#home">Home</a></li>
              <li className="hover:text-blue-500 w-fit"><a href="#exchange">Exchange</a></li>
              <li className="hover:text-blue-500 w-fit"><a href="#features">Features</a></li>
              <li className="hover:text-blue-500 w-fit"><a href="#faq">FAQ</a></li>
              <li className="hover:text-blue-500 w-fit"><a href="#contact-us">Contact Us</a></li>
            </ul>
          </div>
          <div className="w-[90%] max-w-96">
            <h1 className="text-2xl font-bold">Contact us</h1>
            <ul className="space-y-4 p-2">
              <li className="flex gap-2">
                <img src={numberImg} alt="" />
                <p>(232) 329-792</p>
              </li>
              <li className="flex gap-2">
                <img src={emailImg} alt="" />
                <p>tim.jennings@example.com</p>
              </li>
              <li className="flex gap-2">
                <img src={addressImg} alt="" />
                <p>Elgin St.Celina, Delaware 10299</p>
              </li>
            </ul>
          </div>
        </div>
      </div>

      <div className="my-6">
        <hr />
        <p className="text-gray-50 font-semibold text-center p-2">@2025 - All Rights Reserved by Nextjs Templates.com &bull; Distributed by ThemeWagon.</p>
      </div>
    </div>
  );
};

export default Footer;
