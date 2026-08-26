import React from "react";
import avatarImg from "../../assets/pic3.png";
import TextChange from "../TextChange";

const Home = () => {

  const scrollToFooter = () => {
    document.getElementById('Footer').scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="text-white flex flex-col md:flex-row w-full justify-between items-center gap-10 p-6 md:p-20 min-h-[90vh] bg-[#0f172a]">

      {/* Text Content - Mobile pe ye upar aayega */}
      <div className="md:w-1/2 text-center md:text-left">
        <h1 className="text-3xl sm:text-4xl md:text-6xl font-bold leading-tight tracking-tight whitespace-nowrap md:whitespace-normal">
          <TextChange />
        </h1>
        <p className="text-base sm:text-lg md:text-2xl tracking-tight mt-3 text-gray-300">
          I build websites for the web
        </p>
        <button
          onClick={scrollToFooter}
          className="mt-6 text-white py-2 px-5 text-sm md:text-lg md:py-3 md:px-6 hover:opacity-85 duration-300 hover:scale-105 font-semibold rounded-3xl bg-[#465697] shadow-lg shadow-[#465697]/30"
        >
          Contact Me
        </button>
      </div>

      {/* Image Content - Mobile pe ye neeche aayega */}
      <div className="md:w-1/2 flex justify-center items-center">
        <div className="rounded-full bg-[#171d32] p-4  md:p-8">
          <img
            className="w-60 h-60 sm:w-72 sm:h-72 md:w-[380px] md:h-[380px] object-contain rounded-full"
            src={avatarImg}
            alt="Rehmatullah - Web Developer"
          />
        </div>
      </div>

    </section>
  );
};

export default Home;