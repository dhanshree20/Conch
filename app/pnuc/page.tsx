"use client";
import { useRouter } from "next/navigation";
const FermenterProductPage = () => {
  const router = useRouter();

const handleEnquiry = () => {
  router.push("/contact?product=Chutte Type");
};
  const technicalSpecs = [
    { label: "Model No", value: " Chutte Type " },
    { label: "Type", value: "Pnuematic Cup Filler " },
    { label: "Diamention", value: "3.5 X 4 X 8 FEET" },
    { label: "Weight", value: "350Kg ( Approx )" },
    { label: "Power Supply", value: "230 Vac Single Phase, 3kw / Internal Setting For 24v" },
    { label: "Motar", value: "0.5 Hp Single / Three Phase" },
    { label: "Plc", value: "Multispan" },
    { label: "Temp.Count", value: "Multispan" },
    { label: "I-mark", value: "Multispan" },
    { label: "Gearbox", value: "Alluminium Warm Gear" },
    { label: "VFD", value: "Fuji / Delta (If Applicable )" },
    { label: "Pneumatic", value: "Jenetic" },
    { label: "Machine Body", value: "Ms Powder Coated" },
    { label: "Machine Part", value: "M.S / Casting / S,S" },
    { label: "Covers", value: "S.S Covering" },
    { label: "Speed", value: "20 – 25 Pouch Per/Min" },
    { label: "Capacity", value: "10 – 50 Gm or 50-200 Gm" },
    { label: "Price", value: "2,50,000" },
  ];

  return (
    <div className="max-w-6xl mx-auto p-6 bg-gray-50 text-gray-800">
       
      {/* Top Section: Image and Description */}
      <section className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col md:flex-row mb-10">
        <div className="md:w-1/2 p-4 flex items-center justify-center bg-gray-100">
          {/* Replace src with your actual image path */}
          <img 
            src="/pnpf.jpeg" 
            alt="Fermenter Machine" 
            className="rounded-lg shadow-sm object-cover max-h-125"
          />
        </div>
        
        <div className="md:w-1/2 p-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Pnuematic Cup Filler </h1>
          <p className="text-lg font-semibold text-slate-600 mb-4">Capacity: 10 – 50 Gm or 50-200 Gm</p>
          
          <div className="space-y-4 leading-relaxed text-gray-700">
            <p>
             A pneumatic cup filler is a type of filling machine that uses compressed air to dispense liquids, semi-liquids, or powders into cups with high precision. It is commonly used in industries such as food and beverage, pharmaceuticals, and cosmetics for packaging products like yogurt, sauces, creams, and gels. The system operates through air-driven pistons or valves, which control the flow and volume of the material being filled. This technology is valued for its simplicity, reliability, and ability to maintain consistent filling levels.
            </p>
            
            <p>
              One of the main advantages of pneumatic cup fillers is their low maintenance and ease of operation, since they do not rely heavily on complex electrical components. They are also cost-effective and suitable for small to medium-scale production setups. Additionally, these machines can be adjusted for different cup sizes and fill volumes, making them versatile for various applications
            </p>
          </div>
        </div>
      </section>

      {/* Bottom Section: Technical Specifications */}
      <section className="bg-white rounded-lg shadow-md p-8 border-t-4 border-[#b8312e]">
        <h2 className="text-2xl font-bold text-slate-800 mb-6">Technical Specifications:</h2>
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <tbody>
              {technicalSpecs.map((spec, index) => (
                <tr key={index} className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                  <td className="py-3 px-4 font-bold text-slate-700 w-1/3 md:w-1/4">{spec.label}:</td>
                  <td className="py-3 px-4 text-gray-600">{spec.value}</td>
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