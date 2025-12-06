// 🔥 Barcha importlar tepada turishi shart
import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import blog1 from "../../img/blog1.png";
import blog2 from "../../img/blog2.png";
import blog3 from "../../img/blog3.png";
import blog4 from "../../img/blog4.png";

export default function BlogSection() {
  useEffect(() => {
    AOS.init({ duration: 800, once: true });
  }, []);

  const posts = [
    {
      date: "September 12 | Read in 6 minutes",
      title: "Cactus & Succulent Care Tips",
      desc: "Cacti are succulents are easy care plants for any home or patio.",
      img: blog1,
    },
    {
      date: "September 13 | Read in 2 minutes",
      title: "Top 10 Succulents for Your Home",
      desc: "Best in hanging baskets. Prefers medium to high light.",
      img: blog2,
    },
    {
      date: "September 15 | Read in 3 minutes",
      title: "Cacti & Succulent Care Tips",
      desc: "Cacti and succulents thrive in containers and because most are..",
      img: blog3,
    },
    {
      date: "September 15 | Read in 2 minutes",
      title: "Best Houseplants Room By Room",
      desc: "The benefits of houseplants are endless. In addition to..",
      img: blog4,
    },
  ];

  return (
    <section className="w-full py-12 px-4 md:px-16 bg-white">
      <div className="text-center mb-10" data-aos="fade-up">
        <h2 className="text-3xl md:text-4xl font-bold mb-2">Our Blog Posts</h2>
        <p className="text-gray-500 max-w-xl mx-auto">
          We are an online plant shop offering a wide range of cheap and trendy plants.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {posts.map((post, index) => (
          <div
            key={index}
            className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-xl transition duration-300"
            data-aos="fade-up"
          >
            <img src={post.img} alt={post.title} className="w-full object-cover" />
            <div className="p-4">
              <p className="text-green-500 text-sm mb-2">{post.date}</p>
              <h3 className="font-semibold text-lg mb-2">{post.title}</h3>
              <p className="text-gray-500 text-sm mb-4">{post.desc}</p>
              <button className="text-green-500 flex items-center gap-2 hover:underline text-sm">
                Read More →
              </button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
