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
            src="/semi.jpeg" 
            alt="Fermenter Machine" 
            className="rounded-lg shadow-sm object-cover max-h-125"
          />
        </div>
        
        <div className="md:w-1/2 p-8">
          <h1 className="text-3xl font-bold text-slate-800 mb-2">Semi-Automatic Filling</h1>
          
          
          <div className="space-y-4 leading-relaxed text-gray-700">
            <p>
              A semi-automatic filling and packing machine is a type of equipment that assists in filling and packaging products while still requiring some manual intervention. It can handle liquids, powders, granules, or pastes and is commonly used in food, pharmaceutical, and cosmetic industries. Operators typically load the product or containers and start the machine, which then fills and seals the packaging with accuracy and efficiency. These machines are designed to improve productivity compared to fully manual methods while remaining more affordable and flexible than fully automatic systems.
            </p>
            
            <p>
             One of the main advantages of a semi-automatic filling and packing machine is its balance between efficiency and cost, making it ideal for small to medium-scale production. It provides better accuracy and consistency than manual filling while still allowing operators to manage different container sizes or product types easily.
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