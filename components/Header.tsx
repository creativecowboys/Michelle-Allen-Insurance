
import React from 'react';
import { Search, Lock } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 flex items-center justify-between h-20">
        {/* Logo Block */}
        <div className="flex items-center space-x-8">
          <div className="bg-[#E31837] p-3 px-5 flex flex-col items-center justify-center font-bold text-white leading-tight">
            <span className="text-xl italic">Liberty Mutual.</span>
            <span className="text-[10px] tracking-widest uppercase">INSURANCE</span>
          </div>

          <div className="hidden md:flex space-x-6 text-[#003B5C] font-medium text-sm">
            <a href="#" className="hover:underline">Shop insurance</a>
            <a href="#" className="hover:underline">Claims</a>
            <a href="#" className="hover:underline">Customer support</a>
          </div>
        </div>

        {/* Action Block */}
        <div className="flex items-center space-x-6 text-[#003B5C] text-sm">
          <button className="flex items-center space-x-1 hover:text-blue-600 transition">
            <Search size={18} />
            <span className="hidden sm:inline">Search</span>
          </button>
          <button className="flex items-center space-x-1 hover:text-blue-600 transition">
            <Lock size={18} />
            <span className="hidden sm:inline">Log in</span>
          </button>
        </div>
      </div>
    </nav>
  );
};
