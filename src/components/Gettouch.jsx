import React from "react";

const Gettouch = () => {
  return (
    <div id="contact-us">
      <h1 className="text-3xl md:text-5xl font-bold ml-20 mt-4">
        Get In Touch
      </h1>
      <div  className=" my-6 bg-black/30  w-[90%] md:max-w-11/12 mx-auto rounded-md">
        <div className="flex flex-col md:flex-row justify-center gap-2 ">
          <div className="w-full  md:max-w-[45%]">
            {/* first name div */}
            <div className="p-2 w-full ">
              <label htmlFor="">First Name</label>
              <br />
              <input
                type="text"
                className="border my-2 h-12 px-2 rounded-xl w-full "
                name=""
                id=""
                placeholder="Enter first name"
              />
            </div>
{/* last name div */}
            <div className="p-2 w-full ">
              <label htmlFor="">Last Name</label>
              <br />
              <input
                type="text"
                className="border my-2 h-12 px-2 rounded-xl w-full "
                name=""
                id=""
                placeholder="Enter last name"
              />
            </div>
          </div>
          {/* email div */}
          <div className="w-full md:max-w-[45%]">
            <div className="p-2 w-full ">
              <label htmlFor="">Email Address</label>
              <br />
              <input
                type="text"
                className="border my-2 h-12 px-2 rounded-xl w-full "
                name=""
                id=""
                placeholder="Enter email"
              />
            </div>

            <div className="p-2 w-full ">
              <label htmlFor="">Phone Number</label>
              <br />
              <input
                type="number"
                className="border my-2 h-12 px-2 rounded-xl w-full "
                name=""
                placeholder="+1723-445563"
                id=""
                
              />
            </div>
          </div>
        </div>

        <div className="p-2 w-full md:ml-16  md:max-w-[91%]">
          <label htmlFor="">Message</label>
          <br />
          <textarea
            type="text"
            className="border my-2 pt-3  h-12 px-2 rounded-xl w-full "
            name=""
            id=""
            placeholder="put your message for us"
          />
        </div>

        <button
          className="h-15 my-2 w-36 md:ml-16 hover:scale-105 hover:transition-all duration-200 hover:text-amber-800 rounded-4xl px-3 bg-white/80 text-2xl text-black font-bold"
          type="submit"
        >
          Submit
        </button>
      </div>
    </div>
  );
};

export default Gettouch;
