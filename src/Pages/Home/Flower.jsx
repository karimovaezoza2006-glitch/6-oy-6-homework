import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";
import flower1 from "../../img/flower1.png";
import flower2 from "../../img/flower2.png";

export default function FlowerSection() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const cards = [
    {
      title: "SUMMER CACTUS & SUCCULENTS",
      text: "We are an online plant shop offering a wide range of cheap and trendy plants",
      img: flower1,
    },
    {
      title: "STYLING TRENDS & MUCH MORE",
      text: "We are an online plant shop offering a wide range of cheap and trendy plants",
      img: flower2,
    },
  ];

  return (
    <section className="w-full bg-white py-12 px-4 md:px-16 grid grid-cols-1 md:grid-cols-2 gap-6" data-aos="fade-up">
      {cards.map((item, i) => (
        <div
          key={i}
          className="bg-green-50 rounded-lg flex flex-col md:flex-row items-center justify-between p-6 md:p-10"
          data-aos="fade-up"
        >
          <img src={item.img} alt={item.title} className="w-40 md:w-56 object-contain" />

          <div className="text-center md:text-right max-w-sm">
            <h3 className="font-bold text-lg mb-2">{item.title}</h3>
            <p className="text-gray-500 text-sm mb-4">{item.text}</p>
            <button className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-md text-sm transition">
              Find More →
            </button>
          </div>
        </div>
      ))}
    </section>
  );
}