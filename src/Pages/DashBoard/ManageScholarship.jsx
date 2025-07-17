import React, { useEffect, useState, useContext } from "react";
import Swal from "sweetalert2";
import { toast } from "react-toastify";
import Modal from "react-modal";
import { Link } from "react-router";
import { AuthContext } from "../../Provider/AuthContext";

Modal.setAppElement("#root");

const ManageScholarships = () => {
  const { user } = useContext(AuthContext);
  const [scholarships, setScholarships] = useState([]); 
  const [loading, setLoading] = useState(true);

  const [editModal, setEditModal] = useState(false);
  const [editData, setEditData] = useState(null);

  useEffect(() => {
    fetchScholarships();
  }, []);

  const fetchScholarships = async () => {
    try {
      setLoading(true);
      const res = await fetch("http://localhost:4000/scholarships");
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
        const res = await fetch(`http://localhost:4000/scholarships/${id}`, {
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

  const openEditModal = (scholarship) => {
    setEditData(scholarship);
    setEditModal(true);
  };

  const closeEditModal = () => {
    setEditModal(false);
    setEditData(null);
  };

  const handleEditChange = (e) => {
    setEditData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleUpdateScholarship = async (e) => {
  e.preventDefault();
  try {
    const res = await fetch(`http://localhost:4000/scholarships/${editData._id}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(editData),
    });

    if (!res.ok) {
      toast.error("Failed to update scholarship");
      return;
    }

    const updatedScholarship = await res.json(); 

    setScholarships((prev) =>
      prev.map((s) => (s._id === updatedScholarship._id ? updatedScholarship : s))
    );

    toast.success("Scholarship updated successfully");
    closeEditModal();
  } catch (error) {
    console.error(error);
    toast.error("Failed to update scholarship");
  }
};

  if (loading) return <p className="text-center py-10">Loading scholarships...</p>;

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
                    <button
                      onClick={() => openEditModal(s)}
                      className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600 transition"
                    >
                      Edit
                    </button>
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

     
      {editModal && editData && (
        <Modal
          isOpen={editModal}
          onRequestClose={closeEditModal}
          contentLabel="Edit Scholarship"
          className="max-w-lg mx-auto mt-20 bg-white p-6 rounded shadow-lg"
          overlayClassName="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center"
        >
          <h3 className="text-xl font-bold mb-4">Edit Scholarship</h3>
          <form onSubmit={handleUpdateScholarship} className="space-y-4">
            <input
              name="scholarshipName"
              value={editData.scholarshipName || ""}
              onChange={handleEditChange}
              className="w-full border rounded px-3 py-2"
              required
            />
            <input
              name="universityName"
              value={editData.universityName || ""}
              onChange={handleEditChange}
              className="w-full border rounded px-3 py-2"
              required
            />
            <input
              name="subjectCategory"
              value={editData.subjectCategory || ""}
              onChange={handleEditChange}
              className="w-full border rounded px-3 py-2"
              required
            />
            <input
              name="degree"
              value={editData.degree || ""}
              onChange={handleEditChange}
              className="w-full border rounded px-3 py-2"
              required
            />
            <input
              name="applicationFees"
              type="number"
              value={editData.applicationFees || ""}
              onChange={handleEditChange}
              className="w-full border rounded px-3 py-2"
            />
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={closeEditModal}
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
        </Modal>
      )}
    </div>
  );
};

export default ManageScholarships;
