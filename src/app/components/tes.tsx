'use client'
import React, { useState, useEffect } from 'react';
import { MapPin, Clock, Shield, Smartphone, ArrowRight, Star, Users, CheckCircle } from 'lucide-react';

export default function BebaFleetLanding() {
  const [activeFeature, setActiveFeature] = useState(0);
  const [currentSlide, setCurrentSlide] = useState(0);

  const heroSlides = [
    {
      image: "/car-interior.png", // Replace with your image paths
      alt: "Clean car interior",
      heading: "Your Comfort,",
      highlight: "Our Journey",
      description: "Experience premium comfort and spotless interiors with every ride.",
    },
    {
      image: "/happy-rider.png", // Replace with your image paths
      alt: "Happy person in car",
      heading: "Connecting You,",
      highlight: "Happily",
      description: "Join our community of happy riders enjoying seamless connections.",
    },
    {
      image: "/night-ride.png", // Replace with your image paths
      alt: "Car driving at night",
      heading: "Reliable Rides,",
      highlight: "Anytime",
      description: "Day or night, BebaFleet ensures you have a safe and reliable ride.",
    },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prevSlide) => (prevSlide + 1) % heroSlides.length);
    }, 5000); // Change slide every 5 seconds
    return () => clearInterval(interval);
  }, [heroSlides.length]);

  const features = [
    {
      icon: <Clock className="w-6 h-6" />,
      title: "Instant Booking",
      description: "Get a ride in seconds with our smart matching algorithm"
    },
    {
      icon: <Shield className="w-6 h-6" />,
      title: "Safe & Secure",
      description: "Verified drivers and real-time tracking for your peace of mind"
    },
    {
      icon: <MapPin className="w-6 h-6" />,
      title: "Smart Routes",
      description: "AI-powered routing to get you there faster and cheaper"
    }
  ];

  const stats = [
    { number: "10K+", label: "Happy Riders" },
    { number: "500+", label: "Trusted Drivers" },
    { number: "4.8", label: "Average Rating" },
    { number: "24/7", label: "Support" }
  ];

  const benefitSections = [
    {
      title: "Swift & Seamless Rides, Anytime",
      description: "Experience unparalleled convenience with BebaFleet. Whether it's an urgent meeting or a late-night outing, our smart matching algorithm connects you with a ride in mere seconds. No more waiting, just go!",
      image: "/street.png",
      imageAlt: "Car driving through Nairobi",
      reverse: false,
    },
    {
      title: "Your Safety, Our Priority",
      description: "Travel with absolute peace of mind. BebaFleet prides itself on a rigorous driver verification process and real-time tracking for every journey. Our dedicated support team is available 24/7 to ensure your safe and comfortable ride.",
      image: "/safe-driver.png",
      imageAlt: "Driver showing thumbs up",
      reverse: true,
    },
    {
      title: "Smart Routes, Smarter Savings",
      description: "Navigate Nairobi's bustling streets with our advanced AI-powered routing. BebaFleet optimizes your journey for speed and cost-efficiency, ensuring you reach your destination faster and for less, every single time.",
      image: "/map.png",
      imageAlt: "Navigation on a phone screen",
      reverse: false,
    }
  ];

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        <div className="absolute inset-0  opacity-30"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-6">
                <h1 className="text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                  {heroSlides[currentSlide].heading}
                  <span className="text-[#206606] block">{heroSlides[currentSlide].highlight}</span>
                </h1>
                <p className="text-xl text-gray-900 leading-relaxed max-w-lg">
                  {heroSlides[currentSlide].description}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button className="bg-[#206606] text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-[#1a5505] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center justify-center gap-2">
                  Book Your Ride
                  <ArrowRight className="w-5 h-5" />
                </button>
                <button className="border-2 border-gray-900 text-gray-900 px-8 py-4 rounded-2xl font-semibold text-lg hover:border-[#206606] hover:text-[#206606] transition-all duration-300">
                  Learn More
                </button>
              </div>

              <div className="flex items-center gap-6 pt-4">
                <div className="flex -space-x-2">
                  {[1, 2, 3, 4].map((i) => (
                    <div key={i} className="w-10 h-10 rounded-full bg-gradient-to-br from-[#206606] to-green-400 border-2 border-white flex items-center justify-center text-white text-sm font-semibold">
                      {i}
                    </div>
                  ))}
                </div>
                <div>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <Star key={star} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    ))}
                  </div>
                  <p className="text-sm text-gray-900">Trusted by 10K+ riders</p>
                </div>
              </div>
            </div>

            {/* Photo Slide Section */}
            <div className="relative flex justify-center items-center h-96 lg:h-auto overflow-hidden rounded-3xl shadow-2xl">
              <img
                src={heroSlides[currentSlide].image}
                alt={heroSlides[currentSlide].alt}
                className="w-full h-full object-cover transition-opacity duration-1000 ease-in-out"
              />
              {/* Shadow at the bottom of the image for 3D effect */}
              <div className="absolute inset-x-0 bottom-0 h-1/4 bg-gradient-to-t from-black/30 to-transparent"></div>
              <div className="absolute inset-x-0 bottom-0 h-4 bg-black/10 blur-sm"></div> {/* Subtle blur for depth */}
            </div>


            {/*Booking tab
            <div className="relative">
              <div className="relative z-10 bg-white rounded-3xl shadow-2xl p-8 border border-gray-100">
                <div className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-gray-900">Book a Ride</h3>
                    <Smartphone className="w-6 h-6 text-[#206606]" />
                  </div>

                  <div className="space-y-4">
                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">From</label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-[#206606]" />
                        <input
                          type="text"
                          placeholder="Current location"
                          className="w-full pl-10 pr-4 py-3 border text-gray-500 border-gray-200 rounded-xl focus:ring-2 focus:ring-[#206606] focus:border-transparent outline-none"
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <label className="text-sm font-medium text-gray-700">To</label>
                      <div className="relative">
                        <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-blue-500" />
                        <input
                          type="text"
                          placeholder="Where to?"
                          className="w-full pl-10 pr-4 py-3 border text-gray-500 border-gray-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent outline-none"
                        />
                      </div>
                    </div>

                    <button className="w-full bg-[#206606] text-white py-4 rounded-xl font-semibold text-lg hover:bg-[#1a5505] transition-all duration-300 shadow-lg">
                      Find Driver
                    </button>
                  </div>

                  <div className="pt-4 border-t border-gray-100">
                    <p className="text-sm text-gray-500 text-center">
                      Starting From: <span className="font-semibold text-[#206606]">KSh 200</span>
                    </p>
                  </div>
                </div>
              </div>

              //Floating elements
              <div className="absolute -top-6 -right-6 w-20 h-20 bg-[#206606] rounded-full opacity-10"></div>
              <div className="absolute -bottom-8 -left-8 w-32 h-32 bg-blue-500 rounded-full opacity-5"></div>
            </div>*/}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white border-t border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div key={index} className="text-center group">
                <div className="space-y-2">
                  <div className="text-4xl font-bold text-[#206606] group-hover:scale-110 transition-transform duration-300">
                    {stat.number}
                  </div>
                  <div className="text-sm text-gray-600 font-medium">{stat.label}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Refactored Sections: Image with Text */}
      {benefitSections.map((section, index) => (
        <section key={index} className={`py-20 ${index % 2 === 0 ? 'bg-gray-50' : 'bg-white'}`}>
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className={`grid lg:grid-cols-2 gap-12 items-center ${section.reverse ? 'lg:grid-flow-col-dense' : ''}`}>
              {/* Image Column */}
              <div className={`${section.reverse ? 'lg:order-2' : 'lg:order-1'} flex justify-center`}>
                <img
                  src={section.image}
                  alt={section.imageAlt}
                  className="rounded-3xl shadow-xl w-full max-w-lg h-auto object-cover"
                />
              </div>

              {/* Text Column */}
              <div className={`${section.reverse ? 'lg:order-1' : 'lg:order-2'} space-y-6 text-center lg:text-left`}>
                <h2 className="text-4xl font-bold text-gray-900">
                  {section.title.split(' ')[0]} <span className="text-[#206606]">{section.title.split(' ')[1]}</span> {section.title.split(' ').slice(2).join(' ')}
                </h2>
                <p className="text-xl text-gray-600 leading-relaxed">
                  {section.description}
                </p>
                <button className="bg-[#206606] text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-[#1a5505] transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 flex items-center justify-center gap-2 mx-auto lg:mx-0">
                  Learn More <ArrowRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </section>
      ))}

      {/* Original Features Section - This can now be removed or repurposed if the above replaces it */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-bold text-gray-900">
              Why Choose <span className="text-[#206606]">BebaFleet</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We've built the most reliable and user-friendly ride-hailing experience in Nairobi
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div
                key={index}
                className={`p-8 rounded-2xl border-2 transition-all duration-300 cursor-pointer ${
                  activeFeature === index
                    ? 'border-[#206606] bg-[#206606]/5 shadow-xl'
                    : 'border-gray-200 hover:border-[#206606]/50'
                }`}
                onMouseEnter={() => setActiveFeature(index)}
              >
                <div className="space-y-4">
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${
                    activeFeature === index ? 'bg-[#206606] text-white' : 'bg-gray-100 text-[#206606]'
                  }`}>
                    {feature.icon}
                  </div>
                  <h3 className="text-xl font-bold text-gray-900">{feature.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{feature.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>


      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center space-y-4 mb-16">
            <h2 className="text-4xl font-bold text-gray-900">
              Getting Started is <span className="text-[#206606]">Simple</span>
            </h2>
            <p className="text-xl text-gray-600">Three easy steps to your destination</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-16 left-1/3 right-1/3 h-0.5 bg-gradient-to-r from-[#206606] to-blue-500"></div>

            {[
              { step: "01", title: "Book", desc: "Enter your destination and we'll find you the perfect ride", icon: <Smartphone className="w-8 h-8" /> },
              { step: "02", title: "Meet", desc: "Your driver will arrive at your location within minutes", icon: <MapPin className="w-8 h-8" /> },
              { step: "03", title: "Ride", desc: "Enjoy a comfortable journey to your destination", icon: <CheckCircle className="w-8 h-8" /> }
            ].map((item, index) => (
              <div key={index} className="text-center relative">
                <div className="mx-auto w-20 h-20 bg-[#206606] text-white rounded-full flex items-center justify-center font-bold text-xl mb-6 shadow-lg">
                  {item.icon}
                </div>
                <div className="absolute -top-2 -right-2 w-8 h-8 bg-blue-500 text-white rounded-full flex items-center justify-center text-sm font-bold">
                  {item.step}
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">{item.title}</h3>
                <p className="text-gray-600 leading-relaxed max-w-xs mx-auto">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-[#206606] to-green-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-8">
            <h2 className="text-4xl lg:text-5xl font-bold">
              Ready for Your Next Journey?
            </h2>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Join thousands of satisfied customers who trust BebaFleet for their daily commute
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="https://play.google.com/store/apps/details?id=bebafleet.civrot.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white text-[#206606] px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-gray-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1 text-center"
                >
                  Download App
                </a>
                <a
                  href="tel:0795562853"
                  className="border-2 border-white text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-white hover:text-[#206606] transition-all duration-300 text-center"
                >
                  Call Now
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="absolute top-10 left-10 w-20 h-20 border border-white/20 rounded-full"></div>
        <div className="absolute bottom-10 right-10 w-32 h-32 border border-white/10 rounded-full"></div>
      </section>
    </main>
  );
}