"use client";
import React from "react";
import {
  Ruler,
  Users,
  BrickWall,
  ClipboardList,
  Home,
  PenTool,
  Check,
  MoveRight,
} from "lucide-react";
import Image from "next/image";
import Manage from "../components/Manage";
import { motion } from "framer-motion";
import Ourj from "../components/Ourj";

interface ButtonProps {
  text: string;
}

const Button: React.FC<ButtonProps> = ({ text }) => (
  <motion.button
    whileHover={{ x: 5, scale: 1.05 }}
    transition={{ type: "spring", stiffness: 300 }}
    className="flex items-center gap-2 bg-[#0a1d37] text-white px-8 py-3 rounded-full font-semibold hover:bg-blue-900 transition-all group"
  >
    {text}
    <MoveRight
      size={18}
      className="group-hover:translate-x-1 transition-transform"
    />
  </motion.button>
);

const FeatureList = () => (
  <ul className="space-y-3 mb-8">
    {[
      "Pellen tesque libero ut justo",
      "Lorem ipsum dolor sit amet elit",
      "Pellen tesque libero ut justo",
    ].map((item, i) => (
      <motion.li
        key={i}
        initial={{ opacity: 0, x: -20 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.5, delay: i * 0.1 }}
        className="flex items-center gap-2 text-gray-600"
      >
        <Check size={16} className="text-yellow-500 font-bold" />
        {item}
      </motion.li>
    ))}
  </ul>
);

