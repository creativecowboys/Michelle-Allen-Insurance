
import React from 'react';

export const MobileAppSection: React.FC = () => {
  return (
    <section className="bg-white py-20 overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl md:text-4xl text-gray-800 font-light mb-8 leading-tight">
            Quickly pay your bill or get your ID cards — <span className="font-bold">you can download our mobile app</span> to have your ID cards with you all the time
          </h2>
          
          <div className="space-y-4 mb-8">
            <p className="text-gray-600 text-sm">
              Using your name and date of birth — <span className="font-bold">no login required.</span>
            </p>
            <div className="flex flex-wrap gap-4">
              <button className="px-8 py-3 bg-white border border-[#007A9B] text-[#007A9B] font-bold rounded-lg hover:bg-blue-50 transition shadow-sm">
                Pay your bill
              </button>
              <button className="px-8 py-3 bg-white border border-[#007A9B] text-[#007A9B] font-bold rounded-lg hover:bg-blue-50 transition shadow-sm">
                Download the app
              </button>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 relative">
            <img 
                src="https://picsum.photos/id/64/400/500" 
                alt="Smiling Man" 
                className="rounded-3xl object-cover h-[350px] shadow-lg mt-12"
            />
            <img 
                src="https://picsum.photos/id/65/400/500" 
                alt="Smiling Woman" 
                className="rounded-3xl object-cover h-[350px] shadow-lg"
            />
        </div>
      </div>
    </section>
  );
};
