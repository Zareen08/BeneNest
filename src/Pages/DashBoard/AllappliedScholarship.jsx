import React, { useEffect, useState } from "react";
import Swal from "sweetalert2";

const AllAppliedScholarship = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterStatus, setFilterStatus] = useState("all");
  const [sortBy, setSortBy] = useState("appliedDateDesc");

  useEffect(() => {
    fetchApplications();
  }, []);

  const fetchApplications = async () => {
    setLoading(true);
    try {
      const res = await fetch("https://scholarship-server-tan.vercel.app/applications");
      const data = await res.json();
      setApplications(data);
    } catch (error) {
      console.error("Failed to fetch applications:", error);
      Swal.fire("Error", "Failed to fetch applications", "error");
    } finally {
      setLoading(false);
    }
  };

  
  const filteredApplications = applications
    .filter((app) =>
      filterStatus === "all" ? true : app.applicationStatus === filterStatus
    )
    .sort((a, b) => {
      if (sortBy === "appliedDateAsc") {
        return new Date(a.appliedDate) - new Date(b.appliedDate);
      }
      if (sortBy === "appliedDateDesc") {
        return new Date(b.appliedDate) - new Date(a.appliedDate);
      }
      if (sortBy === "deadlineAsc") {
        return new Date(a.applicationDeadline) - new Date(b.applicationDeadline);
      }
      if (sortBy === "deadlineDesc") {
        return new Date(b.applicationDeadline) - new Date(a.applicationDeadline);
      }
      return 0;
    });

  const handleCancel = async (id) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "Cancel this application?",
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
          Swal.fire("Cancelled!", "Application has been cancelled.", "success");
          setApplications((prev) =>
            prev.map((app) =>
              app._id === id ? { ...app, applicationStatus: "Rejected" } : app
            )
          );
        } else {
          Swal.fire("Error", "Failed to cancel application", "error");
        }
      } catch {
        Swal.fire("Error", "Failed to cancel application", "error");
      }
    }
  };

  if (loading)
    return <p className="p-6 text-center">Loading applications...</p>;

  if (!applications.length)
    return <p className="p-6 text-center text-gray-600">No applications found.</p>;

  return (
    <div className="max-w-7xl mx-auto p-6 bg-white rounded shadow mt-8">
      <h2 className="text-3xl font-bold text-teal-700 mb-6 text-center">
        All Applied Scholarships
      </h2>

     
      <div className="flex flex-col sm:flex-row justify-between mb-4 gap-4">
        <div>
          <label className="mr-2 font-semibold">Filter by Status:</label>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="border rounded px-3 py-1"
          >
            <option value="all">All</option>
            <option value="pending">Pending</option>
            <option value="processing">Processing</option>
            <option value="completed">Completed</option>
            <option value="rejected">Rejected</option>
          </select>
        </div>

        <div>
          <label className="mr-2 font-semibold">Sort by:</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border rounded px-3 py-1"
          >
            <option value="appliedDateDesc">Applied Date (Newest)</option>
            <option value="appliedDateAsc">Applied Date (Oldest)</option>
            <option value="deadlineAsc">Deadline (Earliest)</option>
            <option value="deadlineDesc">Deadline (Latest)</option>
          </select>
        </div>
      </div>

      
      <table className="w-full border-collapse border border-gray-300 text-sm">
        <thead className="bg-teal-600 text-white">
          <tr>
            <th className="border border-gray-300 p-2">Applicant Name</th>
            <th className="border border-gray-300 p-2">Scholarship Name</th>
            <th className="border border-gray-300 p-2">University</th>
            <th className="border border-gray-300 p-2">Applied Degree</th>
            <th className="border border-gray-300 p-2">Status</th>
            <th className="border border-gray-300 p-2">Applied Date</th>
            <th className="border border-gray-300 p-2">Application Deadline</th>
            <th className="border border-gray-300 p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {filteredApplications.map((app) => (
            <tr key={app._id} className="hover:bg-gray-50">
              <td className="border border-gray-300 p-2">{app.userName}</td>
              <td className="border border-gray-300 p-2">{app.scholarshipName}</td>
              <td className="border border-gray-300 p-2">{app.universityName}</td>
              <td className="border border-gray-300 p-2">{app.appliedDegree}</td>
              <td className="border border-gray-300 p-2 font-semibold capitalize">
                {app.applicationStatus}
              </td>
              <td className="border border-gray-300 p-2">
                {new Date(app.appliedDate).toLocaleDateString()}
              </td>
              <td className="border border-gray-300 p-2">
                {app.applicationDeadline
                  ? new Date(app.applicationDeadline).toLocaleDateString()
                  : "N/A"}
              </td>
              <td className="border border-gray-300 p-2 space-x-2 text-center">
                
                <button
                  onClick={() =>
                    Swal.fire({
                      title: "Application Details",
                      html: `
                        <strong>Applicant:</strong> ${app.userName}<br/>
                        <strong>Scholarship:</strong> ${app.scholarshipName}<br/>
                        <strong>University:</strong> ${app.universityName}<br/>
                        <strong>Degree:</strong> ${app.appliedDegree}<br/>
                        <strong>Status:</strong> ${app.applicationStatus}<br/>
                        <strong>Applied Date:</strong> ${new Date(
                          app.appliedDate
                        ).toLocaleDateString()}<br/>
                        <strong>Deadline:</strong> ${
                          app.applicationDeadline
                            ? new Date(app.applicationDeadline).toLocaleDateString()
                            : "N/A"
                        }
                      `,
                      icon: "info",
                    })
                  }
                  className="px-3 py-1 bg-blue-600 text-white rounded hover:bg-blue-700"
                >
                  Details
                </button>
                {app.applicationStatus !== "rejected" && (
                  <button
                    onClick={() => handleCancel(app._id)}
                    className="px-3 py-1 bg-red-600 text-white rounded hover:bg-red-700"
                  >
                    Cancel
                  </button>
                )}
              </td>
            </tr>
          ))}
          {!filteredApplications.length && (
            <tr>
              <td colSpan="8" className="text-center p-4 text-gray-500">
                No applications found for this filter.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
};

export default AllAppliedScholarship;
