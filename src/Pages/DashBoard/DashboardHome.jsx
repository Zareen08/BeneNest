import React, { useEffect, useState, useContext } from 'react';
import { AuthContext } from '../../Provider/AuthContext';

const DashboardHome = () => {
  const { user } = useContext(AuthContext);
  const [applicationCount, setApplicationCount] = useState(0);
  const [reviewCount, setReviewCount] = useState(0);

  useEffect(() => {
    if (!user?.email) return;

    
    fetch(`https://scholarship-server-tan.vercel.app/applications?userEmail=${user.email}`)
      .then(res => res.json())
      .then(data => {
        setApplicationCount(data.length);
      })
      .catch(err => console.error(err));

    
    fetch(`https://scholarship-server-tan.vercel.app/reviews?userEmail=${user.email}`)
      .then(res => res.json())
      .then(data => {
        setReviewCount(data.length);
      })
      .catch(err => console.error(err));
  }, [user?.email]);

  return (
    <div>
      <h1 className="text-3xl font-bold mb-6">📊 Dashboard Overview</h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
       
        <div className="bg-white shadow rounded-lg p-6 text-center">
          <h2 className="text-xl font-semibold mb-2">Total Applications</h2>
          <p className="text-4xl font-bold text-teal-600">{applicationCount}</p>
        </div>

        
        <div className="bg-white shadow rounded-lg p-6 text-center">
          <h2 className="text-xl font-semibold mb-2">Total Reviews</h2>
          <p className="text-4xl font-bold text-yellow-500">{reviewCount}</p>
        </div>
      </div>
    </div>
  );
};

export default DashboardHome;
