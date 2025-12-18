import React from "react";
import { assets } from "../assets/assests";
import PolicyCard from "./PolicyCard";

const OurPolicy = () => {
  return (
    <div className="flex flex-col sm:flex-row justify-around gap-12 sm:gap-2 text-center py-20 text-xs sm:text-sm md:text-base text-gray-700">
      <PolicyCard icon={assets.exchange_icon} text1={"Easy Exchange Policy"} text2={"We offer hassle free exhange policy"}/>
      <PolicyCard icon={assets.return_icon} text1={"7 Days Return Policy"} text2={"We provide 7 days free return policy"}/>
      <PolicyCard icon={assets.support_icon} text1={"Best Customer Support"} text2={"We provide 24/7 customer support"}/>
    </div>
  );
};

export default OurPolicy;
