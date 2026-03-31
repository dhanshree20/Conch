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
    { label: "Model No", value: "Pole H2" },
    { label: "Diamention", value: "1300 X 600 X 100 mm" },
    { label: "Weight", value: "220Kg ( Approx )" },
    { label: "Filling Range ", value: "5ml. To 100 ml." },
    { label: "Power", value: "01  H.P.Single Phase" },
    { label: "Filling Material", value: "Lassi ,Liquid Juice,Etc." },
    { label: "Filling System", value: "Solenoid wall 230 AC Control through Scensor" },
    { label: "Sealing System ", value: "Impulse Sealing" },
    { label: "Pouch Lenght", value: "1 To 8 " },
    { label: "Plastic Role Width", value: "68, 85, 95, 120, 140" },
    { label: "Machine body", value: "Ms powder coated" },
    { label: "covering", value: "Full SS Cover " },
    { label: "PLC", value: "Digital Volt Meter/ Digital counter" },
    { label: "Speed", value: "4800 Pouch/Hr." },
    { label: "Autostop", value: "Fully automatic system autostop for no liquid no plastic." },
    ],
    spec2: [
    { label: "Model No", value: "Polesar 1" },
    { label: "Diamention", value: "600 X 600 X 1000 mm" },
    { label: "Weight", value: "150Kg ( Approx )" },
    { label: "Filling Range ", value: "5ml. To 100 ml." },
    { label: "Power", value: "0.5  H.P.Single Phase" },
    { label: "Filling Material", value: "Lassi ,Liquid Juice,Etc." },
    { label: "Filling System", value: "Solenoid wall 230 AC Control through Scensor" },
    { label: "Sealing System ", value: "Impulse Sealing" },
    { label: "Pouch Lenght", value: "1 To 8 " },
    { label: "Plastic Role Width", value: "68, 85, 95, 120, 140" },
    { label: "Machine body", value: "Ms powder coated" },
    { label: "covering", value: "Full SS Cover " },
    { label: "PLC", value: "Digital Volt Meter/ Digital counter" },
    { label: "Speed", value: "2400 to 3000 Pouch/Hr." },
    { label: "Autostop", value: "Fully automatic system autostop for no liquid no plastic." },
    ],
    spec3: [
     { label: "Model No", value: "Polesar 2" },
    { label: "Diamention", value: "600 X 600 X 1000 mm" },
    { label: "Weight", value: "150Kg ( Approx )" },
    { label: "Filling Range ", value: "5ml. To 100 ml." },
    { label: "Power", value: "0.5  H.P.Single Phase" },
    { label: "Filling Material", value: "Lassi ,Liquid Juice,Etc." },
    { label: "Filling System", value: "Solenoid wall 230 AC Control through Scensor" },
    { label: "Sealing System ", value: "Impulse Sealing" },
    { label: "Pouch Lenght", value: "1 To 8 " },
    { label: "Plastic Role Width", value: "68, 85, 95, 120, 140" },
    { label: "Machine body", value: "Ms powder coated" },
    { label: "covering", value: "Front & Top in ss cover " },
    { label: "PLC", value: "Digital Volt Meter/ Digital counter" },
    { label: "Speed", value: "2400 to 3000 Pouch/Hr." },
    { label: "Autostop", value: "Fully automatic system autostop for no liquid no plastic." },
    ],
    spec4:[
     { label: "Model No", value: "Polesar 2" },
    { label: "Diamention", value: "600 X 600 X 1000 mm" },
    { label: "Weight", value: "150Kg ( Approx )" },
    { label: "Filling Range ", value: "5ml. To 100 ml." },
    { label: "Power", value: "0.5  H.P.Single Phase" },
    { label: "Filling Material", value: "Lassi ,Liquid Juice,Etc." },
    { label: "Filling System", value: "Solenoid wall 230 AC Control through Scensor" },
    { label: "Sealing System ", value: "Impulse Sealing" },
    { label: "Pouch Lenght", value: "1 To 8 " },
    { label: "Plastic Role Width", value: "68, 85, 95, 120, 140" },
    { label: "Machine body", value: "Ms powder coated" },
    { label: "PLC", value: "Digital Volt Meter/ Digital counter" },
    { label: "Speed", value: "2400 to 3000 Pouch/Hr." },
    { label: "Autostop", value: "Fully automatic system autostop for no liquid no plastic." },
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
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Pepsi Packaging Machine</h1>
          
          <div className="space-y-4 leading-relaxed text-gray-700">
            <p>A Pepsi machine, commonly known as a carbonated beverage dispenser or soda fountain, is designed to serve soft drinks like Pepsi, Coca-Cola, and other carbonated beverages quickly and efficiently. It works by mixing syrup, carbonated water, and sometimes flavorings in precise proportions before dispensing the drink into cups. These machines are widely used in restaurants, cafeterias, fast-food chains, and convenience stores to provide quick self-service or counter service to customers. The system often includes cooling units to keep the beverage chilled and carbonation regulators to maintain the right fizz.</p>
            <p>One of the main advantages of a Pepsi machine is convenience, allowing for fast service and consistent taste with minimal human intervention. They can dispense multiple flavors from a single unit, making them versatile for various beverage options.</p>
            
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
          Pole-H2
        </button>

        <button
          onClick={() => setActiveTab("spec2")}
          className={`px-4 py-2 rounded ${
            activeTab === "spec2"
              ? "bg-[#b8312e] text-white cursor-pointer"
              : "bg-gray-200"
          }`}
        >
          Polesar 1
        </button>

        <button
          onClick={() => setActiveTab("spec3")}
          className={`px-4 py-2 rounded ${
            activeTab === "spec3"
              ? "bg-[#b8312e] text-white cursor-pointer"
              : "bg-gray-200"
          }`}
        >
          Polesar 2
        </button>

        <button
          onClick={() => setActiveTab("spec4")}
          className={`px-4 py-2 rounded ${
            activeTab === "spec4"
              ? "bg-[#b8312e] text-white cursor-pointer"
              : "bg-gray-200"
          }`}
        >
        Polesar 3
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