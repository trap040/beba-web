// app/terms-of-service/page.tsx
import React from 'react';
import { FileText, User, CreditCard, ShieldOff, Lightbulb, RefreshCw, Mail, Scale } from 'lucide-react'; // Relevant icons

export default function TermsOfService() {
  return (
    <main className="min-h-screen bg-white text-gray-800 py-16">
      {/* Hero Section for Terms of Service */}
      <section className="bg-gradient-to-br from-[#206606] to-green-600 text-white py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center space-y-4">
          <FileText className="w-16 h-16 mx-auto mb-4 text-white" />
          <h1 className="text-4xl lg:text-5xl font-bold leading-tight">
            BebaFleet <span className="text-yellow-300">Terms of Service</span>
          </h1>
          <p className="text-xl lg:text-2xl opacity-90 max-w-2xl mx-auto">
            These terms define your rights and responsibilities when using BebaFleet services. By accessing or using our platform, you agree to abide by these conditions.
          </p>
        </div>
      </section>

      {/* Main Content Section */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-10">

        {/* Introduction */}
        <div className="flex flex-col md:flex-row items-start gap-8 bg-gray-50 p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex-shrink-0">
            <Lightbulb className="w-10 h-10 text-[#206606]" />
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-3 text-gray-900">Introduction and Acceptance</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              Welcome to BebaFleet. These Terms of Service ("Terms") govern your access to and use of BebaFleet's ride-hailing services, including our mobile applications, website, and related platforms (collectively, the "Services"). By accessing or using our Services, you signify that you have read, understood, and agree to be bound by these Terms, as well as our Privacy Policy and Cookie Policy. If you do not agree with these Terms, you may not use our Services.
            </p>
            <p className="text-md text-gray-600 mt-3 italic">
              "Your agreement to these terms ensures a secure and consistent experience for all."
            </p>
          </div>
        </div>

        {/* Use of Service */}
        <div className="flex flex-col md:flex-row items-start gap-8 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex-shrink-0">
            <User className="w-10 h-10 text-blue-500" />
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-3 text-gray-900">1. User Conduct and Responsibilities</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              You agree to use BebaFleet's Services in a lawful, ethical, and responsible manner, respecting the rights and safety of other users, drivers, and the community.
            </p>
            <ul className="list-disc list-inside space-y-2 text-lg text-gray-700">
              <li>
                <strong className="text-[#206606]">Lawful Use:</strong> You must comply with all applicable laws and regulations in Nairobi, Kenya, and your local jurisdiction when using the Services.
              </li>
              <li>
                <strong className="text-[#206606]">Respectful Conduct:</strong> Treat drivers and other users with respect. Discrimination, harassment, or abusive behavior of any kind is strictly prohibited.
              </li>
              <li>
                <strong className="text-[#206606]">Prohibited Activities:</strong> You agree not to engage in any activity that could harm, disrupt, or impair the Services, including but not limited to:
                <ul className="list-circle list-inside ml-4 mt-1 space-y-1">
                  <li>Unauthorized access to systems or data.</li>
                  <li>Introducing viruses or malicious code.</li>
                  <li>Interfering with other users' enjoyment of the Services.</li>
                  <li>Using the Services for illegal or unauthorized purposes.</li>
                </ul>
              </li>
              <li>
                <strong className="text-[#206606]">Age Restriction:</strong> Users must be 18 years or older to use our Services. Minors may only use the Services under the supervision of a parent or legal guardian who agrees to be bound by these Terms.
              </li>
            </ul>
          </div>
        </div>

        {/* Accounts */}
        <div className="flex flex-col md:flex-row items-start gap-8 bg-gray-50 p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex-shrink-0">
            <User className="w-10 h-10 text-yellow-500" />
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-3 text-gray-900">2. User Accounts</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              To access most BebaFleet Services, you must register for and maintain an active personal user account.
            </p>
            <ul className="list-disc list-inside space-y-2 text-lg text-gray-700">
              <li>
                <strong className="text-[#206606]">Registration:</strong> You must provide accurate, complete, and current information during the registration process and keep this information updated.
              </li>
              <li>
                <strong className="text-[#206606]">Account Security:</strong> You are solely responsible for maintaining the confidentiality of your account password and for all activities that occur under your account. Notify BebaFleet immediately of any unauthorized use of your account.
              </li>
              <li>
                <strong className="text-[#206606]">Eligibility:</strong> You must be legally capable of entering into binding contracts to use our Services.
              </li>
            </ul>
          </div>
        </div>

        {/* Payments */}
        <div className="flex flex-col md:flex-row items-start gap-8 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex-shrink-0">
            <CreditCard className="w-10 h-10 text-purple-500" />
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-3 text-gray-900">3. Payments and Fares</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              All fares for BebaFleet services are calculated based on various factors and will be displayed in the app.
            </p>
            <ul className="list-disc list-inside space-y-2 text-lg text-gray-700">
              <li>
                <strong className="text-[#206606]">Fare Calculation:</strong> Fares are based on factors such as distance, time, demand (surge pricing), tolls, and other applicable fees. The estimated fare will be presented to you before you confirm your ride.
              </li>
              <li>
                <strong className="text-[#206606]">Payment Methods:</strong> Payments can be made via accepted methods displayed in the app (e.g., mobile money, credit/debit card, cash where applicable). You agree to pay all fares and other applicable charges incurred in connection with your account.
              </li>
              <li>
                <strong className="text-[#206606]">Cancellations and Refunds:</strong> Our cancellation and refund policy is detailed within the app and may vary based on specific circumstances.
              </li>
            </ul>
          </div>
        </div>

        {/* Disclaimers and Limitation of Liability */}
        <div className="flex flex-col md:flex-row items-start gap-8 bg-gray-50 p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex-shrink-0">
            <ShieldOff className="w-10 h-10 text-red-500" />
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-3 text-gray-900">4. Disclaimers and Limitation of Liability</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              BebaFleet provides a marketplace connecting riders with independent drivers. We do not provide transportation services directly.
            </p>
            <ul className="list-disc list-inside space-y-2 text-lg text-gray-700">
              <li>
                <strong className="text-[#206606]">Service "As Is":</strong> The Services are provided "as is" and "as available." BebaFleet disclaims all representations and warranties, express, implied, or statutory, not expressly set out in these terms, including the implied warranties of merchantability, fitness for a particular purpose, and non-infringement.
              </li>
              <li>
                <strong className="text-[#206606]">No Guarantees:</strong> BebaFleet does not guarantee the reliability, timeliness, quality, suitability, or availability of the Services or any services obtained through the use of the Services, or that the Services will be uninterrupted or error-free.
              </li>
              <li>
                <strong className="text-[#206606]">Limitation of Liability:</strong> BebaFleet shall not be liable for indirect, incidental, special, exemplary, punitive, or consequential damages, including lost profits, lost data, personal injury, or property damage related to, in connection with, or otherwise resulting from any use of the services, even if BebaFleet has been advised of the possibility of such damages. BebaFleet's total liability to you for all damages, losses, and causes of action shall not exceed five hundred Kenyan Shillings (KSh 500).
              </li>
            </ul>
          </div>
        </div>

        {/* Governing Law and Dispute Resolution */}
        <div className="flex flex-col md:flex-row items-start gap-8 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex-shrink-0">
            <Scale className="w-10 h-10 text-indigo-500" />
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-3 text-gray-900">5. Governing Law and Dispute Resolution</h2>
            <p className="text-lg text-gray-700 leading-relaxed mb-4">
              These Terms shall be governed by and construed in accordance with the laws of the Republic of Kenya.
            </p>
            <ul className="list-disc list-inside space-y-2 text-lg text-gray-700">
              <li>
                <strong className="text-[#206606]">Jurisdiction:</strong> Any disputes arising out of or in connection with these Terms shall be subject to the exclusive jurisdiction of the courts of Nairobi, Kenya.
              </li>
              <li>
                <strong className="text-[#206606]">Amicable Resolution:</strong> We encourage users to contact our customer support first to resolve any issues amicably.
              </li>
            </ul>
          </div>
        </div>

        {/* Changes to Terms */}
        <div className="flex flex-col md:flex-row items-start gap-8 bg-gray-50 p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex-shrink-0">
            <RefreshCw className="w-10 h-10 text-orange-500" />
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-3 text-gray-900">6. Changes to These Terms</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              BebaFleet reserves the right to modify or replace these Terms at any time. We will notify you of any material changes by posting the updated Terms on this page and updating the "Last updated" date. Your continued use of the Services after any such changes constitutes your acceptance of the new Terms.
            </p>
          </div>
        </div>

        {/* Contact Information */}
        <div className="flex flex-col md:flex-row items-start gap-8 bg-white p-6 rounded-xl shadow-sm border border-gray-100">
          <div className="flex-shrink-0">
            <Mail className="w-10 h-10 text-[#206606]" />
          </div>
          <div>
            <h2 className="text-2xl font-bold mb-3 text-gray-900">7. Contact Information</h2>
            <p className="text-lg text-gray-700 leading-relaxed">
              If you have any questions about these Terms, please contact us at:
            </p>
            <a href="mailto:support@bebafleet.com" className="text-[#206606] hover:text-[#1a5505] font-bold text-xl flex items-center gap-2 mt-2 transition-colors duration-200">
              support@bebafleet.com <Mail className="w-5 h-5" />
            </a>
          </div>
        </div>

      </section>

      {/* Footer Disclaimer */}
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 text-center text-gray-600 text-sm border-t border-gray-100 mt-12">
        <p className="mb-2">
          These Terms of Service were last updated on July 22, 2025.
        </p>
        <p>
          Please review these Terms periodically for changes.
        </p>
      </section>
    </main>
  );
}