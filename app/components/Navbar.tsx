"use client";
import { Search, ChevronDown } from 'lucide-react';
import Link from 'next/link';
import Image from "next/image";
import { useState } from 'react';

const Navbar = () => {

    const [showSearch, setShowSearch] = useState(false);
  const [query, setQuery] = useState("");

  // 🔹 Your product list for search
  const products = [
    { name: "Polestar 5", link: "/psf" },
    { name: "Polestar 50", link: "/pole" },
    { name: "Polestar 100", link: "/pol" },
    { name: "Pneumatic Collar Type", link: "/pnumatic" },
    { name: "Pneumatic Chute Type", link: "/pnuc" },
    { name: "Pneumatic Advanced", link: "/pnuch" },
    { name: "Weight Filler Collar", link: "/wfcho" },
    { name: "Weight Filler Chute", link: "/wfcoo" },
    { name: "Auger Filler", link: "/auger" },
    { name: "Pepsi Machine", link: "/pepsi" },
    { name: "Milk Machine", link: "/milk" },
    { name: "Flow Wrap", link: "/flow" },
    { name: "Oil Machine", link: "/oil" },
    { name: "Paste Filler", link: "/mpaste" },
    { name: "Horizontal Pillow Packing", link: "/hppm" },
    { name: "FFS Pouch Machine", link: "/fppm" },
    { name: "Semi Automatic Machine", link: "/semi" },
  ];

  const filteredProducts = products.filter((item) =>
    item.name.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <nav className="sticky top-0 z-50 flex items-center justify-between px-8 py-4 text-black bg-white">
      {/* Logo Section */}
      <div className="flex items-center gap-2">
        <div className="flex flex-col border-white">
          <Link href="/">
            <Image
              src="/logo.jpeg"
              alt="MAC Instruments Logo"
              width={70}
              height={20}
              className="object-contain ml-16"
            />
          </Link>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="hidden md:flex items-center gap-8 text-sm font-semibold uppercase tracking-wider">
  
  <a
    href="/about"
    className="relative overflow-hidden px-3 py-2 group flex items-center gap-1"
  >
    <span className="relative z-10 flex items-center gap-1 hover:text-white">
      About US 
    </span>
    <span className="absolute bottom-0 left-0 w-full h-0 bg-[#b8312e] transition-all duration-300 group-hover:h-full"></span>
  </a>

  <div className="relative inline-block group">
  {/* Main Button */}
  <button className="relative overflow-hidden px-3 py-2 flex items-center gap-1">
    <a href='/product' className="relative z-10 flex items-center gap-1 font-semibold hover:text-white uppercase">
      Products
    </a>
    <span className="absolute bottom-0 left-0 w-full h-0 bg-[#b8312e] transition-all duration-300 group-hover:h-full"></span>
  </button>

  {/* First Dropdown */}
  <div className="absolute space-y-1.5 left-0 mt-2 w-52 bg-white shadow-lg rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-20">

    {/* Category 1 with Submenu */}
    <div className="relative group/item">
      <div className="flex justify-between items-center px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer">
        Polestar Mechanical 
      </div>

      {/* Submenu */}
      <div className="absolute top-0 left-full w-48 bg-white shadow-lg rounded opacity-0 invisible group-hover/item:opacity-100 group-hover/item:visible transition-all duration-300">
        <a href="/psf" className="block px-4 py-2 text-sm hover:bg-gray-100">
          Polestar 5
        </a>
        <a href="/pole" className="block px-4 py-2 text-sm hover:bg-gray-100">
          Polestar 50
        </a>
        <a href="/pol" className="block px-4 py-2 text-sm hover:bg-gray-100">
          Polestar 100
        </a>
      </div>
    </div>

    {/* Category 2 with Submenu */}
    <div className="relative group/item">
      <div className="flex justify-between items-center px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer">
        Pnuematic Cup Filler          
      </div>

      <div className="absolute top-0 left-full w-48 bg-white shadow-lg rounded opacity-0 invisible group-hover/item:opacity-100 group-hover/item:visible transition-all duration-300">
        <a href="/pnumatic" className="block px-4 py-2 text-sm hover:bg-gray-100">
          Collar Type
        </a>
        <a href="/pnuc" className="block px-4 py-2 text-sm hover:bg-gray-100">
          Chute Type
        </a>
        <a href="/pnuch" className="block px-4 py-2 text-sm hover:bg-gray-100">
          Chute Type Advanced
        </a>
      </div>
    </div>
    
    {/* category3 */}
    <div className="relative group/item">
      <div className="flex justify-between items-center px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer">
        Weight Filler 
      </div>

      <div className="absolute top-0 left-full w-48 bg-white shadow-lg rounded opacity-0 invisible group-hover/item:opacity-100 group-hover/item:visible transition-all duration-300">
        <a href="/wfcho" className="block px-4 py-2 text-sm hover:bg-gray-100">
          Collar Type
        </a>
        <a href="/wfcoo" className="block px-4 py-2 text-sm hover:bg-gray-100">
          Chute Type
        </a>
      </div>
    </div>

    {/* category4 */}
    <div className="relative group/item">
      <div className="flex justify-between items-center px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer">
        <a href="/auger">Auger Filler </a>
      </div>

    </div>

    {/* category5 */}
    <div className="relative group/item">
      <div className="flex justify-between items-center px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer">
        <a href="/pepsi">Pepsi Machine</a>
      </div>
    </div>
    
    {/* category5 */}
    <div className="relative group/item">
      <div className="flex justify-between items-center px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer">
        <a href="/milk">Milk</a>
      </div>
    </div>

     {/* category5 */}
    <div className="relative group/item">
      <div className="flex justify-between items-center px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer">
       <a href="/flow">Flow Wrap</a>
      </div>
    </div>

     {/* category5 */}
    <div className="relative group/item">
      <div className="flex justify-between items-center px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer">
       <a href="/oil">Oil</a> 
      </div>
    </div>

     {/* category5 */}
    <div className="relative group/item">
      <div className="flex justify-between items-center px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer">
        <a href="/mpaste">Paste Filler</a>
      </div>
    </div>
    
    {/* category5 */}
    <div className="relative group/item">
      <div className="flex justify-between items-center px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer">
        <a href="/hppm">Horizontal Pillow Packing Machine</a> 
      </div>
    </div>

    {/* category5 */}
    <div className="relative group/item">
      <div className="flex justify-between items-center px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer">
        <a href="/fppm">FFS Pouch Packaging Machine</a> 
      </div>

    </div>

    {/* category5 */}
    <div className="relative group/item">
      <div className="flex justify-between items-center px-4 py-2 text-sm hover:bg-gray-100 cursor-pointer">
        <a href="/semi">Semi Automatic Filling And Packing Machine</a> 
      </div>
    </div>

  </div>
</div>

  <div className="relative inline-block group">
  {/* Main Button */}
  <button className="relative overflow-hidden px-3 py-2">
    <span className="relative z-10 flex items-center gap-1 font-semibold hover:text-white uppercase cursor-pointer">Brochure</span>
    <span className="absolute bottom-0 left-0 w-full h-0 bg-[#b8312e] transition-all duration-300 group-hover:h-full"></span>
  </button>

  {/* Dropdown */}  
  <div className="absolute left-0 mt-2 w-32 bg-white shadow-lg rounded opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-20">
    
    {/* View */}
    <a
      href="/bro.pdf"
      target="_blank"
      rel="noopener noreferrer"
      className="block px-4 py-2 text-sm hover:bg-gray-100"
    >
      View
    </a>

    {/* Download */}
    <a
      href="/bro.pdf"
      download
      className="block px-4 py-2 text-sm hover:bg-gray-100"
    >
      Download
    </a>
  </div>
</div>
  
  <a
    href="/contact"
    className="relative overflow-hidden px-3 py-2 group flex items-center gap-1"
  >
    <span className="relative z-10 flex items-center gap-1 hover:text-white">
      Contact Us 
    </span>
    <span className="absolute bottom-0 left-0 w-full h-0 bg-[#b8312e] transition-all duration-300 group-hover:h-full"></span>
  </a>


</div>

      {/* Action Buttons */}
      <div className="flex items-center gap-6">
        <a href='/contact'>
        <button className="bg-[#b8312e] cursor-pointer text-white px-6 py-3 text-sm font-bold uppercase transition">
          Request Quote
        </button></a>
         <div className="relative">
          <Search
            className="cursor-pointer hover:text-[#b8312e]"
            size={20}
            onClick={() => setShowSearch(!showSearch)}
          />

          {showSearch && (
            <div className="absolute right-0 mt-3 w-72 bg-white shadow-lg rounded z-50">
              
              {/* Input */}
              <input
                type="text"
                placeholder="Search products..."
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                className="w-full px-4 py-2 border-b outline-none"
              />

              {/* Results */}
              <div className="max-h-60 overflow-y-auto">
                {filteredProducts.length > 0 ? (
                  filteredProducts.map((item, i) => (
                    <a
                      key={i}
                      href={item.link}
                      className="block px-4 py-2 text-sm hover:bg-gray-100"
                    >
                      {item.name}
                    </a>
                  ))
                ) : (
                  <p className="px-4 py-2 text-sm text-gray-500">
                    No results found
                  </p>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;