import React, { useEffect, useState, useContext } from "react";
import { AuthContext } from "../../Provider/AuthContext";
import { toast } from "react-toastify";
import Swal from "sweetalert2";
import Loader from "../../Components/Loader/Loader";

const ManageUsers = () => {
  const { user } = useContext(AuthContext);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterRole, setFilterRole] = useState("all");

  useEffect(() => {
    fetchUsers();
  }, []);

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const res = await fetch("https://scholarship-server-tan.vercel.app/users");
      const data = await res.json();
      setUsers(data);
    } catch (err) {
      toast.error("Failed to load users");
    } finally {
      setLoading(false);
    }
  };

  
  const filteredUsers =
    filterRole === "all"
      ? users
      : users.filter((u) => u.role === filterRole);

  const handleRoleChange = async (userId, newRole) => {
    setUsers((prev) =>
    prev.map((u) =>
      u._id === userId ? { ...u, role: newRole } : u
    )
  );
    try {
      const res = await fetch(`https://scholarship-server-tan.vercel.app/users/role/${userId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ role: newRole }),
      });
      const data = await res.json();
      if (data.modifiedCount > 0) {
        toast.success("Role updated successfully");
        setUsers((prev) =>
          prev.map((u) =>
            u._id === userId ? { ...u, role: newRole } : u
          )
        );
      }
    } catch {
      toast.error("Failed to update role");
    }
  };

  const handleDelete = async (userId) => {
    const confirm = await Swal.fire({
      title: "Are you sure?",
      text: "This user will be permanently deleted!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#d33",
      cancelButtonColor: "#3085d6",
      confirmButtonText: "Yes, delete it!",
    });

    if (confirm.isConfirmed) {
      try {
        const res = await fetch(`https://scholarship-server-tan.vercel.app/users/${userId}`, {
          method: "DELETE",
        });
        if (res.ok) {
          setUsers((prev) => prev.filter((u) => u._id !== userId));
          Swal.fire("Deleted!", "User has been deleted.", "success");
        } else {
          Swal.fire("Error", "Failed to delete user.", "error");
        }
      } catch {
        Swal.fire("Error", "Something went wrong.", "error");
      }
    }
  };

  if (loading)
    return <Loader></Loader>;

  return (
    <div className="max-w-7xl mx-auto p-6 bg-white rounded shadow mt-8">
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-3xl font-bold text-teal-700">Manage Users</h2>
        <select
          value={filterRole}
          onChange={(e) => setFilterRole(e.target.value)}
          className="border px-3 py-2 rounded focus:outline-none focus:ring-2 focus:ring-teal-500"
        >
          <option value="all">All Roles</option>
          <option value="user">User</option>
          <option value="moderator">Moderator</option>
          <option value="admin">Admin</option>
        </select>
      </div>

      {filteredUsers.length === 0 ? (
        <p className="text-center py-6 text-gray-500">No users found.</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full border-collapse border border-gray-300">
            <thead>
              <tr className="bg-teal-100">
                <th className="border border-gray-300 p-2 text-left">Name</th>
                <th className="border border-gray-300 p-2 text-left">Email</th>
                <th className="border border-gray-300 p-2 text-left">Role</th>
                <th className="border border-gray-300 p-2 text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredUsers.map((u) => (
                <tr key={u._id} className="hover:bg-gray-50">
                  <td className="border border-gray-300 p-2">{u.name}</td>
                  <td className="border border-gray-300 p-2">{u.email}</td>
                  <td className="border border-gray-300 p-2">
                    <select
                      value={u.role || "user"}
                      onChange={(e) =>
                        handleRoleChange(u._id, e.target.value)
                      }
                      className="border rounded px-2 py-1 focus:outline-none"
                    >
                      <option value="user">User</option>
                      <option value="moderator">Moderator</option>
                      <option value="admin">Admin</option>
                    </select>
                  </td>
                  <td className="border border-gray-300 p-2 text-center">
                    <button
                      onClick={() => handleDelete(u._id)}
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

export default ManageUsers;
