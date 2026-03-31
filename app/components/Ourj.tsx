"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

// --- Types & Data ---
interface Milestone {
  id: number;
  year: string;
  title: string;
  description: string;
  theme: 'blue' | 'green';
}

const milestones: Milestone[] = [
  {
    id: 0,
    year: "2011",
    title: "Foundation",
    description: "Shiv Packaging Industries was founded in Pune by Mr. Kanhaiyalal Pragat with a clear goal – to build practical, durable, and affordable packaging machines. The first pouch packing machine was developed and successfully installed, generating strong customer trust and referrals.",
    theme: 'blue'
  },
  {
    id: 1,
    year: "2012",
    title: "Product Improvement Phase",
    description: "Machines were improved based on market feedback – increasing accuracy, reducing maintenance, and making them more operator-friendly.",
    theme: 'green'
  },
  {
    id: 2,
    year: "2013",
    title: "Strong Market Presence",
    description: "Expanded supply across multiple states including Maharashtra, MP, Chhattisgarh, UP, and Bihar. Developed a strong after-sales system with installation, training, and remote support.",
    theme: 'blue'
  },
  {
    id: 3,
    year: "2014",
    title: "Office Expansion",
    description: "Opened an office in Siliguri, West Bengal, expanding into East India and strengthening customer reach and service support.",
    theme: 'green'
  },
  {
    id: 4,
    year: "2015",
    title: "Product Range Expansion",
    description: "Expanded from a single product to multiple machines including Cup Filler, Powder Packing, and Granule Packing Machines.",
    theme: 'blue'
  },
  {
    id: 5,
    year: "2016",
    title: "Multi-Industry Entry",
    description: "Entered pharma and chemical industries along with food, offering customized solutions for different applications.",
    theme: 'green'
  },
  {
    id: 6,
    year: "2019",
    title: "Advanced Machine Development",
    description: "Introduced advanced machines like Auger Fillers, Liquid Filling, and Paste Filling Machines using modern technology.",
    theme: 'blue'
  },
  {
    id: 7,
    year: "2020",
    title: "Business Stability & Trust",
    description: "During the pandemic, machines performed reliably, strengthening customer trust and brand credibility.",
    theme: 'green'
  },
  {
    id: 8,
    year: "2021",
    title: "Scaling Manufacturing",
    description: "Increased production capacity and started parallel manufacturing of multiple machines.",
    theme: 'blue'
  },
  {
    id: 9,
    year: "2022",
    title: "Foundation Expansion",
    description: "Established Conch Packaging & Industrial Solutions Pvt. Ltd., building on 15+ years of experience.",
    theme: 'green'
  },
  {
    id: 10,
    year: "2023",
    title: "5000+ Installations",
    description: "Crossed 5000+ successful installations across India with strong referral-driven growth.",
    theme: 'blue'
  },
  {
    id: 11,
    year: "2024",
    title: "Digital Expansion",
    description: "Built strong presence on YouTube, Instagram, and Facebook with live demos, education, and factory content.",
    theme: 'green'
  },
  {
    id: 12,
    year: "2025",
    title: "Pan India Recognition",
    description: "Achieved 8000+ installations and became a trusted brand known for reliable and affordable packaging solutions.",
    theme: 'blue'
  },
  {
    id: 13,
    year: "2026",
    title: "Future Vision",
    description: "Focused on innovation, automation, and global expansion to build next-generation packaging solutions.",
    theme: 'green'
  }
];

// --- Main Component ---
export default function CompanyHistory() {
  const [currentIndex, setCurrentIndex] = useState(2);

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % milestones.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + milestones.length) % milestones.length);
  };

  const current = milestones[currentIndex];

  return (
    <main className="relative bg-white flex flex-col items-center justify-center overflow-hidden font-sans">
      
      {/* Background Year Watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none">
        <motion.h1 
          key={current.year}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 0.05, scale: 1 }}
          transition={{ duration: 0.8 }}
          className="text-[25vw] font-bold text-gray-900 leading-none"
        >
          {current.year.split('-')[0]}
        </motion.h1>
      </div>

      {/* Main Content Wrapper */}
      <div className="relative z-10 w-full max-w-6xl px-8 flex flex-col md:flex-row items-center gap-12">
        
        {/* Navigation Arrows */}
        <button 
          onClick={handlePrev}
          className="absolute left-0 z-20 p-2 text-gray-400 hover:text-blue-600 transition-colors"
        >
          <ChevronLeft size={64} strokeWidth={1} />
        </button>
        <button 
          onClick={handleNext}
          className="absolute right-0 z-20 p-2 text-gray-400 hover:text-blue-600 transition-colors"
        >
          <ChevronRight size={64} strokeWidth={1} />
        </button>

        {/* TEXT ONLY (Image Removed) */}
        <div className="w-full md:w-1/2 ml-80">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
            >
              <h2 className="text-5xl font-bold text-gray-800 mb-6 leading-tight">
                {current.title}
              </h2>
              <p className="text-xl text-gray-500 leading-relaxed max-w-lg">
                {current.description}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Timeline Section (UNCHANGED) */}
      <div className="relative w-full mt-24 h-48 flex flex-col justify-center">
        
        <div className="absolute inset-0 w-full pointer-events-none">
          <svg viewBox="0 0 1440 200" className="w-full h-full">
            <path 
              fill="none" 
              stroke="#3b82f6" 
              strokeWidth="1.5" 
              opacity="0.3"
              d="M0,100 C200,180 400,20 720,100 C1040,180 1240,20 1440,100" 
            />
            <path 
              fill="none" 
              stroke="#84cc16" 
              strokeWidth="1.5" 
              opacity="0.3"
              d="M0,130 C200,210 400,50 720,130 C1040,210 1240,50 1440,130" 
            />
          </svg>
        </div>

        <div className="relative z-20 flex justify-between items-center max-w-5xl mx-auto w-full px-4">
          {milestones.map((item, idx) => {
            const isActive = idx === currentIndex;
            return (
              <div key={item.id} className="relative flex flex-col items-center">
                
                {isActive && (
                  <motion.div 
                    layoutId="vertical-line"
                    className="absolute bottom-full mb-4 w-0.5 h-20 bg-blue-500"
                  />
                )}
                
                <button
                  onClick={() => setCurrentIndex(idx)}
                  className={`relative w-14 h-14 rounded-full flex items-center justify-center transition-all duration-500 
                    ${isActive 
                      ? 'bg-blue-600 scale-125 z-30' 
                      : 'bg-white border-2 border-dashed border-gray-300 z-10'
                    }
                  `}
                >
                  <span className={`text-[10px] font-bold ${isActive ? 'text-white' : 'text-gray-400'}`}>
                    {item.year}
                  </span>

                  {isActive && (
                    <span className="absolute inset-0 rounded-full border border-blue-600 animate-ping opacity-20" />
                  )}
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}