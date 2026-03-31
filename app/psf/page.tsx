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
      { label: "Model No", value: "PS-5" },
    { label: "Type", value: "Mechanical Cup Filler With  Gear" },
    { label: "Diamention", value: "2.5x3x7 Feet" },
    { label: "Weight", value: "250Kg ( Approx )" },
    { label: "Power Supply", value: "230 Vac Single Phase, 3Kw" },
    { label: "Motar", value: "0.5 Hp Single Phase (Crompton Or Godrej)" },
    { label: "PIc", value: "Digital Controller" },
    { label: "Temp.Count", value: "Multispan" },
    { label: "I-mark", value: "Multispan" },
    { label: "Gearbox", value: "Alluminium Warm Gear" },
    { label: "M/C Part", value: "Ms Fabricated With Powder Coated (Da Grey)" },
    { label: "Side Cover", value: "Ss 202" },
    { label: "Contact Part", value: "Ss 304" },
    { label: "Plastic Weidth", value: "Min. 120 Mm To Max. 220 Mm" },
    { label: "Filling System", value: "Valumatric (Fidding With round hopper)" },
    { label: "Speed", value: "30-40 Ppm (According To Product Flow)" },
    { label: "Sealing Type", value: "Side or Center Seal" },
    { label: "Capacity", value: "1 Gm To 5 Gm" },
    { label: "Price", value: "1,15,000" },
    ],
    spec2: [
      { label: "Model No", value: "PS-5-V" },
    { label: "Type", value: "Mechanical  Cup Filler With  Gear & Vibrator" },
    { label: "Diamention", value: "2.5x3x7 Feet" },
    { label: "Weight", value: "250Kg ( Approx )" },
    { label: "Power Supply", value: "230 Vac Single Phase, 3Kw " },
    { label: "Motar", value: "0.5 Hp Single Phase (Crompton Or Godrej)" },
    { label: "PIc", value: "Digital Controller" },
    { label: "Temp.Count", value: "Multispan" },
    { label: "I-mark", value: "Multispan" },
    { label: "Gearbox", value: "Alluminium Warm Gear" },
    { label: "M/C Part", value: "Ms Fabricated With Powder Coated (Da Grey)" },
    { label: "Side Cover", value: "Ss 202" },
    { label: "Contact Part", value: "Ss 304" },
    { label: "Plastic Weidth", value: "Min. 120 Mm To Max. 220 Mm" },
    { label: "Filling System", value: "Valumatric (Fidding With round hopper)" },
    { label: "Speed", value: "30-40 Ppm (According To Product Flow)" },
    { label: "Sealing Type", value: "Side or Center Seal" },
    { label: "Capacity", value: "1 Gm To 5 Gm" },
    { label: "Price", value: "1,25,000" },
    ],
    spec3: [
      { label: "Model No", value: "PS-5-STP" },
    { label: "Type", value: "Mechanical Cup Filler With  Gear" },
    { label: "Diamention", value: "2.5x3x7 Feet" },
    { label: "Weight", value: "250Kg ( Approx )" },
    { label: "Power Supply", value: "230 Vac Single Phase, 3Kw" },
    { label: "Motar", value: "0.5 Hp Single Phase (Crompton Or Godrej)" },
    { label: "PIc", value: "Digital Controller" },
    { label: "Temp.Count", value: "Multispan" },
    { label: "I-mark", value: "Multispan" },
    { label: "Gearbox", value: "Alluminium Warm Gear" },
    { label: "M/C Part", value: "Ms Fabricated With Powder Coated (Da Grey)" },
    { label: "Side Cover", value: "Ss 202" },
    { label: "Contact Part", value: "Ss 304" },
    { label: "Plastic Weidth", value: "Min. 120 Mm To Max. 220 Mm" },
    { label: "Filling System", value: "Valumatric (Fidding With round hopper)" },
    { label: "Speed", value: "30-40 Ppm (According To Product Flow)" },
    { label: "Sealing Type", value: "Side or Center Seal" },
    { label: "Capacity", value: "1 Gm To 5 Gm" },
    { label: "Price", value: "1,35,000" },
    ],
    spec4:[
      { label: "Model No", value: "PS-5-STP-V" },
    { label: "Type", value: "Mechanical Cup Filler With  Gear" },
    { label: "Diamention", value: "2.5x3x7 Feet" },
    { label: "Weight", value: "250Kg ( Approx )" },
    { label: "Power Supply", value: "230 Vac Single Phase, 3Kw" },
    { label: "Motar", value: "0.5 Hp Single Phase (Crompton Or Godrej)" },
    { label: "PIc", value: "Digital Controller" },
    { label: "Temp.Count", value: "Multispan" },
    { label: "I-mark", value: "Multispan" },
    { label: "Gearbox", value: "Alluminium Warm Gear" },
    { label: "M/C Part", value: "Ms Fabricated With Powder Coated (Da Grey)" },
    { label: "Side Cover", value: "Ss 202" },
    { label: "Contact Part", value: "Ss 304" },
    { label: "Plastic Weidth", value: "Min. 120 Mm To Max. 220 Mm" },
    { label: "Filling System", value: "Valumatric (Fidding With round hopper)" },
    { label: "Speed", value: "30-40 Ppm (According To Product Flow)" },
    { label: "Sealing Type", value: "Side or Center Seal" },
    { label: "Capacity", value: "1 Gm To 5 Gm" },
    { label: "Price", value: "1,45,000" },
    ]
  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-gray-50 text-gray-800">
      
      {/* Top Section: Image and Description */}
      <section className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col md:flex-row mb-6">
        
        <div className="md:w-1/2 p-4 flex items-center justify-center bg-gray-100">
          <img 
            src="/pepsi.jpeg" 
            alt="Fermenter Machine" 
            className="rounded-lg shadow-sm object-cover max-h-125"
          />
        </div>
        
        <div className="md:w-1/2 p-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Polestar Machanical</h1>
          
          <div className="space-y-4 leading-relaxed text-gray-700">
            <p>
              Polestar is a Swedish electric vehicle brand that focuses on performance and modern engineering. Its mechanical system is centered around an electric powertrain, which replaces the traditional engine with one or more electric motors powered by a battery pack. These motors deliver instant torque, giving quick acceleration and smooth driving. Unlike petrol cars, Polestar vehicles use a simple single-speed transmission, reducing mechanical complexity and maintenance needs.
            </p>
            <p>
              In addition to the powertrain, Polestar cars have advanced mechanical features like strong chassis design, responsive suspension, and efficient braking systems. The battery is placed low in the vehicle, improving balance and stability while driving. They also use regenerative braking, which converts energy back into electricity to recharge the battery.
            </p>
            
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
          PS-5
        </button>

        <button
          onClick={() => setActiveTab("spec2")}
          className={`px-4 py-2 rounded ${
            activeTab === "spec2"
              ? "bg-[#b8312e] text-white cursor-pointer"
              : "bg-gray-200"
          }`}
        >
          PS-5-V
        </button>

        <button
          onClick={() => setActiveTab("spec3")}
          className={`px-4 py-2 rounded ${
            activeTab === "spec3"
              ? "bg-[#b8312e] text-white cursor-pointer"
              : "bg-gray-200"
          }`}
        >
          PS-5-STP
        </button>

        <button
          onClick={() => setActiveTab("spec4")}
          className={`px-4 py-2 rounded ${
            activeTab === "spec4"
              ? "bg-[#b8312e] text-white cursor-pointer"
              : "bg-gray-200"
          }`}
        >
         PS-5-STP-V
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