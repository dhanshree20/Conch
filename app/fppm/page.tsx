"use client";
import { useRouter } from "next/navigation";
const FermenterProductPage = () => {
  const router = useRouter();

const handleEnquiry = () => {
  router.push("/contact?product= CHINA SERVO FLOW WRAP ");
};
  const technicalSpecs = [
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
  ];

  return (
    <div className="max-w-6xl mx-auto p-6 bg-gray-50 text-gray-800">
       
      {/* Top Section: Image and Description */}
      <section className="bg-white rounded-lg shadow-md overflow-hidden flex flex-col md:flex-row mb-10">
        <div className="md:w-1/2 p-4 flex items-center justify-center bg-gray-100">
          {/* Replace src with your actual image path */}
          <img 
            src="/mcf.jpeg" 
            alt="Fermenter Machine" 
            className="rounded-lg shadow-sm object-cover max-h-125"
          />
        </div>
        
        <div className="md:w-1/2 p-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">CHINA SERVO FLOW WRAP</h1>
          <p className="text-lg font-semibold text-slate-600 mb-4">Capacity: 1 Gm To 5 Gm</p>
          
          <div className="space-y-4 leading-relaxed text-gray-700">
            <p>
              A FFS (Form-Fill-Seal) pouch packaging machine is a type of equipment that forms pouches from a roll of film, fills them with the product, and seals them in a single automated process. It is widely used in the food, pharmaceutical, and chemical industries for packaging liquids, powders, granules, or pastes into sachets or stand-up pouches. The machine ensures precise filling, airtight sealing, and uniform pouch sizes, protecting the product from contamination and extending shelf life. FFS machines can handle different pouch types, including gusseted, flat, or spout pouches, depending on production needs.
            </p>
            
            <p>
              One of the main advantages of an FFS pouch packaging machine is its efficiency, as it combines multiple packaging steps into a single operation, saving time and labor. It provides consistent, high-quality packaging that enhances product presentation and reduces material waste. These machines are versatile and can be adjusted for various pouch sizes and product types, making them suitable for small or large-scale production.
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