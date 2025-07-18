import React, { useState, useContext } from 'react';
import { Outlet, NavLink } from 'react-router';
import {
  FaChartBar,
  FaUser,
  FaClipboardList,
  FaStar,
  FaBars,
  FaTimes,
  FaHome,
  FaPlusCircle,
  FaUsers,
  FaEnvelope
} from 'react-icons/fa';
import { AuthContext } from '../Provider/AuthContext';

const DashboardLayout = () => {
  const { user } = useContext(AuthContext);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  const commonLinks = [
    { to: '/dashboard/profile', label: 'My Profile', icon: <FaUser /> },
    { to: '/dashboard/applications', label: 'My Applications', icon: <FaClipboardList /> },
    { to: '/dashboard/reviews', label: 'My Reviews', icon: <FaStar /> },
  ];

  const moderatorLinks = [
    { to: '/dashboard/profile', label: 'Moderator Profile', icon: <FaUser /> },
    { to: '/dashboard/manage-scholarships', label: 'Manage Scholarships', icon: <FaClipboardList /> },
    { to: '/dashboard/all-reviews', label: 'All Reviews', icon: <FaStar /> },
    { to: '/dashboard/all-applied-scholarship', label: 'All Applied Scholarship', icon: <FaClipboardList /> },
    { to: '/dashboard/add-scholarship', label: 'Add Scholarship', icon: <FaPlusCircle /> },
    { to: '/dashboard/messages', label: 'Messages', icon: <FaEnvelope  /> }
  ];

  const adminLinks = [
    { to: '/dashboard/profile', label: 'Admin Profile', icon: <FaUser /> },
    { to: '/dashboard/add-scholarship', label: 'Add Scholarship', icon: <FaPlusCircle /> },
    { to: '/dashboard/manage-scholarships', label: 'Manage Scholarship', icon: <FaClipboardList /> },
    { to: '/dashboard/manage-applied-application', label: 'Manage Applied Application', icon: <FaClipboardList /> },
    { to: '/dashboard/manage-users', label: 'Manage Users', icon: <FaUsers /> },
    { to: '/dashboard/manage-review', label: 'Manage Review', icon: <FaStar /> },
    { to: '/dashboard/analytics', label: 'Analytics', icon: <FaChartBar /> },
    { to: '/dashboard/messages', label: 'Messages', icon: <FaEnvelope  /> }
  ];

  let sidebarLinks = [...commonLinks];
  if (user?.role === 'moderator') {
    sidebarLinks = [...moderatorLinks];
  }
  if (user?.role === 'admin') {
    sidebarLinks = [...adminLinks];
  }

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
     
      <header className="bg-teal-700 text-white p-4 flex items-center justify-between md:hidden">
        <h2 className="text-lg font-bold"> Dashboard</h2>
        <button onClick={toggleSidebar} aria-label="Toggle Menu">
          {sidebarOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
        </button>
      </header>

     
      <aside
        className={`
          bg-gradient-to-b from-teal-700 to-teal-900 text-white
          md:w-64 md:static md:translate-x-0 md:block
          fixed top-0 left-0 h-auto md:h-full z-40 w-full
          transform transition-transform duration-300 ease-in-out
          ${sidebarOpen ? 'translate-y-0' : '-translate-y-full md:translate-y-0'}
        `}
      >
        <div className="p-4 md:p-6">
          <h2 className="hidden md:block text-2xl font-bold mb-8 text-center"> Dashboard</h2>
          <nav className="flex flex-col md:space-y-4">
            <NavLink
              to="/"
              onClick={() => setSidebarOpen(false)}
              className={({ isActive }) =>
                `flex items-center gap-2 px-4 py-2 rounded hover:bg-teal-800 transition ${
                  isActive ? 'bg-teal-800' : ''
                }`
              }
            >
              <FaHome /> Home
            </NavLink>

            {sidebarLinks.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-2 px-4 py-2 rounded hover:bg-teal-800 transition ${
                    isActive ? 'bg-teal-800' : ''
                  }`
                }
              >
                {link.icon} {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </aside>

      
      <main
        className="flex-1 bg-gray-100 p-4 md:p-8 overflow-x-hidden min-h-screen"
        onClick={() => sidebarOpen && setSidebarOpen(false)}
      >
        <Outlet />
      </main>
    </div>
  );
};

export default DashboardLayout;
