'use client';

import React from 'react';
import Link from 'next/link';
import { MapPin, CheckCircle, Car, Utensils, CookingPot, Briefcase, ArrowRight } from 'lucide-react';

// Define a type for your service names
type ServiceType = "Rides" | "Food" | "Gas" | "Business";

export default function CitiesPage() {
  const cities = [
    {
      name: "Nairobi",
      description: "As our vibrant hub, Nairobi enjoys the full spectrum of BebaFleet services, ensuring seamless rides, quick food deliveries, reliable gas top-ups, and efficient business solutions across the city.",
      services: ["Rides", "Food", "Gas", "Business"] as ServiceType[], 
      image: "/nairobi.jpg", 
      link: "#", 
    },
    {
      name: "Mombasa",
      description: "Experience convenient rides and swift food deliveries in Mombasa. We're continuously expanding our offerings to meet the dynamic needs of the coastal city.",
      services: ["Rides", "Food"] as ServiceType[],
      image: "/mombasa.jpg", 
      link: "#", 
    },
    {
      name: "Kisumu",
      description: "BebaFleet is proud to offer efficient ride services and convenient food delivery around Kisumu, making your daily life easier by the lake.",
      services: ["Rides", "Food"] as ServiceType[],
      image: "/kisumu.jpg",
      link: "#", 
    },
    {
      name: "Nakuru",
      description: "Currently offering reliable ride services in Nakuru. We're committed to expanding our service range to fully support the community's evolving needs.",
      services: ["Rides"] as ServiceType[],
      image: "/nakuru.jpg", 
      link: "#", 
    },
  ];

  const futureCities = [
    "Eldoret", "Thika", "Malindi", "Naivasha" // Example cities for future expansion
  ];

  // Explicitly type the 'service' parameter
  const getServiceIcon = (service: ServiceType) => {
    switch (service) {
      case "Rides": return <Car className="w-5 h-5 text-gray-500" />;
      case "Food": return <Utensils className="w-5 h-5 text-gray-500" />;
      case "Gas": return <CookingPot className="w-5 h-5 text-gray-500" />; // Assuming Fuel is the correct icon for 'Gas'
      case "Business": return <Briefcase className="w-5 h-5 text-gray-500" />;
      default: return <CheckCircle className="w-5 h-5 text-gray-500" />;
    }
  };

  return (
    <main className="min-h-screen bg-white text-gray-900">
      {/* Hero Section */}
      <section className="bg-white py-24 sm:py-32 lg:py-40 text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
            <span className="text-[#206606]">BebaFleet</span> Cities
          </h1>
          <p className="text-xl lg:text-2xl text-gray-700 max-w-2xl mx-auto">
            Connecting communities, one city at a time. Discover where BebaFleet is making life easier.
          </p>
        </div>
      </section>

      {/* Cities Grid Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Our <span className="text-[#206606]">Presence</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We're dedicated to bringing convenient, reliable services to urban centers across the region.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-2 gap-12">
            {cities.map((city) => (
              <div 
                key={city.name} 
                className="bg-white rounded-2xl shadow-lg overflow-hidden flex flex-col hover:shadow-xl transition-shadow duration-300"
              >
                {/* City Image (Placeholder) */}
                <div className="relative h-64 w-full bg-gray-200">
                  {city.image ? (
                    <img
                      src={city.image}
                      alt={`${city.name} skyline`}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                  ) : (
                    <div className="flex items-center justify-center w-full h-full text-gray-400 text-lg">
                      <MapPin className="w-10 h-10 mr-2" /> {city.name}
                    </div>
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
                  <h3 className="absolute bottom-4 left-4 text-4xl font-bold text-white z-10">{city.name}</h3>
                </div>

                {/* City Details */}
                <div className="p-8 flex-grow">
                  <p className="text-gray-700 leading-relaxed mb-6">{city.description}</p>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-800 mb-2">Services Available:</h4>
                    <ul className="flex flex-wrap gap-x-4 gap-y-2 text-gray-600">
                      {city.services.map((service, idx) => (
                        <li key={idx} className="flex items-center space-x-1">
                          {getServiceIcon(service)}
                          <span>{service}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={city.link}
                    className="inline-flex items-center justify-center bg-[#206606] text-white px-8 py-3 rounded-full font-semibold hover:bg-[#1a5505] transition-all duration-300 shadow-md transform hover:-translate-y-0.5"
                  >
                    Explore {city.name} <ArrowRight className="ml-2 w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Coming Soon / Request Your City Section */}
      <section className="py-20 bg-white text-center">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Expanding <span className="text-[#206606]">Soon</span>
          </h2>
          <p className="text-xl text-gray-700 max-w-2xl mx-auto mb-10">
            We're constantly growing our network! Here are some cities where we're planning to launch next:
          </p>
          
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-4 mb-12">
            {futureCities.map((city, index) => (
              <span key={index} className="bg-gray-100 text-gray-700 text-lg px-6 py-3 rounded-full shadow-sm">
                <MapPin className="inline-block w-5 h-5 mr-2 -mt-0.5" />{city}
              </span>
            ))}
          </div>

          <p className="text-lg text-gray-700 mb-6">
            Want BebaFleet in your city? Let us know!
          </p>
          <a
            href="mailto:suggestions@bebafleet.com?subject=Request BebaFleet in my City" // Example email link
            className="inline-flex items-center justify-center border-2 border-[#206606] text-[#206606] px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#206606] hover:text-white transition-all duration-300 shadow-md transform hover:-translate-y-0.5"
          >
            Suggest Your City
          </a>
        </div>
      </section>
    </main>
  );
}