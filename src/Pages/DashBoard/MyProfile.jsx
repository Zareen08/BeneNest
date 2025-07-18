import React, { useContext, useEffect, useState } from 'react';
import { AuthContext } from '../../Provider/AuthContext';
import { toast } from 'react-toastify';
import Loader from '../../Components/Loader/Loader';

const MyProfile = () => {
  const { user } = useContext(AuthContext);
  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(true);
  const [editMode, setEditMode] = useState(false);
  const [formData, setFormData] = useState({ name: '', photoURL: '' });

  useEffect(() => {
    if (!user?.email) return;

    const fetchProfile = async () => {
      try {
        const res = await fetch(`https://scholarship-server-tan.vercel.app/users/${user.email}`);
        if (!res.ok) throw new Error('Failed to fetch');
        const data = await res.json();
        setProfile(data);
        setFormData({ name: data.name || '', photoURL: data.photoURL || '' });
      } catch (err) {
        toast.error('Failed to load profile data');
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, [user?.email]);

  const handleChange = (e) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleUpdate = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`https://scholarship-server-tan.vercel.app/users/${user.email}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      
      if (data.modifiedCount > 0 || data.upsertedCount > 0) {
        toast.success('Profile updated successfully!');
        setProfile((prev) => ({ ...prev, ...formData }));
        setEditMode(false);
      } else {
        toast.info('No changes made');
      }
    } catch (error) {
      toast.error('Failed to update profile');
    }
  };

  if (loading) return <Loader></Loader>;
  if (!profile) return <p className="text-center py-10 text-red-600">Profile not found.</p>;

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded-lg shadow-lg mt-8">
      <h2 className="text-3xl font-bold text-teal-700 mb-6 text-center">
        My Profile
      </h2>

      {!editMode ? (
        <>
          <div className="flex flex-col items-center gap-4 mb-6">
            <img
              src={profile.photoURL || 'https://via.placeholder.com/150'}
              alt={profile.name}
              className="w-32 h-32 rounded-full object-cover border-4 border-teal-600"
            />
            <h3 className="text-2xl font-semibold">{profile.name || 'No Name'}</h3>
            <p className="text-gray-700">{profile.email}</p>

         
            {profile.role && profile.role !== 'user' && (
              <p className="text-sm font-medium text-teal-600 capitalize">
                Role: {profile.role}
              </p>
            )}

            {profile._id && (
              <p className="text-xs text-gray-400">User ID: {profile._id}</p>
            )}

            {profile.createdAt && (
              <p className="text-xs text-gray-400">
                Joined on: {new Date(profile.createdAt).toLocaleDateString()}
              </p>
            )}
          </div>

          <div className="text-center">
            <button
              onClick={() => setEditMode(true)}
              className="px-6 py-2 bg-teal-600 text-white rounded hover:bg-teal-700 transition"
            >
              Update Profile
            </button>
          </div>
        </>
      ) : (
        <form onSubmit={handleUpdate} className="space-y-4">
          <div>
            <label
              className="block font-medium text-gray-700 mb-1"
              htmlFor="name"
            >
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
          </div>

          <div>
            <label
              className="block font-medium text-gray-700 mb-1"
              htmlFor="photoURL"
            >
              Photo URL
            </label>
            <input
              id="photoURL"
              name="photoURL"
              type="url"
              value={formData.photoURL}
              onChange={handleChange}
              className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-teal-600"
            />
          </div>

          <div className="flex justify-between">
            <button
              type="button"
              onClick={() => setEditMode(false)}
              className="px-4 py-2 bg-gray-400 text-white rounded hover:bg-gray-500 transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-6 py-2 bg-teal-600 text-white rounded hover:bg-teal-700 transition"
            >
              Save Changes
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export default MyProfile;
