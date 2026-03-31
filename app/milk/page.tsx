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
    { label: "Model No", value: "Single Head" },
    { label: "PRODUCT TO PACK", value: "Milk/Butter Milk/Soft Drinks" },
    { label: "TYPE OF MACHINE", value: "Fully Automatic Signle Head Mechanically Controls Through Plc And Individual Operation" },
    { label: "FEEDING SYSTEMS", value: "Gravity Flow" },
    { label: "PACKAGING RANGE", value: "200/500/1000 Ml" },
    { label: "ACCURACY IN VOLUME", value: "Add / Sub 0.5% Of The Quantity Packed" },
    { label: "ACCURACY IN LENGTH", value: "Add / Sub 2mm For All Width" },
    { label: "SPEED OF THE MACHINE", value: "1200 Pouch Per Hour – 250 Ml 1200 Pouch Per Hour - 500 Ml 1200 Pouch Per Hour 1000ml" },
    { label: "PACKING MATERIAL", value: "Lldp/Lldpe 3 Color Printed Or Non Printed" },
    { label: "FILM THICKNESS", value: "60 To 65 Microns" },
    { label: "FILM WIDTH", value: "325- +/- 2mm" },
    { label: "FILM ROLL WEIGHT", value: "15 To 17 Kg" },
    { label: "TYPE OF SEAL", value: "Vertical Overlap / Round Import" },
    { label: "MATERIAL OF CONSTRUCTION", value: "S.S / M.S / Aluminum" },
    { label: "INJECTION SYSTEM", value: "As Per Customers Requirement (Magnetic Or Pneumatic)" },
    { label: "HORIZONTAL/VERTICAL SEAL", value: "Impulse System" },
    { label: "ELECTRIC CONTROL PANEL", value: "As Per Industrial Standard" },
    { label: "MOTOR / GEAR BOX", value: "Standard Make Trans Tech" },
    { label: "ELECTRIC SUPPLY", value: "A) For Variable Speed, 1 Phase With Regulated Voltage And Neutral. B) For Constant Speed, 3 Phase With Regulated Voltage And Neutral." },
    { label: "COOLING WATER REQUIREMENT", value: "Normal Water" },
    { label: "AIR PRESSURE REQUIREMENT", value: "Nil" },
    { label: "MACHINE POWER CONSUMPTION", value: "4.5 K.W / Hour" },
    { label: "MOVEMENT / OPERATION", value: "Cam Operated Mechanicals" },
    { label: "MACHINE WEIGHT", value: "550 Kgs Approx." },
    { label: "PLC", value: "Vamsi Digitals Plc" },
    { label: "POUCH COUNTER / ALARM", value: "Including With Plc" },
    ],
    spec2: [
    { label: "Model No", value: "Double Head" },
    { label: "PRODUCT TO PACK", value: "Milk/Butter Milk/Soft Drinks" },
    { label: "TYPE OF MACHINE", value: "Fully Automatic twin Head Mechanically Controls Through Plc And Individual Operation" },
    { label: "FEEDING SYSTEMS", value: "Gravity Flow" },
    { label: "PACKAGING RANGE", value: "200/500/1000 Ml" },
    { label: "ACCURACY IN VOLUME", value: "Add / Sub 0.5% Of The Quantity Packed" },
    { label: "ACCURACY IN LENGTH", value: "Add / Sub 2mm For All Width" },
    { label: "SPEED OF THE MACHINE", value: "5000 pouch per hour -500 ml 3600 pouch per hour -1000ml " },
    { label: "PACKING MATERIAL", value: "Lldp/Lldpe 3 Color Printed Or Non Printed" },
    { label: "FILM THICKNESS", value: "40 to 55 microns" },
    { label: "FILM WIDTH", value: "325- +/- 2mm" },
    { label: "FILM ROLL WEIGHT", value: "15 To 17 Kg" },
    { label: "TYPE OF SEAL", value: "Vertical Overlap / Round Import" },
    { label: "MATERIAL OF CONSTRUCTION", value: "S.S / M.S / Aluminum" },
    { label: "INJECTION SYSTEM", value: "As Per Customers Requirement (Magnetic Or Pneumatic)" },
    { label: "HORIZONTAL/VERTICAL SEAL", value: "Impulse System" },
    { label: "ELECTRIC CONTROL PANEL", value: "As Per Industrial Standard" },
    { label: "MOTOR / GEAR BOX", value: "Standard Make Trans Tech" },
    { label: "ELECTRIC SUPPLY", value: "A) For Variable Speed, 1 Phase With Regulated Voltage And Neutral. B) For Constant Speed, 3 Phase With Regulated Voltage And Neutral." },
    { label: "COOLING WATER REQUIREMENT", value: "Normal Water" },
    { label: "AIR PRESSURE REQUIREMENT", value: "Nil" },
    { label: "MACHINE POWER CONSUMPTION", value: "4.5 K.W / Hour" },
    { label: "MOVEMENT / OPERATION", value: "Cam Operated Mechanicals" },
    { label: "MACHINE WEIGHT", value: "980kgs Approx." },
    { label: "PLC", value: "Vamsi Digitals Plc" },
    { label: "POUCH COUNTER / ALARM", value: "Including With Plc" },
    ],
  
  };

  return (
    <div className="max-w-6xl mx-auto p-6 bg-gray-50 text-gray-800">
      
      {/* Top Section: Image and Description */}
      <section className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col md:flex-row mb-6">
        
        <div className="md:w-1/2 p-4 flex items-center justify-center bg-gray-100">
          <img 
            src="/milk.jpeg" 
            alt="Fermenter Machine" 
            className="rounded-lg shadow-sm object-cover max-h-125"
          />
        </div>
        
        <div className="md:w-1/2 p-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Milk Packaging Machine</h1>
          
          <div className="space-y-4 leading-relaxed text-gray-700">
            <p>A milk filling machine is a type of equipment used to package milk into bottles, pouches, or cartons with accuracy and hygiene. It can handle different types of milk, including pasteurized, UHT, or flavored milk, ensuring the right volume is filled every time. These machines are widely used in dairy processing plants and milk distribution businesses to improve efficiency and reduce manual labor. Most milk fillers are designed with stainless steel components to maintain cleanliness and prevent contamination.</p>
            <p>One of the key advantages of a milk filling machine is its ability to maintain product quality and hygiene, which is crucial for dairy products. They can operate continuously on production lines, increasing output while minimizing spillage and waste. Additionally, modern milk fillers can be automated and adjusted for different packaging sizes, making them versatile for various production needs</p>
            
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
          Milk 1Kg
        </button>

        <button
          onClick={() => setActiveTab("spec2")}
          className={`px-4 py-2 rounded ${
            activeTab === "spec2"
              ? "bg-[#b8312e] text-white cursor-pointer"
              : "bg-gray-200"
          }`}
        >
           Milk 5Kg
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