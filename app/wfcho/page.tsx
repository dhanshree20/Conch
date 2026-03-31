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

};

const FermenterProductPage = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<keyof SpecsData>("spec1");

  const handleEnquiry = () => {
    router.push("/contact?product=PS-5");
  };

  const specsData: SpecsData = {
    spec1: [
    { label: "Model No", value: "PNEUMATIC SINGLE HEAD" },
    { label: "Type", value: "CHUTTE TYPE" },
    { label: "Diamention", value: "3.5 x 5 x 10 FEET" },
    { label: "M/C Weight", value: "450 APPROX" },
    { label: "Power Supply", value: "230 Vac" },
    { label: "Motar", value: "0.5 Hp Single/Three Phase " },
    { label: "Plc", value: "TGS PUNE" },
    { label: "Temp.Count", value: "Multispan" },
    { label: "PNEUMATIC", value: "JENETIC / TECHNO" },
    { label: "I-mark", value: "Multispan" },
    { label: "Gearbox", value: "Alluminium Warm Gear" },
    { label: "M/C Part", value: "MS / SS / ALUMINIUM" },
    { label: "M/C Body", value: "MS POWDER COATED" },
    { label: "Side Cover", value: "Ss covering" },
    { label: "Contact Part", value: "Ss 304" },
    { label: "Plastic Weidth", value: "MIN. 180 MM – MAX. 360 MM" }, 
    { label: "Speed", value: "8 – 10 POUCH PER/MIN." },
    { label: "Sealing Type", value: "Center Seal" },
    { label: "Capacity", value: "10 GM TO 1000 GM(LOADCELL CAPACITY 10 KG)" },
    { label: "VFD", value: "FUJI / DELTA (IF APPLICABLE)" },
    ],
    spec2: [
    { label: "Model No", value: "PNEUMATIC DOUBLE HEAD" },
    { label: "Type", value: "CHUTTE TYPE" },
    { label: "Diamention", value: "3.5 x 5 x 10 FEET" },
    { label: "M/C Weight", value: "450 APPROX" },
    { label: "Power Supply", value: "230 Vac" },
    { label: "Motar", value: "0.5 Hp Single/Three Phase " },
    { label: "Plc", value: "TGS PUNE" },
    { label: "Temp.Count", value: "Multispan" },
    { label: "PNEUMATIC", value: "JENETIC / TECHNO" },
    { label: "I-mark", value: "Multispan" },
    { label: "Gearbox", value: "Alluminium Warm Gear" },
    { label: "M/C Part", value: "MS / SS / ALUMINIUM" },
    { label: "M/C Body", value: "MS POWDER COATED" },
    { label: "Side Cover", value: "Ss covering" },
    { label: "Contact Part", value: "Ss 304" },
    { label: "Plastic Weidth", value: "MIN. 180 MM – MAX. 360 MM" }, 
    { label: "Speed", value: "8 – 10 POUCH PER/MIN." },
    { label: "Sealing Type", value: "Center Seal" },
    { label: "Capacity", value: "10 GM TO 1000 GM(LOADCELL CAPACITY 10 KG)" },
    { label: "VFD", value: "FUJI / DELTA (IF APPLICABLE)" },
    ],
    spec3: [
    { label: "Model No", value: "PNEUMATIC FOUR HEAD" },
    { label: "Type", value: "CHUTTE TYPE" },
    { label: "Diamention", value: "3.5 x 5 x 10 FEET" },
    { label: "M/C Weight", value: "450 APPROX" },
    { label: "Power Supply", value: "230 Vac" },
    { label: "Motar", value: "0.5 Hp Single/Three Phase " },
    { label: "Plc", value: "TGS PUNE" },
    { label: "Temp.Count", value: "Multispan" },
    { label: "PNEUMATIC", value: "JENETIC / TECHNO" },
    { label: "I-mark", value: "Multispan" },
    { label: "Gearbox", value: "Alluminium Warm Gear" },
    { label: "M/C Part", value: "MS / SS / ALUMINIUM" },
    { label: "M/C Body", value: "MS POWDER COATED" },
    { label: "Side Cover", value: "Ss covering" },
    { label: "Contact Part", value: "Ss 304" },
    { label: "Plastic Weidth", value: "MIN. 180 MM – MAX. 360 MM" }, 
    { label: "Speed", value: "16 – 18 POUCH PER/MIN." },
    { label: "Sealing Type", value: "Center Seal" },
    { label: "Capacity", value: "10 GM TO 1000 GM(LOADCELL CAPACITY 10 KG)" },
    { label: "VFD", value: "FUJI / DELTA (IF APPLICABLE)" },
    ],
   
  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-gray-50 text-gray-800">
      
      {/* Top Section: Image and Description */}
      <section className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col md:flex-row mb-6">
        
        <div className="md:w-1/2 p-4 flex items-center justify-center bg-gray-100">
          <img 
            src="/2hwf.jpeg" 
            alt="Fermenter Machine" 
            className="rounded-lg shadow-sm object-cover max-h-125"
          />
        </div>
        
        <div className="md:w-1/2 p-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Weight Filler Machines</h1>
          
          <div className="space-y-4 leading-relaxed text-gray-700">
            <p>A weight filler is a type of filling machine that dispenses products into containers based on a predetermined weight rather than volume. It uses weighing systems, such as load cells, to measure the exact amount of material being filled, ensuring high accuracy and consistency. These machines are widely used in industries like food processing, agriculture, chemicals, and pharmaceuticals for products such as grains, powders, snacks, and liquids.</p>
            <p>One of the key benefits of weight fillers is their precision, especially when dealing with products that have variable density or irregular shapes. They are highly reliable for maintaining product quality and meeting packaging standards. Additionally, weight fillers can be integrated into automated production lines, improving efficiency and throughput.</p>
            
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
          PNEUMATIC SINGLE HEAD
        </button>

        <button
          onClick={() => setActiveTab("spec2")}
          className={`px-4 py-2 rounded ${
            activeTab === "spec2"
              ? "bg-[#b8312e] text-white cursor-pointer"
              : "bg-gray-200"
          }`}
        >
          PNEUMATIC DOUBLE HEAD
        </button>

        <button
          onClick={() => setActiveTab("spec3")}
          className={`px-4 py-2 rounded ${
            activeTab === "spec3"
              ? "bg-[#b8312e] text-white cursor-pointer"
              : "bg-gray-200"
          }`}
        >
          PNEUMATIC FOUR HEAD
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