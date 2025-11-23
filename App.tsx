import React, { useState, useMemo } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Listings from './components/Listings';
import Services from './components/Services';
import Testimonials from './components/Testimonials';
import CTA from './components/CTA';
import Footer from './components/Footer';
import PropertyModal from './components/PropertyModal';
import { PROPERTIES } from './constants';
import { Property, FilterState } from './types';

const App: React.FC = () => {
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [filters, setFilters] = useState<FilterState>({
    location: '',
    propertyType: '',
    priceRange: ''
  });

  const filteredProperties = useMemo(() => {
    return PROPERTIES.filter(property => {
      const matchesLocation = 
        property.city.toLowerCase().includes(filters.location.toLowerCase()) ||
        property.address.toLowerCase().includes(filters.location.toLowerCase());
      
      const matchesType = filters.propertyType 
        ? property.type === filters.propertyType 
        : true;
      
      let matchesPrice = true;
      // Threshold is 3 Crores (30,000,000)
      if (filters.priceRange === 'low') matchesPrice = property.price < 30000000;
      if (filters.priceRange === 'high') matchesPrice = property.price >= 30000000;

      return matchesLocation && matchesType && matchesPrice;
    });
  }, [filters]);

  const handleSearch = (newFilters: FilterState) => {
    setFilters(newFilters);
    // Scroll to listings section smoothly
    const listingsSection = document.getElementById('listings');
    if (listingsSection) {
      listingsSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans">
      <Navbar />
      
      <main className="flex-grow">
        <Hero onSearch={handleSearch} />
        
        <div id="listings">
          <Listings 
            properties={filteredProperties} 
            onPropertyClick={setSelectedProperty} 
          />
        </div>
        
        <Services />
        <Testimonials />
        <CTA />
      </main>
      
      <Footer />

      <PropertyModal 
        property={selectedProperty} 
        onClose={() => setSelectedProperty(null)} 
      />
    </div>
  );
};

export default App;
