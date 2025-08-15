import React from 'react';
import { Phone, Mail, MapPin, MessageSquareText, Briefcase, Users } from 'lucide-react';

export const metadata = {
  title: "Contact BebaFleet | Get In Touch with Our Team",
  description: "Need assistance, have a question, or interested in partnering? Contact BebaFleet's dedicated support team in Nairobi. We're here to help you!",
  keywords: "contact BebaFleet, BebaFleet support, taxi Kenya contact, ride-hailing support Nairobi, BebaFleet partnerships, general inquiries",
  alternates: {
    canonical: "https://www.bebafleet.com/contact",
  },
};

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white text-gray-800">
      {/* Hero Section - Contact Us */}
      <section className="bg-gradient-to-br from-[#206606] to-green-600 text-white py-20 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <MessageSquareText className="w-16 h-16 mx-auto mb-4 text-white" />
          <h1 className="text-4xl lg:text-5xl font-bold leading-tight">
            How Can We <span className="text-yellow-300">Help You Today?</span>
          </h1>
          <p className="text-xl lg:text-2xl opacity-90 max-w-2xl mx-auto">
            Whether you have a question, need support, or want to explore partnership opportunities, the BebaFleet team is ready to assist you.
          </p>
        </div>
      </section>

      {/* Main Contact Content - Grid Layout */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid lg:grid-cols-2 gap-12">

        {/* Contact Information Column */}
        <div className="space-y-8">
          <h2 className="text-3xl font-bold text-gray-900 mb-6">Reach Out Directly</h2>

          {/* Phone Contact */}
          <div className="flex items-start gap-4 p-6 rounded-xl shadow-sm border border-gray-100 bg-gray-50">
            <Phone className="w-10 h-10 text-blue-500 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Phone Support</h3>
              <p className="text-lg text-gray-700">
                For immediate assistance, please call our customer service hotline.
              </p>
              <p className="text-lg font-bold text-[#206606] mt-2">
                <a href="tel:+254712345678" className="hover:underline">+254 712 345 678</a>
              </p>
              <p className="text-sm text-gray-600">Available: Mon - Fri, 8:00 AM - 5:00 PM EAT</p>
            </div>
          </div>

          {/* Email Contact */}
          <div className="flex items-start gap-4 p-6 rounded-xl shadow-sm border border-gray-100 bg-white">
            <Mail className="w-10 h-10 text-yellow-500 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Email Us</h3>
              <p className="text-lg text-gray-700">
                Send us an email for general inquiries, support, or feedback. We aim to respond within 24-48 hours.
              </p>
              <p className="text-lg font-bold text-[#206606] mt-2">
                <a href="mailto:support@bebafleet.com" className="hover:underline">support@bebafleet.com</a>
              </p>
            </div>
          </div>

          {/* Physical Address */}
          <div className="flex items-start gap-4 p-6 rounded-xl shadow-sm border border-gray-100 bg-gray-50">
            <MapPin className="w-10 h-10 text-red-500 flex-shrink-0 mt-1" />
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Our Office</h3>
              <p className="text-lg text-gray-700">
                While we prefer digital communication, you can find our main office at:
              </p>
              <address className="text-lg text-gray-700 font-semibold mt-2 not-italic">
                BebaFleet Headquarters<br />
                Nextgen Mall, 2tnd Floor<br />
                Mombasa Road, Nairobi<br />
                Kenya
              </address>
              <p className="text-sm text-gray-600 mt-1">Visits by appointment only.</p>
            </div>
          </div>
        </div>

        {/* Contact Form Column */}
        <div className="bg-white p-8 rounded-2xl shadow-xl border border-gray-100">
          <h2 className="text-3xl font-bold text-gray-900 mb-6 text-center">Send Us a Message</h2>
          <form className="space-y-6">
            <div>
              <label htmlFor="name" className="block text-md font-medium text-gray-700 mb-1">Your Full Name</label>
              <input
                type="text"
                id="name"
                name="name"
                placeholder="e.g., Jane Wanjiku"
                className="w-full border-gray-300 border-2 focus:border-[#206606] focus:ring-[#206606] rounded-xl px-5 py-3 text-lg transition-all duration-200"
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-md font-medium text-gray-700 mb-1">Your Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                placeholder="e.g., jane.wanjiku@example.com"
                className="w-full border-gray-300 border-2 focus:border-[#206606] focus:ring-[#206606] rounded-xl px-5 py-3 text-lg transition-all duration-200"
                required
              />
            </div>
            <div>
              <label htmlFor="subject" className="block text-md font-medium text-gray-700 mb-1">Subject</label>
              <input
                type="text"
                id="subject"
                name="subject"
                placeholder="e.g., Driver Application Inquiry"
                className="w-full border-gray-300 border-2 focus:border-[#206606] focus:ring-[#206606] rounded-xl px-5 py-3 text-lg transition-all duration-200"
                required
              />
            </div>
            <div>
              <label htmlFor="message" className="block text-md font-medium text-gray-700 mb-1">Your Message</label>
              <textarea
                id="message"
                name="message"
                placeholder="Type your detailed message here..."
                rows={6}
                className="w-full border-gray-300 border-2 focus:border-[#206606] focus:ring-[#206606] rounded-xl px-5 py-3 text-lg transition-all duration-200"
                required
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-[#206606] text-white px-8 py-4 rounded-2xl font-semibold text-lg hover:bg-green-700 transition-all duration-300 shadow-md hover:shadow-lg transform hover:-translate-y-0.5"
            >
              Send Your Message
            </button>
          </form>
        </div>
      </section>

      {/* Specific Inquiries Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 text-center space-y-6">
        <h2 className="text-3xl font-bold text-gray-900">Looking for Something Specific?</h2>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto">
          For specialized inquiries, please use the dedicated contact points below for a faster response.
        </p>

        <div className="grid md:grid-cols-2 gap-6 mt-8">
          {/* Partnership Inquiries */}
          <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 flex items-center gap-4">
            <Briefcase className="w-10 h-10 text-green-600" />
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Partnership Inquiries</h3>
              <a href="mailto:partnerships@bebafleet.com" className="text-[#206606] hover:underline text-lg">partnerships@bebafleet.com</a>
            </div>
          </div>
          {/* Career Opportunities */}
          <div className="bg-white p-6 rounded-xl shadow-md border border-gray-100 flex items-center gap-4">
            <Users className="w-10 h-10 text-purple-600" />
            <div>
              <h3 className="text-xl font-semibold text-gray-900">Career Opportunities</h3>
              <a href="mailto:careers@bebafleet.com" className="text-[#206606] hover:underline text-lg">careers@bebafleet.com</a>
            </div>
          </div>
        </div>
      </section>

      {/* Footer Disclaimer */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-gray-600 text-sm border-t border-gray-100 mt-12">
        <p>
          We look forward to connecting with you and making every mile count.
        </p>
      </section>
    </main>
  );
}