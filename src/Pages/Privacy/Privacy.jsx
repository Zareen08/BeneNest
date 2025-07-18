import React from "react";

const Privacy = () => {
  return (
    <div className="min-h-screen bg-[#f9fafb] py-16 px-6">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl shadow-md p-8 md:p-12">
        
        <h1 className="text-3xl md:text-4xl font-bold text-[#254453] mb-6">
          Privacy Policy
        </h1>
        <p className="text-gray-700 mb-8">
          Effective Date: <span className="font-medium">July 18, 2025</span>
        </p>

      
        <p className="text-gray-700 mb-6">
          At <span className="font-semibold text-[#254453]">BeneNest</span>, we respect your privacy and are committed to protecting the personal information you share with us. This Privacy Policy explains how we collect, use, and safeguard your data when you use our platform.
        </p>

       
        <h2 className="text-2xl font-semibold text-[#254453] mb-3">
          1. Information We Collect
        </h2>
        <p className="text-gray-700 mb-6">
          We may collect personal details such as your name, email address, profile picture, and any other information you provide when creating an account, applying for scholarships, or contacting us.
        </p>

        <h2 className="text-2xl font-semibold text-[#254453] mb-3">
          2. How We Use Your Information
        </h2>
        <ul className="list-disc list-inside text-gray-700 mb-6 space-y-2">
          <li>To provide and improve our scholarship services.</li>
          <li>To process your applications and manage your profile.</li>
          <li>To send updates, notifications, and promotional information (with your consent).</li>
          <li>To ensure compliance with our terms and prevent misuse.</li>
        </ul>

        <h2 className="text-2xl font-semibold text-[#254453] mb-3">
          3. Data Security
        </h2>
        <p className="text-gray-700 mb-6">
          We implement appropriate technical and organizational measures to protect your personal information from unauthorized access, alteration, disclosure, or destruction.
        </p>

        <h2 className="text-2xl font-semibold text-[#254453] mb-3">
          4. Sharing of Information
        </h2>
        <p className="text-gray-700 mb-6">
          We do not sell or rent your personal data. However, we may share information with trusted partners and service providers who assist in our operations, under strict confidentiality agreements.
        </p>

        <h2 className="text-2xl font-semibold text-[#254453] mb-3">
          5. Your Rights
        </h2>
        <p className="text-gray-700 mb-6">
          You can access, update, or delete your personal information at any time by logging into your account or contacting us directly. You may also opt out of non-essential communications.
        </p>

        <h2 className="text-2xl font-semibold text-[#254453] mb-3">
          6. Updates to This Policy
        </h2>
        <p className="text-gray-700 mb-6">
          We may update this Privacy Policy from time to time. Significant changes will be communicated through our platform or via email.
        </p>

        <h2 className="text-2xl font-semibold text-[#254453] mb-3">
          7. Contact Us
        </h2>
        <p className="text-gray-700 mb-6">
          If you have any questions about this Privacy Policy, please contact us at:
          <br />
          <span className="font-medium">support@benenest.com</span>
        </p>

       
        <p className="text-sm text-gray-500 text-center mt-8">
          &copy; {new Date().getFullYear()} BeneNest. All rights reserved.
        </p>
      </div>
    </div>
  );
};

export default Privacy;
