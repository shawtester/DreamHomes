import React from 'react';
import { ArrowRight } from 'lucide-react';

const CTA: React.FC = () => {
  return (
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-6">
        <div className="bg-secondary rounded-3xl p-8 md:p-16 text-center relative overflow-hidden shadow-2xl shadow-secondary/30">
          {/* Decorative Circles */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full transform translate-x-1/3 -translate-y-1/3" />
          <div className="absolute bottom-0 left-0 w-48 h-48 bg-black/10 rounded-full transform -translate-x-1/3 translate-y-1/3" />

          <div className="relative z-10 max-w-3xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
              Ready to Sell Your Home?
            </h2>
            <p className="text-white/90 text-lg md:text-xl mb-10 font-medium">
              Let our experts provide you with a free, no-obligation valuation of your property. We sell 3x faster than the competition.
            </p>
            <button className="inline-flex items-center gap-2 bg-white text-secondary px-8 py-4 rounded-full text-lg font-bold hover:bg-gray-100 transition-all transform hover:scale-105 shadow-lg">
              Get a Free Valuation
              <ArrowRight size={20} strokeWidth={2.5} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default CTA;