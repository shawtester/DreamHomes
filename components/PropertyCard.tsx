import React, { useState } from 'react';
import { Heart, BedDouble, Bath, Ruler, MapPin } from 'lucide-react';
import { Property } from '../types';

interface PropertyCardProps {
  property: Property;
  onClick: (property: Property) => void;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property, onClick }) => {
  const [isLiked, setIsLiked] = useState(false);

  const handleLike = (e: React.MouseEvent) => {
    e.stopPropagation();
    setIsLiked(!isLiked);
  };

  const formattedPrice = new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0
  }).format(property.price);

  return (
    <div 
      className="group relative bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-2xl hover:-translate-y-2 transition-all duration-300 cursor-pointer border border-gray-100"
      onClick={() => onClick(property)}
    >
      {/* Image Section */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img 
          src={property.image} 
          alt={property.address} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
        
        {/* Badges */}
        <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold text-primary uppercase tracking-wider shadow-sm">
          {property.type}
        </div>

        {/* Like Button */}
        <button 
          onClick={handleLike}
          className={`absolute top-4 right-4 p-2.5 rounded-full backdrop-blur-md transition-all duration-300 ${
            isLiked ? 'bg-red-500 text-white' : 'bg-white/80 text-gray-700 hover:bg-white'
          }`}
        >
          <Heart size={18} fill={isLiked ? "currentColor" : "none"} />
        </button>

        {/* Price Overlay */}
        <div className="absolute bottom-4 left-4 text-white">
          <p className="text-2xl font-bold tracking-tight drop-shadow-md">
            {formattedPrice}
            {property.type === 'Rent' && <span className="text-sm font-normal opacity-80">/mo</span>}
          </p>
        </div>
      </div>

      {/* Details Section */}
      <div className="p-5">
        <div className="flex items-start justify-between mb-4">
          <div>
            <h3 className="text-lg font-bold text-gray-900 leading-tight group-hover:text-secondary transition-colors line-clamp-1">
              {property.address}
            </h3>
            <div className="flex items-center gap-1 text-gray-500 text-sm mt-1">
              <MapPin size={14} />
              <span>{property.city}</span>
            </div>
          </div>
        </div>

        <div className="h-px w-full bg-gray-100 mb-4" />

        <div className="flex items-center justify-between text-gray-600 text-sm">
          <div className="flex flex-col items-center gap-1">
            <BedDouble size={20} className="text-secondary" />
            <span className="font-semibold">{property.beds} <span className="font-normal text-gray-400 text-xs">BHK</span></span>
          </div>
          <div className="w-px h-8 bg-gray-100" />
          <div className="flex flex-col items-center gap-1">
            <Bath size={20} className="text-secondary" />
            <span className="font-semibold">{property.baths} <span className="font-normal text-gray-400 text-xs">Bath</span></span>
          </div>
          <div className="w-px h-8 bg-gray-100" />
          <div className="flex flex-col items-center gap-1">
            <Ruler size={20} className="text-secondary" />
            <span className="font-semibold">{property.sqft.toLocaleString()} <span className="font-normal text-gray-400 text-xs">Sq Ft</span></span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PropertyCard;
