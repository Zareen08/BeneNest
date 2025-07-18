import React, { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { Link } from "react-router";
import { FaArrowRight, FaMapMarkerAlt, FaCalendarAlt } from "react-icons/fa";
import Loader from "../../Components/Loader/Loader";

const fetchScholarships = async ({ page, limit }) => {
  const res = await fetch(
    `https://scholarship-server-tan.vercel.app/scholarships?page=${page}&limit=${limit}`
  );
  if (!res.ok) throw new Error("Failed to fetch scholarships");
  return res.json();
};

const AllScholarships = () => {
  const [page, setPage] = useState(1);
  const limit = 6;
  const [searchTerm, setSearchTerm] = useState("");
  const [filteredScholarships, setFilteredScholarships] = useState([]);

  const { data, isLoading, isError } = useQuery({
    queryKey: ["scholarships", page],
    queryFn: () => fetchScholarships({ page, limit }),
    placeholderData: (prev) => prev,
  });

  
  useEffect(() => {
    if (!data?.data) {
      setFilteredScholarships([]);
      return;
    }

    const term = searchTerm.trim().toLowerCase();

    if (term === "") {
      setFilteredScholarships(data.data);
    } else {
      const filtered = data.data.filter((sch) => {
        return (
          (sch.scholarshipName?.toLowerCase().includes(term) ||
            sch.universityName?.toLowerCase().includes(term) ||
            sch.degreeName?.toLowerCase().includes(term))
        );
      });
      setFilteredScholarships(filtered);
    }
  }, [data, searchTerm]);

  if (isLoading) return <Loader />;
  if (isError)
    return (
      <p className="text-center text-red-500 py-10">
        Failed to load scholarships
      </p>
    );

  return (
    <div className="py-12 px-4 max-w-6xl mx-auto">
      <h2 className="text-3xl font-bold text-center text-teal-700 mb-8">
        All Scholarships
      </h2>

    
      <div className="flex justify-center mb-8 gap-2">
        <input
          type="text"
          placeholder="Search by Scholarship, University, or Degree"
          className="border border-gray-300 rounded-md px-4 py-2 w-full max-w-md focus:outline-teal-600"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") e.preventDefault(); 
          }}
        />
        <button
          onClick={() => {
           
            setPage(1);
          }}
          className="bg-teal-600 text-white px-4 py-2 rounded-md hover:bg-teal-700 transition"
        >
          Search
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredScholarships.length > 0 ? (
          filteredScholarships.map((scholarship) => (
            <div
              key={scholarship._id}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow duration-300 border border-gray-100 flex flex-col justify-between h-full"
            >
              <div className="p-5 flex flex-col gap-4 flex-grow">
                <div className="flex items-center gap-4">
                  <div className="relative flex-shrink-0">
                    <img
                      src={scholarship.universityLogo}
                      alt={scholarship.universityName}
                      className="w-12 h-12 rounded-full border-2 border-white shadow-sm object-cover"
                    />
                    <div className="absolute -bottom-1 -right-1 bg-yellow-400 text-white text-xs font-bold rounded-full w-5 h-5 flex items-center justify-center">
                      4.5
                    </div>
                  </div>
                  <div className="min-w-0">
                    <h3 className="text-lg font-bold text-gray-800 truncate">
                      {scholarship.universityName}
                    </h3>
                    <span className="inline-block px-2 py-1 bg-teal-100 text-teal-800 text-xs font-medium rounded-full mt-1">
                      {scholarship.scholarshipCategory}
                    </span>
                  </div>
                </div>

                <div className="space-y-3 text-sm text-gray-600">
                  <div className="flex items-center gap-2">
                    <FaMapMarkerAlt className="text-teal-500 flex-shrink-0" />
                    <span>
                      {scholarship.universityCity}, {scholarship.universityCountry}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">Subject:</span>
                    <span>{scholarship.subjectCategory}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="font-medium">Fee:</span>
                    <span
                      className={
                        scholarship.applicationFees === 0 ? "text-green-600 font-semibold" : ""
                      }
                    >
                      {scholarship.applicationFees === 0
                        ? "Free"
                        : `$${scholarship.applicationFees}`}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-red-500">
                    <FaCalendarAlt className="flex-shrink-0" />
                    <span className="font-medium">
                      Deadline: {scholarship.applicationDeadline}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-auto border-t border-gray-100">
                <Link
                  to={`/scholarships/details/${scholarship._id}`}
                  className="w-full flex items-center justify-between px-4 py-3 bg-teal-900 hover:bg-teal-700 text-white text-sm font-medium rounded-b-lg transition-colors duration-200"
                >
                  View Details
                  <FaArrowRight className="text-xs" />
                </Link>
              </div>
            </div>
          ))
        ) : (
          <p className="col-span-full text-center py-10 text-gray-500">
            No scholarships found matching your search.
          </p>
        )}
      </div>

      <div className="mt-8 flex justify-center items-center gap-2">
        <button
          className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300 disabled:opacity-50"
          onClick={() => setPage((old) => Math.max(old - 1, 1))}
          disabled={page === 1}
        >
          Prev
        </button>

        <span className="px-4">
          Page {page} of {data?.totalPages}
        </span>

        <button
          className="px-4 py-2 bg-gray-200 rounded-md hover:bg-gray-300 disabled:opacity-50"
          onClick={() => setPage((old) => Math.min(old + 1, data?.totalPages))}
          disabled={page === data?.totalPages}
        >
          Next
        </button>
      </div>
    </div>
  );
};

export default AllScholarships;
