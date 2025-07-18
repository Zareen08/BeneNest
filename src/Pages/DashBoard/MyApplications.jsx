import React, { useEffect, useState, useContext } from 'react';
import Swal from 'sweetalert2';
import { AuthContext } from '../../Provider/AuthContext';
import Modal from 'react-modal';
import { Link } from 'react-router'; 
import Loader from '../../Components/Loader/Loader';
Modal.setAppElement('#root');

const MyApplications = () => {
  const { user } = useContext(AuthContext);
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [modalIsOpen, setModalIsOpen] = useState(false);
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [reviewData, setReviewData] = useState({
    rating: '',
    comment: '',
    reviewDate: new Date().toISOString().slice(0, 10),
  });

  
  useEffect(() => {
    if (!user?.email) return;

    const fetchApplications = async () => {
      setLoading(true);
      try {
        const res = await fetch(
          `https://scholarship-server-tan.vercel.app/applications?userEmail=${user.email}`
        );
        const data = await res.json();
        setApplications(data);
      } catch (err) {
        console.error('Failed to fetch applications:', err);
        Swal.fire('Error', 'Failed to load applications.', 'error');
      } finally {
        setLoading(false);
      }
    };

    fetchApplications();
  }, [user?.email]);

 
  const handleCancel = async (applicationId) => {
    const confirm = await Swal.fire({
      title: 'Are you sure?',
      text: 'You want to cancel this application?',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, cancel it!',
    });

    if (confirm.isConfirmed) {
      try {
        const res = await fetch(
          `https://scholarship-server-tan.vercel.app/applications/${applicationId}/cancel`,
          { method: 'PUT' }
        );
        if (res.ok) {
          Swal.fire('Cancelled!', 'Your application has been cancelled.', 'success');
          setApplications((prev) =>
            prev.map((app) =>
              app._id === applicationId ? { ...app, applicationStatus: 'rejected' } : app
            )
          );
        }
      } catch (err) {
        Swal.fire('Error', 'Failed to cancel the application.', 'error');
      }
    }
  };

 
  const openReviewModal = (application) => {
    setSelectedApplication(application);
    setReviewData({
      rating: '',
      comment: '',
      reviewDate: new Date().toISOString().slice(0, 10),
    });
    setModalIsOpen(true);
  };

  const closeReviewModal = () => {
    setModalIsOpen(false);
    setSelectedApplication(null);
  };

  
  const handleReviewChange = (e) => {
    const { name, value } = e.target;
    setReviewData((prev) => ({ ...prev, [name]: value }));
  };

 
  const submitReview = async (e) => {
    e.preventDefault();
    if (!selectedApplication) return;

    const reviewPayload = {
      scholarshipId: selectedApplication.scholarshipId,
      scholarshipName: selectedApplication.scholarshipName,
      universityName: selectedApplication.universityName,
      universityId: selectedApplication.universityId,
      userName: user.displayName || user.name || 'Anonymous',
      userEmail: user.email,
      userImage: user.photoURL || '',
      rating: parseFloat(reviewData.rating),
      comment: reviewData.comment,
      reviewDate: reviewData.reviewDate,
    };

    try {
      const res = await fetch('https://scholarship-server-tan.vercel.app/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(reviewPayload),
      });
      if (res.ok) {
        Swal.fire('Success', 'Your review has been submitted.', 'success');
        closeReviewModal();
      } else {
        Swal.fire('Error', 'Failed to submit the review.', 'error');
      }
    } catch (err) {
      Swal.fire('Error', 'Something went wrong.', 'error');
    }
  };

  if (loading) return <Loader></Loader>;
  if (applications.length === 0)
    return <p className="p-4">You have not applied for any scholarships yet.</p>;

  return (
    <div className="overflow-x-auto p-4">
      <h2 className="text-2xl font-bold mb-4">My Applications</h2>
      <table className="min-w-full bg-white rounded shadow">
        <thead className="bg-teal-600 text-white">
          <tr>
            <th className="p-3">University Name</th>
            <th className="p-3">University Address</th>
            <th className="p-3">Application Feedback</th>
            <th className="p-3">Subject Category</th>
            <th className="p-3">Applied Degree</th>
            <th className="p-3">Application Fees</th>
            <th className="p-3">Service Charge</th>
            <th className="p-3">Status</th>
            <th className="p-3">Actions</th>
          </tr>
        </thead>
        <tbody>
          {applications.map((app) => (
            <tr key={app._id} className="border-b">
              <td className="p-3">{app.universityName}</td>
              <td className="p-3">
                {app.universityCity}, {app.universityCountry}
              </td>
              <td className="p-3">{app.applicationFeedback || 'N/A'}</td>
              <td className="p-3">{app.subjectCategory}</td>
              <td className="p-3">{app.appliedDegree}</td>
              <td className="p-3">${app.applicationFees}</td>
              <td className="p-3">${app.serviceCharge}</td>
              <td className="p-3 font-semibold capitalize">
                {app.applicationStatus || 'pending'}
              </td>
              <td className="p-3 space-x-2">
                <Link
                  to={`/scholarships/details/${app.scholarshipId}`}
                  className="btn btn-sm bg-teal-600 text-white hover:bg-teal-700"
                >
                  Details
                </Link>
              
                {app.applicationStatus === 'pending' && (
                  <button
                    onClick={() => handleCancel(app._id)}
                    className="btn btn-sm bg-red-600 text-white hover:bg-red-700"
                  >
                    Cancel
                  </button>
                )}
                <button
                  onClick={() => openReviewModal(app)}
                  className="btn btn-sm bg-blue-600 text-white hover:bg-blue-700"
                >
                  Add Review
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

     
      <Modal
        isOpen={modalIsOpen}
        onRequestClose={closeReviewModal}
        contentLabel="Add Review"
        className="max-w-lg mx-auto mt-20 bg-white p-6 rounded shadow-lg"
        overlayClassName="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center"
      >
        <h3 className="text-xl font-bold mb-4">
          Add Review for {selectedApplication?.scholarshipName}
        </h3>
        <form onSubmit={submitReview} className="space-y-4">
          <div>
            <label className="block font-semibold">Rating (1 to 5):</label>
            <input
              type="number"
              name="rating"
              min="1"
              max="5"
              step="0.1"
              value={reviewData.rating}
              onChange={handleReviewChange}
              required
              className="w-full border rounded px-3 py-2"
            />
          </div>
          <div>
            <label className="block font-semibold">Review Comment:</label>
            <textarea
              name="comment"
              value={reviewData.comment}
              onChange={handleReviewChange}
              required
              rows="4"
              className="w-full border rounded px-3 py-2"
            ></textarea>
          </div>
          <div>
            <label className="block font-semibold">Review Date:</label>
            <input
              type="date"
              name="reviewDate"
              value={reviewData.reviewDate}
              onChange={handleReviewChange}
              required
              className="w-full border rounded px-3 py-2"
            />
          </div>
          <div className="flex justify-end space-x-2">
            <button
              type="button"
              onClick={closeReviewModal}
              className="btn btn-sm bg-gray-400 text-white hover:bg-gray-500"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-sm bg-teal-600 text-white hover:bg-teal-700"
            >
              Submit Review
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default MyApplications;
