// src/app/about/page.tsx

import React from 'react';
import {
  Users,
  Lightbulb,
  TrendingUp,
  Handshake,
  Heart,
  ShieldCheck,
} from 'lucide-react';

export const metadata = {
  title: 'About Us | BebaFleet',
  description:
    'Learn about BebaFleet — Nairobi’s premier ride-hailing and delivery platform. Discover our mission, values, and the team powering your rides.',
  keywords:
    'About BebaFleet, Nairobi taxi app, BebaFleet company info, mobility Kenya',
  alternates: {
    canonical: 'https://www.bebafleet.com/about',
  },
};

export default function AboutPage() {
  return (
    <main className="min-h-screen bg-white text-gray-800">
      {/* Hero Section - About Us */}
      <section className="bg-gradient-to-br from-[#206606] to-green-600 text-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <Users className="w-16 h-16 mx-auto mb-4 text-white" />
          <h1 className="text-4xl lg:text-5xl font-bold leading-tight">
            Driving Nairobi Forward: <span className="text-yellow-300">The BebaFleet Story</span>
          </h1>
          <p className="text-xl lg:text-2xl opacity-90 max-w-2xl mx-auto">
            BebaFleet is more than just a ride; it's a movement to redefine urban transportation in Nairobi with unmatched reliability, safety, and an elevated class of service.
          </p>
        </div>
      </section>

      {/* Our Mission Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6 text-center lg:text-left">
            <Lightbulb className="w-12 h-12 text-[#206606] mx-auto lg:mx-0" />
            <h2 className="text-3xl font-bold text-gray-900">
              Our <span className="text-[#206606]">Mission</span>
            </h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              To empower Nairobians with access to safe, efficient, and affordable mobility solutions, fostering a connected community and contributing to the city's dynamic growth.
            </p>
            <ul className="list-disc list-inside text-md text-gray-600 space-y-1">
              <li>Connecting riders with trusted, verified drivers.</li>
              <li>Utilizing smart technology for optimal routes and pricing.</li>
              <li>Prioritizing safety and comfort on every journey.</li>
            </ul>
          </div>
          <div className="flex justify-center lg:justify-end">
            <img 
              src="/skyline.png"
              alt="Nairobi city skyline during the day" 
              className="rounded-3xl shadow-xl w-full max-w-lg h-auto object-cover"
            />
          </div>
        </div>
      </section>

      {/* Our Vision Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="flex justify-center lg:justify-start lg:order-2">
              <img 
                src="/team.png"
                alt="Diverse community in Nairobi" 
                className="rounded-3xl shadow-xl w-full max-w-lg h-auto object-cover"
              />
            </div>
            <div className="space-y-6 text-center lg:text-left lg:order-1">
              <TrendingUp className="w-12 h-12 text-blue-500 mx-auto lg:mx-0" />
              <h2 className="text-3xl font-bold text-gray-900">
                Our <span className="text-blue-500">Vision</span>
              </h2>
              <p className="text-lg text-gray-700 leading-relaxed">
                To be Nairobi's undisputed leader in ride-hailing services, renowned for innovation, unparalleled user experience, and a profound positive impact on urban mobility and community welfare.
              </p>
              <ul className="list-disc list-inside text-md text-gray-600 space-y-1">
                <li>Innovating with cutting-edge technology.</li>
                <li>Expanding our network to serve every corner of the city.</li>
                <li>Creating economic opportunities for drivers.</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Our Values Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-12">
          <div className="space-y-4">
            <Handshake className="w-16 h-16 text-[#206606] mx-auto" />
            <h2 className="text-4xl font-bold text-gray-900">
              Our Core <span className="text-[#206606]">Values</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              These principles guide everything we do, ensuring a consistent and exceptional experience for everyone.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Value Cards */}
            {[
              {
                icon: <Heart className="w-10 h-10 text-red-500 mb-4 mx-auto" />,
                title: 'Safety First',
                desc: 'The well-being of our riders and drivers is paramount. We implement rigorous safety protocols and continuous monitoring.',
              },
              {
                icon: <Lightbulb className="w-10 h-10 text-yellow-500 mb-4 mx-auto" />,
                title: 'Innovation',
                desc: 'We embrace technology to continuously improve our services, offering smarter routes and seamless booking.',
              },
              {
                icon: <Users className="w-10 h-10 text-purple-500 mb-4 mx-auto" />,
                title: 'Community Driven',
                desc: 'We are committed to empowering our driver-partners and serving the diverse needs of the Nairobi community.',
              },
              {
                icon: <ShieldCheck className="w-10 h-10 text-[#206606] mb-4 mx-auto" />,
                title: 'Reliability',
                desc: 'We promise consistent, on-time, and dependable service you can always count on, day or night.',
              },
              {
                icon: <TrendingUp className="w-10 h-10 text-indigo-500 mb-4 mx-auto" />,
                title: 'Excellence',
                desc: 'From customer support to ride quality, we strive for the highest standards in every aspect of our service.',
              },
              {
                icon: <Heart className="w-10 h-10 text-pink-500 mb-4 mx-auto" />,
                title: 'Integrity',
                desc: 'Operating with transparency, honesty, and ethical practices in all our interactions.',
              },
            ].map((value, idx) => (
              <div
                key={idx}
                className="bg-white p-8 rounded-2xl shadow-md border border-gray-100 transform hover:scale-105 transition-transform duration-300"
              >
                {value.icon}
                <h3 className="text-xl font-bold text-gray-900 mb-2">
                  {value.title}
                </h3>
                <p className="text-gray-700">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="bg-gray-50 py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            Meet Our <span className="text-blue-500">Leadership</span>
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto mb-12">
            The visionary minds dedicated to shaping the future of mobility in Nairobi.
          </p>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Team Members */}
            {[
              {
                name: 'John Doe',
                role: 'CEO & Founder',
                img: '/placeholder-team-member1.jpg',
                ring: 'ring-[#206606]',
                bio: 'With a decade of experience in tech and logistics, John founded BebaFleet to bring world-class ride-hailing to Nairobi.',
              },
              {
                name: 'Jane Smith',
                role: 'Developer',
                img: '/placeholder-team-member2.jpg',
                ring: 'ring-blue-500',
                bio: "Jane leads our innovation, ensuring BebaFleet's platform is at the cutting edge of smart mobility solutions.",
              },
              {
                name: 'Mercy Wanjiku',
                role: 'Head of Operations, Nairobi',
                img: '/placeholder-team-member3.jpg',
                ring: 'ring-yellow-500',
                bio: 'Mercy ensures the smooth and efficient running of our daily operations, deeply understanding the Nairobi market.',
              },
            ].map((member, idx) => (
              <div
                key={idx}
                className="bg-white p-6 rounded-2xl shadow-md border border-gray-100 flex flex-col items-center text-center"
              >
                <img
                  src={member.img}
                  alt={`${member.name}, ${member.role}`}
                  className={`w-32 h-32 rounded-full object-cover mb-4 ring-4 ${member.ring}`}
                />
                <h3 className="text-xl font-bold text-gray-900">{member.name}</h3>
                <p className={`text-md font-semibold mb-2 text-${member.ring.split('-')[1]}`}>
                  {member.role}
                </p>
                <p className="text-gray-600 text-sm">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section 
      <section className="py-20 bg-gradient-to-r from-[#206606] to-green-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="space-y-8">
            <h2 className="text-4xl lg:text-5xl font-bold">Ready to Experience BebaFleet?</h2>
            <p className="text-xl opacity-90 max-w-2xl mx-auto">
              Join thousands of satisfied customers who trust BebaFleet for their daily commute
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-white text-[#206606] px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-gray-50 transition-all duration-300 shadow-lg hover:shadow-xl transform hover:-translate-y-1">
                Download App
              </button>
              <button className="border-2 border-white text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-white hover:text-[#206606] transition-all duration-300">
                Partner With Us
              </button>
            </div>
          </div>
        </div>
      </section>*/}
    </main>
  );
}
