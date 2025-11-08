import React from 'react';
import { assets } from '../../assets/assets';

const Hero = () => {
  return (
  <div className="relative flex flex-col items-center justify-center w-full pt-20 pb-12 px-7 space-y-7 text-center bg-gradient-to-b from-cyan-100/70">
      {/* Decorative ascending semi-circle blue shade between navbar and search box */}
      <div className="hero-semicircle" aria-hidden="true" />
      <div className="relative z-10 w-full">

  <h1 className="-mt-1 text-[52px] leading-[62px] relative font-bold text-gray-800 max-w-4xl mx-auto mb-4">

        Empower your future with courses designed to <span className="text-blue-600"> fit your choice.</span>
        <img
          src={assets.sketch}
          alt="sketch"
          className="block absolute -bottom-7 right-0"
        /></h1>
      

      <p className="block text-gray-500 max-w-2xl mx-auto">
        We bring together world-class instructors, interactive content, and a supportive community to help you achieve your personal and professional goals.
      </p>

      <p className="md:hidden text-gray-500 max-w-sm mx-auto">
        We bring together world-class instructors to help you achieve your professional goals.
      </p>
      </div>
    </div>
  );
};

export default Hero;
