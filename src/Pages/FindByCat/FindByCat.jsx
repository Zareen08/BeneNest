import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router'; 
import { FaInfoCircle } from 'react-icons/fa';
import Loader from '../../Components/Loader/Loader';

const FindByCat = () => {
  const { scholarshipCategory } = useParams();
  const [scholarships, setScholarships] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!scholarshipCategory) return;

    setLoading(true);
    fetch(`https://scholarship-server-tan.vercel.app/scholarships?scholarshipCategory=${encodeURIComponent(scholarshipCategory)}`)
      .then(res => res.json())
      .then(data => {
        
        setScholarships(data.data || []);
        setLoading(false);
      })
      .catch(err => {
        console.error('❌ Failed to fetch scholarships by category:', err);
        setLoading(false);
      });
  }, [scholarshipCategory]);

  if (loading) return <Loader></Loader>;
  if (!scholarships || scholarships.length === 0)
    return <p className="text-center py-12">No scholarships found for {scholarshipCategory}.</p>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <h1 className="text-3xl font-bold mb-6 text-teal-600 capitalize">
        Scholarships for {scholarshipCategory}
      </h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {scholarships.map((scholarship) => (
          <div key={scholarship._id} className="bg-white rounded-xl shadow-md p-6">
            <img
              src={scholarship.universityLogo || '/default-university.png'}
              alt={scholarship.universityName}
              className="w-full h-48 object-cover rounded"
              onError={(e) => { e.target.src = '/default-university.png'; }}
            />
            <h2 className="mt-4 text-xl font-semibold">{scholarship.scholarshipName}</h2>
            <p><strong>University:</strong> {scholarship.universityName}</p>
            <p><strong>Location:</strong> {scholarship.universityCountry}, {scholarship.universityCity}</p>
            <p><strong>Degree:</strong> {scholarship.degree}</p>
            <p><strong>Application Fees:</strong> ${scholarship.applicationFees}</p>
            <p><strong>Service Charge:</strong> ${scholarship.serviceCharge}</p>
            <Link
              to={`/scholarships/details/${scholarship._id}`}
              className="inline-block mt-3 px-4 py-2 bg-teal-600 text-white rounded hover:bg-teal-700"
            >
              <FaInfoCircle className="inline mr-2" />
              Details
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

export default FindByCat;
