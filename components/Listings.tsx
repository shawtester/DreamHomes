import React from 'react';
import PropertyCard from './PropertyCard';
import { Property } from '../types';

interface ListingsProps {
  properties: Property[];
  onPropertyClick: (property: Property) => void;
}

const Listings: React.FC<ListingsProps> = ({ properties, onPropertyClick }) => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-end justify-between mb-12 gap-4">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Featured Listings</h2>
            <p className="text-gray-500 max-w-lg text-lg">
              Explore our hand-picked selection of premium properties available for sale and rent in exclusive neighborhoods.
            </p>
          </div>
          <button className="text-secondary font-bold hover:text-teal-700 flex items-center gap-1 transition-colors">
            View All Properties &rarr;
          </button>
        </div>

        {properties.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {properties.map((property) => (
              <PropertyCard 
                key={property.id} 
                property={property} 
                onClick={onPropertyClick}
              />
            ))}
          </div>
        ) : (
          <div className="w-full py-20 text-center bg-white rounded-3xl border border-dashed border-gray-300">
            <p className="text-xl text-gray-400 font-medium">No properties found matching your criteria.</p>
            <button 
              onClick={() => window.location.reload()} 
              className="mt-4 text-secondary font-bold hover:underline"
            >
              Clear Filters
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

export default Listings;