export default function ConstructionPage() {
  const services = [
    { title: "Exploration Services", description: "We take our time on initial planning before any construction begins, to balance all the financial and efficiency issues beforehand.", icon: <Ruler className="w-6 h-6 text-white" />, bgColor: "bg-zinc-800" },
    { title: "Drilling Services", description: "We have a long list of professional contractors, whom our engineers and architects enjoy working with on most of our projects!", icon: <Users className="w-6 h-6 text-white" />, bgColor: "bg-amber-500" },
    { title: "Production Services", description: "Our customers love the pace and quality tempo that we show during each of the principal construction processes!", icon: <BrickWall className="w-6 h-6 text-white" />, bgColor: "bg-amber-500" },
    { title: "Refining Services", description: "Construction project management is essential. We use the most time-efficient life cycle methods for that.", icon: <ClipboardList className="w-6 h-6 text-white" />, bgColor: "bg-amber-500" },
    { title: "Transportation & Storage", description: "Oftentimes physical and functional essence of any construction project needs to be represented digitally in a 3D model format.", icon: <Home className="w-6 h-6 text-white" />, bgColor: "bg-amber-500" },
    { title: "Distribution & Marketing", description: "If a project is not too complex, we may hire a design-build contractor to make the construction timeline shorter.", icon: <PenTool className="w-6 h-6 text-white" />, bgColor: "bg-amber-500" },
  ];

  return (
    <main className="min-h-screen bg-white font-sans">
      {/* HERO SECTION */}
      <section className="relative h-[70vh] flex flex-col items-center justify-center text-center text-white px-4">
        <div className="absolute inset-0 z-0 bg-cover bg-center" style={{ backgroundImage: "linear-gradient(rgba(0,0,0,0.5), rgba(0,0,0,0.5)), url('/abb.jpeg.webp')" }} />
        <motion.div className="relative z-10 max-w-4xl" initial={{ opacity: 0, y: -50 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1 }}>
         
          <h1 className="text-5xl md:text-7xl font-bold tracking-widest mb-4">INDUSTRIAL PACKAGING</h1>

        </motion.div>
      </section>

      {/* ABOUT SECTION */}
      <section className="max-w-7xl mx-auto p-8 text-gray-800">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <motion.div initial={{ opacity: 0, x: -50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
            <header className="mb-8">
              <h2 className="text-3xl font-bold">Our <span className="text-[#b8312e] underline underline-offset-8 decoration-2">Vision</span></h2>
            </header>
            <div className="flex gap-6 mb-6">
              <span className="text-7xl font-bold text-[#b8312e] leading-none">28</span>
              <div className="pt-2">
                <h3 className="font-bold text-lg tracking-tight">Conch Industrial Solution Pvt. Ltd.</h3>
              </div>
            </div>
            <div className="space-y-4 text-gray-600 leading-relaxed text-sm md:text-base">
              <p>

                 <span className="text-black font-semibold m-1">Conch Industrial Solution Pvt. Ltd.</span> is a growing and innovative company dedicated to providing high-quality industrial machinery and packaging solutions. Established on 6 January 2022, the company has quickly built a reputation for delivering reliable, efficient, and technologically advanced equipment for various industries.

                  Conch Industrial Solution Pvt. Ltd. operates as a child company of <span className="text-black font-semibold m-1">Shiv Packaging</span>, a well-established parent company in the packaging industry. This strong foundation enables the company to leverage industry expertise, resources, and proven business practices to deliver superior solutions to its clients.

                  The company is founded and led by <span className="text-black font-semibold m-1">Mr. Kanhaiyalal Anandrao Pragat</span>, who brings over 15 years of industry experience. His deep knowledge, strategic vision, and commitment to quality have played a key role in shaping the organization. Under his leadership, the company focuses on delivering products that enhance productivity, accuracy, and overall operational efficiency.

                  Conch Industrial Solution Pvt. Ltd. offers a wide range of industrial filling and packaging machines designed to meet the diverse needs of manufacturing and processing industries. The company emphasizes innovation, quality, and customer satisfaction, continuously working to provide efficient automation solutions that help businesses streamline their production processes.

                  With a strong commitment to excellence and continuous improvement, Conch Industrial Solution Pvt. Ltd. aims to become a trusted partner for industries seeking reliable machinery and advanced packaging solutions, backed by the legacy and support of its parent company.</p>
              
            </div>
            <hr className="my-10 border-gray-200" />
          </motion.div>

          <motion.div className="relative group" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1 }}>
            <div className="relative w-full mt-20 h-170 overflow-hidden shadow-2xl">
              <Image src="/abut.png" alt="Vidyashanka" fill className="object-cover" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* CONTENT SECTIONS */}
      <div className="py-20 px-4 md:px-20 space-y-24">
        <Manage />
        <h1 className="text-5xl font-semibold">OUR JOURNEY</h1>
         <Ourj/>
        {/* SUSTAINABILITY SECTION */}
        <motion.section className="relative min-h-125 w-full flex items-center justify-center py-10 px-4 sm:px-8" initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} transition={{ duration: 1 }}>
          <div className="absolute inset-0 z-0 bg-cover bg-center" style={{ backgroundImage: "url('/about.jpeg')" }}>
            <div className="absolute inset-0 bg-white/10 backdrop-blur-[1px]" />
          </div>
          <div className="relative z-10 max-w-6xl w-full bg-white/80 backdrop-blur-md p-8 md:p-12 shadow-sm border border-white/20">
            <h1 className="text-2xl md:text-3xl font-normal text-slate-800 mb-8 border-b border-slate-200 pb-4">Fully Automatic High-Speed Pouch Packing Machine - <span className="italic">The Expert Packaging</span></h1>
            <div className="space-y-6 text-slate-700 leading-relaxed text-base md:text-lg">
              <p>Our Fully Automatic High-Speed Pouch Packing Machine is designed to deliver precision, speed, and reliability for modern packaging needs. It efficiently handles liquid, powder, and granule products while maintaining consistent sealing and accurate filling.</p>
              <p>Built with advanced technology and durable components, this machine ensures smooth operation and minimal downtime. Its user-friendly controls and compact design make it ideal for industries such as food, pharmaceuticals, cosmetics, and chemicals.</p>
              <p>With high production capacity and low maintenance requirements, the pouch packing machine helps businesses improve productivity and packaging quality. It is a perfect solution for manufacturers looking for efficient and cost-effective packaging automation.</p>
            </div>
          </div>
        </motion.section>
      </div>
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