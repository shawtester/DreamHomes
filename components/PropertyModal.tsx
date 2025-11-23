import React from 'react';
import { X, MapPin, BedDouble, Bath, Ruler, CheckCircle } from 'lucide-react';
import { Property } from '../types';

interface PropertyModalProps {
  property: Property | null;
  onClose: () => void;
}

const PropertyModal: React.FC<PropertyModalProps> = ({ property, onClose }) => {
  if (!property) return null;

  const formattedPrice = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(property.price);

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center px-4">
      <div 
        className="absolute inset-0 bg-black/70 backdrop-blur-sm transition-opacity" 
        onClick={onClose}
      />
      <div className="relative bg-white w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl animate-in fade-in zoom-in-95 duration-200">
        
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-white/80 backdrop-blur hover:bg-white rounded-full text-gray-800 transition-colors"
        >
          <X size={24} />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Image Side */}
          <div className="h-64 md:h-auto relative">
            <img 
              src={property.image} 
              alt={property.address} 
              className="w-full h-full object-cover"
            />
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/70 to-transparent p-6">
               <p className="text-white text-3xl font-bold">
                 {formattedPrice}
                 {property.type === 'Rent' && <span className="text-lg font-normal">/mo</span>}
               </p>
            </div>
          </div>

          {/* Info Side */}
          <div className="p-8 md:p-10 flex flex-col">
            <div className="mb-6">
              <span className="inline-block px-3 py-1 rounded-full bg-secondary/10 text-secondary text-sm font-bold uppercase tracking-wide mb-2">
                {property.type}
              </span>
              <h2 className="text-3xl font-bold text-primary mb-2">{property.address}</h2>
              <div className="flex items-center text-gray-500">
                <MapPin size={18} className="mr-1" />
                <span>{property.city}</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 py-6 border-y border-gray-100 mb-6">
              <div className="text-center">
                <div className="flex items-center justify-center text-primary mb-1">
                  <BedDouble size={24} />
                </div>
                <span className="block font-bold text-lg">{property.beds}</span>
                <span className="text-gray-400 text-xs uppercase">BHK</span>
              </div>
              <div className="text-center border-l border-gray-100">
                <div className="flex items-center justify-center text-primary mb-1">
                  <Bath size={24} />
                </div>
                <span className="block font-bold text-lg">{property.baths}</span>
                <span className="text-gray-400 text-xs uppercase">Baths</span>
              </div>
              <div className="text-center border-l border-gray-100">
                <div className="flex items-center justify-center text-primary mb-1">
                  <Ruler size={24} />
                </div>
                <span className="block font-bold text-lg">{property.sqft}</span>
                <span className="text-gray-400 text-xs uppercase">Sq Ft</span>
              </div>
            </div>

            <h3 className="text-lg font-bold text-primary mb-3">Description</h3>
            <p className="text-gray-600 leading-relaxed mb-8">
              {property.description || "This beautiful property offers modern living with exceptional amenities. Located in a prime neighborhood, it provides easy access to schools, shopping, and parks. A perfect opportunity for those seeking comfort and style."}
            </p>

            <h3 className="text-lg font-bold text-primary mb-3">Features</h3>
            <div className="grid grid-cols-2 gap-2 mb-8">
               {['Vastu Compliant', 'Car Parking', 'Power Backup', 'Gated Security'].map((feature) => (
                 <div key={feature} className="flex items-center text-gray-600 text-sm">
                   <CheckCircle size={14} className="text-secondary mr-2" />
                   {feature}
                 </div>
               ))}
            </div>

            <div className="mt-auto pt-6 border-t border-gray-100 flex gap-4">
              <button className="flex-1 bg-primary text-white py-3.5 rounded-xl font-bold hover:bg-blue-950 transition-colors">
                Contact Agent
              </button>
              <button className="flex-1 border-2 border-primary text-primary py-3.5 rounded-xl font-bold hover:bg-primary/5 transition-colors">
                Schedule Visit
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyModal;
