import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import Loader from "../../Components/Loader/Loader";

const ManageReviews = () => {
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  
  useEffect(() => {
    const fetchReviews = async () => {
      try {
        const res = await fetch("https://scholarship-server-tan.vercel.app/reviews");
        const data = await res.json();
        setReviews(data);
      } catch (err) {
        toast.error("Failed to fetch reviews");
      } finally {
        setLoading(false);
      }
    };
    fetchReviews();
  }, []);

  
  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "You want to delete this review?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, delete it!",
    });

    if (confirm.isConfirmed) {
      try {
        const res = await fetch(`https://scholarship-server-tan.vercel.app/reviews/${id}`, {
          method: "DELETE",
        });
        if (res.ok) {
          setReviews((prev) => prev.filter((r) => r._id !== id));
          Swal.fire("Deleted!", "Review removed successfully.", "success");
        } else {
          Swal.fire("Error!", "Failed to delete review.", "error");
        }
      } catch (err) {
        Swal.fire("Error!", "Something went wrong.", "error");
      }
    }
  };

  if (loading)
    return <Loader></Loader>;

  if (reviews.length === 0)
    return <p className="text-center p-6 text-gray-500">No reviews found.</p>;

  return (
    <div className="max-w-7xl mx-auto p-6">
      <h2 className="text-3xl font-bold text-teal-700 mb-6 text-center">
        Manage Reviews
      </h2>

      <div className="grid md:grid-cols-3 sm:grid-cols-2 grid-cols-1 gap-6">
        {reviews.map((review) => (
          <div
            key={review._id}
            className="border rounded-lg shadow p-4 bg-white hover:shadow-md transition"
          >
            <div className="flex items-center gap-3 mb-3">
              <img
                src={review.userImage || "https://via.placeholder.com/50"}
                alt={review.userName}
                className="w-12 h-12 rounded-full object-cover border"
              />
              <div>
                <h4 className="font-semibold text-gray-800">
                  {review.userName}
                </h4>
                <p className="text-sm text-gray-500">{review.userEmail}</p>
              </div>
            </div>

            <h3 className="text-lg font-semibold text-teal-700 mb-1">
              {review.universityName}
            </h3>
            <p className="text-sm text-gray-500 mb-1">
              Subject: {review.subjectCategory}
            </p>
            <p className="text-sm text-gray-600 mb-2">
              <span className="font-medium">Rating:</span> ⭐ {review.rating}
            </p>
            <p className="text-gray-700 mb-3">
              {review.comment.length > 100
                ? review.comment.slice(0, 100) + "..."
                : review.comment}
            </p>
            <p className="text-xs text-gray-400 mb-4">
              {new Date(review.reviewDate).toLocaleDateString()}
            </p>

            <button
              onClick={() => handleDelete(review._id)}
              className="px-4 py-2 bg-red-600 text-white rounded hover:bg-red-700 w-full"
            >
              Delete Review
            </button>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ManageReviews;
