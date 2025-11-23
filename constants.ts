import { Property, Service, Testimonial } from './types';

export const PROPERTIES: Property[] = [
  {
    id: 1,
    price: 125000000,
    beds: 4,
    baths: 4,
    sqft: 3200,
    address: "Lodha World Towers, Lower Parel",
    city: "Mumbai",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAz19_anSnufADFcHXNl38oFvDC_RSm8ltuAT8q02oY-bxOyTpgbtC5tJIjGsMyNKuFEOlDC4pidZli_h2P0-H7X8OX70KtEJu0PNVzf3zrCfRKCCksBNtbOk3MVZnOeoLekxpjHuSJr8ygc8lFBWD46V5S-x9isWltava7hlxp3E-_ddx1w66KcDvcksAqwA3vrJeqWgof7Re6WbQnOYwyxEJ7RciY-VyOWtcFRr0t1Kno3A9B5_En8Iz1-7gcO4Yw-_X2CMnPmSI",
    type: 'Buy',
    description: "Experience ultra-luxury living in the heart of Mumbai. This sea-facing residence features Italian marble flooring, a private deck, and world-class amenities including a concierge and spa."
  },
  {
    id: 2,
    price: 38000000,
    beds: 3,
    baths: 3,
    sqft: 2400,
    address: "Prestige Shantiniketan, Whitefield",
    city: "Bangalore",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAIo2OsDaBiFpKRGtwHg8iz7Vqba4aIZH5Xo6bh4XMG1o_dRtO0oFkTK8VzhyhsY-9qIckZ63_q4ar1by2162FoGLIJygFxs8b58ZUTh0RGd4oT-7l4k1fMt8U7VnOvAfcEvxktX3s25sVvnbP6X3E1Ozqv_r8iCgxSyVJPPO2Jr6_X4_qe8fyxJOE0CqVyg6WIRgtnfs2jVEzatWEWSsSkmUkqCqQEtegnSKGdtVT-o91pGkrPwWAvQeq7mWSMYFigE1OkGgR3bO0",
    type: 'Buy',
    description: "A spacious villa in one of Bangalore's most sought-after townships. Features include a private garden, modular kitchen, and proximity to major IT parks and international schools."
  },
  {
    id: 3,
    price: 150000,
    beds: 2,
    baths: 2,
    sqft: 1200,
    address: "DLF Cyber City",
    city: "Gurgaon",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuACCNvmbH788AXDTTh6oILyG2RS12pHrFJJ8eA002rkjAAdQJMmEfD9U26gJmGou3tKnnZ9M3yZVpfqaP4vhNs6yOl18YI-sZAOiuxS39Yjsj_EQYsqYOZm4FnaLvzXv3_WHH3fex9PDGj6exNeQ13z6PtrIYprQ-Ry2C7iLlbMeniMv4a_YCwzY-UQisaUhDmQ4SQDF_76k81E9JF_hE8QYd1ar0D4CDULwRpq9jfJ9EjUWaNizQDstIUKfh1LkLlVtK3lKVqM9es",
    type: 'Rent',
    description: "Modern high-rise apartment offering stunning city views. Fully furnished with premium fittings, located minutes away from the metro station and corporate hubs."
  },
  {
    id: 4,
    price: 65000000,
    beds: 5,
    baths: 4,
    sqft: 4500,
    address: "Vasant Vihar, Diplomatic Enclave",
    city: "New Delhi",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAEFGiAZdtqTu3ufci7qkXkNERwmr2AVTurn0FGomuPNEYJ9CIdwLFqcIYDCIDuxtizX6ufZvIUFKW4wj07N_N0O1Y2kAoMj5hZr6UHv5UUO3pFyFGnGC_R07cYHNkOAcJKxrcTDM7RPX4JqggABmXkQL-8k_0TYxlb9ImGAgot117rxSv2ReQcqrlH90Z7FsbQi2AWCvoy8MuVA3CTy0DHrQ2pcwUQAnV9X8XxsA-NMSLOhU7M5vjnv0Oe8im6bHBr_1RiTpPoMic",
    type: 'Buy',
    description: "An aristocratic bungalow in South Delhi's poshest neighborhood. Features lush lawns, servant quarters, and distinct colonial architecture blended with modern renovations."
  }
];

export const SERVICES: Service[] = [
  {
    id: 1,
    title: "Expert Agents",
    description: "Our team of experienced agents is dedicated to helping you navigate the Indian real estate market.",
    iconName: "users"
  },
  {
    id: 2,
    title: "Verified Listings",
    description: "Every property is physically verified to ensure you get exactly what you see.",
    iconName: "search"
  },
  {
    id: 3,
    title: "Legal Assistance",
    description: "We provide full legal support for documentation, registration, and compliance.",
    iconName: "home"
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Rajesh & Priya Sharma",
    location: "Mumbai",
    text: "Dream Homes helped us find our perfect sea-facing apartment in Bandra. The team was professional, transparent, and made the paperwork hassle-free.",
    image: "https://lh3.googleusercontent.com/aida-public/AB6AXuBwvj92EBmF3ft_YxiSlrkaZ7gLqxEfPXsOCmcz55LJBzteIecuPy-viCnEd16WTkk9UFkkrI4w8PEee3IvPT-AupCX1ckkq0w8Ilmnn166O5QXKGJV0oaQyatDHknebCXx_8WmFYajRzFkuvjfQrn7DRaVWUjUSKxY_Kv2UBlDrgONpOnmPa3QTXLnq0Wu8asvqgBHmMwkWzHDfi_jp3NDg63GL4c-FAsSEafrCIll486eKf6IZzxvuKFS1wpVfKxFgzBybyX9ceE"
  }
];

export const HERO_BG = "https://images.unsplash.com/photo-1600607686527-6fb886090705?q=80&w=2700&auto=format&fit=crop";
