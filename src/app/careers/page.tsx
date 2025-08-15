'use client'

import React from 'react';
import { Briefcase, Users, Lightbulb, HeartHandshake, Award, Laptop, ShieldCheck, Clock, DollarSign, GraduationCap, ArrowRight } from 'lucide-react';

export default function CareersPage() {
  const values = [
    {
      icon: Lightbulb,
      title: "Innovation Driven",
      description: "We constantly seek new ways to improve urban mobility and delivery, fostering a culture of creative problem-solving."
    },
    {
      icon: Users,
      title: "Community Focused",
      description: "Our strength lies in our diverse team and the communities we serve. We value collaboration, respect, and mutual growth."
    },
    {
      icon: HeartHandshake,
      title: "Integrity & Trust",
      description: "Building lasting relationships with our riders, drivers, and partners is paramount. Honesty and transparency guide our every action."
    },
    {
      icon: Award,
      title: "Excellence in Service",
      description: "We are committed to delivering exceptional experiences, always striving for the highest standards in everything we do."
    }
  ];

  const benefits = [
    { icon: DollarSign, text: "Competitive Compensation" },
    { icon: ShieldCheck, text: "Comprehensive Health Benefits" },
    { icon: Clock, text: "Flexible Work Arrangements" },
    { icon: Laptop, text: "Modern Work Environment" },
    { icon: GraduationCap, text: "Continuous Learning & Development" },
    { icon: Users, text: "Diverse & Inclusive Culture" },
  ];

  const openPositions = [
    {
      id: 1,
      title: "Senior Software Engineer (Backend)",
      location: "Nairobi, Kenya",
      type: "Full-time",
      description: "Design, develop, and maintain scalable backend services for our core platform."
    },
    {
      id: 2,
      title: "Marketing Specialist",
      location: "Nairobi, Kenya",
      type: "Full-time",
      description: "Develop and execute marketing campaigns to expand our user base and brand presence."
    },
    {
      id: 3,
      title: "Driver Operations Manager",
      location: "Nairobi, Kenya",
      type: "Full-time",
      description: "Oversee driver recruitment, onboarding, and support to ensure a high-quality fleet."
    },
    {
      id: 4,
      title: "Customer Support Representative",
      location: "Nairobi, Kenya",
      type: "Full-time",
      description: "Provide exceptional support to our riders and drivers, resolving inquiries efficiently."
    }
  ];

  return (
    <main className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-r from-[#206606] to-green-600 text-white py-24 sm:py-32 lg:py-40 overflow-hidden">
        <div className="absolute inset-0 opacity-10 bg-pattern-dots"></div> {/* Subtle pattern */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h1 className="text-5xl lg:text-6xl font-extrabold leading-tight mb-6">
            Join the <span className="text-green-200">BebaFleet</span> Family
          </h1>
          <p className="text-xl lg:text-2xl max-w-3xl mx-auto opacity-90">
            Be a part of a dynamic team that's revolutionizing urban mobility and logistics in Nairobi.
          </p>
          <div className="mt-10">
            <a
              href="#open-positions"
              className="inline-flex items-center justify-center px-8 py-4 border border-transparent text-lg font-semibold rounded-full shadow-lg text-[#206606] bg-white hover:bg-gray-100 transition-all duration-300 transform hover:-translate-y-1"
            >
              See Open Positions <ArrowRight className="ml-2 w-5 h-5" />
            </a>
          </div>
        </div>
      </section>

      {/* Why Join Us / Our Values Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Why Choose <span className="text-[#206606]">BebaFleet</span>?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We're building more than just a service; we're building a future.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="bg-white rounded-xl shadow-md p-8 text-center flex flex-col items-center hover:shadow-lg transition-shadow duration-300">
                <div className="mb-6">
                  <value.icon className="w-16 h-16 text-[#206606]" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-3">{value.title}</h3>
                <p className="text-gray-600">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              What We <span className="text-[#206606]">Offer</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We invest in our people, providing a supportive environment for growth and well-being.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start space-x-4 bg-gray-50 rounded-lg p-6 shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="flex-shrink-0">
                  <benefit.icon className="w-8 h-8 text-[#206606]" />
                </div>
                <p className="text-lg font-medium text-gray-800">{benefit.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions Section */}
      <section id="open-positions" className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              Current <span className="text-[#206606]">Opportunities</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Find your next career move with BebaFleet. We're always looking for passionate talent.
            </p>
          </div>

          <div className="space-y-6">
            {openPositions.map((position) => (
              <div key={position.id} className="bg-white rounded-xl shadow-md p-6 flex flex-col md:flex-row justify-between items-center md:items-start hover:shadow-lg transition-shadow duration-300">
                <div className="text-center md:text-left mb-4 md:mb-0 md:w-3/4">
                  <h3 className="text-2xl font-bold text-gray-900 mb-1">{position.title}</h3>
                  <p className="text-gray-600 text-lg mb-2">{position.location} &bull; {position.type}</p>
                  <p className="text-gray-700">{position.description}</p>
                </div>
                <div className="md:w-1/4 flex justify-center md:justify-end">
                  <a
                    href={`/apply?position=${position.id}`} // Example application link
                    className="inline-flex items-center justify-center bg-[#206606] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#1a5505] transition-all duration-300 shadow-md transform hover:-translate-y-0.5"
                  >
                    Apply Now <ArrowRight className="ml-2 w-4 h-4" />
                  </a>
                </div>
              </div>
            ))}
          </div>

          {openPositions.length === 0 && (
            <p className="text-center text-xl text-gray-600 mt-10">
              No open positions at the moment. Please check back soon!
            </p>
          )}

          <div className="text-center mt-16">
            <p className="text-lg text-gray-700 mb-4">
              Don't see a role that fits? Send us your resume!
            </p>
            <a
              href="mailto:careers@bebafleet.com" // Replace with your careers email
              className="inline-flex items-center justify-center border-2 border-[#206606] text-[#206606] px-8 py-4 rounded-full font-semibold text-lg hover:bg-[#206606] hover:text-white transition-all duration-300 shadow-md transform hover:-translate-y-0.5"
            >
              Submit Your Resume
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}