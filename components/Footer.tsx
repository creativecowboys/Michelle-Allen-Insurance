
import React from 'react';
import { Facebook, Instagram, Youtube, Linkedin } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-50 border-t border-gray-200 pt-16">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        {/* Brand/Contact */}
        <div>
          <div className="flex flex-col mb-6 font-bold text-[#003B5C] leading-tight">
            <span className="text-2xl italic">Liberty Mutual.</span>
            <span className="text-xs tracking-widest uppercase">INSURANCE</span>
          </div>
          <div className="flex space-x-4 text-[#003B5C]">
            <Facebook size={20} className="hover:text-blue-600 cursor-pointer" />
            <Instagram size={20} className="hover:text-pink-600 cursor-pointer" />
            <Youtube size={20} className="hover:text-red-600 cursor-pointer" />
            <Linkedin size={20} className="hover:text-blue-800 cursor-pointer" />
          </div>
        </div>

        {/* Column 1 */}
        <div>
          <h4 className="font-bold text-[#003B5C] mb-4">Call for a quote</h4>
          <ul className="text-sm space-y-2 text-gray-700">
            <li>844-251-3582</li>
            <li className="text-gray-500">(personal insurance)</li>
            <li>844-925-1273</li>
            <li className="text-gray-500">(small business insurance)</li>
            <li className="pt-4 font-bold">24/7 Roadside Assistance</li>
            <li>800-426-9898</li>
          </ul>
        </div>

        {/* Column 2 */}
        <div>
          <h4 className="font-bold text-[#003B5C] mb-4">About Liberty Mutual</h4>
          <ul className="text-sm space-y-2 text-gray-700">
            <li className="hover:underline cursor-pointer">About our company</li>
            <li className="hover:underline cursor-pointer">Careers at Liberty Mutual</li>
            <li className="hover:underline cursor-pointer">Investor relations</li>
            <li className="hover:underline cursor-pointer">Corporate sustainability</li>
            <li className="hover:underline cursor-pointer">Member information</li>
          </ul>
        </div>

        {/* Column 3 */}
        <div>
          <h4 className="font-bold text-[#003B5C] mb-4">Quick Links</h4>
          <ul className="text-sm space-y-2 text-gray-700">
            <li className="hover:underline cursor-pointer">Car insurance</li>
            <li className="hover:underline cursor-pointer">Homeowners insurance</li>
            <li className="hover:underline cursor-pointer">Renters insurance</li>
            <li className="hover:underline cursor-pointer">Small business insurance</li>
            <li className="hover:underline cursor-pointer">Español</li>
            <li className="hover:underline cursor-pointer">Insurance resources</li>
          </ul>
        </div>
      </div>

      <div className="bg-[#1A1F36] py-8 text-white text-xs">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-wrap gap-4 mb-8 border-b border-gray-700 pb-4">
            <a href="#" className="hover:underline">Privacy Policy</a>
            <span>|</span>
            <a href="#" className="hover:underline">Security Policy</a>
            <span>|</span>
            <a href="#" className="hover:underline">Web Accessibility Policy</a>
            <span>|</span>
            <a href="#" className="hover:underline">Terms and Conditions</a>
            <span>|</span>
            <a href="#" className="hover:underline">Fraud Protection</a>
            <span>|</span>
            <a href="#" className="hover:underline">Site Map</a>
          </div>

          <div className="space-y-4 text-gray-400">
            <p>© 2026 Liberty Mutual Insurance, 175 Berkeley Street, Boston, MA 02116</p>
            <p>Liberty Mutual is an Equal Opportunity Employer and an Equal Housing Insurer.</p>
            <p className="leading-relaxed">
              The information on this website is intended to provide a general overview of our insurance policies and coverages. For detailed policy information, refer to your contract. Liberty Mutual offers multiple purchasing options including online by phone, and by agent. Products, prices, and savings may vary based on state and how you purchase. Go to libertymutual.com/ways-to-buy to learn more.
            </p>
            <p>
              ¹ Average savings based on a countrywide survey of new customers who reported savings when they switched to Liberty Mutual between 05/2023 and 04/2024. Savings will vary. Comparison does not apply in MA.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};
