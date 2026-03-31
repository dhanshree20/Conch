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
 

};

const FermenterProductPage = () => {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<keyof SpecsData>("spec1");

  const handleEnquiry = () => {
    router.push("/contact?product=PS-5");
  };

  const specsData: SpecsData = {
    spec1: [
    { label: "Model No", value: " Auger Type " },
    { label: "Type", value: "Auger Filler " },
    { label: "Contact Part", value: "SS 304" },
    { label: "Weight", value: "Online With Digital Control" },
    { label: "Sealing Type", value: "Central Seal" },
    { label: "Motar", value: "1 HP crompton" },
    { label: "Filling System", value: "Auger Filler" },
    { label: "Packaging Film", value: "Heat Sealable Laminated Film In Roll" },
    { label: "Max Film Roll Width", value: "180 MM TO 440 MM" },
    { label: "Sealing Machinisum", value: "INTERMITTEND FOR HORIZONTAL" },
    { label: "Product Contact Part", value: "SS-304" },
    { label: "Hopper Type", value: "SS304 FOOD GRADE" },
    { label: "Machine Body", value: "Ms Powder Coated" },
    { label: "ELECTRICAL COMPONENTS", value: "STANDARD QUALITY" },
    { label: "Machine Covers", value: "S.S 202" },
    { label: "Speed", value: "18-35 POUCH/MIN DEPEND ON GRAMAGES AND PRODUCTS FLOW"},
    { label: "Capacity", value: "10 GM TO 1000 GM" },
    { label: "MECHANICAL PART", value: "En Serise" },
    { label: "PHOTO CELL", value: "Panasonic / Multispan" },
    { label: "AC Driver", value: "Fuji" },
    { label: "PLC", value: "Fuji" },
    { label: "Micro View", value: "Fuji" },
    { label: "Pnumatic Cylinder", value: "Jenetics" },
    { label: "Pouch Collection", value: "INLINE (HORIZONTAL)CONVEYOR" },
    { label: "Temp. Controller", value: "Multispan" },
    { label: "Quick Speed Control By", value: "AC Drive" },
    ],
    spec2: [
    { label: "Model No", value: " Auger Type " },
    { label: "Type", value: "Auger Filler " },
    { label: "Contact Part", value: "SS 304" },
    { label: "Weight", value: "Online With Digital Control" },
    { label: "Sealing Type", value: "Central Seal" },
    { label: "Motar", value: "1 HP crompton" },
    { label: "Filling System", value: "Auger Filler" },
    { label: "Packaging Film", value: "Heat Sealable Laminated Film In Roll" },
    { label: "Max Film Roll Width", value: "180 MM TO 440 MM" },
    { label: "Sealing Machinisum", value: "INTERMITTEND FOR HORIZONTAL" },
    { label: "Product Contact Part", value: "SS-304" },
    { label: "Hopper Type", value: "SS304 FOOD GRADE" },
    { label: "Machine Body", value: "SS-202" },
    { label: "ELECTRICAL COMPONENTS", value: "STANDARD QUALITY" },
    { label: "Machine Covers", value: "S.S 304" },
    { label: "Speed", value: "6-8 POUCH/MIN"},
    { label: "Capacity", value: "5000 GM" },
    { label: "MECHANICAL PART", value: "En Serise" },
    { label: "PHOTO CELL", value: "Panasonic / Multispan" },
    { label: "AC Driver", value: "Fuji" },
    { label: "PLC", value: "Fuji" },
    { label: "Micro View", value: "Fuji" },
    { label: "Pnumatic Cylinder", value: "Jenetics" },
    { label: "Pouch Collection", value: "SS TRAY" },
    { label: "Temp. Controller", value: "Multispan" },
    { label: "Quick Speed Control By", value: "AC Drive" },
    ],
  
  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-gray-50 text-gray-800">
      
      {/* Top Section: Image and Description */}
      <section className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col md:flex-row mb-6">
        
        <div className="md:w-1/2 p-4 flex items-center justify-center bg-gray-100">
          <img 
            src="/auger1.jpeg" 
            alt="Fermenter Machine" 
            className="rounded-lg shadow-sm object-cover max-h-125"
          />
        </div>
        
        <div className="md:w-1/2 p-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Auger Filler</h1>
          
          <div className="space-y-4 leading-relaxed text-gray-700">
            <p>An auger filler is a type of filling machine designed to dispense dry powders and fine granular products using a rotating screw mechanism called an auger. As the auger rotates, it moves a precise amount of product from a hopper into containers such as bottles, pouches, or jars. This type of filler is widely used in industries like food, pharmaceuticals, and chemicals for products such as flour, spices, protein powder, and detergents. The speed and rotation of the auger control the quantity of material being filled, ensuring consistent dosing.</p>
            <p>One of the main advantages of auger fillers is their ability to handle a wide range of مسحوق-like materials with good accuracy and minimal spillage. They are especially effective for non-free-flowing or slightly cohesive powders that are difficult to measure by volume.</p>
            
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
          Auger Filler 1Kg
        </button>

        <button
          onClick={() => setActiveTab("spec2")}
          className={`px-4 py-2 rounded ${
            activeTab === "spec2"
              ? "bg-[#b8312e] text-white cursor-pointer"
              : "bg-gray-200"
          }`}
        >
           Auger Filler 5Kg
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