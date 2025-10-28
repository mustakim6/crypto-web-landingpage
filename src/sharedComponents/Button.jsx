import React from "react";

const Button = ({ btnText, btnClass }) => {
console.log(btnText);
  return (
    <div>
      <button
        className={` rounded-md
            w-36
            h-10
          bg-linear-to-r 
          to-sky-600 
          from-purple-600 
          hover:bg-linear-to-l 
          text-white
          text-lg
          font-semibold
         ${btnClass}
          
          `}
      >
        {btnText}
      </button>
    </div>
  );
};

export default Button;
