import React, { useEffect, useState, useContext } from "react";
import { useParams, useNavigate } from "react-router"; 
import { FaMapMarkerAlt, FaCalendarAlt, FaStar } from "react-icons/fa";
import { toast } from "react-toastify";
import Slider from "react-slick";
import "react-toastify/dist/ReactToastify.css";
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { AuthContext } from "../../Provider/AuthContext";

const ScholarshipDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext) || {};

  const [scholarship, setScholarship] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
       
        const [scholarshipRes, reviewsRes] = await Promise.all([
          fetch(`https://scholarship-server-tan.vercel.app/scholarships/${id}`),
          fetch(`https://scholarship-server-tan.vercel.app/reviews/${id}`)
        ]);

        if (!scholarshipRes.ok) throw new Error("Failed to fetch scholarship");
        if (!reviewsRes.ok) throw new Error("Failed to fetch reviews");

        const scholarshipData = await scholarshipRes.json();
        const reviewsData = await reviewsRes.json();

        setScholarship(scholarshipData);
        setReviews(reviewsData);
      } catch (err) {
        console.error(err);
        toast.error(err.message || "Failed to load data");
        setScholarship(null);
        setReviews([]);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [id]);

  const handleApply = () => {
    if (!user) {
      toast.error("Please log in to apply");
      return;
    }
    navigate(`/apply-scholarship/${id}`);
  };

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 600,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
    autoplay: true,
    autoplaySpeed: 4000,
  };

  if (loading) {
    return <p className="text-center py-10">Loading scholarship details...</p>;
  }

  if (!scholarship) {
    return (
      <p className="text-center py-10 text-red-600">
        Scholarship not found.
      </p>
    );
  }

  const {
    universityName,
    universityLogo,
    scholarshipCategory,
    universityCountry,
    universityCity,
    applicationDeadline,
    subjectCategory,
    description,
    stipend,
    postDate,
    serviceCharge,
    applicationFees,
  } = scholarship;

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="bg-white shadow-lg rounded-xl p-6">
       
        <div className="flex items-center gap-4 mb-6">
          <img
            src={universityLogo || "https://via.placeholder.com/80"}
            alt={universityName || "University"}
            className="w-16 h-16 rounded-full border object-cover"
          />
          <div>
            <h2 className="text-2xl font-bold">{universityName}</h2>
            <p className="text-sm text-gray-600">
              {scholarshipCategory || "General Scholarship"}
            </p>
          </div>
        </div>

     
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
          <p>
            <FaMapMarkerAlt className="inline text-teal-600 mr-1" />
            {universityCity}, {universityCountry}
          </p>
          <p>
            <FaCalendarAlt className="inline text-red-500 mr-1" />
            Deadline: {applicationDeadline}
          </p>
          <p>
            <strong>Subject:</strong> {subjectCategory}
          </p>
          <p>
            <strong>Post Date:</strong> {postDate}
          </p>
          <p>
            <strong>Application Fees:</strong> ${applicationFees}
          </p>
          <p>
            <strong>Service Charge:</strong> ${serviceCharge}
          </p>
          {stipend && (
            <p>
              <strong>Stipend:</strong> {stipend}
            </p>
          )}
        </div>

      
        <div className="mt-6">
          <h3 className="text-lg font-semibold mb-2">Scholarship Description</h3>
          <p className="text-gray-700 text-sm leading-relaxed">
            {description || "No detailed description provided."}
          </p>
        </div>

       
        <div className="mt-6 text-center">
          <button
            onClick={handleApply}
            className="bg-teal-600 text-white hover:bg-teal-700 px-6 py-2 rounded-lg"
          >
            Apply Scholarship
          </button>
        </div>
      </div>

     
      {reviews.length > 0 && (
        <div className="mt-10">
          <h3 className="text-2xl font-bold mb-6 text-center text-teal-700">
            🌟 Student Reviews
          </h3>
          <Slider {...sliderSettings}>
            {reviews.map((review) => (
              <div key={review._id} className="px-4">
                <div className="bg-white rounded-xl shadow-md p-6 max-w-md mx-auto text-center">
                  <div className="flex flex-col items-center mb-4">
                    <img
                      src={review.userImage || "https://via.placeholder.com/80"}
                      alt={review.userName || "User"}
                      className="w-16 h-16 rounded-full object-cover border-4 border-teal-500 shadow-md mb-2"
                    />
                    <h4 className="text-lg font-semibold">{review.userName}</h4>
                    <p className="text-sm text-gray-500">
                      {new Date(review.reviewDate).toLocaleDateString()}
                    </p>
                  </div>
                  <div className="flex items-center justify-center gap-1 mb-3">
                    <FaStar className="text-yellow-500" />
                    <span className="text-gray-700 font-medium">
                      {review.rating} / 5
                    </span>
                  </div>
                  <p className="text-gray-600 text-sm leading-relaxed italic">
                    “{review.comment}”
                  </p>
                </div>
              </div>
            ))}
          </Slider>
        </div>
      )}
    </div>
  );
};

export default ScholarshipDetails;
