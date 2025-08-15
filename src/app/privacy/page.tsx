// src/app/privacy-policy/page.tsx
import React from 'react';
import {
  Lock,
  User,
  Database,
  Share2,
  Scale,
  Clock,
  Mail,
  ShieldCheck,
} from 'lucide-react';

// ✅ Modern SEO metadata for App Router
export const metadata = {
  title: 'Privacy Policy | BebaFleet',
  description:
    'Review BebaFleet’s privacy policy to understand how we protect your data and what information we collect through our platform.',
  keywords: [
    'privacy policy',
    'BebaFleet data',
    'personal data Kenya',
    'user privacy BebaFleet',
  ],
  alternates: {
    canonical: 'https://www.bebafleet.com/privacy-policy',
  },
};

export default function PrivacyPolicy() {
  return (
    <main className="min-h-screen bg-white text-gray-800 py-16">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#206606] to-green-600 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <Lock className="w-16 h-16 mx-auto mb-4 text-white" />
          <h1 className="text-4xl lg:text-5xl font-bold leading-tight">
            Your Trust, Our Priority:{' '}
            <span className="text-yellow-300">Privacy Policy</span>
          </h1>
          <p className="text-xl lg:text-2xl opacity-90 max-w-2xl mx-auto">
            At BebaFleet, safeguarding your personal data is paramount. This
            policy details what information we collect, how we use it, and your
            rights concerning your privacy.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">

        {/* 1. Introduction */}
        <div className="flex flex-col md:flex-row items-start gap-8 bg-gray-50 p-6 rounded-xl shadow-sm border border-gray-100">
          <ShieldCheck className="w-10 h-10 text-[#206606]" />
          <div>
            <h2 className="text-2xl font-bold mb-3 text-gray-900">Introduction</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Welcome to BebaFleet. We are committed to protecting your privacy and ensuring the security of your personal information. This Privacy Policy applies to all BebaFleet services, including our mobile applications, website, and any related services (collectively, "Services"). By using our Services, you agree to the collection and use of information in accordance with this policy.
            </p>
            <p className="text-md text-gray-600 mt-3 italic">
              "Your privacy is fundamental to a trusted journey with BebaFleet."
            </p>
          </div>
        </div>

        {/* 2. Info Collection */}
        <div className="flex flex-col md:flex-row items-start gap-8 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <User className="w-10 h-10 text-blue-500" />
          <div>
            <h2 className="text-2xl font-bold mb-3 text-gray-900">1. Information We Collect</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              To provide and improve our services, we collect various types of information. This data helps us ensure seamless operations, enhance user experience, and comply with legal obligations.
            </p>
            <h3 className="text-xl font-semibold mb-2 text-gray-800">Types of Data Collected:</h3>
            <ul className="list-disc list-inside space-y-2 text-lg text-gray-700">
              <li><strong className="text-[#206606]">Personal Identification Information:</strong> Full name, phone number, email, payment info, profile pic.</li>
              <li><strong className="text-[#206606]">Ride and Location Data:</strong> Location data when app is active. Includes trip routes, pickup/drop-off points.</li>
              <li><strong className="text-[#206606]">Device and Usage Info:</strong> Device type, OS, IP address, app crash logs, etc.</li>
              <li><strong className="text-[#206606]">Communications:</strong> Any interactions with our support or in-app messages.</li>
              <li><strong className="text-[#206606]">User Content:</strong> Ratings, surveys, and any direct feedback or input.</li>
            </ul>
          </div>
        </div>

        {/* 3. How It's Used */}
        <div className="flex flex-col md:flex-row items-start gap-8 bg-gray-50 p-6 rounded-xl shadow-sm border border-gray-100">
          <Database className="w-10 h-10 text-yellow-500" />
          <div>
            <h2 className="text-2xl font-bold mb-3 text-gray-900">2. How We Use Your Information</h2>
            <ul className="list-disc list-inside space-y-2 text-lg text-gray-700">
              <li><strong className="text-[#206606]">To Provide Services:</strong> Ride bookings, payments, route navigation.</li>
              <li><strong className="text-[#206606]">Customer Support:</strong> Efficient resolution and response to inquiries.</li>
              <li><strong className="text-[#206606]">Improve Features:</strong> Optimize app experience through feedback loops.</li>
              <li><strong className="text-[#206606]">Safety & Security:</strong> ID checks, fraud prevention, TOS compliance.</li>
              <li><strong className="text-[#206606]">Communication:</strong> Updates, promos, policy changes (with opt-in).</li>
              <li><strong className="text-[#206606]">Legal Compliance:</strong> Following Kenyan and international data law.</li>
            </ul>
          </div>
        </div>

        {/* 4. Sharing Info */}
        <div className="flex flex-col md:flex-row items-start gap-8 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <Share2 className="w-10 h-10 text-purple-500" />
          <div>
            <h2 className="text-2xl font-bold mb-3 text-gray-900">3. Sharing of Information</h2>
            <ul className="list-disc list-inside space-y-2 text-lg text-gray-700">
              <li><strong className="text-[#206606]">With Drivers & Riders:</strong> Limited data to enable the trip.</li>
              <li><strong className="text-[#206606]">Service Providers:</strong> Secure third-party processing (e.g., payments).</li>
              <li><strong className="text-[#206606]">Legal Reasons:</strong> Only when legally obligated (e.g., court orders).</li>
              <li><strong className="text-[#206606]">Business Transfers:</strong> In case of a merger or acquisition.</li>
            </ul>
          </div>
        </div>

        {/* 5. Your Rights */}
        <div className="flex flex-col md:flex-row items-start gap-8 bg-gray-50 p-6 rounded-xl shadow-sm border border-gray-100">
          <Scale className="w-10 h-10 text-[#206606]" />
          <div>
            <h2 className="text-2xl font-bold mb-3 text-gray-900">4. Your Privacy Rights</h2>
            <ul className="list-disc list-inside space-y-2 text-lg text-gray-700">
              <li><strong className="text-[#206606]">Access & Correction:</strong> Request and correct your info.</li>
              <li><strong className="text-[#206606]">Deletion:</strong> Request data removal (within legal boundaries).</li>
              <li><strong className="text-[#206606]">Restrict/Objection:</strong> Limit or object to certain uses.</li>
              <li><strong className="text-[#206606]">Portability:</strong> Get your data in a downloadable format.</li>
            </ul>
            <p className="text-lg text-gray-700 mt-4 font-semibold">
              Contact us at:
            </p>
            <a
              href="mailto:privacy@bebafleet.com"
              className="text-[#206606] hover:text-[#1a5505] font-bold text-xl flex items-center gap-2 mt-2"
            >
              privacy@bebafleet.com <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

        {/* 6. Security */}
        <div className="flex flex-col md:flex-row items-start gap-8 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <Lock className="w-10 h-10 text-green-700" />
          <div>
            <h2 className="text-2xl font-bold mb-3 text-gray-900">5. Data Security</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              We’ve implemented robust security measures. But remember: nothing online is 100% safe — even WhatsApp gets exposed sometimes. Stay alert.
            </p>
          </div>
        </div>

        {/* 7. Updates */}
        <div className="flex flex-col md:flex-row items-start gap-8 bg-gray-50 p-6 rounded-xl shadow-sm border border-gray-100">
          <Clock className="w-10 h-10 text-orange-500" />
          <div>
            <h2 className="text-2xl font-bold mb-3 text-gray-900">6. Updates to This Policy</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              We may tweak this privacy masterpiece occasionally. If we do, we’ll post it here with a fresh date. You should totally come back and re-read it (or not, it's long).
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-gray-600 text-sm border-t border-gray-100 mt-12">
        <p className="mb-2">This Privacy Policy was last updated on July 22, 2025.</p>
        <p>
          By continuing to use BebaFleet’s Services, you agree to the latest version of this privacy policy.
        </p>
      </section>
    </main>
  );
}
