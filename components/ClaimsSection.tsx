
import React from 'react';
import { ClipboardList } from 'lucide-react';

export const ClaimsSection: React.FC = () => {
  return (
    <section className="bg-[#E0F4F7] py-16">
      <div className="max-w-6xl mx-auto px-4 flex flex-col md:flex-row items-center gap-10">
        <div className="flex-1">
          <div className="flex items-center gap-4 mb-4">
            <div className="bg-[#E31837] p-2 rounded">
              <ClipboardList className="text-white" />
            </div>
            <h2 className="text-3xl font-light text-gray-800">
              Need to <span className="font-bold border-b-2 border-[#E31837]">file</span> an insurance claim?
            </h2>
          </div>
          <p className="text-gray-700 mb-8 text-lg">
            Just 5-10 minutes and the basic details gets you started.
          </p>
          <div className="flex flex-wrap gap-4">
            <button className="px-8 py-3 bg-white border border-[#007A9B] text-[#007A9B] font-bold rounded-lg hover:bg-blue-50 transition shadow-sm">
              File a claim
            </button>
            <button className="px-8 py-3 bg-white border border-[#007A9B] text-[#007A9B] font-bold rounded-lg hover:bg-blue-50 transition shadow-sm">
              Manage your claim
            </button>
          </div>
        </div>

        <div className="flex-1 flex justify-center">
           {/* Mockup of the truck illustration */}
           <div className="relative w-full max-w-sm">
             <div className="bg-blue-400 h-24 w-full rounded-t-lg"></div>
             <div className="bg-gray-800 h-6 w-full absolute bottom-0"></div>
             <div className="absolute top-4 right-4 bg-red-500 w-24 h-16 rounded shadow-lg flex items-center justify-center">
               <div className="w-12 h-2 bg-gray-300"></div>
             </div>
             <p className="text-center text-xs text-blue-800/50 mt-4 italic font-bold">Fast roadside assistance illustration</p>
           </div>
        </div>
      </div>
    </section>
  );
};
