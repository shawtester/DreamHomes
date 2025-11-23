import React from 'react';
import { Users, Search, Home, LucideIcon } from 'lucide-react';
import { SERVICES } from '../constants';

const iconMap: Record<string, LucideIcon> = {
  users: Users,
  search: Search,
  home: Home
};

const Services: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6 text-center">
        <div className="inline-block px-4 py-1 bg-secondary/10 text-secondary rounded-full text-sm font-bold mb-4">
          Our Expertise
        </div>
        <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">Why Choose Dream Homes?</h2>
        <p className="text-gray-500 max-w-2xl mx-auto mb-16 text-lg">
          We provide a complete bespoke service for the sale, purchase, or rental of real estate, ensuring you get the best value.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {SERVICES.map((service) => {
            const Icon = iconMap[service.iconName];
            return (
              <div key={service.id} className="flex flex-col items-center group">
                <div className="w-20 h-20 rounded-2xl bg-secondary/5 text-secondary flex items-center justify-center mb-6 group-hover:bg-secondary group-hover:text-white transition-all duration-500 shadow-sm group-hover:shadow-lg group-hover:shadow-secondary/30">
                  <Icon size={32} strokeWidth={1.5} />
                </div>
                <h3 className="text-xl font-bold text-primary mb-3">{service.title}</h3>
                <p className="text-gray-500 leading-relaxed max-w-xs">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;