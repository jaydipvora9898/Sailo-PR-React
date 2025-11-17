import React from "react";
import heroImg from "../../../assets/img/hero-img.jpg";
const Hero = () => {
  return (
    <>
      <section
        className="bg-cover bg-center h-[800px] relative flex items-center justify-center"
        style={{ backgroundImage: `url(${heroImg})` }}
      >
        <div className="text-center z-[5]">
          <h5 className="text-[23px] font-semibold text-orange-500">
            Welcome to Sailo
          </h5>
          <h5 className="text-[70px] font-bold text-white max-w-[798px] leading-[1.2] mx-auto">
            We will provide the best <span className="text-orange-500">Industrial</span> service
          </h5>
          <p className="text-[21px] text-white max-w-[721px] leading-[1.6] mx-auto px-10 mt-5 mb-15">
            Dapibus aliquet lacus sem egestas netus vestibulum sit turpis scelerisque pharetra pelque diam pharetra curabitur.
          </p>
          <a
            href="#"
            className="bg-orange-500 text-white font-semibold px-9 py-4 mt-11 inline-block text-[21px] rounded-none hover:bg-orange-600 transition-all duration-300"
          >
            Discover More
          </a>
        </div>
        <div className="bg-[#01001b] opacity-60 h-[800px] absolute top-0 left-0 w-full"></div>
      </section>
    </>
  );
};

export default Hero;
