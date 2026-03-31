"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import { Mail, Phone, MapPin } from "lucide-react";
import Cont from "../components/Cont";
import { motion } from "framer-motion";
import { useSearchParams } from "next/navigation";

 const ContactPage = () => {   
  const searchParams = useSearchParams();
  const productName = searchParams.get("product") || "";
  const [form, setForm] = useState({
    name: "",
    email: "",
    company: productName,
    message: "",
  });

  const handleChange = (
    e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };


  const fadeUp = {
    hidden: { opacity: 0, y: 50 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.8 } },
  };

  const staggerContainer = {
    hidden: {},
    visible: { transition: { staggerChildren: 0.2 } },
  };

  return (
    <>
      <Cont />

      <div className=" bg-white text-black">
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1 }}
          className="text-center bg-[url('/oil-bg.jpg')] bg-cover bg-center relative"
        >
          <div className="absolute inset-0 bg-white"></div>
        </motion.section>

        <motion.section
          className="py-10 px-6 md:px-20 bg-white text-black"
          variants={staggerContainer}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold mb-4">Get In Touch</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              We'd love to hear from you. Send us a message and our team will get back
              to you as soon as possible.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-12">
            <motion.div
              variants={fadeUp}
              className="bg-white/5 backdrop-blur-xl p-10 rounded-3xl border border-white/10 shadow-2xl"
            >
              <h3 className="text-3xl font-semibold mb-10">Contact Information</h3>
              <div className="space-y-8">
                <div className="flex items-center gap-5 group">
                  <div className="bg-blue-500/20 p-4 rounded-xl group-hover:bg-blue-500 transition">
                    <Phone className="text-blue-400 group-hover:text-white" />
                  </div>
                  <div>
                    <p className="text-black text-sm">Phone</p>
                    <p className="text-lg font-medium">+91 9766138282</p>
                  </div>
                </div>

                <div className="flex items-center gap-5 group">
                  <div className="bg-yellow-500/20 p-4 rounded-xl group-hover:bg-yellow-500 transition">
                    <Mail className="text-yellow-400 group-hover:text-white" />
                  </div>
                  <div>
                    <p className="text-black text-sm">Email</p>
                    <p className="text-lg font-medium">conchpackaging@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-5 group">
                  <div className="bg-green-500/20 p-4 rounded-xl group-hover:bg-green-500 transition">
                    <MapPin className="text-green-400 group-hover:text-white" />
                  </div>
                  <div>
                    <p className="text-black text-sm">Location</p>
                    <p className="text-lg font-medium">
                      S.N.232/1, Sharma Building Pune-Nashik Road, Opp Bank Of Baroda,
                      Bhosari, Pune 411039.
                    </p>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              variants={fadeUp}
              className="bg-white/5 backdrop-blur-xl p-10 rounded-3xl border border-white/10 shadow-2xl"
            >
              <h3 className="text-3xl font-semibold mb-8">Send a Message</h3>
              <form className="space-y-6">
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name"
                  value={form.name}
                  onChange={handleChange}
                  className="w-full p-4 text-black rounded-xl bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />

                <input
                  type="email"
                  name="email"
                  placeholder="Email Address"
                  value={form.email}
                  onChange={handleChange}
                  className="w-full p-4 rounded-xl text-black bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />

                <input
                  type="text"
                  name="company" // fixed name
                  placeholder="Product Name"
                  value={form.company}
                  onChange={handleChange}
                  className="w-full p-4 rounded-xl text-black bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <textarea
                  name="message"
                  placeholder="Your Message"
                  rows={5}
                  value={form.message}
                  onChange={handleChange}
                  className="w-full p-4 rounded-xl bg-white/10 border border-white/20 focus:outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />

                <button
                      type="button"
                      onClick={() => {
                        const message = `Hello, I have an inquiry.

                    Name: ${form.name}
                    Email: ${form.email}
                    Product: ${form.company}
                    Message: ${form.message}`;

                        const encodedMessage = encodeURIComponent(message);

                        window.open(
                          `https://wa.me/919766138282?text=${encodedMessage}`,
                          "_blank"
                        );
                      }}
                      className="w-full text-white bg-[#b8312e] hover:scale-[1.02] transition transform py-4 rounded-xl font-semibold shadow-lg"
                    >
                      Submit Inquiry
                    </button>
              </form>
            </motion.div>
          </div>

          <motion.div
            variants={fadeUp}
            className="mt-20 rounded-3xl overflow-hidden border border-white/10 shadow-2xl"
          >
            <iframe
              src="https://maps.google.com/maps?q=S.N.232/1,Sharma%20Building,Pune-Nashik%20Road,Opp%20Bank%20Of%20Baroda,Bhosari,Pune%20411039&output=embed"
              width="100%"
              height="400"
              loading="lazy"
              className="w-full"
            ></iframe>
          </motion.div>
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
    </>
  );
}

export default ContactPage;