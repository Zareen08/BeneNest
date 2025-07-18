import React from "react";
import { FaGraduationCap, FaSearch, FaHandshake, FaUsers } from "react-icons/fa";
import { Link } from "react-router";

const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-16 sm:py-24 bg-base">
    
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold mb-4" style={{ color: "#254453" }}>
          About <span className="text-teal-700">BeneNest</span>
        </h1>
        <p className="text-xl max-w-3xl mx-auto" style={{ color: "#254453" }}>
          Empowering students to achieve their academic dreams through accessible scholarship opportunities
        </p>
      </div>

     
      <div className="bg-white/10 backdrop-blur-sm rounded-3xl p-8 md:p-12 mb-16 border border-white/10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-6" style={{ color: "#254453" }}>
            Our Mission
          </h2>
          <p className="text-lg leading-relaxed" style={{ color: "#254453" }}>
            We believe education should be accessible to everyone. BeneNest simplifies the scholarship journey by connecting students with global opportunities through our comprehensive Scholarship Management System, removing barriers to higher education.
          </p>
        </div>
      </div>

     
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-16">
        <div className="bg-white/5 p-6 rounded-xl border border-white/10 hover:border-teal-300/30 transition-all">
          <div className="w-12 h-12 bg-teal-900/30 rounded-lg flex items-center justify-center mb-4 text-teal-700">
            <FaSearch size={20} />
          </div>
          <h3 className="text-xl font-semibold mb-2" style={{ color: "#254453" }}>
            Discover
          </h3>
          <p style={{ color: "#254453" }}>
            Find scholarships that perfectly match your profile and academic goals
          </p>
        </div>

        <div className="bg-white/5 p-6 rounded-xl border border-white/10 hover:border-teal-300/30 transition-all">
          <div className="w-12 h-12 bg-teal-900/30 rounded-lg flex items-center justify-center mb-4 text-teal-700">
            <FaGraduationCap size={20} />
          </div>
          <h3 className="text-xl font-semibold mb-2" style={{ color: "#254453" }}>
            Apply
          </h3>
          <p style={{ color: "#254453" }}>
            Submit applications directly through our streamlined platform
          </p>
        </div>

        <div className="bg-white/5 p-6 rounded-xl border border-white/10 hover:border-teal-300/30 transition-all">
          <div className="w-12 h-12 bg-teal-900/30 rounded-lg flex items-center justify-center mb-4 text-teal-700">
            <FaHandshake size={20} />
          </div>
          <h3 className="text-xl font-semibold mb-2" style={{ color: "#254453" }}>
            Connect
          </h3>
          <p style={{ color: "#254453" }}>
            Build relationships with universities and scholarship providers
          </p>
        </div>

        <div className="bg-white/5 p-6 rounded-xl border border-white/10 hover:border-teal-300/30 transition-all">
          <div className="w-12 h-12 bg-teal-900/30 rounded-lg flex items-center justify-center mb-4 text-teal-700">
            <FaUsers size={20} />
          </div>
          <h3 className="text-xl font-semibold mb-2" style={{ color: "#254453" }}>
            Community
          </h3>
          <p style={{ color: "#254453" }}>
            Join a network of ambitious students pursuing their dreams
          </p>
        </div>
      </div>

      
      <div className="bg-teal-800/50 rounded-3xl p-8 md:p-12 text-center border border-teal-700/50">
        <h2 className="text-2xl md:text-3xl font-bold mb-6" style={{ color: "#254453" }}>
          Ready to begin your journey?
        </h2>
        <p className="text-lg mb-8 max-w-2xl mx-auto" style={{ color: "#254453" }}>
          Whether you're a student, university, or administrator, BeneNest makes the scholarship process seamless and efficient.
        </p>
        <Link
          to={"/scholarships"}
          className="bg-teal-700 text-white font-semibold px-8 py-3 rounded-lg hover:bg-teal-700 transition duration-300 shadow-md hover:shadow-lg"
        >
          Get Started
        </Link>
      </div>
    </div>
  );
};

export default About;
