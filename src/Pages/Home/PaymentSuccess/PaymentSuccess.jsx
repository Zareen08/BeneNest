import React, { useEffect } from 'react';
import { useSearchParams } from 'react-router';
import Swal from 'sweetalert2';

const PaymentSuccess = () => {
  const [params] = useSearchParams();

  useEffect(() => {
    
    const savedData = JSON.parse(localStorage.getItem('pendingApplication'));
    if (!savedData) return;

    const postApplication = async () => {
      try {
        const res = await fetch('https://scholarship-server-tan.vercel.app/applications', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(savedData),
        });
        const result = await res.json();
        if (result.insertedId) {
          Swal.fire('✅ Success', 'Your application has been submitted!', 'success');
          localStorage.removeItem('pendingApplication');
        } else {
          Swal.fire(' Error', 'Failed to save application', 'error');
        }
      } catch (err) {
        console.error(err);
        Swal.fire(' Error', 'Failed to save application', 'error');
      }
    };

    postApplication();
  }, []);

  return (
    <div className="text-center py-20">
      <h1 className="text-3xl font-bold text-green-600">Payment Successful!</h1>
      <p className="mt-4">Your application is being processed.</p>
    </div>
  );
};

export default PaymentSuccess;
