import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import showcaseImg from "../../img/showcase.png";

export default function Showcase() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  return (
    <section className="w-full bg-white py-16 px-4 md:px-20 flex flex-col md:flex-row items-center justify-between gap-10" data-aos="fade-up">
      <div className="max-w-lg" data-aos="fade-right">
        <p className="text-sm text-gray-400 tracking-wider mb-2">WELCOME TO GREENSHOP</p>
        <h1 className="text-4xl md:text-6xl font-bold leading-tight mb-4">
          LET'S MAKE A BETTER <span className="text-green-600">PLANET</span>
        </h1>
        <p className="text-gray-500 mb-6 text-sm md:text-base">
          We are an online plant shop offering a wide range of cheap and trendy plants. Use our plants to create an
          unique Urban Jungle. Order your favorite plants!
        </p>
        <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-md text-sm md:text-base transition">
          SHOP NOW
        </button>
      </div>

      <div className="flex items-end justify-center" data-aos="fade-left">
        <img src={showcaseImg} alt="Showcase plant" c />
      </div>
    </section>
  );
}
