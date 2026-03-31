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
    { label: "Model No", value: "POLESTAR 1500 " },
    { label: "Range", value: "200 ML/GM TO 1000 ML/GM" },
    { label: "Capacity", value: "1500 POUCHES PER HOUR" },
    { label: "PRODUCT TO PACK", value: "OIL / SUNFLOWER OIL / GROUNDNUT OIL/ PALM OIL / GHEE / VANASPATI" },
    { label: "TYPE OF MACHINE", value: "MECHANICAL AUTOMATIC OIL POUCH PACKING MACHINE" },
    { label: "SIZE", value: "900MM X 900MM X (1400MM+TANK 600MM) - L x W x H" },
    { label: "OIL FEEDING SYSTEMS", value: "GEARED PUMP WITH DRIVER CONTROL" },
    { label: "PACKAGING RANGE", value: "200ML TO 1000ML" },
    { label: "SPEED OF THE MACHINE", value: "1500 PPH" },
    { label: "PACKING MATERIAL", value: "LLDP/LLDPE 3 COLOR PRINTED MULTI LAYER" },
    { label: "FILM THICKNESS", value: "85 MICRONS TO 110MICRONS" },
    { label: "FILM WIDTH", value: "322- +/- 2 MM" },
    { label: "FILM ROLL WEIGHT", value: "15 TO 17 KGS" },
    { label: "TYPE OF SEAL", value: "VERTICAL OVERLAP / SIDE SEAL" },
    { label: "MATERIAL OF CONSTRUCTION", value: "S.S / M.S / ALUMINUM" },
    { label: "VERTICAL SEAL", value: "IMPULSE SYSTEM" },
    { label: "MOTOR / GEAR BOX", value: "STANDARD MAKE TRANSTECH GEARBOX" },
    { label: "ELECTRIC SUPPLY", value: "440V AC 3PHASE WITH NEUTRAL" },
    { label: "COOLING WATER REQUIREMENT", value: "100LTR AT 8°C MACHINE" },
    { label: "WEIGHT", value: "600KGS APPROX." },
    { label: "POWER CONSUMPTION", value: "2.5 K.W / HOUR MACHINE" },
    { label: "PLC", value: "VAMSI DIGITAL PLC VD-918" },
    { label: "POUCH COUNTER", value: "DISPLAY IN PLC" },
    ],
    spec2: [
    { label: "Model No", value: " Auger Type " },
    { label: "Type", value: "Auger Filler " },
    { label: "Contact Part", value: "SS 304" },
    { label: "Weight", value: "Online With Digital Control" },
    { label: "Sealing Type", value: "Central Seal" },
    { label: "Model No", value: "POLESTAR 3000 " },
    { label: "Range", value: "200 ML/GM TO 1000 ML/GM" },
    { label: "Capacity", value: "1500 POUCHES PER HOUR" },
    { label: "PRODUCT TO PACK", value: "OIL / SUNFLOWER OIL / GROUNDNUT OIL/ PALM OIL / GHEE / VANASPATI" },
    { label: "TYPE OF MACHINE", value: "MECHANICAL AUTOMATIC OIL POUCH PACKING MACHINE" },
    { label: "SIZE", value: "1850MM X 900MM X 2000" },
    { label: "OIL FEEDING SYSTEMS", value: "GEARED PUMP WITH DRIVER CONTROL" },
    { label: "PACKAGING RANGE", value: "200ML TO 1000ML" },
    { label: "SPEED OF THE MACHINE", value: "3000 PPH" },
    { label: "PACKING MATERIAL", value: "LLDP/LLDPE 3 COLOR PRINTED MULTI LAYER" },
    { label: "FILM THICKNESS", value: "85 MICRONS TO 110MICRONS" },
    { label: "FILM WIDTH", value: "322- +/- 2 MM" },
    { label: "FILM ROLL WEIGHT", value: "15 TO 22 KGS" },
    { label: "TYPE OF SEAL", value: "VERTICAL OVERLAP / SIDE SEAL" },
    { label: "MATERIAL OF CONSTRUCTION", value: "S.S / M.S / ALUMINUM" },
    { label: "VERTICAL SEAL", value: "IMPULSE SYSTEM" },
    { label: "MOTOR / GEAR BOX", value: "STANDARD MAKE TRANSTECH GEARBOX" },
    { label: "ELECTRIC SUPPLY", value: "440V AC 3PHASE WITH NEUTRAL" },
    { label: "COOLING WATER REQUIREMENT", value: "100LTR AT 8°C MACHINE" },
    { label: "WEIGHT", value: "12000KGS APPROX." },
    { label: "POWER CONSUMPTION", value: "4.5 K.W / HOUR MACHINE" },
    { label: "PLC", value: "VAMSI DIGITAL PLC VD-918" },
    { label: "POUCH COUNTER", value: "DISPLAY IN PLC" },
    ],
  
  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-gray-50 text-gray-800">
      
      {/* Top Section: Image and Description */}
      <section className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col md:flex-row mb-6">
        
        <div className="md:w-1/2 p-4 flex items-center justify-center bg-gray-100">
          <img 
            src="/oiil.jpeg" 
            alt="Fermenter Machine" 
            className="rounded-lg shadow-sm object-cover max-h-125"
          />
        </div>
        
        <div className="md:w-1/2 p-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Oil Packaging Machine</h1>
          
          <div className="space-y-4 leading-relaxed text-gray-700">
            <p>An oil filling machine is designed to accurately dispense edible or industrial oils into bottles, jars, or containers. It can handle different types of oils, such as cooking oil, olive oil, motor oil, or lubricants, ensuring precise filling volumes to reduce waste. These machines are widely used in food processing, automotive, and chemical industries, providing efficient and hygienic packaging. Most oil fillers are made from stainless steel to prevent contamination and corrosion, especially when handling edible oils.</p>
            <p>One of the key advantages of an oil filling machine is its accuracy and consistency, which helps maintain product quality and customer satisfaction. They can be automated for high-speed production lines, improving efficiency and reducing manual labor. Additionally, these machines can be adjusted for different container sizes and viscosities, making them versatile for various types of oils.</p>
            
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