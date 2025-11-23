import React, { useState } from 'react';
import { Search, ChevronDown, MapPin } from 'lucide-react';
import { HERO_BG } from '../constants';
import { FilterState } from '../types';

interface HeroProps {
  onSearch: (filters: FilterState) => void;
}

const Hero: React.FC<HeroProps> = ({ onSearch }) => {
  const [filters, setFilters] = useState<FilterState>({
    location: '',
    propertyType: '',
    priceRange: ''
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearch(filters);
  };

  return (
    <section className="relative min-h-[90vh] flex items-center bg-background-light pt-20 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <div className="z-10 flex flex-col justify-center order-2 lg:order-1 pb-10 lg:pb-0">
          <div className="inline-flex items-center gap-2 self-start px-4 py-2 bg-secondary/10 text-secondary rounded-full text-sm font-bold mb-6 fade-in-up">
            <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
            #1 Real Estate Platform in India
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-black text-primary tracking-tight mb-6 leading-tight fade-in-up" style={{ animationDelay: '0.1s' }}>
            Find Your <span className="text-secondary">Dream Home</span> in India.
          </h1>
          
          <p className="text-lg text-gray-500 mb-10 max-w-lg font-medium fade-in-up" style={{ animationDelay: '0.2s' }}>
            Discover premium apartments, villas, and plots across Mumbai, Bangalore, Delhi, and more.
          </p>

          {/* Search Box */}
          <div 
            className="w-full bg-white p-4 rounded-2xl shadow-xl shadow-gray-200/50 border border-gray-100 fade-in-up"
            style={{ animationDelay: '0.3s' }}
          >
            <form onSubmit={handleSubmit} className="flex flex-col gap-4">
              
              {/* Location Input */}
              <div className="relative group">
                <div className="absolute inset-y-0 left-4 flex items-center pointer-events-none text-gray-400 group-focus-within:text-secondary transition-colors">
                  <MapPin size={20} />
                </div>
                <input 
                  type="text" 
                  name="location"
                  value={filters.location}
                  onChange={handleInputChange}
                  placeholder="City, Locality, or Project" 
                  className="w-full h-14 pl-12 pr-4 rounded-xl bg-gray-50 border border-gray-200 text-gray-800 font-medium placeholder:text-gray-400 focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:bg-white transition-all"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                {/* Property Type */}
                <div className="relative">
                  <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-gray-400">
                    <ChevronDown size={16} />
                  </div>
                  <select 
                    name="propertyType"
                    value={filters.propertyType}
                    onChange={handleInputChange}
                    className="w-full h-14 pl-4 pr-10 rounded-xl bg-gray-50 border border-gray-200 text-gray-800 font-medium focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:bg-white appearance-none cursor-pointer transition-all"
                  >
                    <option value="">Type</option>
                    <option value="Buy">Buy</option>
                    <option value="Rent">Rent</option>
                  </select>
                </div>

                {/* Price Range */}
                <div className="relative">
                  <div className="absolute inset-y-0 right-4 flex items-center pointer-events-none text-gray-400">
                    <ChevronDown size={16} />
                  </div>
                  <select 
                    name="priceRange"
                    value={filters.priceRange}
                    onChange={handleInputChange}
                    className="w-full h-14 pl-4 pr-10 rounded-xl bg-gray-50 border border-gray-200 text-gray-800 font-medium focus:outline-none focus:ring-2 focus:ring-secondary/50 focus:bg-white appearance-none cursor-pointer transition-all"
                  >
                    <option value="">Budget</option>
                    <option value="low">Under ₹3 Cr</option>
                    <option value="high">₹3 Cr & Above</option>
                  </select>
                </div>
              </div>

              {/* Search Button */}
              <button 
                type="submit"
                className="w-full h-14 flex items-center justify-center gap-2 bg-secondary hover:bg-teal-600 text-white rounded-xl font-bold text-lg transition-all transform hover:scale-[1.02] active:scale-95 shadow-lg shadow-secondary/30"
              >
                <Search size={22} strokeWidth={3} />
                Search Properties
              </button>
            </form>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative h-[500px] lg:h-[700px] order-1 lg:order-2 fade-in-up" style={{ animationDelay: '0.4s' }}>
           <div className="absolute inset-0 bg-secondary/10 rounded-[3rem] transform rotate-3"></div>
           <div className="absolute inset-0 rounded-[3rem] overflow-hidden shadow-2xl border-4 border-white transform -rotate-2 hover:rotate-0 transition-transform duration-700">
              <img 
                src={HERO_BG} 
                alt="Luxury Indian Real Estate" 
                className="w-full h-full object-cover scale-110 hover:scale-100 transition-transform duration-1000"
              />
              <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-black/80 to-transparent text-white">
                <div className="flex items-center gap-2 mb-2">
                   <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-bold uppercase tracking-wider">Featured</span>
                </div>
                <p className="text-2xl font-bold">The World Towers</p>
                <p className="text-gray-300">Lower Parel, Mumbai</p>
              </div>
           </div>
           
           {/* Floating stats card */}
           <div className="absolute -left-8 bottom-20 bg-white p-4 rounded-2xl shadow-xl shadow-black/10 animate-bounce" style={{ animationDuration: '3s' }}>
              <div className="flex items-center gap-3">
                 <div className="bg-green-100 p-3 rounded-full text-green-600">
                    <MapPin size={24} />
                 </div>
                 <div>
                    <p className="text-xs text-gray-500 font-bold uppercase">Locations</p>
                    <p className="text-lg font-bold text-primary">25+ Cities</p>
                 </div>
              </div>
           </div>
        </div>
      </div>
      
      {/* Decorative background blobs */}
      <div className="absolute top-0 right-0 w-[800px] h-[800px] bg-secondary/5 rounded-full filter blur-3xl -translate-y-1/2 translate-x-1/2 -z-10" />
      <div className="absolute bottom-0 left-0 w-[600px] h-[600px] bg-blue-100/50 rounded-full filter blur-3xl translate-y-1/2 -translate-x-1/2 -z-10" />
    </section>
  );
};

export default Hero;
