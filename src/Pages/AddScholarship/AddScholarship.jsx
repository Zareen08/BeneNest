import React, { useContext } from 'react';
import { AuthContext } from '../../Provider/AuthContext';
import { toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

const AddScholarship = () => {
  const { user } = useContext(AuthContext);

  const handleAddScholarship = async (e) => {
    e.preventDefault();
    const form = e.target;
    const formData = new FormData(form);
    const scholarship = Object.fromEntries(formData.entries());

    fetch('', {
      method: 'POST',
      headers: {
        'content-type': 'application/json',
      },
      body: JSON.stringify(scholarship),
    })
      .then(res => res.json())
      .then(data => {
        if (data.insertedId) {
          toast.success("Scholarship posted successfully!", { position: "top-right", theme: "colored" });
          form.reset();
        }
      })
      .catch(() => {
        toast.error("Failed to post scholarship.", { position: "top-right", theme: "colored" });
      });
  };

  return (
    <div className="max-w-4xl mx-auto bg-white shadow-md rounded-xl p-6 mt-10 mb-20">
      <h2 className="text-2xl font-bold text-center mb-6 text-[#254453]">Add a Scholarship</h2>

      <form onSubmit={handleAddScholarship} className="grid grid-cols-1 md:grid-cols-2 gap-6">

        <input name="scholarshipName" type="text" placeholder="Scholarship Name" required className="input input-bordered" />

        <input name="universityName" type="text" placeholder="University Name" required className="input input-bordered" />

        <input name="universityImage" type="url" placeholder="University Logo URL (hosted via imgbb)" required className="input input-bordered" />

        <input name="universityCountry" type="text" placeholder="University Country" required className="input input-bordered" />

        <input name="universityCity" type="text" placeholder="University City" required className="input input-bordered" />

        <input name="universityRank" type="number" placeholder="World Ranking" required className="input input-bordered" />

        
        <select name="subjectCategory" required className="select select-bordered">
          <option value="">Subject Category</option>
          <option value="Agriculture">Agriculture</option>
          <option value="Engineering">Engineering</option>
          <option value="Doctor">Doctor</option>
        </select>

        <select name="scholarshipCategory" required className="select select-bordered">
          <option value="">Scholarship Type</option>
          <option value="Full fund">Full Fund</option>
          <option value="Partial">Partial</option>
          <option value="Self-fund">Self-fund</option>
        </select>

        <select name="degree" required className="select select-bordered">
          <option value="">Degree</option>
          <option value="Diploma">Diploma</option>
          <option value="Bachelor">Bachelor</option>
          <option value="Masters">Masters</option>
        </select>

        <input name="tuitionFees" type="text" placeholder="Tuition Fees (optional)" className="input input-bordered" />

        <input name="applicationFees" type="text" placeholder="Application Fees" required className="input input-bordered" />

        <input name="serviceCharge" type="text" placeholder="Service Charge" required className="input input-bordered" />

        <input name="deadline" type="date" placeholder="Application Deadline" required className="input input-bordered" />

        <input name="postDate" type="date" defaultValue={new Date().toISOString().split('T')[0]} className="input input-bordered" />

        <input name="email" type="email" defaultValue={user?.email} readOnly className="input input-bordered bg-gray-100" />

        <div className="md:col-span-2 flex justify-end">
          <button type="submit" className="btn bg-[#254453] text-white hover:bg-[#1d3740]">
            Submit Scholarship
          </button>
        </div>
      </form>
    </div>
  );
};

export default AddScholarship;
