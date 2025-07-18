import React, { useEffect, useState, useContext } from "react";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import { Link } from "react-router"; 
import { AuthContext } from "../../Provider/AuthContext";
import Loader from "../../Components/Loader/Loader";

const ManageScholarships = () => {
  const { user } = useContext(AuthContext);
  const [scholarships, setScholarships] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchScholarships();
  }, []);

  const fetchScholarships = async () => {
    try {
      setLoading(true);
      const res = await fetch("https://scholarship-server-tan.vercel.app/scholarships");
      const data = await res.json();
      setScholarships(data.data || []);
    } catch (err) {
      toast.error("Failed to load scholarships");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "This scholarship will be permanently deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });

    if (confirm.isConfirmed) {
      try {
        const res = await fetch(`https://scholarship-server-tan.vercel.app/scholarships/${id}`, {
          method: "DELETE",
        });
        if (res.ok) {
          setScholarships((prev) => prev.filter((s) => s._id !== id));
          Swal.fire("Deleted!", "Scholarship has been deleted.", "success");
        } else {
          Swal.fire("Error", "Failed to delete scholarship.", "error");
        }
      } catch {
        Swal.fire("Error", "Something went wrong.", "error");
      }
    }
  };

  if (loading) return <Loader></Loader>;

  return (
    <div className="max-w-7xl mx-auto p-6 bg-white rounded shadow mt-8">
      <h2 className="text-3xl font-bold text-teal-700 mb-6">Manage Scholarships</h2>

      {scholarships.length === 0 ? (
        <p className="text-center py-6 text-gray-500">No scholarships found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-teal-100">
                <th className="border p-2 text-left">Scholarship Name</th>
                <th className="border p-2 text-left">University</th>
                <th className="border p-2 text-left">Subject</th>
                <th className="border p-2 text-left">Degree</th>
                <th className="border p-2 text-left">Application Fees</th>
                <th className="border p-2 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {scholarships.map((s) => (
                <tr key={s._id} className="hover:bg-gray-50">
                  <td className="border p-2">{s.scholarshipName}</td>
                  <td className="border p-2">{s.universityName}</td>
                  <td className="border p-2">{s.subjectCategory}</td>
                  <td className="border p-2">{s.degree}</td>
                  <td className="border p-2">${s.applicationFees}</td>
                  <td className="border p-2 text-center space-x-2">
                  
                    <Link
                      to={`/scholarships/details/${s._id}`}
                      className="px-3 py-1 bg-teal-600 text-white rounded hover:bg-teal-700 transition"
                    >
                      Details
                    </Link>

                   
                    <Link
                      to={`/scholarships/update/${s._id}`}
                      className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition"
                    >
                      Update
                    </Link>

                    
                    <button
                      onClick={() => handleDelete(s._id)}
                      className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700 transition"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ManageScholarships;
