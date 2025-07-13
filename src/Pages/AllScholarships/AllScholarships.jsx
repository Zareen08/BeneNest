import React, { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Link } from 'react-router';
import { FaArrowRight, FaMapMarkerAlt, FaCalendarAlt, FaStar } from 'react-icons/fa';

const fetchScholarships = async ({ page, limit }) => {
  const res = await fetch(`http://localhost:4000/scholarships?page=${page}&limit=${limit}`);
  if (!res.ok) throw new Error('Failed to fetch scholarships');
  return res.json();
};

const AllScholarships = () => {
  const [page, setPage] = useState(1);
  const limit = 6;

  const { data, isLoading, isError } = useQuery({
    queryKey: ['scholarships', page],
    queryFn: () => fetchScholarships({ page, limit }),
    keepPreviousData: true,
  });

  if (isLoading) return <p className="text-center py-10">Loading scholarships...</p>;
  if (isError) return <p className="text-center text-red-500 py-10">Failed to load scholarships</p>;

  const { data: scholarships, totalPages } = data;

  return (
    <div className="py-12 px-4 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-center text-teal-700 mb-8">All Scholarships</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {data?.data?.map((scholarship) => (
          <div key={scholarship._id} className="card bg-white shadow-md border p-4 rounded-xl">
            <div className="flex items-center gap-4 mb-4">
              <img src={scholarship.universityLogo} className="w-12 h-12 rounded-full" />
              <div>
                <h3 className="text-lg font-bold">{scholarship.universityName}</h3>
                <p className="text-sm text-gray-500">{scholarship.scholarshipCategory}</p>
              </div>
            </div>
            <p className="text-sm text-gray-600 mb-1"><FaMapMarkerAlt className="inline" /> {scholarship.universityCity}, {scholarship.universityCountry}</p>
            <p className="text-sm mb-1"><strong>Subject:</strong> {scholarship.subjectCategory}</p>
            <p className="text-sm mb-1"><strong>Application Fee:</strong> ${scholarship.applicationFees}</p>
            <p className="text-sm mb-1 text-red-600"><FaCalendarAlt className="inline" /> Deadline: {scholarship.applicationDeadline}</p>
            <div className="flex items-center justify-between mt-4">
              <div className="text-yellow-500 flex items-center gap-1"><FaStar /> 4.5</div>
              <Link to={`/scholarships/details/${scholarship._id}`} className="text-teal-600 text-sm font-medium flex items-center gap-1">View Details <FaArrowRight /></Link>
            </div>
          </div>
        ))}
      </div>

      {/* Pagination Controls */}
      <div className="mt-8 flex justify-center items-center gap-2">
        <button
          className="btn"
          onClick={() => setPage(old => Math.max(old - 1, 1))}
          disabled={page === 1}
        >
          Prev
        </button>

        <span className="px-4">Page {page} of {data?.totalPages}</span>

        <button
          className="btn"
          onClick={() => setPage(old => Math.min(old + 1, data?.totalPages))}
          disabled={page === data?.totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default AllScholarships;
