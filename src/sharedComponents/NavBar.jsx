import React, { useState } from "react";


import siteLogo from "../assets/images/logo/logo.svg";
import Button from "./Button";

const NavBar = () => {
  const [opensidebar, setOpenSidebar] = useState(false);

  return (
    <div className="relative  ">
      {/* it will show before enter md size */}

      <div className="flex   md:hidden px-2 flex-row-reverse justify-between bg-linear-to-r from-purple-500 via-purple-600 to-purple-400">
        <div>
          <img src={siteLogo} alt="" className="h-16" />
        </div>
        <button
          onClick={() => setOpenSidebar(!opensidebar)}
          className="text-4xl font-bold text-black mx-1"
        >
          ☰
        </button>
      </div>

      {/* navbar , in mid screen it become static but in mobile here will apply  absolute position*/}
      <nav
        className={`md:static  absolute  top-0 ${
          opensidebar ? "-left-70" : "left-0"
        } flex flex-col md:flex-row md:justify-evenly md:items-center bg-linear-to-r from-purple-500 via-purple-600 to-purple-400 p-2 w-60 md:w-full min-h-screen md:min-h-20`}
      >
        <div className="flex ">
          <button
            onClick={() => setOpenSidebar(!opensidebar)}
            className="text-4xl font-bold text-black mx-1 md:hidden"
          >
            X
          </button>
          <div>
            <img src={siteLogo} alt="" className="h-16" />
          </div>
        </div>

        {/* navigation links */}
        <ul className=" flex flex-col md:flex-row gap-4 flex-wrap  p-3 ">
          <li>
            <a href="#home" className="hover:text-black">
              Home
            </a>
          </li>
          <li>
            <a href="#exchange" className="hover:text-black">
              Exchange
            </a>
          </li>
          <li>
            <a href="#features" className="hover:text-black">
              Features
            </a>
          </li>
          <li>
            <a href="#faq" className="hover:text-black">
              FAQ
            </a>
          </li>
          <li>
            <a href="#contact-us" className="hover:text-black">
              Contact Us
            </a>
          </li>
          <li>
            <a href="#footer" className="hover:text-black">
              Footer
            </a>
          </li>
        </ul>

        {/* signIn -signOut button */}
        <div className="flex md:flex-row flex-col gap-2 mt-2  ">
         
          <Button
            btnClass={"  border bg-none  md:bg-linear-to-r  md:border-none md:w-36 w-full hover:text-black"}
            btnText={"Sign Up"}
          ></Button>

          <Button btnClass={" md:w-36 w-full hover:text-black"} btnText={"Sign In"}></Button>
        </div>
      </nav>
    </div>
  );
};

export default NavBar;
