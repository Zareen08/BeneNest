import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";
import Modal from "react-modal";
import { toast } from "react-toastify";
import Loader from "../../Components/Loader/Loader";

Modal.setAppElement("#root");

const ManageAppliedApplications = () => {
  const [applications, setApplications] = useState([]);
  const [filteredApplications, setFilteredApplications] = useState([]);
  const [loading, setLoading] = useState(true);

  const [detailsModal, setDetailsModal] = useState(false);
  const [feedbackModal, setFeedbackModal] = useState(false);
  const [selectedApp, setSelectedApp] = useState(null);
  const [feedback, setFeedback] = useState("");

  const [filterOption, setFilterOption] = useState("none");

 
  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    try {
      setLoading(true);
      const res = await fetch("https://scholarship-server-tan.vercel.app/applications");
      const data = await res.json();
      setApplications(data);
      setFilteredApplications(data);
    } catch (err) {
      toast.error("Failed to fetch applications");
    } finally {
      setLoading(false);
    }
  };

  
  useEffect(() => {
    let sorted = [...applications];
    if (filterOption === "date") {
      sorted.sort((a, b) => {
        const dateA = a.appliedDate ? new Date(a.appliedDate) : 0;
        const dateB = b.appliedDate ? new Date(b.appliedDate) : 0;
        return dateA - dateB;
      });
    } else if (filterOption === "deadline") {
      sorted.sort((a, b) => {
        const dateA = a.scholarshipDeadline ? new Date(a.scholarshipDeadline) : 0;
        const dateB = b.scholarshipDeadline ? new Date(b.scholarshipDeadline) : 0;
        return dateA - dateB;
      });
    }
    setFilteredApplications(sorted);
  }, [filterOption, applications]);

  const openDetails = (app) => {
    setSelectedApp(app);
    setDetailsModal(true);
  };

  const closeDetails = () => {
    setDetailsModal(false);
    setSelectedApp(null);
  };

  const openFeedback = (app) => {
    setSelectedApp(app);
    setFeedback(app.applicationFeedback || "");
    setFeedbackModal(true);
  };

  const closeFeedback = () => {
    setFeedbackModal(false);
    setSelectedApp(null);
    setFeedback("");
  };

  const submitFeedback = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(
        `https://scholarship-server-tan.vercel.app/applications/${selectedApp._id}/feedback`,
        {
          method: "PUT",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ applicationFeedback: feedback }),
        }
      );
      if (res.ok) {
        setApplications((prev) =>
          prev.map((app) =>
            app._id === selectedApp._id ? { ...app, applicationFeedback: feedback } : app
          )
        );
        Swal.fire("Success!", "Feedback submitted.", "success");
        closeFeedback();
      } else {
        Swal.fire("Error!", "Failed to submit feedback.", "error");
      }
    } catch {
      Swal.fire("Error!", "Something went wrong.", "error");
    }
  };

  const cancelApplication = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "This application will be cancelled.",
      icon: "warning",
      showCancelButton: true,
      confirmButtonText: "Yes, cancel it!",
    });

    if (confirm.isConfirmed) {
      try {
        const res = await fetch(`https://scholarship-server-tan.vercel.app/applications/${id}/cancel`, {
          method: "PUT",
        });
        if (res.ok) {
          setApplications((prev) =>
            prev.map((app) =>
              app._id === id ? { ...app, applicationStatus: "rejected" } : app
            )
          );
          Swal.fire("Cancelled!", "Application status updated.", "success");
        } else {
          Swal.fire("Error!", "Failed to cancel.", "error");
        }
      } catch {
        Swal.fire("Error!", "Something went wrong.", "error");
      }
    }
  };

  if (loading) return <Loader></Loader>;

  return (
    <div className="max-w-7xl mx-auto p-6 bg-white rounded shadow mt-8">
      <h2 className="text-3xl font-bold text-teal-700 mb-6 text-center">
        Manage Applied Applications
      </h2>

     
      <div className="flex justify-center mb-6">
        <select
          value={filterOption}
          onChange={(e) => setFilterOption(e.target.value)}
          className="border px-4 py-2 rounded shadow-sm focus:outline-none focus:ring-2 focus:ring-teal-500"
        >
          <option value="none">Sort By</option>
          <option value="date">Applied Date</option>
          <option value="deadline">Scholarship Deadline</option>
        </select>
      </div>

      {filteredApplications.length === 0 ? (
        <p className="text-center text-gray-500">No applications found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-teal-100">
                <th className="border p-2">University</th>
                <th className="border p-2">Applicant</th>
                <th className="border p-2">Subject</th>
                <th className="border p-2">Degree</th>
                <th className="border p-2">Applied Date</th>
                <th className="border p-2">Scholarship Deadline</th>
                <th className="border p-2">Status</th>
                <th className="border p-2">Feedback</th>
                <th className="border p-2 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredApplications.map((app) => (
                <tr key={app._id} className="hover:bg-gray-50">
                  <td className="border p-2">{app.universityName}</td>
                  <td className="border p-2">
                    {app.userName} <br />
                    <span className="text-sm text-gray-500">{app.userEmail}</span>
                  </td>
                  <td className="border p-2">{app.subjectCategory}</td>
                  <td className="border p-2">{app.appliedDegree}</td>
                  <td className="border p-2">
                    {app.appliedDate
                      ? new Date(app.appliedDate).toLocaleDateString()
                      : "N/A"}
                  </td>
                  <td className="border p-2">
                    {app.scholarshipDeadline
                      ? new Date(app.scholarshipDeadline).toLocaleDateString()
                      : "N/A"}
                  </td>
                  <td className="border p-2 capitalize font-medium">
                    {app.applicationStatus || "pending"}
                  </td>
                  <td className="border p-2">{app.applicationFeedback || "N/A"}</td>
                  <td className="border p-2 text-center space-x-2">
                    <button
                      onClick={() => openDetails(app)}
                      className="px-3 py-1 bg-teal-600 text-white rounded hover:bg-teal-700"
                    >
                      Details
                    </button>
                    <button
                      onClick={() => openFeedback(app)}
                      className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
                    >
                      Feedback
                    </button>
                    <button
                      onClick={() => cancelApplication(app._id)}
                      className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                    >
                      Cancel
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

     
      {detailsModal && selectedApp && (
        <Modal
          isOpen={detailsModal}
          onRequestClose={closeDetails}
          contentLabel="Application Details"
          className="max-w-lg mx-auto mt-20 bg-white p-6 rounded shadow-lg"
          overlayClassName="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center"
        >
          <h3 className="text-xl font-bold mb-4">Application Details</h3>
          <p><strong>University:</strong> {selectedApp.universityName}</p>
          <p><strong>Degree:</strong> {selectedApp.appliedDegree}</p>
          <p><strong>Category:</strong> {selectedApp.scholarshipCategory}</p>
          <p><strong>City:</strong> {selectedApp.universityCity}</p>
          <p><strong>Country:</strong> {selectedApp.universityCountry}</p>
          <p><strong>Applied Date:</strong> {selectedApp.appliedDate ? new Date(selectedApp.appliedDate).toLocaleDateString() : "N/A"}</p>
          <p><strong>Scholarship Deadline:</strong> {selectedApp.scholarshipDeadline ? new Date(selectedApp.scholarshipDeadline).toLocaleDateString() : "N/A"}</p>
          <div className="mt-4 text-right">
            <button
              onClick={closeDetails}
              className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
            >
              Close
            </button>
          </div>
        </Modal>
      )}

     
      {feedbackModal && selectedApp && (
        <Modal
          isOpen={feedbackModal}
          onRequestClose={closeFeedback}
          contentLabel="Provide Feedback"
          className="max-w-lg mx-auto mt-20 bg-white p-6 rounded shadow-lg"
          overlayClassName="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center"
        >
          <h3 className="text-xl font-bold mb-4">Provide Feedback</h3>
          <form onSubmit={submitFeedback} className="space-y-4">
            <textarea
              className="w-full border rounded p-3"
              rows="4"
              value={feedback}
              onChange={(e) => setFeedback(e.target.value)}
              required
            ></textarea>
            <div className="flex justify-end gap-3">
              <button
                type="button"
                onClick={closeFeedback}
                className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2 bg-teal-600 text-white rounded hover:bg-teal-700"
              >
                Submit
              </button>
            </div>
          </form>
        </Modal>
      )}
    </div>
  );
};

export default ManageAppliedApplications;
