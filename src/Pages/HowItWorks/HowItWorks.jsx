import React from "react";
import { FaSearch, FaCheckCircle, FaGraduationCap } from "react-icons/fa";
import { Link } from "react-router";

const HowItWorks = () => {
  return (
    <section className="bg-gradient-to-b from-teal-50 to-white py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-teal-800 mb-4">
            How It Works
          </h2>
          <p className="text-lg text-teal-600 max-w-2xl mx-auto">
            Simple steps to unlock your educational opportunities
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border-l-4 border-teal-500">
            <div className="bg-teal-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
              <FaSearch className="text-teal-600 text-2xl" />
            </div>
            <h3 className="text-xl font-bold text-teal-800 mb-3 text-center">
              1. Search Scholarships & Universities
            </h3>
            <p className="text-gray-600 text-center">
              Discover thousands of scholarships and universities tailored to your 
              academic profile and aspirations with our powerful search tools.
            </p>
          </div>

         
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border-l-4 border-teal-500 transform md:-translate-y-4">
            <div className="bg-teal-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
              <FaCheckCircle className="text-teal-600 text-2xl" />
            </div>
            <h3 className="text-xl font-bold text-teal-800 mb-3 text-center">
              2. Apply Easily Through Our Platform
            </h3>
            <p className="text-gray-600 text-center">
              Our streamlined application process saves you time with auto-filled 
              forms and progress tracking for multiple applications.
            </p>
          </div>

          
          <div className="bg-white p-8 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border-l-4 border-teal-500">
            <div className="bg-teal-100 w-16 h-16 rounded-full flex items-center justify-center mb-6 mx-auto">
              <FaGraduationCap className="text-teal-600 text-2xl" />
            </div>
            <h3 className="text-xl font-bold text-teal-800 mb-3 text-center">
              3. Achieve Your Academic Dreams
            </h3>
            <p className="text-gray-600 text-center">
              Get matched with ideal funding opportunities and receive guidance 
              throughout your application journey to success.
            </p>
          </div>
        </div>

        <div className="mt-16 text-center">
          <Link to={'/scholarships'} className="bg-teal-900 hover:bg-teal-700 text-white font-semibold py-3 px-8 rounded-full transition duration-300 transform hover:scale-105 shadow-md">
            Get Started Now
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;