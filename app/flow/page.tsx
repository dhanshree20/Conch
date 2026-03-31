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
    { label: "Model No", value: "MECHANICAL " },
    { label: "Type", value: " HORIZONTAL FLOW WRAP FULLY AUTOMATIC PACKING MACHINE" },
    { label: "Diamention", value: "ACCORDING TO PRODUCT" },
    { label: "Motar", value: "0.5 HP SINGLE /  THREE PHASE" },
    { label: "VFD", value: "NA" },
    { label: "Temp.Count", value: "MULTISPAN/SUB ZERO" },
    { label: "I-mark", value: "YES" },
    { label: "Gearbox", value: "Alluminium Warm Gear" },
    { label: "PLC", value: "TGS" },
    { label: "Machine Body", value: "MS POWDER COATED" },
    { label: "Cover", value: "Ss covering" },
    { label: "Pnumetic", value: "NA" },
    { label: "MACHINE PART", value: "M.S / CASTING /ALLUMINIUM" },
    { label: "Speed", value: "30 - 40 POUCH PER/MIN" },
    { label: "CONVEYOR LENGTH ", value: "6.5 FEET." },
    ],
    spec2: [
     { label: "Model No", value: "SERVO BASED " },
    { label: "Type", value: " HORIZONTAL FLOW WRAP FULLY AUTOMATIC PACKING MACHINE" },
    { label: "Diamention", value: "ACCORDING TO PRODUCT" },
    { label: "Motar", value: "CROMPTON/HAVELLS" },
    { label: "VFD", value: "NA" },
    { label: "Temp.Count", value: "P.I.D. MULTISPAN.WITH DELTA DRIVE SYSTEM." },
    { label: "I-mark", value: "YES" },
    { label: "Gearbox", value: "Alluminium Warm Gear" },
    { label: "PLC", value: "P.L.C. BASED" },
    { label: "Machine Body", value: "MS POWDER COATED" },
    { label: "Cover", value: "Ss covering" },
    { label: "Pnumetic", value: "NA" },
    { label: "MACHINE PART", value: "M.S / CASTING /ALLUMINIUM" },
    { label: "Speed", value: "70- 80 POUCHES PER MINUTE.WITH SARVO MOTOR" },
    { label: "CONVEYOR LENGTH ", value: "6.5 FEET." },
    ],
    spec3: [
   { label: "Model No", value: "CHINA SERVO FLOW WRAP " },
    { label: "Type", value: " HORIZONTAL FLOW WRAP FULLY AUTOMATIC PACKING MACHINE" },
    { label: "Diamention", value: "ACCORDING TO PRODUCT" },
    { label: "Motar", value: "" },
    { label: "VFD", value: "" },
    { label: "Temp.Count", value: "" },
    { label: "I-mark", value: "YES" },
    { label: "Gearbox", value: "" },
    { label: "PLC", value: "H.M.I. 7 INCHES (DELTA)" },
    { label: "Machine Body", value: "MS POWDER COATED" },
    { label: "Cover", value: "Ss covering" },
    { label: "Pnumetic", value: "" },
    { label: "MACHINE PART", value: "M.S / CASTING /ALLUMINIUM" },
    { label: "Speed", value: "" },
    { label: "CONVEYOR LENGTH ", value: "6.5 FEET." },
    ],
   
  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-gray-50 text-gray-800">
      
      {/* Top Section: Image and Description */}
      <section className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col md:flex-row mb-6">
        
        <div className="md:w-1/2 p-4 flex items-center justify-center bg-gray-100">
          <img 
            src="/flow.jpeg" 
            alt="Fermenter Machine" 
            className="rounded-lg shadow-sm object-cover max-h-125"
          />
        </div>
        
        <div className="md:w-1/2 p-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Polestar Machanical</h1>
          
          <div className="space-y-4 leading-relaxed text-gray-700">
            <p>A flow wrap machine is a type of packaging equipment used to wrap individual products or groups of products in a continuous film, creating a sealed package. The product is fed into the machine, and a roll of flexible film wraps around it, with the machine sealing and cutting the film to form a neat package. Flow wrap machines are widely used in food, pharmaceutical, and consumer goods industries for packaging items like candies, biscuits, medical devices, and small hardware. The process ensures protection from contamination, moisture, and damage during storage and transport.</p>
            <p>One of the main advantages of flow wrap machines is their speed and efficiency, allowing high-volume packaging with minimal manual labor. They provide a clean, uniform appearance, which enhances product presentation and shelf appeal. These machines can handle various product shapes and sizes, making them versatile for different packaging needs.</p>
            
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
         MECHANICAL
        </button>

        <button
          onClick={() => setActiveTab("spec2")}
          className={`px-4 py-2 rounded ${
            activeTab === "spec2"
              ? "bg-[#b8312e] text-white cursor-pointer"
              : "bg-gray-200"
          }`}
        >
          SERVO BASED
        </button>

        <button
          onClick={() => setActiveTab("spec3")}
          className={`px-4 py-2 rounded ${
            activeTab === "spec3"
              ? "bg-[#b8312e] text-white cursor-pointer"
              : "bg-gray-200"
          }`}
        >
          CHINA SERVO FLOW WRAP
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