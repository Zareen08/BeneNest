import React, { useContext } from "react";
import { useLoaderData, useNavigate } from "react-router";
import { toast } from "react-toastify";
import { AuthContext } from "../../Provider/AuthContext";
import { FaUniversity, FaInfoCircle } from "react-icons/fa";
import { FaDollarSign, FaBookOpen, FaGraduationCap } from "react-icons/fa6";

const UpdateScholarship = () => {
  const scholarship = useLoaderData(); 
  const { user } = useContext(AuthContext);
  const navigate = useNavigate();

  const {
    _id,
    scholarshipName,
    universityName,
    subjectCategory,
    degree,
    applicationFees,
  } = scholarship;

  const handleUpdate = (e) => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const updatedData = Object.fromEntries(formData.entries());
    updatedData.applicationFees = Number(updatedData.applicationFees);

    fetch(`https://scholarship-server-tan.vercel.app/scholarships/${_id}`, {
      method: "PUT",
      headers: {
        "content-type": "application/json",
      },
      body: JSON.stringify(updatedData),
    })
      .then((res) => {
        if (!res.ok) throw new Error("Update failed");
        return res.json();
      })
      .then((data) => {
        
        if (data.modifiedCount > 0) {
          toast.success("Scholarship updated successfully!");
          navigate("/dashboard/manage-scholarships");
        } else {
          toast.info("No changes were made.");
        }
      })
      .catch(() => toast.error("Failed to update scholarship"));
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-xl shadow-md overflow-hidden">
        <div className="bg-gradient-to-r from-teal-600 to-teal-400 p-6 text-white">
          <div className="flex items-center justify-center space-x-3">
            <FaUniversity className="text-3xl" />
            <h1 className="text-2xl md:text-3xl font-bold">Edit Scholarship</h1>
          </div>
          <p className="mt-2 text-center text-teal-100 max-w-2xl mx-auto">
            Update your scholarship details below.
          </p>
        </div>

        <form onSubmit={handleUpdate} className="p-6 sm:p-8 space-y-6">
          
          <fieldset>
            <label className="text-sm font-medium text-gray-700 mb-1 flex items-center">
              <FaInfoCircle className="mr-2 text-teal-600" />
              Scholarship Name
            </label>
            <input
              type="text"
              name="scholarshipName"
              defaultValue={scholarshipName}
              required
              className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
            />
          </fieldset>

         
          <fieldset>
            <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
              <FaUniversity className="mr-2 text-teal-600" />
              University Name
            </label>
            <input
              type="text"
              name="universityName"
              defaultValue={universityName}
              required
              className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
            />
          </fieldset>

          
          <fieldset>
            <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
              <FaBookOpen className="mr-2 text-teal-600" />
              Subject Category
            </label>
            <input
              type="text"
              name="subjectCategory"
              defaultValue={subjectCategory}
              required
              className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
            />
          </fieldset>

          
          <fieldset>
            <label className="block text-sm font-medium text-gray-700 mb-1 flex items-center">
              <FaGraduationCap className="mr-2 text-teal-600" />
              Degree
            </label>
            <input
              type="text"
              name="degree"
              defaultValue={degree}
              required
              className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
            />
          </fieldset>

         
          <fieldset>
            <label className="flex text-sm font-medium text-gray-700 mb-1 items-center">
              <FaDollarSign className="mr-2 text-teal-600" />
              Application Fees (USD)
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <span className="text-gray-500">$</span>
              </div>
              <input
                type="number"
                name="applicationFees"
                min="0"
                defaultValue={applicationFees}
                className="w-full border border-gray-300 pl-8 p-3 rounded-lg focus:ring-2 focus:ring-teal-500 focus:border-teal-500"
              />
            </div>
          </fieldset>

         
          <div className="flex items-center justify-between pt-4">
            <div className="text-sm text-gray-500">
              By updating, you agree to our{" "}
              <a
                href="/legal/#terms"
                className="text-teal-600 hover:underline"
              >
                Terms of Service
              </a>
            </div>
            <button
              type="submit"
              className="px-8 py-3 bg-gradient-to-r from-teal-600 to-teal-400 text-white font-medium rounded-lg hover:from-teal-700 hover:to-teal-500 transition-all shadow-md hover:shadow-lg flex items-center"
            >
              Update Scholarship
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-5 w-5 ml-2"
                viewBox="0 0 20 20"
                fill="currentColor"
              >
                <path
                  fillRule="evenodd"
                  d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z"
                  clipRule="evenodd"
                />
              </svg>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UpdateScholarship;
