import React from "react";
import Button from "../sharedComponents/Button";

const ConnectWallet = () => {
  return (
    <div  className="w-[80%] max-w-[700px] mx-auto my-6 text-center space-y-6">
      <h1 className="text-5xl font-bold">A Simple, Secure Way to Buy and Sell Cryptocurrency</h1>
      <p className="text-md text-gray-50 font-semibold">
        Buy, sell, and manage digital assets with confidence on a platform built
        for speed, security, and simplicity — whether you're a beginner or a
        seasoned trader.
      </p>
      <Button btnClass={"w-60 h-16"} btnText={"Connect Wallet"}></Button>
    </div>
  );
};

export default ConnectWallet;
