import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router';
import { AuthContext } from '../../Provider/AuthContext';
import Swal from 'sweetalert2';
import axios from 'axios';

const ApplyScholarship = () => {
  const { id } = useParams();
  const { user } = useContext(AuthContext);
  const [scholarship, setScholarship] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(`http://localhost:4000/scholarships/${id}`)
      .then(res => res.json())
      .then(data => {
        setScholarship(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, [id]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    const form = e.target;
    const applicationData = {
      phone: form.phone.value,
      photo: form.photo.value,
      address: form.address.value,
      gender: form.gender.value,
      degree: form.degree.value,
      sscResult: form.sscResult.value,
      hscResult: form.hscResult.value,
      studyGap: form.studyGap.value,
      universityName: scholarship.universityName,
      scholarshipCategory: scholarship.scholarshipCategory,
      subjectCategory: scholarship.subjectCategory,
      userName: user.displayName,
      email: user.email,
      userId: user._id,
      scholarshipId: scholarship._id,
      appliedDate: new Date().toISOString(),
      status: 'pending',
    };

    try {
      
      localStorage.setItem('pendingApplication', JSON.stringify(applicationData));

      
      const res = await axios.post('http://localhost:4000/create-checkout-session', {
        scholarshipId: scholarship._id,
        userId: user._id,
        userName: user.displayName,
        email: user.email,
        applicationFees: scholarship.applicationFees,
      });

      if (res.data.url) {
        window.location.href = res.data.url; 
      }
    } catch (err) {
      console.error(err);
      Swal.fire('Error', 'Failed to start payment', 'error');
    }
  };

  if (loading) return <p className="text-center py-10">Loading scholarship...</p>;

  return (
    <div className="max-w-4xl mx-auto p-6 bg-white shadow-md rounded-lg my-10">
      <h2 className="text-2xl font-bold text-center text-teal-700 mb-6">
        Apply for {scholarship.scholarshipName}
      </h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <input name="phone" type="tel" placeholder="Phone Number" required className="input input-bordered" />
        <input name="photo" type="url" placeholder="Photo URL" required className="input input-bordered" />
        <input name="address" type="text" placeholder="Address (village, district, country)" required className="input input-bordered" />
        <select name="gender" required className="select select-bordered">
          <option value="">Select Gender</option>
          <option>Male</option>
          <option>Female</option>
          <option>Other</option>
        </select>
        <select name="degree" required className="select select-bordered">
          <option value="">Applying Degree</option>
          <option>Diploma</option>
          <option>Bachelor</option>
          <option>Masters</option>
        </select>
        <input name="sscResult" type="text" placeholder="SSC Result" required className="input input-bordered" />
        <input name="hscResult" type="text" placeholder="HSC Result" required className="input input-bordered" />
        <select name="studyGap" className="select select-bordered">
          <option value="None">No Study Gap</option>
          <option value="1 year">1 year</option>
          <option value="2+ years">2+ years</option>
        </select>
        <input type="text" value={scholarship.universityName} readOnly className="input input-bordered bg-gray-100" />
        <input type="text" value={scholarship.scholarshipCategory} readOnly className="input input-bordered bg-gray-100" />
        <input type="text" value={scholarship.subjectCategory} readOnly className="input input-bordered bg-gray-100" />

        <div className="md:col-span-2 text-center mt-6">
          <button type="submit" className="btn bg-teal-600 text-white hover:bg-teal-700">
            Pay & Apply (${scholarship.applicationFees})
          </button>
        </div>
      </form>
    </div>
  );
};

export default ApplyScholarship;
