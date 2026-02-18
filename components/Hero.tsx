
import React, { useState } from 'react';
import { Car, Home, Building2, UserCircle, Dog, Bike, Heart } from 'lucide-react';

const insuranceTypes = [
  { id: 'auto', label: 'Auto', icon: Car },
  { id: 'home', label: 'Home', icon: Home },
  { id: 'condo', label: 'Condo', icon: Building2 },
  { id: 'renters', label: 'Renters', icon: UserCircle },
  { id: 'pet', label: 'Pet', icon: Dog },
  { id: 'motorcycle', label: 'Motorcycle', icon: Bike },
  { id: 'life', label: 'Life', icon: Heart },
];

export const Hero: React.FC = () => {
  const [selected, setSelected] = useState('auto');

  return (
    <section className="bg-white pt-12 pb-20">
      <div className="max-w-5xl mx-auto px-4 text-center">
        <h1 className="text-3xl md:text-5xl font-light text-gray-800 mb-4">
          You could save when you <span className="text-[#007A9B] border-b-2 border-[#007A9B]">bundle insurance</span><sup>1</sup>
        </h1>
        <p className="text-gray-600 mb-10 text-lg">
          Savings made simple when you only pay for <span className="font-bold italic">what you need</span>.
        </p>

        {/* Icon Grid */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {insuranceTypes.map((item) => (
            <button
              key={item.id}
              onClick={() => setSelected(item.id)}
              className={`flex flex-col items-center justify-center w-24 h-24 border rounded transition-all duration-200 ${
                selected === item.id 
                  ? 'border-[#007A9B] text-[#007A9B] shadow-md scale-105 bg-blue-50/30' 
                  : 'border-gray-200 text-gray-400 hover:border-gray-400'
              }`}
            >
              <item.icon className="mb-2" size={28} />
              <span className="text-xs font-bold uppercase tracking-tighter">{item.label}</span>
              {selected === item.id && <div className="mt-1 text-[#007A9B] font-bold">✓</div>}
            </button>
          ))}
        </div>

        {/* Input area */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <input 
            type="text" 
            placeholder="ZIP Code" 
            className="w-full sm:w-64 px-4 py-3 border border-gray-300 rounded focus:ring-2 focus:ring-blue-500 outline-none text-lg"
          />
          <button className="w-full sm:w-auto px-10 py-3 bg-[#007A9B] text-white font-bold rounded hover:bg-[#005f78] transition text-lg">
            Get my price
          </button>
        </div>
      </div>
    </section>
  );
};
