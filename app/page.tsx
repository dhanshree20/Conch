"use client";

import { ArrowUpRight } from "lucide-react";
import { motion } from "framer-motion";
import Land from "./components/Land";
import Roll from "./components/Roll";
import New from "./components/New";
import Landsec from "./components/Landsec";

export default function Home() {
  return (
    <main>
      {/* HERO SECTION */}
      <section className="relative h-[85vh] w-full flex items-center overflow-hidden">
      
      {/* Background Image with Gradient Overlay */}
      <motion.div
        initial={{ opacity: 0, scale: 1.05 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.2, ease: "easeOut" }}
        className="absolute inset-0 z-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "linear-gradient(to right, white 30%, transparent 70%), url('/lhero.jpeg')",
        }}
      >
        <div className="absolute inset-0 bg-white/20" />
      </motion.div>

      {/* Content */}
      <div className="relative z-10 max-w-2xl ml-10 md:ml-20">
        
        <motion.h1
          initial={{ opacity: 0, x: -80 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="text-5xl md:text-7xl font-extrabold text-blue-950 leading-tight"
        >
          Premium Packaging Solutions & high quality Industry Machines
        </motion.h1>

        <motion.button
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          className="mt-10 bg-[#b8312e] hover:bg-red-700 text-white font-semibold py-4 px-8 rounded-md transition-all shadow-lg uppercase tracking-wide"
        >
          Customize Yours Today
        </motion.button>

      </div>
    </section>

      {/* LANDING SECTION */}
      <Landsec />

      {/* SUB BUSINESSES */}
      <div className="w-full bg-white py-12">
        <div className="max-w-8xl mx-auto px-20">
          <div className="flex items-start justify-between w-full group cursor-pointer">
            {/* Text */}
            <div className="flex flex-col space-y-2">
              <h2 className="text-6xl md:text-7xl font-bold tracking-tight text-[#4b5563]">
                <span className="text-[#4b5563] py-2 rounded-r-2xl rounded-l-md mr-3">
                  Industrial Package
                </span>
                Pouch Filling,
              </h2>

              <h2 className="text-6xl md:text-7xl font-bold tracking-tight text-[#4b5563]">
                Sealing & Packing Machine
              </h2>
            </div>

            {/* Arrow */}
            <div className="flex items-start">
              <ArrowUpRight
                className="w-20 h-20 text-[#b8312e] transition-transform duration-300 group-hover:translate-x-2 group-hover:-translate-y-2"
                strokeWidth={3}
              />
            </div>
          </div>
        </div>
      </div>

      {/* COMPONENTS */}
      <Roll />
      <New />
      <Land />

      {/* CTA */}
      <section id="contact" className="bg-white text-black py-10">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto px-6 text-center"
        >
          <h2 className="text-4xl font-bold mb-6">
            Ready to Go for Machines ?
          </h2>

          <p className="text-slate-500 mb-8">
            "Advanced Packaging Solutions for Efficient and Reliable Production."
          </p>

          <motion.button
            whileHover={{ scale: 1.05 }}
            className="bg-[#b8312e] px-8 py-4 rounded-lg text-white font-semibold"
          >
            Talk to Our Team
          </motion.button>
        </motion.div>
      </section>
      {/* WhatsApp Floating Button */}
      <a
        href="https://wa.me/919766138282" // include country code (91 for India)
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-50 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg transition-all duration-300 flex items-center justify-center"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 32 32"
          className="w-6 h-6"
          fill="currentColor"
        >
          <path d="M16.04 2C8.83 2 3 7.83 3 15.04c0 2.65.78 5.13 2.13 7.2L3 30l7.97-2.08a13.03 13.03 0 005.07 1.04c7.21 0 13.04-5.83 13.04-13.04C29.08 7.83 23.25 2 16.04 2zm0 23.64c-1.94 0-3.83-.52-5.49-1.5l-.39-.23-4.73 1.23 1.26-4.6-.25-.41a10.4 10.4 0 01-1.6-5.53c0-5.74 4.67-10.4 10.4-10.4 2.78 0 5.39 1.08 7.35 3.05a10.32 10.32 0 013.05 7.35c0 5.74-4.67 10.4-10.4 10.4zm5.7-7.78c-.31-.15-1.83-.9-2.11-1-.28-.1-.48-.15-.69.15-.2.31-.79 1-.97 1.2-.18.2-.36.23-.67.08-.31-.15-1.3-.48-2.47-1.53-.91-.81-1.53-1.81-1.71-2.12-.18-.31-.02-.48.13-.63.13-.13.31-.33.46-.49.15-.15.2-.25.31-.41.1-.15.05-.28-.03-.43-.08-.15-.69-1.66-.95-2.27-.25-.6-.5-.52-.69-.53l-.59-.01c-.2 0-.52.08-.79.38-.28.31-1.03 1.01-1.03 2.46s1.06 2.85 1.2 3.05c.15.2 2.08 3.18 5.05 4.46.71.31 1.27.49 1.7.63.71.23 1.35.2 1.86.12.57-.08 1.83-.75 2.09-1.47.26-.72.26-1.33.18-1.47-.08-.13-.28-.2-.59-.35z" />
        </svg>
      </a>
    </main>
  );
}