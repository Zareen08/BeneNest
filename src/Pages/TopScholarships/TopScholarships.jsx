import React from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router'; 
import { FaMapMarkerAlt, FaStar, FaCalendarAlt, FaArrowRight } from 'react-icons/fa';

const fetchTopScholarships = async () => {
  const res = await fetch('http://localhost:4000/scholarships'); 
  if (!res.ok) throw new Error('Failed to fetch scholarships');
  return res.json();
};

const TopScholarships = () => {
  const { data: scholarships = [], isLoading, isError } = useQuery({
    queryKey: ['topScholarships'],
    queryFn: fetchTopScholarships,
  });

  if (isLoading) return <p className="text-center py-10">Loading scholarships...</p>;
  if (isError) return <p className="text-center text-red-500 py-10">Failed to load scholarships</p>;

  const topSix = scholarships.slice(0, 6);

  return (
    <section className="py-12 px-4 bg-base-100">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold text-center text-teal-700 mb-4">Top Scholarships</h2>
        <p className="text-center text-gray-600 mb-10">Explore the most sought-after scholarships</p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {topSix.map((scholarship) => (
            <div key={scholarship._id} className="card bg-white shadow-lg rounded-xl overflow-hidden border border-base-200">
              <div className="p-4">
                <div className="flex items-center gap-4 mb-4">
                  <img src={scholarship.universityLogo} alt="university logo" className="w-12 h-12 rounded-full border" />
                  <div>
                    <h3 className="text-lg font-bold">{scholarship.universityName}</h3>
                    <p className="text-sm text-gray-500">{scholarship.scholarshipCategory}</p>
                  </div>
                </div>

                <p className="text-gray-600 text-sm flex items-center gap-2 mb-1">
                  <FaMapMarkerAlt className="text-teal-600" />
                  {scholarship.universityCity}, {scholarship.universityCountry}
                </p>

                <p className="text-sm mb-1"><strong>Subject:</strong> {scholarship.subjectCategory}</p>
                <p className="text-sm mb-1"><strong>Degree:</strong> {scholarship.degree}</p>
                <p className="text-sm mb-1"><strong>Application Fee:</strong> ${scholarship.applicationFees}</p>
                <p className="text-sm mb-1 flex items-center gap-2 text-red-600">
                  <FaCalendarAlt />
                  Deadline: {scholarship.applicationDeadline}
                </p>

                <div className="flex items-center justify-between mt-4">
                  <div className="flex items-center gap-1 text-yellow-500">
                    <FaStar />
                    <span className="font-semibold">{scholarship.rating?.toFixed(1) || "4.5"}</span>
                  </div>
                  <Link
                    to={`/scholarships/details/${scholarship._id}`}
                    className="text-teal-600 hover:underline text-sm font-medium flex items-center gap-1"
                  >
                    View Details <FaArrowRight />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {scholarships.length > 6 && (
          <div className="text-center mt-10">
            <Link
              to="/scholarships"
              className="btn bg-teal-600 text-white hover:bg-teal-700"
            >
              View All Scholarships
            </Link>
          </div>
        )}
      </div>
    </section>
  );
};

export default TopScholarships;
