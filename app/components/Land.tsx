import React from 'react';
import { ArrowRight, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';


export default function IndustrialServices() {

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const item = {
    hidden: { opacity: 0, y: 40 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section className="max-w-8xl mx-auto px-16 py-16 font-sans">

      {/* Bottom Text Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        viewport={{ once: true }}
        className="space-y-8"
      >
        <h1 className="text-4xl md:text-5xl font-bold leading-tight">
          <span className="text-[#b8312e] block uppercase">
           Complete Packaging Machine Solutions
          </span>
          <span className="text-[#b8312e]/80 uppercase">
             & End-to-End Support
          </span>
        </h1>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 text-gray-600 text-sm leading-7">
          <div className="space-y-4">
            <p>
             We offer comprehensive, end-to-end services for all types of packaging and filling machines, including installation and setup of systems such as Polestar mechanical units, pneumatic cup fillers, weight fillers, and auger fillers, ensuring seamless integration and ready-to-use operation at your facility.
            </p>

            <p>
              Our expert team also delivers reliable maintenance and rapid repair services for a wide range of equipment, including Pepsi machines, milk filling units, and flow wrap machines, minimizing downtime and maximizing productivity through regular servicing and efficient troubleshooting.
            </p>
          </div>

          <div className="space-y-4">
            <p>
               Understanding that every business has unique needs, we provide tailored customization and automation solutions for oil fillers, paste fillers, and other packaging machinery to enhance speed, precision, and overall operational efficiency.
            In addition, our dedicated technical support and robust after-sales service—including operator training and continuous assistance—ensure your machines perform at their best and your production runs smoothly without interruption.
            </p>
          </div>
        </div>
      </motion.div>

      {/* another section */}
      <div className="flex flex-col md:flex-row min-h-125 w-full font-sans mt-10">

        {/* Posters */}
        <motion.section
          initial={{ opacity: 0, x: -60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="bg-[#b8312e] w-full md:w-[35%] p-8 md:p-12 text-white"
        >
          <div className="flex justify-between items-center mb-8">
            <h2 className="text-3xl font-bold border-l-4 border-white pl-4 uppercase tracking-wider">
              Posters
            </h2>

          </div>

          <div className="space-y-6">
            <motion.div
              whileHover={{ scale: 1.03 }}
              className="relative aspect-square w-full overflow-hidden rounded-sm"
            >
              <img
                src="/co.jpeg.webp"
                alt="Biomass Plant"
                className="object-cover w-full h-96"
              />
            </motion.div>

            <div className="space-y-3">
              <h3 className="font-bold text-lg leading-tight uppercase">
                Clean Affordable Energy for Rural Households
              </h3>

              <p className="text-sm leading-relaxed opacity-90">
                Husk Power System uses novel biomass gratification technology
                to convert abundant rice husk into combustible gases.
              </p>
            </div>
          </div>
        </motion.section>

        {/* Campaigns */}
        <motion.section
          initial={{ opacity: 0, x: 60 }}
          whileInView={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7 }}
          viewport={{ once: true }}
          className="bg-[#0A1D56] w-full md:w-[65%] p-8 md:p-12 text-white"
        >
          <div className="flex justify-between items-center mb-10">
            <h2 className="text-3xl font-bold border-l-4 border-[#E87B1E] pl-4 uppercase tracking-wider">
              Conch Industrial Solution PVT. LTD
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">

            <motion.article
              whileHover={{ y: -6 }}
              className="space-y-4"
            >
              <div className="relative aspect-video w-full overflow-hidden rounded-sm bg-white">
                <img
                  src="/dis.jpeg"
                  alt="Discover India"
                  className="object-contain w-full h-full p-2"
                />
              </div>

              <div className="space-y-2">
                <h4 className="text-[#E87B1E] font-bold text-lg">
                  Discover India
                </h4>

                <p className="text-sm opacity-80 line-clamp-2">
                  A campaign designed to showcase the country's rich heritage,
                  vibrant ...
                </p>
              </div>
            </motion.article>

            <motion.article
              whileHover={{ y: -6 }}
              className="space-y-4"
            >
              <div className="relative aspect-video w-full overflow-hidden rounded-sm">
                <img
                  src="/cer.jpeg"
                  alt="Aatmanirbhar Bharat Utsav"
                  className="object-cover w-full h-full"
                />
              </div>

              <div className="space-y-2">
                <h4 className="text-[#E87B1E] font-bold text-lg">
                  Aatmanirbhar Bharat Utsav 2024
                </h4>

                <p className="text-sm opacity-80 line-clamp-2">
                  Union Minister of External Affairs, Dr. S. Jaishankar and
                  Union Commerce an...
                </p>
              </div>
            </motion.article>

          </div>
        </motion.section>

      </div>

    </section>
  );
}