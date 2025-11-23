import React from 'react';
import { Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { TESTIMONIALS } from '../constants';

const Testimonials: React.FC = () => {
  // In a real app, we would have state for active index, 
  // but with 1 testimonial provided, we keep it static but styled for expansion.
  const activeTestimonial = TESTIMONIALS[0];

  return (
    <section className="py-24 bg-primary relative overflow-hidden">
      {/* Decorative patterns */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-secondary/10 rounded-full filter blur-3xl transform -translate-x-1/2 -translate-y-1/2" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-secondary/10 rounded-full filter blur-3xl transform translate-x-1/3 translate-y-1/3" />

      <div className="max-w-5xl mx-auto px-6 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">What Our Clients Say</h2>
          <div className="w-20 h-1 bg-secondary mx-auto rounded-full" />
        </div>

        <div className="relative">
          {/* Card */}
          <div className="bg-card-dark border border-white/10 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center gap-8 md:gap-12 shadow-2xl">
            <div className="shrink-0">
              <div className="w-24 h-24 md:w-32 md:h-32 rounded-full p-1 bg-gradient-to-br from-secondary to-transparent">
                <div className="w-full h-full rounded-full overflow-hidden border-4 border-card-dark">
                  <img 
                    src={activeTestimonial.image} 
                    alt={activeTestimonial.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
            
            <div className="flex-1 text-center md:text-left">
              <Quote className="text-secondary mb-4 mx-auto md:mx-0 opacity-50" size={40} />
              <p className="text-xl md:text-2xl text-gray-200 italic leading-relaxed mb-6">
                "{activeTestimonial.text}"
              </p>
              <div>
                <h4 className="text-lg font-bold text-white">{activeTestimonial.name}</h4>
                <p className="text-secondary font-medium">{activeTestimonial.location}</p>
              </div>
            </div>
          </div>

          {/* Navigation Buttons (Visual only for single item) */}
          <button className="absolute top-1/2 -left-4 md:-left-16 transform -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors backdrop-blur-sm hidden md:block">
            <ChevronLeft size={24} />
          </button>
          <button className="absolute top-1/2 -right-4 md:-right-16 transform -translate-y-1/2 p-3 rounded-full bg-white/10 text-white hover:bg-white/20 transition-colors backdrop-blur-sm hidden md:block">
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;