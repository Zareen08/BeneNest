import React, { useContext } from 'react';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { AuthContext } from '../../Provider/AuthContext';



const AddScholarship = () => {
  const { user } = useContext(AuthContext);

  const handleAddScholarship = async (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const scholarship = Object.fromEntries(formData.entries());

    try {
      const response = await fetch('https://scholarship-server-tan.vercel.app/scholarships', {
        method: 'POST',
        headers: {
          'content-type': 'application/json',
        },
        body: JSON.stringify(scholarship),
      });
      
      const data = await response.json();
      
      if (data.insertedId) {
        toast.success("Scholarship posted successfully!", { 
          position: "top-center",
          theme: "colored",
          autoClose: 3000,
        });
        form.reset();
      }
    } catch (error) {
      toast.error("Failed to post scholarship. Please try again.", { 
        position: "top-center",
        theme: "colored",
        autoClose: 4000,
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden p-0 mt-8 mb-16">
      <div className="bg-gradient-to-r from-teal-600 to-teal-900 p-6 text-white">
        <h2 className="text-3xl font-bold text-center">Add New Scholarship Opportunity</h2>
        <p className="text-center text-blue-100 mt-2">Fill in the details to help students discover this opportunity</p>
      </div>

      <form onSubmit={handleAddScholarship} className="p-6 grid grid-cols-1 md:grid-cols-2 gap-6">
      
        <div className="space-y-2">
          <label className="block text-gray-700 font-medium">Scholarship Name*</label>
          <input 
            name="scholarshipName" 
            type="text" 
            placeholder="e.g. International Excellence Scholarship" 
            required 
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-gray-700 font-medium">University Name*</label>
          <input 
            name="universityName" 
            type="text" 
            placeholder="University of Example" 
            required 
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-gray-700 font-medium">University Logo URL*</label>
          <input 
            name="universityImage" 
            type="url" 
            placeholder="https://example.com/logo.png" 
            required 
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-gray-700 font-medium">University Country*</label>
          <input 
            name="universityCountry" 
            type="text" 
            placeholder="Country" 
            required 
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-gray-700 font-medium">University City*</label>
          <input 
            name="universityCity" 
            type="text" 
            placeholder="City" 
            required 
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-gray-700 font-medium">World Ranking*</label>
          <input 
            name="universityRank" 
            type="number" 
            placeholder="e.g. 150" 
            required 
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          />
        </div>

        
        <div className="space-y-2">
          <label className="block text-gray-700 font-medium">Subject Category*</label>
          <select 
            name="subjectCategory" 
            required 
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          >
            <option value="">Select a category</option>
            <option value="Agriculture">Agriculture</option>
            <option value="Engineering">Engineering</option>
            <option value="Doctor">Medical/Doctor</option>
            <option value="Business">Business</option>
            <option value="Arts">Arts & Humanities</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="block text-gray-700 font-medium">Scholarship Type*</label>
          <select 
            name="scholarshipCategory" 
            required 
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          >
            <option value="">Select type</option>
            <option value="Full fund">Full fund</option>
            <option value="Partial fund">Partial fund</option>
            <option value="Self fund">Self fund</option>
          </select>
        </div>

        <div className="space-y-2">
          <label className="block text-gray-700 font-medium">Degree Level*</label>
          <select 
            name="degree" 
            required 
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          >
            <option value="">Select degree</option>
            <option value="Diploma">Diploma</option>
            <option value="Bachelor">Bachelor's</option>
            <option value="Masters">Master's</option>
            <option value="PhD">PhD</option>
          </select>
        </div>

        
        <div className="space-y-2">
          <label className="block text-gray-700 font-medium">Tuition Fees</label>
          <input 
            name="tuitionFees" 
            type="text" 
            placeholder="e.g. $15,000 per year" 
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-gray-700 font-medium">Application Fees*</label>
          <input 
            name="applicationFees" 
            type="text" 
            placeholder="e.g. $50" 
            required 
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-gray-700 font-medium">Service Charge*</label>
          <input 
            name="serviceCharge" 
            type="text" 
            placeholder="e.g. $100" 
            required 
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          />
        </div>

        
        <div className="space-y-2">
          <label className="block text-gray-700 font-medium">Application Deadline*</label>
          <input 
            name="deadline" 
            type="date" 
            required 
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition"
          />
        </div>

        <div className="space-y-2">
          <label className="block text-gray-700 font-medium">Posting Date</label>
          <input 
            name="postDate" 
            type="date" 
            defaultValue={new Date().toISOString().split('T')[0]} 
            className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
            readOnly
          />
        </div>

        
        <div className="md:col-span-2 space-y-2">
          <label className="block text-gray-700 font-medium">Your Email</label>
          <input 
            name="email" 
            type="email" 
            defaultValue={user?.email} 
            readOnly 
            className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-100"
          />
        </div>

        
        <div className="md:col-span-2 flex justify-center mt-4">
          <button 
            type="submit" 
            className="px-8 py-3 bg-gradient-to-r from-teal-600 to-teal-900 text-white font-bold rounded-lg shadow-md hover:from-blue-700 hover:to-teal-700 transition-all transform hover:scale-105"
          >
            Submit Scholarship
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddScholarship;