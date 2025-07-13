import React, { useEffect, useState, useContext } from 'react';
import { useParams, useNavigate } from 'react-router';
import { FaMapMarkerAlt, FaCalendarAlt, FaStar } from 'react-icons/fa';
import { toast } from 'react-toastify';
import Slider from 'react-slick';
import 'react-toastify/dist/ReactToastify.css';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { AuthContext } from '../../Provider/AuthContext';

const ScholarshipDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { user } = useContext(AuthContext);
  const [scholarship, setScholarship] = useState(null);
  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchDetails = async () => {
      try {
        const res = await fetch(`http://localhost:4000/scholarships/${id}`);
        const data = await res.json();
        setScholarship(data);
        setLoading(false);
      } catch (err) {
        toast.error('Failed to load scholarship details');
      }
    };

    const fetchReviews = async () => {
      try {
        const res = await fetch(`http://localhost:4000/reviews/${id}`);
        const data = await res.json();
        setReviews(data);
      } catch (err) {
        toast.error('Failed to load reviews');
      }
    };

    fetchDetails();
    fetchReviews();
  }, [id]);

  if (loading) return <p className="text-center py-10">Loading scholarship details...</p>;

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
    applicationFees
  } = scholarship || {};

  const handleApply = () => {
    if (!user) {
      toast.error('Please log in to apply');
      return;
    }
    navigate(`/apply-scholarship/${id}`);
  };

  const sliderSettings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 1,
    slidesToScroll: 1,
    arrows: false,
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-10">
      <div className="bg-white shadow-lg rounded-xl p-6">
        <div className="flex items-center gap-4 mb-6">
          <img src={universityLogo} alt={universityName} className="w-16 h-16 rounded-full border" />
          <div>
            <h2 className="text-2xl font-bold">{universityName}</h2>
            <p className="text-sm text-gray-600">{scholarshipCategory}</p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm text-gray-700">
          <p><FaMapMarkerAlt className="inline text-teal-600 mr-1" /> {universityCity}, {universityCountry}</p>
          <p><FaCalendarAlt className="inline text-red-500 mr-1" /> Deadline: {applicationDeadline}</p>
          <p><strong>Subject:</strong> {subjectCategory}</p>
          <p><strong>Post Date:</strong> {postDate}</p>
          <p><strong>Application Fees:</strong> ${applicationFees}</p>
          <p><strong>Service Charge:</strong> ${serviceCharge}</p>
          {stipend && <p><strong>Stipend:</strong> {stipend}</p>}
        </div>

        <div className="mt-6">
          <h3 className="text-lg font-semibold mb-2">Scholarship Description</h3>
          <p className="text-gray-700 text-sm leading-relaxed">{description || 'No detailed description provided.'}</p>
        </div>

        <div className="mt-6 text-center">
          <button
            onClick={handleApply}
            className="btn bg-teal-600 text-white hover:bg-teal-700 px-6 py-2 rounded-lg"
          >
            Apply Scholarship
          </button>
        </div>
      </div>

      {reviews.length > 0 && (
        <div className="mt-10">
          <h3 className="text-2xl font-bold mb-4 text-center">What Students Say</h3>
          <Slider {...sliderSettings}>
            {reviews.map((review) => (
              <div key={review._id} className="p-6 bg-base-100 shadow rounded-xl">
                <div className="flex items-center gap-4 mb-3">
                  <img src={review.reviewerPhoto} alt={review.reviewerName} className="w-12 h-12 rounded-full" />
                  <div>
                    <h4 className="font-semibold">{review.reviewerName}</h4>
                    <p className="text-xs text-gray-500">{review.reviewDate}</p>
                  </div>
                </div>
                <div className="text-yellow-500 flex items-center gap-1 mb-2">
                  <FaStar /> <span>{review.rating}</span>
                </div>
                <p className="text-sm text-gray-600">{review.comment}</p>
              </div>
            ))}
          </Slider>
        </div>
      )}
    </div>
  );
};

export default ScholarshipDetails;
