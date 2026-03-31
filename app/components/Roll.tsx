"use client";
import React from "react";
import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

const cards = [
  {
    title: "Polestar Mechanical",
    description:
      "Industrial mechanical systems used for automated processing and material handling in production lines.",
    image: "/mcf.jpeg",
  },
  {
    title: "Pnuematic Cup Filler",
    description:
      "A filtration system that removes particles based on weight and heavy or density differences.",
    image: "/pnuco.jpeg",
  },
  {
    title: "Weight Filler",
    description:
      "A screw-based filtration system that easy moves and separates or break solid materials from liquids.",
    image: "/2hwf.jpeg",
  },
  {
    title: "Auger Filler",
    description:
      "A screw-based filtration system that moves and separates or different solid materials from liquids.",
    image: "/auger1.jpeg",
  },
  {
    title: "Pepsi Machine",
    description:
      "A beverage dispensing machine that mixes syrup, carbonated water, and ice to serve soft drinks.",
    image: "/pepsi.jpeg",
  },
  {
    title: "Milk",
    description:
      "A nutrient-rich dairy liquid used as a base ingredient in food processing and beverage production",
    image: "/milk.jpeg",
  },
  {
    title: "Oil",
    description:
      "A lubricating or edible liquid used in food processing, machinery operation, or industrial applications.",
    image: "/oiil.jpeg",
  },
];

export default function SolutionsSection() {
  const loopCards = [...cards, ...cards];

  return (
    <section className="relative w-full bg-white py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 md:px-12 lg:px-2">
        
        {/* LEFT */}
        <div className="w-full md:w-1/3 z-10">
          <h2 className="text-3xl font-bold text-gray-800 leading-tight mb-6 mt-10">
            Innovative Industrial Machinery & <br />Packaging Solutions
          </h2>

          <p className="text-gray-600 text-xl mb-8 mt-8">
            A strong commitment to innovation, quality, and customer satisfaction, the company helps industries improve productivity and streamline their production processes.
          </p>
        </div>

        {/* RIGHT SLIDER */}
        <div className="relative w-full md:w-2/3 h-115">
          <div className="absolute right-[-10%] top-0 w-[115%] h-full bg-white rounded-tl-[120px]" />

          <div className="relative z-10 overflow-hidden h-full flex items-center">
            <motion.div
              className="flex gap-6"
              animate={{ x: ["0%", "-50%"] }}
              transition={{
                duration: 25,
                ease: "linear",
                repeat: Infinity,
              }}
            >
              {loopCards.map((card, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -10 }}
                  className="min-w-[320px] bg-white rounded-2xl shadow-lg overflow-hidden"
                >
                  {/* FIXED IMAGE */}
                  <div className="h-48 bg-gray-100 flex items-center justify-center p-2">
                    <img
                      src={card.image}
                      alt={card.title}
                      className="w-full h-full object-contain"
                    />
                  </div>

                  <div className="p-6">
                    <h3 className="text-lg font-bold text-gray-800 mb-2">
                      {card.title}
                    </h3>

                    <p className="text-sm text-gray-500 mb-4">
                      {card.description}
                    </p>

                    <a
                      href="#"
                      className="flex items-center gap-2 text-[#b8312e] font-semibold"
                    >
                      Know More
                      <ExternalLink size={16} />
                    </a>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}