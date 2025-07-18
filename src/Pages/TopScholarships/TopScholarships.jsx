import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router';
import { FaMapMarkerAlt, FaStar, FaCalendarAlt, FaArrowRight } from 'react-icons/fa';
import { FiAward } from 'react-icons/fi';

const fetchTopScholarships = async () => {
  const res = await fetch('https://scholarship-server-tan.vercel.app/top-scholarships');
  if (!res.ok) throw new Error('Failed to fetch scholarships');
  return res.json();
};

const TopScholarships = () => {
  const { data: scholarships = [], isLoading, isError } = useQuery({
    queryKey: ['topScholarships'],
    queryFn: fetchTopScholarships,
  });

  if (isLoading) return (
    <div className="text-center py-16">
      <div className="loading loading-spinner loading-lg text-teal-600"></div>
      <p className="mt-4 text-gray-600">Loading scholarships...</p>
    </div>
  );

  if (isError) return (
    <div className="text-center py-16">
      <div className="text-red-500 text-4xl mb-3">⚠️</div>
      <p className="text-red-500">Failed to load scholarships</p>
      <button 
        onClick={() => window.location.reload()} 
        className="mt-3 text-teal-600 hover:underline"
      >
        Try again
      </button>
    </div>
  );

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-teal-50 to-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-2 mb-3">
            <FiAward className="text-teal-600 text-2xl" />
            <span className="text-sm font-semibold text-teal-600 tracking-wider">PREMIUM OPPORTUNITIES</span>
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-gray-800 mb-3">Featured Scholarships</h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Discover our curated selection of top-rated scholarship programs
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {scholarships.map((scholarship) => (
            <div 
              key={scholarship._id} 
              className="bg-white rounded-xl shadow-md hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden"
            >
              <div className="p-6">
                <div className="flex items-start gap-4 mb-4">
                  <div className="relative">
                    <img 
                      src={scholarship.universityLogo} 
                      alt="University logo" 
                      className="w-14 h-14 rounded-lg border-2 border-white shadow-sm object-cover" 
                    />
                    <div className="absolute -bottom-2 -right-2 bg-teal-600 text-white rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">
                      {typeof scholarship.rating === 'number' ? scholarship.rating.toFixed(1) : '4.5'}
                    </div>
                  </div>
                  <div>
                    <h3 className="text-lg font-bold text-gray-800">{scholarship.universityName}</h3>
                    <span className="inline-block px-2 py-1 bg-teal-100 text-teal-800 text-xs font-medium rounded-full mt-1">
                      {scholarship.scholarshipCategory}
                    </span>
                  </div>
                </div>

                <div className="space-y-3 mb-5">
                  <div className="flex items-center gap-2 text-gray-600">
                    <FaMapMarkerAlt className="text-teal-600" />
                    <span>{scholarship.universityCity}, {scholarship.universityCountry}</span>
                  </div>
                  
                  <div className="flex flex-wrap gap-2">
                    <span className="px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded">
                      {scholarship.subjectCategory}
                    </span>
                    <span className="px-2 py-1 bg-gray-100 text-gray-800 text-xs rounded">
                      {scholarship.degree}
                    </span>
                    {scholarship.applicationFees === 0 && (
                      <span className="px-2 py-1 bg-green-100 text-green-800 text-xs rounded">
                        No Application Fee
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-red-600">
                    <FaCalendarAlt />
                    <span className="font-medium">Deadline: {scholarship.applicationDeadline}</span>
                  </div>
                </div>

                <Link
                  to={`/scholarships/details/${scholarship._id}`}
                  className="w-full flex items-center justify-between px-4 py-2 bg-teal-900 hover:bg-teal-700 text-white rounded-lg transition-colors duration-200"
                >
                  <span className="font-medium">View Details</span>
                  <FaArrowRight className="text-sm" />
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-14">
          <Link
            to="/scholarships"
            className="inline-flex items-center px-6 py-3 bg-white border border-teal-600 text-teal-600 font-medium rounded-lg hover:bg-teal-50 transition-all duration-200 shadow-sm hover:shadow-md"
          >
            Browse All Scholarships
            <FaArrowRight className="ml-2" />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default TopScholarships;