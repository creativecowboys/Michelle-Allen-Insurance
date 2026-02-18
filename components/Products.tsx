
import React from 'react';
import { ChevronRight } from 'lucide-react';

const products = [
  { 
    id: 1, 
    name: 'Car insurance', 
    desc: 'Learn about car insurance coverages and find discounts to help you save.' 
  },
  { 
    id: 2, 
    name: 'Homeowners insurance', 
    desc: 'See what homeowners insurance covers, how it works, and what savings are available to you.' 
  },
  { 
    id: 3, 
    name: 'Renters insurance', 
    desc: 'We can help you learn about options to protect your things from damage, theft, and more.' 
  },
  { 
    id: 4, 
    name: 'Pet insurance', 
    desc: 'Learn about pet insurance coverage for your furry friends.' 
  },
];

export const Products: React.FC = () => {
  return (
    <section className="bg-white py-20">
      <div className="max-w-6xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl text-gray-800 font-light mb-4">
            We have you <span className="border-b-4 border-[#E31837]">covered.</span>
          </h2>
          <p className="text-gray-600">Learn more about our products so you can find exactly what you need.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {products.map((p) => (
            <div key={p.id} className="bg-red-50 p-8 rounded-xl relative group cursor-pointer hover:shadow-lg transition flex flex-col justify-between">
              <div>
                <div className="bg-[#E31837] text-white w-8 h-8 flex items-center justify-center font-bold mb-4">
                  {p.id}
                </div>
                <h3 className="text-xl font-bold text-[#003B5C] mb-2 flex items-center">
                  {p.name} <ChevronRight className="ml-1 opacity-0 group-hover:opacity-100 transition" size={20} />
                </h3>
                <p className="text-gray-600 text-sm leading-relaxed mb-6">
                  {p.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
