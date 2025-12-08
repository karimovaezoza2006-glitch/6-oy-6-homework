import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import garden from "../../img/garden.png";
import renovation from "../../img/renovation.png";
import watering from "../../img/watering.png";

import logo from "../../img/logo.svg";
import location from "../../img/Location.svg";
import mail from "../../img/mail.png";
import phone from "../../img/Calling.svg";

export default function NewsletterFullSection() {
  useEffect(() => {
    AOS.init({ duration: 700 });
  }, []);

  return (
    <section className="w-full">

      {/* ===== TOP 4 CARDS + NEWSLETTER ===== */}
      <div className=" container1 grid lg:grid-cols-4 md:grid-cols-2 grid-cols-1 gap-10 py-16 px-6">

        {/* Garden Care */}
        <div data-aos="fade-up" className="space-y-3">
          <img src={garden} className="w-[70px]" />
          <h3 className="text-lg font-semibold">Garden Care</h3>
          <p className="text-gray-600 text-sm">
            We are an online plant shop offering a wide range of cheap and
            trendy plants.
          </p>
        </div>

        {/* Plant Renovation */}
        <div data-aos="fade-up" className="space-y-3">
          <img src={renovation} className="w-[70px]" />
          <h3 className="text-lg font-semibold">Plant Renovation</h3>
          <p className="text-gray-600 text-sm">
            We are an online plant shop offering a wide range of cheap and
            trendy plants.
          </p>
        </div>

        {/* Watering Garden */}
        <div data-aos="fade-up" className="space-y-3">
          <img src={watering} className="w-[70px]" />
          <h3 className="text-lg font-semibold">Watering Garden</h3>
          <p className="text-gray-600 text-sm">
            We are an online plant shop offering a wide range of cheap and
            trendy plants.
          </p>
        </div>

        {/* Newsletter */}
        <div data-aos="fade-left" className="space-y-4">
          <h3 className="text-lg font-semibold">
            Would you like to join newsletters?
          </h3>

          <div className="flex">
            <input
              type="email"
              placeholder="enter your email address..."
              className="border border-gray-300 w-full py-2 px-3 rounded-l-md outline-none"
            />
            <button className="bg-[#46A358] text-white px-6 rounded-r-md font-medium">
              Join
            </button>
          </div>

          <p className="text-gray-600 text-sm">
            We usually post offers and challenges in newsletter. We're your
            online houseplant destination. We offer a wide range of houseplants
            and accessories shipped directly from our (green)house to yours!
          </p>
        </div>
      </div>

      {/* ===== BOTTOM GREEN STRIP ===== */}
   <div className="bg-[#F2F8F2] w-full py-6">
  <div className="container1 px-6 grid md:grid-cols-3 grid-cols-1 gap-6 items-center">

    {/* Logo */}
    <div className="flex items-center">
      <img src={logo} className="w-[140px]" />
    </div>

    {/* Address */}
    <div className="flex items-start space-x-3">
      <img src={location} className="w-[20px]" />
      <p className="text-gray-700 text-sm leading-tight">
        70 West Buckingham Ave.<br />
        Farmingdale, NY 11735
      </p>
    </div>

    {/* Email + Phone (yonma-yon!) */}
    <div className="flex items-center justify-end space-x-6 ">

      <div className="flex items-center space-x-2">
        <img src={mail} className="w-[20px]" />
        <p className="text-sm">contact@greenshop.com</p>
      </div>

      <div className="flex items-center space-x-2">
        <img src={phone} className="w-[20px]" />
        <p className="text-sm">+88 01911 717 490</p>
      </div>

    </div>

  </div>
</div>


    </section>
  );
}
