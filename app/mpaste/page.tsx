"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";

type Spec = {
  label: string;
  value: string;
};

type SpecsData = {
  spec1: Spec[];
  spec2: Spec[];
  spec3: Spec[];
  spec4: Spec[];
};

const FermenterProductPage = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<keyof SpecsData>("spec1");

  const handleEnquiry = () => {
    router.push("/contact?product=PS-5");
  };

  const specsData: SpecsData = {
    spec1: [
    { label: "Model No", value: "PS-50" },
    { label: "Type", value: "MECHANICAL PASTE FILLER " },
    { label: "Diamention", value: "2.5*3*7 FEET" },
    { label: "Weight", value: "250KG ( APPROX )" },
    { label: "Power Supply", value: "230 VAC SINGLE PHASE, 3KW / INTERNAL SETTING FOR 24V" },
    { label: "Motar", value: "0.5 HP SINGLE PHASE (CROMPTON OR GODREJ)" },
    { label: "PIc", value: "MOTION CONTROL FOR STEPPER MOTOR(MAKE-TGS PUNE)" },
    { label: "Temp.Count", value: "Multispan" },
    { label: "I-mark", value: "Multispan" },
    { label: "Gearbox", value: "Alluminium Warm Gear" },
    { label: "M/C Part", value: "MS FABRICATED WITH POWDER COATED (DA GREY)" },
    { label: "Side Cover", value: "Ss 202" },
    { label: "Contact Part", value: "Ss 304" },
    { label: "Plastic Weidth", value: "Min. 120 Mm To Max. 220 Mm" },
    { label: "Filling System", value: "MECHANICAL PISTON WITH INJECTION FILLING" },
    { label: "Speed", value: "30-40 Ppm (According To Product Flow)" },
    { label: "Sealing Type", value: "Side or Center Seal" },
    { label: "Capacity", value: "5-25 OR 25-50 ML/GM" },
    { label: "PNEUMATIC", value: "NA" },
    ],
    spec2: [
      { label: "Model No", value: "PS-50-STP" },
    { label: "Type", value: "MECHANICAL PASTE FILLER WITH STEPPER MOTOR " },
    { label: "Diamention", value: "2.5*3*7 FEET" },
    { label: "Weight", value: "250KG ( APPROX )" },
    { label: "Power Supply", value: "230 VAC SINGLE PHASE, 3KW / INTERNAL SETTING FOR 24V" },
    { label: "Motar", value: "0.5 HP SINGLE PHASE (CROMPTON OR GODREJ)" },
    { label: "PIc", value: "MOTION CONTROL FOR STEPPER MOTOR(MAKE-TGS PUNE)" },
    { label: "Temp.Count", value: "Multispan" },
    { label: "I-mark", value: "Multispan" },
    { label: "Gearbox", value: "Alluminium Warm Gear" },
    { label: "M/C Part", value: "MS FABRICATED WITH POWDER COATED (DA GREY)" },
    { label: "Side Cover", value: "Ss 202" },
    { label: "Contact Part", value: "Ss 304" },
    { label: "Plastic Weidth", value: "Min. 120 Mm To Max. 220 Mm" },
    { label: "Filling System", value: "MECHANICAL PISTON WITH INJECTION FILLING" },
    { label: "Speed", value: "30-40 Ppm (According To Product Flow)" },
    { label: "Sealing Type", value: "Side or Center Seal" },
    { label: "Capacity", value: "5-25 OR 25-50 ML/GM" },
    { label: "PNEUMATIC", value: "NA" },
    ],
    spec3: [
    { label: "Model No", value: "PNEUMATIC LIQUID/PASTE MACHINE" },
    { label: "Type", value: "COLLER TYPE" },
    { label: "Diamention", value: "4 x 5 x 9 FEET" },
    { label: "Weight", value: "350KG ( APPROX )" },
    { label: "Power Supply", value: "230 VAC " },
    { label: "Motar", value: "1 HP SINGLE/THREE PHASE" },
    { label: "PIc", value: "TGS PUNE" },
    { label: "Temp.Count", value: "Multispan" },
    { label: "I-mark", value: "Multispan" },
    { label: "Gearbox", value: "Alluminium Warm Gear" },
    { label: "M/C Part", value: "MS FABRICATED WITH POWDER COATED (DA GREY)" },
    { label: "Side Cover", value: "SS COVERING" },
    { label: "Contact Part", value: "Ss 304" },
    { label: "Plastic Weidth", value: "Min. 2400 Mm To Max. 360 Mm" },
    { label: "Filling System", value: "MECHANICAL PISTON WITH INJECTION FILLING" },
    { label: "Speed", value: "5-6 POUCH PER/MIN" },
    { label: "Sealing Type", value: "Center Seal" },
    { label: "Capacity", value: "10- 100 ML" },
    { label: "PNEUMATIC", value: "JENETICS" },
    { label: "VFD", value: "FUJI / DELTA" },
    ],
    spec4:[
     { label: "Model No", value: "PNEUMATIC LIQUID/PASTE MACHINE" },
    { label: "Type", value: "CHUTTE TYPE" },
    { label: "Diamention", value: "3.5 x 5 x 8 FEET" },
    { label: "Weight", value: "350KG ( APPROX )" },
    { label: "Power Supply", value: "230 VAC " },
    { label: "Motar", value: "0.5 HP THREE PHASE" },
    { label: "PIc", value: "TGS PUNE" },
    { label: "Temp.Count", value: "Multispan" },
    { label: "I-mark", value: "Multispan" },
    { label: "Gearbox", value: "Alluminium Warm Gear" },
    { label: "M/C Part", value: "MS FABRICATED WITH POWDER COATED (DA GREY)" },
    { label: "Side Cover", value: "SS COVERING" },
    { label: "Contact Part", value: "Ss 304" },
    { label: "Plastic Weidth", value: "Min. 180 Mm To Max. 260 Mm" },
    { label: "Filling System", value: "MECHANICAL PISTON WITH INJECTION FILLING" },
    { label: "Speed", value: "10-15 POUCH PER/MIN" },
    { label: "Sealing Type", value: "Center Seal" },
    { label: "Capacity", value: "10- 100 ML" },
    { label: "PNEUMATIC", value: "JENETICS" },
    { label: "VFD", value: "FUJI / DELTA" },
    ]
  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-gray-50 text-gray-800">
      
      {/* Top Section: Image and Description */}
      <section className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col md:flex-row mb-6">
        
        <div className="md:w-1/2 p-4 flex items-center justify-center bg-gray-100">
          <img 
            src="/mcf.jpeg" 
            alt="Fermenter Machine" 
            className="rounded-lg shadow-sm object-cover max-h-125"
          />
        </div>
        
        <div className="md:w-1/2 p-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Paste Filler</h1>
          
          <div className="space-y-4 leading-relaxed text-gray-700">
           <p>A paste filler is a type of machine designed to dispense thick or semi-solid products, such as toothpaste, ketchup, sauces, creams, or gels, into tubes, jars, or bottles. It works using pistons, pumps, or auger systems to push the product precisely into the packaging, ensuring consistent fill volumes. Paste fillers are widely used in food, cosmetic, and pharmaceutical industries, where accuracy and hygiene are critical. The machines are often made with stainless steel components to prevent contamination and allow easy cleaning.</p>
            <p>One of the main advantages of a paste filler is its ability to handle viscous and sticky products with minimal waste. They ensure uniform packaging, maintain product integrity, and can be adjusted for different container sizes and fill volumes. These machines can also be automated for faster production, reducing manual labor and increasing efficiency.</p>
            
          </div>
        </div>
      </section>

      {/* Buttons centered below image + description */}
      <div className="flex justify-center gap-4 mb-10 flex-wrap">
        <button
          onClick={() => setActiveTab("spec1")}
          className={`px-4 py-2 rounded ${
            activeTab === "spec1"
              ? "bg-[#b8312e] text-white cursor-pointer"
              : "bg-gray-200"
          }`}
        >
         MECHANICAL PASTE FILLER
        </button>

        <button
          onClick={() => setActiveTab("spec2")}
          className={`px-4 py-2 rounded ${
            activeTab === "spec2"
              ? "bg-[#b8312e] text-white cursor-pointer"
              : "bg-gray-200"
          }`}
        >
          PS-50-STP
        </button>

        <button
          onClick={() => setActiveTab("spec3")}
          className={`px-4 py-2 rounded ${
            activeTab === "spec3"
              ? "bg-[#b8312e] text-white cursor-pointer"
              : "bg-gray-200"
          }`}
        >
         COLLER TYPE
        </button>

        <button
          onClick={() => setActiveTab("spec4")}
          className={`px-4 py-2 rounded ${
            activeTab === "spec4"
              ? "bg-[#b8312e] text-white cursor-pointer"
              : "bg-gray-200"
          }`}
        >
         CHUTTE TYPE
        </button>
      </div>

      {/* Bottom Section */}
      <section className="bg-white rounded-lg shadow-md p-8 border-t-4 border-[#b8312e]">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">
          Technical Specifications:
        </h2>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <tbody>
              {specsData[activeTab].map((spec: Spec, index: number) => (
                <tr
                  key={index}
                  className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
                >
                  <td className="py-3 px-4 font-bold text-slate-700 w-1/3 md:w-1/4">
                    {spec.label}:
                  </td>
                  <td className="py-3 px-4 text-gray-600">
                    {spec.value}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-8">
          <button
            onClick={handleEnquiry}
            className="bg-[#b8312e] cursor-pointer text-white font-bold py-3 px-8 rounded shadow-lg transition duration-300"
          >
            Enquiry Now
          </button>
        </div>
      </section>
    </div>
  );
};

export default FermenterProductPage;