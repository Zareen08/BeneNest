import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../Provider/AuthContext';
import { toast } from 'react-toastify';

const MyReviews = () => {
  const { user } = useContext(AuthContext);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [editReview, setEditReview] = useState(null);
  const [formData, setFormData] = useState({ rating: '', comment: '' });

  
  useEffect(() => {
    if (!user?.email) return;

    setLoading(true);
    fetch(`https://scholarship-server-tan.vercel.app/reviews?userEmail=${user.email}`)
      .then(res => res.json())
      .then(data => {
        setReviews(data);
        setLoading(false);
      })
      .catch(() => {
        toast.error('Failed to load reviews');
        setLoading(false);
      });
  }, [user?.email]);

 
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this review?')) return;
    try {
      const res = await fetch(`https://scholarship-server-tan.vercel.app/reviews/${id}`, {
        method: 'DELETE',
      });
      if (res.ok) {
        setReviews(prev => prev.filter(r => r._id !== id));
        toast.success('Review deleted successfully');
      } else {
        toast.error('Failed to delete review');
      }
    } catch {
      toast.error('Failed to delete review');
    }
  };

 
  const openEditModal = (review) => {
    setEditReview(review);
    setFormData({ rating: review.rating, comment: review.comment });
  };

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

 
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`https://scholarship-server-tan.vercel.app/reviews/${editReview._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      if (res.ok) {
        const updatedReview = await res.json();
        setReviews(prev => prev.map(r => (r._id === editReview._id ? updatedReview : r)));
        toast.success('Review updated successfully');
        setEditReview(null);
      } else {
        toast.error('Failed to update review');
      }
    } catch {
      toast.error('Failed to update review');
    }
  };

  if (loading) return <p className="text-center py-10">Loading your reviews...</p>;
  if (!reviews.length)
    return (
      <p className="text-center py-10 text-gray-600">
        You have not written any reviews yet.
      </p>
    );

  return (
    <div className="max-w-6xl mx-auto p-6 bg-white rounded shadow mt-8">
      <h2 className="text-3xl font-bold text-teal-700 mb-6 text-center">
        My Reviews
      </h2>

      {user?.role && user.role !== 'user' && (
        <p className="text-center mb-4 text-sm text-teal-600">
          Your Role: <span className="font-semibold capitalize">{user.role}</span>
        </p>
      )}

      <table className="w-full table-auto border-collapse border border-gray-300">
        <thead>
          <tr className="bg-teal-100">
            <th className="border border-gray-300 p-2 text-left">Scholarship Name</th>
            <th className="border border-gray-300 p-2 text-left">University Name</th>
            <th className="border border-gray-300 p-2 text-left">Comment</th>
            <th className="border border-gray-300 p-2 text-left">Date</th>
            <th className="border border-gray-300 p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {reviews.map((review) => (
            <tr key={review._id} className="hover:bg-gray-50">
              <td className="border border-gray-300 p-2">{review.scholarshipName}</td>
              <td className="border border-gray-300 p-2">{review.universityName}</td>
              <td className="border border-gray-300 p-2">{review.comment}</td>
              <td className="border border-gray-300 p-2">
                {new Date(review.reviewDate).toLocaleDateString()}
              </td>
              <td className="border border-gray-300 p-2 space-x-2 text-center">
                <button
                  onClick={() => openEditModal(review)}
                  className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(review._id)}
                  className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    
      {editReview && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={() => setEditReview(null)}
        >
          <div
            className="bg-white rounded-lg p-6 max-w-md w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-bold mb-4">Edit Review</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block font-medium mb-1" htmlFor="rating">
                  Rating (1-5)
                </label>
                <input
                  id="rating"
                  name="rating"
                  type="number"
                  min="1"
                  max="5"
                  required
                  value={formData.rating}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
              </div>
              <div>
                <label className="block font-medium mb-1" htmlFor="comment">
                  Comment
                </label>
                <textarea
                  id="comment"
                  name="comment"
                  rows="4"
                  required
                  value={formData.comment}
                  onChange={handleChange}
                  className="w-full px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-teal-600"
                />
              </div>
              <div className="flex justify-end space-x-3">
                <button
                  type="button"
                  onClick={() => setEditReview(null)}
                  className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-teal-600 text-white rounded hover:bg-teal-700"
                >
                  Save
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default MyReviews;
