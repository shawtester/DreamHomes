import React from 'react';
import { Home, Facebook, Twitter, Github, Instagram } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-background-light border-t border-gray-200 pt-20 pb-10">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand */}
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-primary">
              <div className="p-2 rounded-lg bg-white shadow-sm border border-gray-100">
                <Home size={24} strokeWidth={2.5} />
              </div>
              <span className="text-xl font-bold">Dream Homes</span>
            </div>
            <p className="text-gray-500 text-sm leading-relaxed">
              India's most trusted real estate platform. We connect buyers and tenants with the best properties across the country.
            </p>
          </div>

          {/* Links 1 */}
          <div>
            <h4 className="text-primary font-bold mb-6 text-lg">Quick Links</h4>
            <ul className="space-y-4 text-sm text-gray-600 font-medium">
              <li><a href="#" className="hover:text-secondary transition-colors">Buy Property</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Rent Property</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Sell Property</a></li>
              <li><a href="#" className="hover:text-secondary transition-colors">Find Agents</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-primary font-bold mb-6 text-lg">Contact Us</h4>
            <ul className="space-y-4 text-sm text-gray-600">
              <li className="flex items-start gap-2">
                <span className="text-gray-400">Email:</span>
                <a href="mailto:india@dreamhomes.com" className="hover:text-secondary font-medium">india@dreamhomes.com</a>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gray-400">Phone:</span>
                <span className="font-medium">+91 98765 43210</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-gray-400">HQ:</span>
                <span className="font-medium">Cyber City, DLF Phase 2,<br/>Gurugram, Haryana</span>
              </li>
            </ul>
          </div>

          {/* Social */}
          <div>
            <h4 className="text-primary font-bold mb-6 text-lg">Follow Us</h4>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-secondary hover:text-white hover:border-secondary transition-all">
                <Facebook size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-secondary hover:text-white hover:border-secondary transition-all">
                <Twitter size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-secondary hover:text-white hover:border-secondary transition-all">
                <Instagram size={18} />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white border border-gray-200 flex items-center justify-center text-gray-500 hover:bg-secondary hover:text-white hover:border-secondary transition-all">
                <Github size={18} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-200 pt-8 text-center">
          <p className="text-gray-400 text-sm">© 2024 Dream Homes India Pvt Ltd. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
