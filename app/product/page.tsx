"use client";
import React, { useState } from "react";
import { ArrowRight } from "lucide-react";
import Link from "next/link";
import Phero from "../components/Phero";

// Types
type Product = {
  name: string;
  img: string;
  link: string;
};

type ProductData = {
  [key: string]: Product[];
};

const ProductPage: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<string>(
    "Polestar Mechanical"
  );

  // ✅ FIXED category names (must match productData keys exactly)
  const categories: string[] = [
    "Polestar Mechanical",
    "Pnuematic Cup Filler",
    "Weight Filler",
    "Auger Filler",
    "Pepsi Machine",
    "Milk",
    "Flow Wrap",
    "Oil",
    "Paste Filter",
    "Horizontal Pillow Packing Machine",
    "FFS Pouch Packaging Machine",
    "Semi Automatic Filling And Packing Machine",
  ];

  // ✅ CLEANED + MATCHED keys
  const productData: ProductData = {
    "Polestar Mechanical": [
      { name: "Polestar 5", img: "/pepsi.jpeg", link: "/psf" },
      { name: "Polestar 50", img: "/pepsi.jpeg", link: "/pole" },
      { name: "Polestar 100", img: "/pepsi.jpeg", link: "/pol" },
    ],

    "Pnuematic Cup Filler": [
      { name: "Collar Type", img: "/pnuco.jpeg", link: "/pnumatic" },
      { name: "Chute Type", img: "/pnuch.jpeg", link: "/pnuc" },
      { name: "Chute Type Advanced", img: "/pnpf.jpeg", link: "/pnuch" },
    ],

    "Weight Filler": [
      { name: "Chute Type ", img: "/4hwf.jpeg", link: "/wfcho" },
      { name: "Collar Type ", img: "/2hwf.jpeg", link: "/wfcoo" },
    ],

    "Auger Filler": [
      { name: "Auger Filler 1000GM", img: "/auger1.jpeg", link: "/auger" },
    ],

    "Pepsi Machine": [
      { name: "Pole H2", img: "/pepsi.jpeg", link: "/pepsi" },
    ],

    Milk: [
      { name: "Milk", img: "/milk.jpeg", link: "/milk" },
    ],

    "Flow Wrap": [
      { name: "Mechanical", img: "/flow.jpeg", link: "/flow" },
    ],

    Oil: [
      { name: "Single Head", img: "/oiil.jpeg", link: "/oil" },
    ],

    "Paste Filler": [
      {
        name: " Paste Filler ",
        img: "/mcf.jpeg",
        link: "/mpaste",
      },
    ],

    "Horizontal Pillow Packing Machine": [
      { name: "Pillow Packing Machine", img: "/flow.jpeg", link: "/hppm" },
    ],

    "FFS Pouch Packaging Machine": [
      { name: "Pouch Packaging Machine", img: "/mcf.jpeg", link: "/fppm" },
    ],

    "Semi Automatic Filling And Packing Machine": [
      { name: "Semi Automatic Filling", img: "/semi.jpeg", link: "/semi" },
    ],
  };

  return (
    <>
      <Phero />

      <div className="max-w-7xl mx-auto p-8 flex flex-col md:flex-row gap-12 bg-gray-50 min-h-screen">
        
        {/* Sidebar */}
        <aside className="w-full md:w-1/4">
          <h2 className="text-2xl font-bold mb-6 text-gray-800">Products</h2>

          <div className="bg-white shadow-lg border border-gray-100">
            {categories.map((item, index) => (
              <div
                key={index}
                onClick={() => setActiveCategory(item)}
                className={`p-4 border-b border-gray-100 font-semibold cursor-pointer
                ${
                  activeCategory === item
                    ? "bg-[#b8312e] text-white"
                    : "text-gray-700 hover:bg-[#b8312e] hover:text-white"
                }`}
              >
                {item}
              </div>
            ))}
          </div>
        </aside>

        {/* Main Content */}
        <main className="w-full h-80 md:w-3/4 grid grid-cols-1 md:grid-cols-3 gap-8">
          {(productData[activeCategory] || []).map((product, index) => (
            <div
                key={index}
                className="bg-white rounded-xl shadow-md hover:shadow-xl transition duration-300 p-6 flex flex-col items-center text-center border border-gray-100"
              >
                {/* Image */}
                <div className="w-full h-52 flex items-center justify-center mb-4">
                  <img
                    src={product.img}
                    alt={product.name}
                    className="object-contain h-full"
                  />
                </div>

                {/* Title */}
                <h3 className="text-lg font-semibold text-[#b8312e] mb-4">
                  {product.name}
                </h3>

                {/* Button */}
                <Link href={product.link}>
                  <button className="bg-[#b8312e] hover:bg-[#b8312e]/80 text-white px-6 py-2 rounded-md font-medium transition duration-300">
                    Explore Product
                  </button>
                </Link>
              </div>
          ))}
        </main>
      </div>
    </>
  );
};

export default ProductPage;